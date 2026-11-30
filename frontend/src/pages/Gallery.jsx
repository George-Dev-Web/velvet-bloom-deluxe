import { useState } from "react";
import { Link } from "react-router-dom";
import { galleryImages } from "../data/siteContent.js";

export default function Gallery() {
  const [query, setQuery] = useState("");
  const [occasion, setOccasion] = useState("All");
  const occasions = ["All", ...new Set(galleryImages.map((item) => item.occasion))];
  const filtered = galleryImages.filter((item) => {
    const matchesOccasion = occasion === "All" || item.occasion === occasion;
    const matchesQuery = `${item.title} ${item.theme}`.toLowerCase().includes(query.toLowerCase());
    return matchesOccasion && matchesQuery;
  });

  return (
    <main className="page">
      <div className="container">
        <h1>Cake Gallery</h1>
        <p className="lead">Browse past and signature creations for inspiration.</p>
        <div className="filters">
          <input placeholder="Search by theme or occasion" value={query} onChange={(event) => setQuery(event.target.value)} />
          <select value={occasion} onChange={(event) => setOccasion(event.target.value)}>
            {occasions.map((item) => <option key={item}>{item}</option>)}
          </select>
        </div>
        <div className="gallery-grid">
          {filtered.map((image) => (
            <div className="gallery-item" key={image.id}>
              <div className="gallery-item__image" />
              <h3>{image.title}</h3>
              <p>{image.occasion} • {image.theme}</p>
              <Link className="btn btn-ghost" to="/enquire">Request Something Similar</Link>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
