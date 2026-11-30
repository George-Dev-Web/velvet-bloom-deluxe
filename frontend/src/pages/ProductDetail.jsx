import { Link, useParams } from "react-router-dom";
import { products } from "../data/siteContent.js";

export default function ProductDetail() {
  const { slug } = useParams();
  const product = products.find((item) => item.slug === slug);
  if (!product) return <main className="page"><div className="container"><h1>Product not found</h1></div></main>;

  return (
    <main className="page">
      <div className="container product">
        <Link to="/catalogue" className="back-link">← Back to Catalogue</Link>
        <div className="product__layout">
          <div className="product__image" />
          <div>
            <h1>{product.name}</h1>
            <p className="lead">{product.description}</p>
            <p className="price">{product.pricingType === "quotation" ? "Price on quotation" : product.pricingType === "starting_from" ? `Starting from KES ${product.price.toLocaleString()}` : `KES ${product.price.toLocaleString()}`}</p>
            <h3>Sizes</h3><p>{product.sizes.join(", ")}</p>
            <h3>Tiers</h3><p>{product.tiers.join(", ")}</p>
            <h3>Flavours</h3><p>{product.flavours.join(", ")}</p>
            <h3>Fillings</h3><p>{product.fillings.join(", ")}</p>
            <Link className="btn" to="/enquire">Enquire About This Cake</Link>
          </div>
        </div>
      </div>
    </main>
  );
}
