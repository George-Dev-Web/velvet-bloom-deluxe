from flask import Flask
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from app.config import get_config

db = SQLAlchemy()

def create_app(config_name="development"):
    app = Flask(__name__)
    app.config.from_object(get_config(config_name))
    db.init_app(app)
    CORS(app, origins=app.config.get("CORS_ORIGINS", ["http://localhost:5173"]))

    from app.api.public import public_bp
    from app.api.enquiries import enquiries_bp
    from app.api.auth import auth_bp
    from app.api.admin import admin_bp

    app.register_blueprint(public_bp, url_prefix="/api")
    app.register_blueprint(enquiries_bp, url_prefix="/api")
    app.register_blueprint(auth_bp, url_prefix="/api")
    app.register_blueprint(admin_bp, url_prefix="/api")

    @app.errorhandler(404)
    def not_found(_error):
        return {"error": "Resource not found"}, 404

    @app.errorhandler(500)
    def server_error(_error):
        return {"error": "Internal server error"}, 500

    return app
