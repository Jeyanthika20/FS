# import os
# from datetime import datetime, timedelta
# from jose import jwt, JWTError
# from passlib.context import CryptContext
# from dotenv import load_dotenv

# load_dotenv()

# SECRET_KEY = os.getenv("JWT_SECRET")
# if not SECRET_KEY:
#     raise RuntimeError("JWT_SECRET is not set in environment variables")

# ALGORITHM = "HS256"
# ACCESS_TOKEN_EXPIRE_HOURS = 6

# pwd_context = CryptContext(schemes=["argon2"], deprecated="auto")


# def hash_password(password: str) -> str:
#     return pwd_context.hash(password)


# def verify_password(plain_password: str, hashed_password: str) -> bool:
#     return pwd_context.verify(plain_password, hashed_password)


# def create_access_token(data: dict) -> str:
#     to_encode = data.copy()
#     expire = datetime.utcnow() + timedelta(hours=ACCESS_TOKEN_EXPIRE_HOURS)
#     to_encode.update({"exp": expire})
#     return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)


# def decode_access_token(token: str):
#     try:
#         return jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
#     except JWTError:
#         return None


"""
auth.py — JWT creation/decoding and password hashing

FIX (401 Unauthorized — backend side):
  The CryptContext was using only ["argon2"] with no fallback.
  If argon2-cffi is not installed or the hash format doesn't match,
  verify_password silently returns False, causing every login to return 401.

  Fix: add "bcrypt" as a fallback scheme so the system can verify passwords
  hashed with either algorithm. New passwords will still be hashed with argon2
  (first in list = default), but existing bcrypt hashes from older registrations
  will still verify correctly.

  Also added explicit try/except inside verify_password so any unexpected
  verification error logs clearly instead of silently returning False.
"""

import os
import logging
from datetime import datetime, timedelta

from jose import jwt, JWTError
from passlib.context import CryptContext
from dotenv import load_dotenv

load_dotenv()

logger = logging.getLogger("farmstock.auth")

SECRET_KEY = os.getenv("JWT_SECRET")
if not SECRET_KEY:
    raise RuntimeError("JWT_SECRET is not set in environment variables")

ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_HOURS = 6

# FIX: added "bcrypt" as deprecated fallback — prevents 401 if argon2 is
# unavailable or if older password hashes used bcrypt.
pwd_context = CryptContext(
    schemes=["argon2", "bcrypt"],
    deprecated="auto"
)


def hash_password(password: str) -> str:
    """Hash a plain-text password using the primary scheme (argon2)."""
    return pwd_context.hash(password)


def verify_password(plain_password: str, hashed_password: str) -> bool:
    """
    Verify a plain-text password against a stored hash.
    Returns False (never raises) so the caller can return 401 gracefully.
    """
    try:
        return pwd_context.verify(plain_password, hashed_password)
    except Exception as e:
        logger.error(f"Password verification error: {e}")
        return False


def create_access_token(data: dict) -> str:
    """Create a signed JWT access token with an expiry claim."""
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(hours=ACCESS_TOKEN_EXPIRE_HOURS)
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)


def decode_access_token(token: str):
    """Decode a JWT token. Returns the payload dict or None on failure."""
    try:
        return jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
    except JWTError:
        return None
