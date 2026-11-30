import { Link } from "react-router-dom";
import { collections } from "../data/siteContent.js";

export default function Collections() {
  return (
    <main className="page">
      <div className="container">
        <h1>Collections</h1>
        <p className="lead">Explore curated cake collections for every kind of celebration.</p>
        <div className="card-grid">
          {collections.map((item) => (
            <Link className="card" key={item.slug} to={`/collections/${item.slug}`}>
              <div className="card__image" />
              <h3>{item.name}</h3>
              <p>{item.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
