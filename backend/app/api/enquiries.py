from flask import Blueprint, jsonify, request
from app.services.enquiry_service import create_enquiry

enquiries_bp = Blueprint("enquiries", __name__)

@enquiries_bp.post("/enquiries")
def submit_enquiry():
    data = request.get_json(silent=True) or {}
    required = ["fullName", "phone"]
    missing = [field for field in required if not data.get(field)]
    if missing:
        return jsonify({"error": f"Missing required fields: {', '.join(missing)}"}), 400
    enquiry = create_enquiry(data)
    return jsonify({"reference": enquiry.reference, "status": enquiry.status}), 201
