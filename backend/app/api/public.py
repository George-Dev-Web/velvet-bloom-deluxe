from flask import Blueprint, jsonify
from app.models import Collection, GalleryImage, Product

public_bp = Blueprint("public", __name__)

def serialize_collection(collection):
    return {"id": collection.id, "name": collection.name, "slug": collection.slug, "description": collection.description, "heroImageUrl": collection.hero_image_url, "isFeatured": collection.is_featured}

def serialize_product(product):
    return {"id": product.id, "name": product.name, "slug": product.slug, "description": product.description, "pricingType": product.pricing_type, "price": product.price, "currency": product.currency, "sizes": product.sizes, "tiers": product.tiers, "flavours": product.flavours, "fillings": product.fillings, "customisationOptions": product.customisation_options, "servingGuidance": product.serving_guidance, "availabilityStatus": product.availability_status, "isFeatured": product.is_featured}

def serialize_gallery_image(image):
    return {"id": image.id, "title": image.title, "imageUrl": image.image_url, "occasion": image.occasion, "theme": image.theme, "isFeatured": image.is_featured}

@public_bp.get("/health")
def health():
    return jsonify({"status": "ok", "service": "Velvet Bloom Deluxe API"})

@public_bp.get("/brand")
def brand():
    return jsonify({"name": "Velvet Bloom Deluxe", "tagline": "Made with artistry. Created for your moments.", "currency": "KES"})

@public_bp.get("/collections")
def list_collections():
    collections = Collection.query.filter_by(is_active=True).order_by(Collection.sort_order).all()
    return jsonify([serialize_collection(item) for item in collections])

@public_bp.get("/collections/<slug>")
def get_collection(slug):
    collection = Collection.query.filter_by(slug=slug, is_active=True).first_or_404()
    products = Product.query.filter_by(collection_id=collection.id, is_archived=False).all()
    return jsonify({**serialize_collection(collection), "products": [serialize_product(product) for product in products]})

@public_bp.get("/gallery")
def list_gallery():
    images = GalleryImage.query.filter_by(is_archived=False).order_by(GalleryImage.sort_order).all()
    return jsonify([serialize_gallery_image(image) for image in images])

@public_bp.get("/products")
def list_products():
    products = Product.query.filter_by(is_archived=False).all()
    return jsonify([serialize_product(product) for product in products])

@public_bp.get("/products/<slug>")
def get_product(slug):
    product = Product.query.filter_by(slug=slug, is_archived=False).first_or_404()
    return jsonify(serialize_product(product))
