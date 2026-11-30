from functools import wraps
from flask import current_app, g, jsonify, request
from itsdangerous import BadSignature, SignatureExpired, URLSafeTimedSerializer
from werkzeug.security import check_password_hash, generate_password_hash

from app.models import User


def hash_password(password):
    return generate_password_hash(password)


def verify_password(password, password_hash):
    return check_password_hash(password_hash, password)


def create_token(user):
    serializer = URLSafeTimedSerializer(current_app.config["SECRET_KEY"])
    return serializer.dumps({"user_id": user.id, "role": user.role})


def decode_token(token):
    serializer = URLSafeTimedSerializer(current_app.config["SECRET_KEY"])
    return serializer.loads(token, max_age=60 * 60 * 12)


def require_admin(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        header = request.headers.get("Authorization", "")
        token = header.replace("Bearer ", "") if header.startswith("Bearer ") else None
        if not token:
            return jsonify({"error": "Authentication required"}), 401
        try:
            payload = decode_token(token)
        except (BadSignature, SignatureExpired):
            return jsonify({"error": "Invalid or expired session"}), 401

        user = User.query.filter_by(id=payload["user_id"], is_active=True).first()
        if not user or user.role not in ("owner", "admin", "staff"):
            return jsonify({"error": "Access denied"}), 403

        g.current_user = user
        return fn(*args, **kwargs)

    return wrapper
