import { Link, useParams } from "react-router-dom";
import { collections, products } from "../data/siteContent.js";

export default function CollectionDetail() {
  const { slug } = useParams();
  const collection = collections.find((item) => item.slug === slug);
  const collectionProducts = products.filter((item) => item.collection === slug);

  if (!collection) return <main className="page"><div className="container"><h1>Collection not found</h1></div></main>;

  return (
    <main className="page">
      <div className="container">
        <Link to="/collections" className="back-link">← All Collections</Link>
        <h1>{collection.name}</h1>
        <p className="lead">{collection.description}</p>
        <div className="card-grid">
          {collectionProducts.length === 0 && <p>Creations in this collection will appear here.</p>}
          {collectionProducts.map((product) => (
            <Link className="card" key={product.slug} to={`/catalogue/${product.slug}`}>
              <div className="card__image" />
              <h3>{product.name}</h3>
              <p>{product.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
