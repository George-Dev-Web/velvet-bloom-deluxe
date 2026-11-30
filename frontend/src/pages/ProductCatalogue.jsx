import { Link } from "react-router-dom";
import { products } from "../data/siteContent.js";

export default function ProductCatalogue() {
  return (
    <main className="page">
      <div className="container">
        <h1>Product Catalogue</h1>
        <p className="lead">Browse available cake styles, sizes, flavours, and customisation options.</p>
        <div className="card-grid">
          {products.map((product) => (
            <Link className="card" key={product.slug} to={`/catalogue/${product.slug}`}>
              <div className="card__image" />
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <p className="price">{product.pricingType === "quotation" ? "Price on quotation" : `From KES ${product.price.toLocaleString()}`}</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
