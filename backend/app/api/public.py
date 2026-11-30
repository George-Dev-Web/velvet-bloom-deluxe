from flask import Blueprint, jsonify

public_bp = Blueprint("public", __name__)


@public_bp.get("/health")
def health():
    return jsonify({"status": "ok", "service": "Velvet Bloom Deluxe API"})


@public_bp.get("/brand")
def brand():
    return jsonify(
        {
            "name": "Velvet Bloom Deluxe",
            "tagline": "Made with artistry. Created for your moments.",
            "currency": "KES",
            "palette": {
                "deepOxblood": "#26070C",
                "richBurgundy": "#47121C",
                "antiqueRose": "#754738",
                "roseGold": "#C39777",
                "champagne": "#E2C7AA",
                "warmPorcelain": "#F2E9DF",
            },
        }
    )
