import secrets
from datetime import datetime

from flask import Blueprint, g, jsonify, request

from app.models import Customer, Enquiry, GalleryImage, Order, OrderStatusHistory, Product, User
from app.security import hash_password, require_admin

admin_bp = Blueprint("admin", __name__)

ORDER_STATUSES = [
    "new_enquiry", "under_review", "quotation_prepared", "awaiting_customer_approval",
    "awaiting_deposit", "confirmed", "in_preparation", "ready", "completed", "cancelled_or_declined",
]


def serialize_customer(customer):
    return {"id": customer.id, "fullName": customer.full_name, "phone": customer.phone, "email": customer.email, "notes": customer.notes, "createdAt": customer.created_at.isoformat()}


def serialize_order(order):
    return {"id": order.id, "reference": order.reference, "status": order.status, "customerId": order.customer_id, "requiredDate": order.required_date.isoformat() if order.required_date else None, "fulfilmentType": order.fulfilment_type, "deliveryLocation": order.delivery_location, "productionNotes": order.production_notes, "createdAt": order.created_at.isoformat()}


def serialize_product(product):
    return {"id": product.id, "name": product.name, "slug": product.slug, "description": product.description, "pricingType": product.pricing_type, "price": product.price, "availabilityStatus": product.availability_status, "isFeatured": product.is_featured, "isArchived": product.is_archived}


def serialize_gallery_image(image):
    return {"id": image.id, "title": image.title, "imageUrl": image.image_url, "occasion": image.occasion, "theme": image.theme, "isFeatured": image.is_featured, "isArchived": image.is_archived}


def log_action(action, entity_type, entity_id, details=None):
    from app.models import AuditLog
    db.session.add(AuditLog(user_id=g.current_user.id, action=action, entity_type=entity_type, entity_id=entity_id, details=details, ip_address=request.remote_addr))


from app import db


@admin_bp.get("/admin/overview")
@require_admin
def overview():
    orders = Order.query.all()
    enquiries = Enquiry.query.all()
    return jsonify(
        {
            "totalOrders": len(orders),
            "activeOrders": len([order for order in orders if order.status not in ("completed", "cancelled_or_declined")]),
            "completedOrders": len([order for order in orders if order.status == "completed"]),
            "pendingEnquiries": len([enquiry for enquiry in enquiries if enquiry.status == "new"]),
            "upcomingOrders": [serialize_order(order) for order in orders if order.required_date and order.required_date >= datetime.utcnow().date()][:10],
        }
    )


@admin_bp.get("/admin/customers")
@require_admin
def list_customers():
    return jsonify([serialize_customer(customer) for customer in Customer.query.order_by(Customer.created_at.desc()).all()])


@admin_bp.post("/admin/customers")
@require_admin
def create_customer():
    data = request.get_json(silent=True) or {}
    if not data.get("fullName") or not data.get("phone"):
        return jsonify({"error": "Full name and phone are required"}), 400
    customer = Customer(full_name=data["fullName"], phone=data["phone"], email=data.get("email"), notes=data.get("notes"))
    db.session.add(customer)
    log_action("create_customer", "customer", None)
    db.session.commit()
    return jsonify(serialize_customer(customer)), 201


@admin_bp.get("/admin/orders")
@require_admin
def list_orders():
    return jsonify([serialize_order(order) for order in Order.query.order_by(Order.created_at.desc()).all()])


@admin_bp.post("/admin/orders")
@require_admin
def create_order():
    data = request.get_json(silent=True) or {}
    if not data.get("customerId"):
        return jsonify({"error": "Customer is required"}), 400
    order = Order(
        reference=f"VBD-O-{datetime.utcnow().year}-{secrets.token_hex(3).upper()}",
        customer_id=data["customerId"],
        enquiry_id=data.get("enquiryId"),
        status=data.get("status", "new_enquiry"),
        cake_specifications=data.get("cakeSpecifications"),
        production_notes=data.get("productionNotes"),
        required_date=datetime.strptime(data["requiredDate"], "%Y-%m-%d").date() if data.get("requiredDate") else None,
        fulfilment_type=data.get("fulfilmentType"),
        delivery_location=data.get("deliveryLocation"),
    )
    db.session.add(order)
    db.session.flush()
    db.session.add(OrderStatusHistory(order_id=order.id, new_status=order.status, changed_by_user_id=g.current_user.id))
    log_action("create_order", "order", order.id)
    db.session.commit()
    return jsonify(serialize_order(order)), 201


@admin_bp.patch("/admin/orders/<int:order_id>/status")
@require_admin
def update_order_status(order_id):
    data = request.get_json(silent=True) or {}
    status = data.get("status")
    if status not in ORDER_STATUSES:
        return jsonify({"error": "Invalid order status"}), 400
    order = Order.query.get_or_404(order_id)
    previous = order.status
    order.status = status
    db.session.add(OrderStatusHistory(order_id=order.id, previous_status=previous, new_status=status, changed_by_user_id=g.current_user.id, note=data.get("note")))
    log_action("update_order_status", "order", order.id, {"previous": previous, "new": status})
    db.session.commit()
    return jsonify(serialize_order(order))


@admin_bp.get("/admin/products")
@require_admin
def list_products():
    return jsonify([serialize_product(product) for product in Product.query.all()])


@admin_bp.post("/admin/products")
@require_admin
def create_product():
    data = request.get_json(silent=True) or {}
    if not data.get("name"):
        return jsonify({"error": "Product name is required"}), 400
    slug = data.get("slug") or data["name"].lower().replace(" ", "-")
    product = Product(
        name=data["name"], slug=slug, description=data.get("description"),
        pricing_type=data.get("pricingType", "quotation"), price=data.get("price"),
        sizes=data.get("sizes"), tiers=data.get("tiers"), flavours=data.get("flavours"),
        fillings=data.get("fillings"), customisation_options=data.get("customisationOptions"),
        serving_guidance=data.get("servingGuidance"), availability_status=data.get("availabilityStatus", "made_to_order"),
        is_featured=bool(data.get("isFeatured")),
    )
    db.session.add(product)
    log_action("create_product", "product", None)
    db.session.commit()
    return jsonify(serialize_product(product)), 201


@admin_bp.get("/admin/gallery")
@require_admin
def list_gallery():
    return jsonify([serialize_gallery_image(image) for image in GalleryImage.query.all()])


@admin_bp.post("/admin/gallery")
@require_admin
def create_gallery_image():
    data = request.get_json(silent=True) or {}
    if not data.get("imageUrl"):
        return jsonify({"error": "Image URL is required"}), 400
    image = GalleryImage(title=data.get("title"), image_url=data["imageUrl"], occasion=data.get("occasion"), theme=data.get("theme"), is_featured=bool(data.get("isFeatured")))
    db.session.add(image)
    log_action("create_gallery_image", "gallery_image", None)
    db.session.commit()
    return jsonify(serialize_gallery_image(image)), 201


@admin_bp.get("/admin/calendar")
@require_admin
def calendar():
    orders = Order.query.filter(Order.required_date.isnot(None)).all()
    enquiries = Enquiry.query.filter(Enquiry.required_date.isnot(None)).all()
    events = []
    for order in orders:
        events.append({"date": order.required_date.isoformat(), "type": "order", "title": f"{order.reference} — {order.status}"})
    for enquiry in enquiries:
        events.append({"date": enquiry.required_date.isoformat(), "type": "enquiry", "title": f"{enquiry.reference} — {enquiry.status}"})
    return jsonify(sorted(events, key=lambda item: item["date"]))
