from datetime import datetime
from flask_sqlalchemy import SQLAlchemy
from app import db

class User(db.Model):
    __tablename__ = "users"
    id = db.Column(db.BigInteger, primary_key=True)
    email = db.Column(db.String(255), nullable=False, unique=True)
    password_hash = db.Column(db.String(255), nullable=False)
    full_name = db.Column(db.String(255), nullable=False)
    role = db.Column(db.String(20), default="staff")
    is_active = db.Column(db.Boolean, default=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

class Customer(db.Model):
    __tablename__ = "customers"
    id = db.Column(db.BigInteger, primary_key=True)
    user_id = db.Column(db.BigInteger, db.ForeignKey("users.id"))
    full_name = db.Column(db.String(255), nullable=False)
    phone = db.Column(db.String(32), nullable=False)
    email = db.Column(db.String(255))
    notes = db.Column(db.Text)
    design_preferences = db.Column(db.JSON)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    user = db.relationship("User", backref="customers")

class ProductCategory(db.Model):
    __tablename__ = "product_categories"
    id = db.Column(db.BigInteger, primary_key=True)
    name = db.Column(db.String(120), nullable=False, unique=True)
    slug = db.Column(db.String(140), nullable=False, unique=True)
    description = db.Column(db.Text)
    is_active = db.Column(db.Boolean, default=True)

class Collection(db.Model):
    __tablename__ = "collections"
    id = db.Column(db.BigInteger, primary_key=True)
    category_id = db.Column(db.BigInteger, db.ForeignKey("product_categories.id"), nullable=False)
    name = db.Column(db.String(160), nullable=False)
    slug = db.Column(db.String(180), nullable=False, unique=True)
    description = db.Column(db.Text)
    hero_image_url = db.Column(db.String(500))
    is_featured = db.Column(db.Boolean, default=False)
    is_active = db.Column(db.Boolean, default=True)
    sort_order = db.Column(db.Integer, default=0)
    category = db.relationship("ProductCategory", backref="collections")

class Product(db.Model):
    __tablename__ = "products"
    id = db.Column(db.BigInteger, primary_key=True)
    collection_id = db.Column(db.BigInteger, db.ForeignKey("collections.id"))
    name = db.Column(db.String(200), nullable=False)
    slug = db.Column(db.String(220), nullable=False, unique=True)
    description = db.Column(db.Text)
    pricing_type = db.Column(db.String(20), default="quotation")
    price = db.Column(db.Numeric(12, 2))
    currency = db.Column(db.String(3), default="KES")
    sizes = db.Column(db.JSON)
    tiers = db.Column(db.JSON)
    flavours = db.Column(db.JSON)
    fillings = db.Column(db.JSON)
    customisation_options = db.Column(db.JSON)
    serving_guidance = db.Column(db.Text)
    availability_status = db.Column(db.String(30), default="made_to_order")
    is_featured = db.Column(db.Boolean, default=False)
    is_archived = db.Column(db.Boolean, default=False)
    collection = db.relationship("Collection", backref="products")

class GalleryImage(db.Model):
    __tablename__ = "gallery_images"
    id = db.Column(db.BigInteger, primary_key=True)
    title = db.Column(db.String(200))
    image_url = db.Column(db.String(500), nullable=False)
    occasion = db.Column(db.String(120))
    theme = db.Column(db.String(120))
    collection_id = db.Column(db.BigInteger, db.ForeignKey("collections.id"))
    is_featured = db.Column(db.Boolean, default=False)
    is_archived = db.Column(db.Boolean, default=False)
    sort_order = db.Column(db.Integer, default=0)
    collection = db.relationship("Collection", backref="gallery_images")

class Enquiry(db.Model):
    __tablename__ = "enquiries"
    id = db.Column(db.BigInteger, primary_key=True)
    reference = db.Column(db.String(32), nullable=False, unique=True)
    customer_id = db.Column(db.BigInteger, db.ForeignKey("customers.id"))
    full_name = db.Column(db.String(255), nullable=False)
    phone = db.Column(db.String(32), nullable=False)
    email = db.Column(db.String(255))
    occasion = db.Column(db.String(160))
    cake_type = db.Column(db.String(160))
    size = db.Column(db.String(120))
    number_of_tiers = db.Column(db.Integer)
    flavour = db.Column(db.String(160))
    filling = db.Column(db.String(160))
    theme = db.Column(db.String(200))
    colours = db.Column(db.String(255))
    design_description = db.Column(db.Text)
    inscription = db.Column(db.String(500))
    required_date = db.Column(db.Date)
    fulfilment_type = db.Column(db.String(20))
    delivery_location = db.Column(db.String(255))
    budget = db.Column(db.Numeric(12, 2))
    special_requests = db.Column(db.Text)
    status = db.Column(db.String(30), default="new")
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    customer = db.relationship("Customer", backref="enquiries")

class Order(db.Model):
    __tablename__ = "orders"
    id = db.Column(db.BigInteger, primary_key=True)
    reference = db.Column(db.String(32), nullable=False, unique=True)
    customer_id = db.Column(db.BigInteger, db.ForeignKey("customers.id"), nullable=False)
    enquiry_id = db.Column(db.BigInteger, db.ForeignKey("enquiries.id"))
    status = db.Column(db.String(50), default="new_enquiry")
    cake_specifications = db.Column(db.JSON)
    production_notes = db.Column(db.Text)
    required_date = db.Column(db.Date)
    fulfilment_type = db.Column(db.String(20))
    delivery_location = db.Column(db.String(255))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    customer = db.relationship("Customer", backref="orders")
    enquiry = db.relationship("Enquiry", backref="orders")

class OrderStatusHistory(db.Model):
    __tablename__ = "order_status_history"
    id = db.Column(db.BigInteger, primary_key=True)
    order_id = db.Column(db.BigInteger, db.ForeignKey("orders.id"), nullable=False)
    previous_status = db.Column(db.String(64))
    new_status = db.Column(db.String(64), nullable=False)
    changed_by_user_id = db.Column(db.BigInteger, db.ForeignKey("users.id"))
    note = db.Column(db.Text)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    order = db.relationship("Order", backref="status_history")

class AuditLog(db.Model):
    __tablename__ = "audit_logs"
    id = db.Column(db.BigInteger, primary_key=True)
    user_id = db.Column(db.BigInteger, db.ForeignKey("users.id"))
    action = db.Column(db.String(120), nullable=False)
    entity_type = db.Column(db.String(80), nullable=False)
    entity_id = db.Column(db.BigInteger)
    details = db.Column(db.JSON)
    ip_address = db.Column(db.String(45))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

class Notification(db.Model):
    __tablename__ = "notifications"
    id = db.Column(db.BigInteger, primary_key=True)
    user_id = db.Column(db.BigInteger, db.ForeignKey("users.id"))
    type = db.Column(db.String(80), nullable=False)
    title = db.Column(db.String(200), nullable=False)
    message = db.Column(db.Text, nullable=False)
    is_read = db.Column(db.Boolean, default=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
