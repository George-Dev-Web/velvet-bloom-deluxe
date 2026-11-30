import { useEffect, useState } from "react";
import { apiGet, apiPost } from "../../lib/auth.js";

export default function GalleryManager() {
  const [images, setImages] = useState([]);
  const [form, setForm] = useState({ title: "", imageUrl: "", occasion: "", theme: "", isFeatured: false });

  async function load() { setImages(await apiGet("/admin/gallery")); }
  useEffect(() => { load(); }, []);

  async function submit(event) {
    event.preventDefault();
    await apiPost("/admin/gallery", form);
    setForm({ title: "", imageUrl: "", occasion: "", theme: "", isFeatured: false });
    load();
  }

  return (
    <div>
      <h1>Gallery Manager</h1>
      <form className="studio-form" onSubmit={submit}>
        <input placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <input placeholder="Image URL" value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} required />
        <input placeholder="Occasion" value={form.occasion} onChange={(e) => setForm({ ...form, occasion: e.target.value })} />
        <input placeholder="Theme" value={form.theme} onChange={(e) => setForm({ ...form, theme: e.target.value })} />
        <label><input type="checkbox" checked={form.isFeatured} onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })} /> Feature image</label>
        <button className="btn">Add Gallery Image</button>
      </form>
      <div className="studio-gallery">
        {images.map((image) => (
          <div key={image.id} className="studio-gallery__item">
            <img src={image.imageUrl} alt={image.title || "Gallery image"} />
            <p>{image.title || "Untitled"}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
