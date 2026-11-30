from flask import Blueprint, jsonify, request

from app.models import User
from app.security import create_token, verify_password

auth_bp = Blueprint("auth", __name__)


@auth_bp.post("/auth/login")
def login():
    data = request.get_json(silent=True) or {}
    email = (data.get("email") or "").strip().lower()
    password = data.get("password") or ""

    user = User.query.filter_by(email=email, is_active=True).first()
    if not user or not verify_password(password, user.password_hash):
        return jsonify({"error": "Invalid email or password"}), 401

    return jsonify(
        {
            "token": create_token(user),
            "user": {"id": user.id, "email": user.email, "fullName": user.full_name, "role": user.role},
        }
    )
