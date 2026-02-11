from fastapi import FastAPI, Depends, HTTPException,Request
from fastapi.middleware.cors import CORSMiddleware  
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from pathlib import Path
import pickle
import pandas as pd
import logging

from api.database import SessionLocal, engine, Base
from api.models import User, Product
from api.auth import hash_password, verify_password, create_access_token
from api.deps import get_current_user, get_db
from api.schemas import RegisterSchema, PredictSchema, ProductOut

from api.normalization import normalize_state, normalize_market, normalize_commodity

# ------------------- Logging -------------------
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("farmstock")

# ------------------- App -------------------
app = FastAPI(title="FarmStock Crop Price Prediction API")

#------------------- CORS -------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ------------------- DB -------------------
Base.metadata.create_all(bind=engine)

# ------------------- ML Model Loading -------------------
BASE_DIR = Path(__file__).resolve().parents[2]
MODEL_DIR = BASE_DIR / "ml" / "model"

try:
    with open(MODEL_DIR / "price_model.pkl", "rb") as f:
        model = pickle.load(f)

    with open(MODEL_DIR / "encoders.pkl", "rb") as f:
        encoders = pickle.load(f)

    with open(MODEL_DIR / "numeric_features.pkl", "rb") as f:
        numeric_features = pickle.load(f)

    for col in ["state", "market", "commodity"]:
        if col not in encoders:
            raise RuntimeError(f"Missing encoder for column '{col}'")

except Exception as e:
    logger.error(f"Failed to load ML model or encoders: {e}")
    raise RuntimeError(f"ML model loading failed: {e}")

# ------------------- Routes -------------------

@app.get("/")
def root():
    return {"message": "FarmStock Backend running. Use /docs for API usage."}

# ------------------- Meta Endpoints -------------------

@app.get("/meta/states")
def get_states():
    return sorted(encoders["state"].classes_.tolist())

@app.get("/meta/commodities")
def get_commodities():
    return sorted(encoders["commodity"].classes_.tolist())

@app.get("/meta/markets-by-state")
def get_markets_by_state():
    """
    Returns:
    {
      "Tamil Nadu": ["Chennai", "Madurai"],
      "Karnataka": ["Bengaluru", "Mysuru"]
    }
    """
    # Load training CSV to get real state-market mapping
    data_path = BASE_DIR  / "ml" / "data" / "crop_prices.csv"

    if not data_path.exists():
        raise HTTPException(
            status_code=500,
            detail=f"Training CSV not found at {data_path}"
        )

    df = pd.read_csv(data_path)

    markets_by_state = (
        df.groupby("state")["market"]
        .apply(lambda x: sorted(x.dropna().unique().tolist()))
        .to_dict()
    )

    return markets_by_state

# ------------------- Auth -------------------

# @app.post("/register")
# def register(user: RegisterSchema, db: Session = Depends(get_db)):
#     if db.query(User).filter(User.email == user.email).first():
#         raise HTTPException(status_code=400, detail="User already exists")

#     new_user = User(email=user.email, password=hash_password(user.password))
#     db.add(new_user)
#     db.commit()
#     db.refresh(new_user)

#     return {"message": "User registered successfully", "user_id": new_user.id}


# @app.post("/login")
# def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
#     user = db.query(User).filter(User.email == form_data.username).first()
#     if not user or not verify_password(form_data.password, user.password):
#         raise HTTPException(status_code=401, detail="Invalid credentials")

#     token = create_access_token({"id": user.id, "email": user.email, "role": user.role})

#     return {
#         "access_token": token,
#         "token_type": "bearer",
#         "user": {
#             "id": user.id,
#             "email": user.email,
#             "role": user.role
#         }
#     }

# ------------------- Auth -------------------

@app.post("/api/auth/register")
def register(user: RegisterSchema, db: Session = Depends(get_db)):
    if db.query(User).filter(User.email == user.email).first():
        raise HTTPException(status_code=400, detail="User already exists")

    new_user = User(
        email=user.email,
        password=hash_password(user.password),
        role=user.role.lower()
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return {"success": True, "message": "Registration successful"}


@app.post("/api/auth/login")
def login(payload: dict, db: Session = Depends(get_db)):
    email = payload.get("email")
    password = payload.get("password")

    user = db.query(User).filter(User.email == email).first()
    if not user or not verify_password(password, user.password):
        raise HTTPException(status_code=401, detail="Invalid credentials")

    token = create_access_token({
        "sub": str(user.id),
        "role": user.role
    })

    return {
        "access_token": token,
        "user": {
            "id": user.id,
            "email": user.email,
            "role": user.role,
        }
    }

@app.get("/api/auth/verify")
def verify_token(current_user: User = Depends(get_current_user)):
    return {
        "success": True,
        "user": {
            "id": current_user.id,
            "email": current_user.email,
            "role": current_user.role
        }
    }

# ------------------- Prediction -------------------

@app.post("/predict-price", response_model=ProductOut)
def predict_price(
    payload: PredictSchema,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    # Normalize user input
    state = normalize_state(payload.state)
    market = normalize_market(payload.market)
    commodity = normalize_commodity(payload.commodity)

    df = pd.DataFrame([{
        "state": state,
        "market": market,
        "commodity": commodity,
        "month": payload.month,
        "year": payload.year
    }])

    # Encode categorical values
    try:
        df["state"] = encoders["state"].transform(df["state"])
        df["market"] = encoders["market"].transform(df["market"])
        df["commodity"] = encoders["commodity"].transform(df["commodity"])
    except ValueError as e:
        raise HTTPException(status_code=400, detail=f"Value not supported by ML model: {str(e)}")

    # Predict
    try:
        predicted_price = float(model.predict(df)[0])
    except Exception as e:
        logger.error(f"Prediction failed: {e}")
        raise HTTPException(status_code=500, detail="Prediction failed")

    product = Product(
        name=commodity,
        quantity=payload.quantity,
        predicted_price=predicted_price,
        farmer_id=current_user.id
    )
    db.add(product)
    db.commit()
    db.refresh(product)

    return product

# ------------------- View Products -------------------

@app.get("/products", response_model=list[ProductOut])
def my_products(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return db.query(Product).filter(Product.farmer_id == current_user.id).all()
