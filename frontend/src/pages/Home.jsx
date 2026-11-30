import { Link } from "react-router-dom";
import { collections, galleryImages } from "../data/siteContent.js";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="container hero__inner">
          <img className="hero__logo" src="/brand/vb-logo.svg" alt="Velvet Bloom Deluxe" />
          <p className="hero__eyebrow">Luxury Custom Cakes</p>
          <h1>Made with artistry. Created for your moments.</h1>
          <p className="hero__text">Velvet Bloom Deluxe creates refined, handcrafted celebration cakes designed around your occasion, story, and personal style.</p>
          <div className="hero__actions">
            <Link className="btn" to="/enquire">Request a Custom Cake</Link>
            <Link className="btn btn-ghost" to="/collections">Explore Collections</Link>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <h2>Featured Collections</h2>
          <div className="card-grid">
            {collections.slice(0, 4).map((item) => (
              <Link className="card" key={item.slug} to={`/collections/${item.slug}`}>
                <div className="card__image" />
                <h3>{item.name}</h3>
                <p>{item.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section section--alt">
        <div className="container">
          <h2>Signature Cake Gallery</h2>
          <div className="gallery-grid">
            {galleryImages.slice(0, 6).map((image) => (
              <div className="gallery-item" key={image.id}>
                <div className="gallery-item__image" />
                <p>{image.title}</p>
              </div>
            ))}
          </div>
          <Link className="btn" to="/gallery">View Full Gallery</Link>
        </div>
      </section>
      <section className="section">
        <div className="container cta">
          <h2>Begin Your Custom Cake Enquiry</h2>
          <p>Share your occasion, design ideas, and preferred date. Our team will review your request and prepare a quotation where applicable.</p>
          <Link className="btn" to="/enquire">Start Enquiry</Link>
        </div>
      </section>
    </main>
  );
}
