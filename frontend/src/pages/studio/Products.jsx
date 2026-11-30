import { useEffect, useState } from "react";
import { apiGet, apiPost } from "../../lib/auth.js";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: "", description: "", pricingType: "quotation", price: "", availabilityStatus: "made_to_order", isFeatured: false });

  async function load() { setProducts(await apiGet("/admin/products")); }
  useEffect(() => { load(); }, []);

  async function submit(event) {
    event.preventDefault();
    await apiPost("/admin/products", { ...form, price: form.price || null });
    setForm({ name: "", description: "", pricingType: "quotation", price: "", availabilityStatus: "made_to_order", isFeatured: false });
    load();
  }

  return (
    <div>
      <h1>Products & Collections</h1>
      <form className="studio-form" onSubmit={submit}>
        <input placeholder="Product name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <select value={form.pricingType} onChange={(e) => setForm({ ...form, pricingType: e.target.value })}>
          <option value="fixed">Fixed price</option>
          <option value="starting_from">Starting from</option>
          <option value="quotation">Quotation</option>
        </select>
        <input type="number" placeholder="Price (KES)" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
        <select value={form.availabilityStatus} onChange={(e) => setForm({ ...form, availabilityStatus: e.target.value })}>
          <option value="available">Available</option>
          <option value="made_to_order">Made to order</option>
          <option value="unavailable">Unavailable</option>
        </select>
        <label><input type="checkbox" checked={form.isFeatured} onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })} /> Feature product</label>
        <button className="btn">Add Product</button>
      </form>
      <table className="studio-table">
        <thead><tr><th>Name</th><th>Pricing</th><th>Availability</th><th>Featured</th></tr></thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}><td>{product.name}</td><td>{product.pricingType}</td><td>{product.availabilityStatus}</td><td>{product.isFeatured ? "Yes" : "No"}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
