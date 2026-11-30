import secrets
from datetime import datetime
from app import db
from app.models import Customer, Enquiry

def generate_reference():
    year = datetime.utcnow().year
    return f"VBD-E-{year}-{secrets.token_hex(3).upper()}"

def create_enquiry(data):
    customer = Customer.query.filter_by(phone=data["phone"]).first()
    if not customer:
        customer = Customer(full_name=data["fullName"], phone=data["phone"], email=data.get("email") or None)
        db.session.add(customer)
        db.session.flush()

    enquiry = Enquiry(
        reference=generate_reference(),
        customer_id=customer.id,
        full_name=data["fullName"],
        phone=data["phone"],
        email=data.get("email") or None,
        occasion=data.get("occasion") or None,
        cake_type=data.get("cakeType") or None,
        size=data.get("size") or None,
        number_of_tiers=int(data["tiers"]) if data.get("tiers") else None,
        flavour=data.get("flavour") or None,
        filling=data.get("filling") or None,
        theme=data.get("theme") or None,
        colours=data.get("colours") or None,
        design_description=data.get("designDescription") or None,
        inscription=data.get("inscription") or None,
        required_date=datetime.strptime(data["requiredDate"], "%Y-%m-%d").date() if data.get("requiredDate") else None,
        fulfilment_type=data.get("fulfilmentType") or None,
        delivery_location=data.get("deliveryLocation") or None,
        budget=data.get("budget") or None,
        special_requests=data.get("specialRequests") or None,
        status="new",
    )
    db.session.add(enquiry)
    db.session.commit()
    return enquiry
