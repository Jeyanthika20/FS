from fastapi import FastAPI, Depends, HTTPException, Body, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordRequestForm
from fastapi.staticfiles import StaticFiles
from sqlalchemy.orm import Session
from pathlib import Path
import pickle
import pandas as pd
import logging
import shutil
import uuid
from typing import Optional

from api.database import SessionLocal, engine, Base
from api.models import User, Product, Order, Notification, Cart, Wishlist
from api.auth import hash_password, verify_password, create_access_token
from api.deps import get_current_user, get_db
from api.schemas import (
    RegisterSchema, PredictSchema, ProductOut,
    UserOut, ProductFull, ProductCreate, OrderOut,
    NotificationOut, NotificationCreate, UserUpdateSchema,
    WishlistCreate, WishlistOut, CartCreate, CartUpdate, CartOut
)
from api.normalization import normalize_state, normalize_market, normalize_commodity

# ------------------- Logging -------------------
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("farmstock")

# ------------------- App -------------------
app = FastAPI(title="FarmStock Crop Price Prediction API")

# ------------------- CORS -------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ------------------- DB -------------------
Base.metadata.create_all(bind=engine)

# ------------------- Static Files & Upload Directory -------------------
UPLOAD_DIR = Path(__file__).resolve().parent / "uploads"
UPLOAD_DIR.mkdir(exist_ok=True)
app.mount("/uploads", StaticFiles(directory=str(UPLOAD_DIR)), name="uploads")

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

# ------------------- Helper Functions -------------------

def create_notification(db: Session, user_id: int, title: str, message: str, 
                       notification_type: str, link: Optional[str] = None):
    """Helper function to create notifications"""
    notification = Notification(
        user_id=user_id,
        title=title,
        message=message,
        type=notification_type,
        link=link
    )
    db.add(notification)
    db.commit()
    return notification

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
    data_path = BASE_DIR / "ml" / "data" / "crop_prices.csv"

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

@app.post("/register")
def register(user: RegisterSchema, db: Session = Depends(get_db)):
    """
    Register a new user. Accepts JSON body with:
    email, password, role (farmer/buyer/supplier), name, phone, address
    """
    if db.query(User).filter(User.email == user.email).first():
        raise HTTPException(status_code=400, detail="User already exists")

    # Validate role
    valid_roles = ["farmer", "buyer", "supplier"]
    role = user.role if user.role in valid_roles else "farmer"

    new_user = User(
        email=user.email,
        password=hash_password(user.password),
        role=role,
        name=user.name,
        phone=user.phone,
        address=user.address,
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    # Create welcome notification
    create_notification(
        db=db,
        user_id=new_user.id,
        title="Welcome to FarmStock!",
        message=f"Welcome aboard, {new_user.name or 'User'}! Start exploring the marketplace.",
        notification_type="system"
    )

    return {
        "message": "User registered successfully",
        "user_id": new_user.id,
        "role": new_user.role
    }


@app.post("/login")
def login(
    form_data: OAuth2PasswordRequestForm = Depends(),
    db: Session = Depends(get_db)
):
    """
    Login endpoint.
    Accepts application/x-www-form-urlencoded with username (email) and password.
    """
    user = db.query(User).filter(User.email == form_data.username).first()
    if not user or not verify_password(form_data.password, user.password):
        raise HTTPException(status_code=401, detail="Invalid credentials")

    token = create_access_token({
        "id": user.id,
        "email": user.email,
        "role": user.role
    })

    return {
        "access_token": token,
        "token_type": "bearer",
        "user": {
            "id": user.id,
            "email": user.email,
            "role": user.role,
            "name": user.name or user.email.split("@")[0],
            "phone": user.phone,
            "address": user.address,
            "bio": user.bio,
            "avatar_url": user.avatar_url,
            "location": user.location,
        }
    }


@app.get("/me", response_model=UserOut)
def get_me(current_user: User = Depends(get_current_user)):
    """Get current logged-in user info"""
    return current_user

# ------------------- User Profile Management -------------------

@app.put("/profile")
def update_profile(
    profile: UserUpdateSchema,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Update user profile"""
    if profile.name is not None:
        current_user.name = profile.name
    if profile.phone is not None:
        current_user.phone = profile.phone
    if profile.address is not None:
        current_user.address = profile.address
    if profile.bio is not None:
        current_user.bio = profile.bio
    if profile.location is not None:
        current_user.location = profile.location

    db.commit()
    db.refresh(current_user)

    return {
        "message": "Profile updated successfully",
        "user": {
            "id": current_user.id,
            "email": current_user.email,
            "role": current_user.role,
            "name": current_user.name,
            "phone": current_user.phone,
            "address": current_user.address,
            "bio": current_user.bio,
            "location": current_user.location,
        }
    }


@app.post("/profile/avatar")
async def upload_avatar(
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Upload user avatar"""
    # Validate file type
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File must be an image")

    # Generate unique filename
    file_ext = file.filename.split(".")[-1]
    filename = f"avatar_{current_user.id}_{uuid.uuid4()}.{file_ext}"
    file_path = UPLOAD_DIR / filename

    # Save file
    with file_path.open("wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    # Update user avatar URL
    avatar_url = f"/uploads/{filename}"
    current_user.avatar_url = avatar_url
    db.commit()

    return {"message": "Avatar uploaded successfully", "avatar_url": avatar_url}

# ------------------- Prediction -------------------

@app.post("/predict-price")
def predict_price(
    payload: PredictSchema,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    Predict crop price WITHOUT saving to database.
    Returns only the prediction result.
    """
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

    # Return prediction WITHOUT saving to database
    return {
        "commodity": commodity,
        "state": state,
        "market": market,
        "predicted_price": predicted_price,
        "quantity": payload.quantity,
        "month": payload.month,
        "year": payload.year
    }

# ------------------- Products CRUD -------------------

@app.get("/products", response_model=list[ProductOut])
def my_products(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Get products listed by the current farmer"""
    return db.query(Product).filter(Product.farmer_id == current_user.id).all()


@app.get("/products/{product_id}", response_model=ProductOut)
def get_product(
    product_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Get single product details"""
    product = db.query(Product).filter(
        Product.id == product_id,
        Product.farmer_id == current_user.id
    ).first()
    
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    return product


@app.post("/products/add")
async def add_product(
    name: str = Body(...),
    category: str = Body(...),
    price: float = Body(...),
    stock: float = Body(...),
    unit: str = Body(...),
    description: Optional[str] = Body(None),
    image: Optional[UploadFile] = File(None),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Add a product with optional image upload"""
    if current_user.role != "farmer":
        raise HTTPException(status_code=403, detail="Only farmers can add products")

    image_url = None
    if image and image.content_type.startswith("image/"):
        # Generate unique filename
        file_ext = image.filename.split(".")[-1]
        filename = f"product_{uuid.uuid4()}.{file_ext}"
        file_path = UPLOAD_DIR / filename

        # Save file
        with file_path.open("wb") as buffer:
            shutil.copyfileobj(image.file, buffer)

        image_url = f"/uploads/{filename}"

    new_product = Product(
        name=name,
        category=category,
        price=price,
        stock=stock,
        unit=unit,
        description=description,
        image_url=image_url,
        quantity=stock,
        predicted_price=price,
        farmer_id=current_user.id,
    )
    db.add(new_product)
    db.commit()
    db.refresh(new_product)

    return {"message": "Product added successfully", "product_id": new_product.id}


@app.put("/products/{product_id}")
async def update_product(
    product_id: int,
    name: Optional[str] = Body(None),
    category: Optional[str] = Body(None),
    price: Optional[float] = Body(None),
    stock: Optional[float] = Body(None),
    unit: Optional[str] = Body(None),
    description: Optional[str] = Body(None),
    image: Optional[UploadFile] = File(None),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Update an existing product"""
    db_product = db.query(Product).filter(
        Product.id == product_id,
        Product.farmer_id == current_user.id
    ).first()

    if not db_product:
        raise HTTPException(status_code=404, detail="Product not found")

    # Update fields if provided
    if name is not None:
        db_product.name = name
    if category is not None:
        db_product.category = category
    if price is not None:
        db_product.price = price
        db_product.predicted_price = price
    if stock is not None:
        db_product.stock = stock
        db_product.quantity = stock
    if unit is not None:
        db_product.unit = unit
    if description is not None:
        db_product.description = description

    # Handle image upload
    if image and image.content_type.startswith("image/"):
        file_ext = image.filename.split(".")[-1]
        filename = f"product_{uuid.uuid4()}.{file_ext}"
        file_path = UPLOAD_DIR / filename

        with file_path.open("wb") as buffer:
            shutil.copyfileobj(image.file, buffer)

        db_product.image_url = f"/uploads/{filename}"

    db.commit()
    db.refresh(db_product)

    return {"message": "Product updated successfully"}


@app.delete("/products/{product_id}")
def delete_product(
    product_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Delete a product"""
    db_product = db.query(Product).filter(
        Product.id == product_id,
        Product.farmer_id == current_user.id
    ).first()

    if not db_product:
        raise HTTPException(status_code=404, detail="Product not found")

    db.delete(db_product)
    db.commit()

    return {"message": "Product deleted successfully"}


@app.get("/marketplace", response_model=list[ProductOut])
def marketplace(db: Session = Depends(get_db)):
    """Public endpoint — all available products for buyers"""
    return db.query(Product).filter(Product.stock > 0).all()


# ------------------- Orders -------------------

@app.get("/orders/farmer")
def get_farmer_orders(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Get all orders for products belonging to the current farmer"""
    if current_user.role != "farmer":
        raise HTTPException(status_code=403, detail="Access denied")

    orders = (
        db.query(Order)
        .join(Product, Order.product_id == Product.id)
        .filter(Product.farmer_id == current_user.id)
        .all()
    )

    result = []
    for order in orders:
        buyer = db.query(User).filter(User.id == order.buyer_id).first()
        result.append({
            "id": order.id,
            "product_name": order.product.name,
            "quantity": order.quantity,
            "total_price": order.total_price,
            "status": order.status,
            "buyer_name": buyer.name or buyer.email if buyer else "Unknown",
            "created_at": order.created_at,
        })
    return result


@app.get("/orders/buyer")
def get_buyer_orders(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Get all orders placed by the current buyer"""
    if current_user.role != "buyer":
        raise HTTPException(status_code=403, detail="Access denied")

    orders = db.query(Order).filter(Order.buyer_id == current_user.id).all()

    result = []
    for order in orders:
        result.append({
            "id": order.id,
            "product_name": order.product.name,
            "quantity": order.quantity,
            "total_price": order.total_price,
            "status": order.status,
            "created_at": order.created_at,
        })
    return result


@app.post("/orders/place")
def place_order(
    product_id: int = Body(...),
    quantity: float = Body(...),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Buyer places an order"""
    if current_user.role != "buyer":
        raise HTTPException(status_code=403, detail="Only buyers can place orders")

    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")

    if product.stock is not None and product.stock < quantity:
        raise HTTPException(status_code=400, detail="Insufficient stock")

    total = (product.price or product.predicted_price) * quantity

    order = Order(
        product_id=product_id,
        buyer_id=current_user.id,
        quantity=quantity,
        total_price=total,
        status="pending"
    )
    db.add(order)

    # Reduce stock
    if product.stock is not None:
        product.stock -= quantity
        product.quantity -= quantity

    db.commit()
    db.refresh(order)

    # Create notification for farmer
    farmer = db.query(User).filter(User.id == product.farmer_id).first()
    if farmer:
        create_notification(
            db=db,
            user_id=farmer.id,
            title="New Order Received!",
            message=f"{current_user.name or 'A buyer'} ordered {quantity} {product.unit} of {product.name}",
            notification_type="order",
            link=f"/farmer/orders"
        )

    return {"message": "Order placed successfully", "order_id": order.id}


@app.put("/orders/{order_id}/status")
def update_order_status(
    order_id: int,
    status: str = Body(..., embed=True),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Farmer updates an order status"""
    order = db.query(Order).filter(Order.id == order_id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")

    valid_statuses = ["pending", "confirmed", "delivered", "cancelled"]
    if status not in valid_statuses:
        raise HTTPException(status_code=400, detail="Invalid status")

    order.status = status
    db.commit()

    # Notify buyer about status update
    buyer = db.query(User).filter(User.id == order.buyer_id).first()
    if buyer:
        create_notification(
            db=db,
            user_id=buyer.id,
            title="Order Status Updated",
            message=f"Your order for {order.product.name} is now {status}",
            notification_type="order",
            link=f"/buyer/orders"
        )

    return {"message": f"Order status updated to {status}"}


# ------------------- Notifications -------------------

@app.get("/notifications", response_model=list[NotificationOut])
def get_notifications(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Get all notifications for the current user"""
    notifications = db.query(Notification)\
        .filter(Notification.user_id == current_user.id)\
        .order_by(Notification.created_at.desc())\
        .all()
    return notifications


@app.get("/notifications/unread-count")
def get_unread_count(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Get count of unread notifications"""
    count = db.query(Notification)\
        .filter(Notification.user_id == current_user.id, Notification.read == False)\
        .count()
    return {"count": count}


@app.put("/notifications/{notification_id}/read")
def mark_notification_read(
    notification_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Mark a notification as read"""
    notification = db.query(Notification).filter(
        Notification.id == notification_id,
        Notification.user_id == current_user.id
    ).first()

    if not notification:
        raise HTTPException(status_code=404, detail="Notification not found")

    notification.read = True
    db.commit()

    return {"message": "Notification marked as read"}


@app.put("/notifications/mark-all-read")
def mark_all_read(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Mark all notifications as read"""
    db.query(Notification)\
        .filter(Notification.user_id == current_user.id)\
        .update({"read": True})
    db.commit()

    return {"message": "All notifications marked as read"}


# ------------------- Analytics -------------------

@app.get("/analytics/farmer")
def get_farmer_analytics(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Get analytics summary for the current farmer"""
    if current_user.role != "farmer":
        raise HTTPException(status_code=403, detail="Access denied")

    products = db.query(Product).filter(Product.farmer_id == current_user.id).all()
    orders = (
        db.query(Order)
        .join(Product, Order.product_id == Product.id)
        .filter(Product.farmer_id == current_user.id)
        .all()
    )

    total_revenue = sum(o.total_price for o in orders if o.status != "cancelled")
    active_orders = sum(1 for o in orders if o.status in ["pending", "confirmed"])
    delivered_orders = sum(1 for o in orders if o.status == "delivered")

    return {
        "total_products": len(products),
        "active_orders": active_orders,
        "total_revenue": total_revenue,
        "delivered_orders": delivered_orders,
        "total_orders": len(orders),
    }


# ------------------- Wishlist -------------------

@app.post("/wishlist/add")
def add_to_wishlist(
    product_id: int = Body(..., embed=True),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Add a product to user's wishlist"""
    from api.models import Wishlist
    
    if current_user.role != "buyer":
        raise HTTPException(status_code=403, detail="Only buyers can add to wishlist")
    
    # Check if product exists
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    # Check if already in wishlist
    existing = db.query(Wishlist).filter(
        Wishlist.user_id == current_user.id,
        Wishlist.product_id == product_id
    ).first()
    
    if existing:
        return {"message": "Product already in wishlist", "wishlist_id": existing.id}
    
    # Add to wishlist
    wishlist_item = Wishlist(
        user_id=current_user.id,
        product_id=product_id
    )
    db.add(wishlist_item)
    db.commit()
    db.refresh(wishlist_item)
    
    return {"message": "Added to wishlist", "wishlist_id": wishlist_item.id}


@app.delete("/wishlist/remove/{product_id}")
def remove_from_wishlist(
    product_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Remove a product from user's wishlist"""
    from api.models import Wishlist
    
    wishlist_item = db.query(Wishlist).filter(
        Wishlist.user_id == current_user.id,
        Wishlist.product_id == product_id
    ).first()
    
    if not wishlist_item:
        raise HTTPException(status_code=404, detail="Product not in wishlist")
    
    db.delete(wishlist_item)
    db.commit()
    
    return {"message": "Removed from wishlist"}


@app.get("/wishlist")
def get_wishlist(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Get user's wishlist with product details"""
    from api.models import Wishlist
    
    wishlist_items = db.query(Wishlist).filter(
        Wishlist.user_id == current_user.id
    ).all()
    
    result = []
    for item in wishlist_items:
        product = db.query(Product).filter(Product.id == item.product_id).first()
        if product:
            farmer = db.query(User).filter(User.id == product.farmer_id).first()
            result.append({
                "wishlist_id": item.id,
                "product": {
                    "id": product.id,
                    "name": product.name,
                    "category": product.category,
                    "price": product.price or product.predicted_price,
                    "unit": product.unit,
                    "image_url": product.image_url,
                    "description": product.description,
                    "stock": product.stock,
                    "farmer_name": farmer.name if farmer else "Unknown"
                },
                "added_at": item.created_at
            })
    
    return result


# ------------------- Cart -------------------

@app.post("/cart/add")
def add_to_cart(
    product_id: int = Body(...),
    quantity: float = Body(1),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Add a product to user's cart"""
    from api.models import Cart
    
    if current_user.role != "buyer":
        raise HTTPException(status_code=403, detail="Only buyers can add to cart")
    
    # Check if product exists
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    # Check if already in cart
    existing = db.query(Cart).filter(
        Cart.user_id == current_user.id,
        Cart.product_id == product_id
    ).first()
    
    if existing:
        # Update quantity
        existing.quantity += quantity
        db.commit()
        db.refresh(existing)
        return {"message": "Cart updated", "cart_id": existing.id, "quantity": existing.quantity}
    
    # Add to cart
    cart_item = Cart(
        user_id=current_user.id,
        product_id=product_id,
        quantity=quantity
    )
    db.add(cart_item)
    db.commit()
    db.refresh(cart_item)
    
    return {"message": "Added to cart", "cart_id": cart_item.id}


@app.put("/cart/update/{cart_id}")
def update_cart_quantity(
    cart_id: int,
    quantity: float = Body(..., embed=True),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Update cart item quantity"""
    from api.models import Cart
    
    cart_item = db.query(Cart).filter(
        Cart.id == cart_id,
        Cart.user_id == current_user.id
    ).first()
    
    if not cart_item:
        raise HTTPException(status_code=404, detail="Cart item not found")
    
    if quantity <= 0:
        db.delete(cart_item)
        db.commit()
        return {"message": "Item removed from cart"}
    
    cart_item.quantity = quantity
    db.commit()
    db.refresh(cart_item)
    
    return {"message": "Cart updated", "quantity": cart_item.quantity}


@app.delete("/cart/remove/{cart_id}")
def remove_from_cart(
    cart_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Remove an item from cart"""
    from api.models import Cart
    
    cart_item = db.query(Cart).filter(
        Cart.id == cart_id,
        Cart.user_id == current_user.id
    ).first()
    
    if not cart_item:
        raise HTTPException(status_code=404, detail="Cart item not found")
    
    db.delete(cart_item)
    db.commit()
    
    return {"message": "Removed from cart"}


@app.get("/cart")
def get_cart(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Get user's cart with product details"""
    from api.models import Cart
    
    cart_items = db.query(Cart).filter(
        Cart.user_id == current_user.id
    ).all()
    
    result = []
    total_price = 0
    
    for item in cart_items:
        product = db.query(Product).filter(Product.id == item.product_id).first()
        if product:
            farmer = db.query(User).filter(User.id == product.farmer_id).first()
            item_price = (product.price or product.predicted_price) * item.quantity
            total_price += item_price
            
            result.append({
                "cart_id": item.id,
                "product": {
                    "id": product.id,
                    "name": product.name,
                    "category": product.category,
                    "price": product.price or product.predicted_price,
                    "unit": product.unit,
                    "image_url": product.image_url,
                    "description": product.description,
                    "stock": product.stock,
                    "farmer_name": farmer.name if farmer else "Unknown"
                },
                "quantity": item.quantity,
                "item_total": item_price,
                "added_at": item.created_at
            })
    
    return {
        "items": result,
        "total_items": len(result),
        "total_price": total_price
    }


@app.post("/cart/place-order")
def place_order_from_cart(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Place orders for all items in cart"""
    from api.models import Cart
    
    if current_user.role != "buyer":
        raise HTTPException(status_code=403, detail="Only buyers can place orders")
    
    cart_items = db.query(Cart).filter(Cart.user_id == current_user.id).all()
    
    if not cart_items:
        raise HTTPException(status_code=400, detail="Cart is empty")
    
    orders_created = []
    
    for cart_item in cart_items:
        product = db.query(Product).filter(Product.id == cart_item.product_id).first()
        
        if not product:
            continue
        
        # Check stock
        if product.stock is not None and product.stock < cart_item.quantity:
            raise HTTPException(
                status_code=400,
                detail=f"Insufficient stock for {product.name}. Available: {product.stock}"
            )
        
        # Create order
        total = (product.price or product.predicted_price) * cart_item.quantity
        order = Order(
            product_id=product.id,
            buyer_id=current_user.id,
            quantity=cart_item.quantity,
            total_price=total,
            status="pending"
        )
        db.add(order)
        
        # Reduce stock
        if product.stock is not None:
            product.stock -= cart_item.quantity
            product.quantity -= cart_item.quantity
        
        # Delete cart item
        db.delete(cart_item)
        
        # Create notification for farmer
        farmer = db.query(User).filter(User.id == product.farmer_id).first()
        if farmer:
            create_notification(
                db=db,
                user_id=farmer.id,
                title="New Order Received!",
                message=f"{current_user.name or 'A buyer'} ordered {cart_item.quantity} {product.unit} of {product.name}",
                notification_type="order",
                link=f"/farmer/orders"
            )
        
        orders_created.append(order.id)
    
    db.commit()
    
    # Create notification for buyer
    create_notification(
        db=db,
        user_id=current_user.id,
        title="Orders Placed Successfully!",
        message=f"You have successfully placed {len(orders_created)} order(s)",
        notification_type="order",
        link=f"/buyer/orders"
    )
    
    return {
        "message": f"Successfully placed {len(orders_created)} order(s)",
        "order_ids": orders_created
    }
