from sqlalchemy import Column, Integer, String, Float, ForeignKey, DateTime, Text, Boolean
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from api.database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    password = Column(String, nullable=False)
    role = Column(String, nullable=False, default="farmer")  # farmer / buyer / supplier
    name = Column(String, nullable=True)
    phone = Column(String, nullable=True)
    address = Column(Text, nullable=True)
    # Profile fields
    bio = Column(Text, nullable=True)
    avatar_url = Column(String, nullable=True)
    location = Column(String, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    # Relationship: one user -> many products
    products = relationship(
        "Product",
        back_populates="farmer",
        cascade="all, delete-orphan"
    )

    # Relationship: one buyer -> many orders
    orders = relationship(
        "Order",
        back_populates="buyer",
        foreign_keys="Order.buyer_id",
        cascade="all, delete-orphan"
    )
    
    # Relationship: one user -> many notifications
    notifications = relationship(
        "Notification",
        back_populates="user",
        cascade="all, delete-orphan"
    )


class Product(Base):
    __tablename__ = "products"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True, nullable=False)
    category = Column(String, nullable=True)
    price = Column(Float, nullable=True)
    stock = Column(Float, nullable=True)
    unit = Column(String, nullable=True, default="kg")
    description = Column(Text, nullable=True)
    image_url = Column(String, nullable=True)  # Product image URL
    quantity = Column(Float, nullable=False, default=0)
    predicted_price = Column(Float, nullable=False, default=0)
    farmer_id = Column(
        Integer,
        ForeignKey("users.id", ondelete="CASCADE"),
        nullable=False,
        index=True
    )
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    # Relationship: many products -> one farmer
    farmer = relationship("User", back_populates="products")

    # Relationship: one product -> many orders
    orders = relationship("Order", back_populates="product", cascade="all, delete-orphan")


class Order(Base):
    __tablename__ = "orders"

    id = Column(Integer, primary_key=True, index=True)
    product_id = Column(Integer, ForeignKey("products.id", ondelete="CASCADE"), nullable=False)
    buyer_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    quantity = Column(Float, nullable=False)
    total_price = Column(Float, nullable=False)
    status = Column(String, nullable=False, default="pending")  # pending / confirmed / delivered / cancelled
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    product = relationship("Product", back_populates="orders")
    buyer = relationship("User", back_populates="orders", foreign_keys=[buyer_id])


class Notification(Base):
    __tablename__ = "notifications"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    title = Column(String, nullable=False)
    message = Column(Text, nullable=False)
    type = Column(String, nullable=False)  # order, product, system, etc.
    read = Column(Boolean, nullable=False, default=False)
    link = Column(String, nullable=True)  # Optional link to related resource
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    user = relationship("User", back_populates="notifications")

# -------------------------OLDER--------------------------

# from sqlalchemy import Column, Integer, String, Float, ForeignKey, DateTime, Text,Boolean
# from sqlalchemy.orm import relationship
# from sqlalchemy.sql import func
# from api.database import Base


# class User(Base):
#     __tablename__ = "users"

#     id = Column(Integer, primary_key=True, index=True)
#     email = Column(String, unique=True, index=True, nullable=False)
#     password = Column(String, nullable=False)
#     role = Column(String, nullable=False, default="farmer")  # farmer / buyer / supplier
#     name = Column(String, nullable=True)          # FIX: added name
#     phone = Column(String, nullable=True)         # FIX: added phone
#     address = Column(Text, nullable=True)         # FIX: added address
#     created_at = Column(DateTime(timezone=True), server_default=func.now())

#     # Relationship: one user -> many products
#     products = relationship(
#         "Product",
#         back_populates="farmer",
#         cascade="all, delete-orphan"
#     )

#     # Relationship: one buyer -> many orders
#     orders = relationship(
#         "Order",
#         back_populates="buyer",
#         foreign_keys="Order.buyer_id",
#         cascade="all, delete-orphan"
#     )

#     #  Relationship: one user -> many notifications
#     notifications = relationship(
#         "Notification",
#         back_populates="user",
#         cascade="all, delete-orphan"
#     )


# class Product(Base):
#     __tablename__ = "products"

#     id = Column(Integer, primary_key=True, index=True)
#     name = Column(String, index=True, nullable=False)
#     category = Column(String, nullable=True)       # FIX: added category
#     price = Column(Float, nullable=True)           # FIX: manual price input
#     stock = Column(Float, nullable=True)           # FIX: stock quantity
#     unit = Column(String, nullable=True, default="kg")  # FIX: unit
#     description = Column(Text, nullable=True)      # FIX: description
#     quantity = Column(Float, nullable=False, default=0)
#     predicted_price = Column(Float, nullable=False, default=0)
#     farmer_id = Column(
#         Integer,
#         ForeignKey("users.id", ondelete="CASCADE"),
#         nullable=False,
#         index=True
#     )
#     created_at = Column(DateTime(timezone=True), server_default=func.now())

#     # Relationship: many products -> one farmer
#     farmer = relationship("User", back_populates="products")

#     # Relationship: one product -> many orders
#     orders = relationship("Order", back_populates="product", cascade="all, delete-orphan")


# class Order(Base):
#     __tablename__ = "orders"

#     id = Column(Integer, primary_key=True, index=True)
#     product_id = Column(Integer, ForeignKey("products.id", ondelete="CASCADE"), nullable=False)
#     buyer_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
#     quantity = Column(Float, nullable=False)
#     total_price = Column(Float, nullable=False)
#     status = Column(String, nullable=False, default="pending")  # pending / confirmed / delivered / cancelled
#     created_at = Column(DateTime(timezone=True), server_default=func.now())

#     product = relationship("Product", back_populates="orders")
#     buyer = relationship("User", back_populates="orders", foreign_keys=[buyer_id])

# class Notification(Base):
#     __tablename__ = "notifications"

#     id = Column(Integer, primary_key=True, index=True)
#     user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
#     title = Column(String, nullable=False)
#     message = Column(Text, nullable=False)
#     type = Column(String, nullable=False)  # order, product, system, etc.
#     read = Column(Boolean, nullable=False, default=False)
#     link = Column(String, nullable=True)  # Optional link to related resource
#     created_at = Column(DateTime(timezone=True), server_default=func.now())

#     user = relationship("User", back_populates="notifications")    
