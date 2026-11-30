import { Link } from "react-router-dom";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="container hero__inner">
          <img
            className="hero__logo"
            src="/brand/vb-logo.svg"
            alt="Velvet Bloom Deluxe"
          />
          <p className="hero__eyebrow">Luxury Custom Cakes</p>
          <h1>Made with artistry. Created for your moments.</h1>
          <p className="hero__text">
            Velvet Bloom Deluxe creates refined, handcrafted celebration cakes
            designed around your occasion, story, and personal style.
          </p>
          <div className="hero__actions">
            <Link className="btn" to="/enquire">
              Request a Custom Cake
            </Link>
            <Link className="btn btn-ghost" to="/collections">
              Explore Collections
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Featured Collections</h2>
          <p>
            Placeholder collection cards will be connected to the Collections
            and Product Catalogue modules.
          </p>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <h2>Signature Cake Gallery</h2>
          <p>
            Editorial image placeholders will be replaced with your supplied
            cake photography.
          </p>
        </div>
      </section>
    </main>
  );
}
