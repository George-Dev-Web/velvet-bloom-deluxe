import { useState } from "react";
import { apiPost } from "../lib/api.js";

const initialForm = { fullName: "", phone: "", email: "", occasion: "", cakeType: "", size: "", tiers: "", flavour: "", filling: "", theme: "", colours: "", designDescription: "", inscription: "", requiredDate: "", fulfilmentType: "collection", deliveryLocation: "", budget: "", specialRequests: "" };

export default function CustomEnquiry() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState(null);

  function update(key, value) { setForm((current) => ({ ...current, [key]: value })); }

  async function submit(event) {
    event.preventDefault();
    setStatus("submitting");
    try {
      const response = await apiPost("/enquiries", form);
      setStatus(`Enquiry submitted. Reference: ${response.reference}`);
      setForm(initialForm);
    } catch {
      setStatus("Unable to submit enquiry. Please try again.");
    }
  }

  return (
    <main className="page">
      <div className="container form-page">
        <h1>Custom Order Enquiry</h1>
        <p className="lead">Submit your cake idea for review. An enquiry does not automatically confirm an order.</p>
        <form onSubmit={submit} className="form">
          <h3>Customer Details</h3>
          <input required placeholder="Full name" value={form.fullName} onChange={(e) => update("fullName", e.target.value)} />
          <input required placeholder="Phone number" value={form.phone} onChange={(e) => update("phone", e.target.value)} />
          <input type="email" placeholder="Email address (optional)" value={form.email} onChange={(e) => update("email", e.target.value)} />
          <h3>Cake Details</h3>
          <input placeholder="Occasion" value={form.occasion} onChange={(e) => update("occasion", e.target.value)} />
          <input placeholder="Cake type" value={form.cakeType} onChange={(e) => update("cakeType", e.target.value)} />
          <input placeholder="Size" value={form.size} onChange={(e) => update("size", e.target.value)} />
          <input type="number" min="1" placeholder="Number of tiers" value={form.tiers} onChange={(e) => update("tiers", e.target.value)} />
          <input placeholder="Flavour" value={form.flavour} onChange={(e) => update("flavour", e.target.value)} />
          <input placeholder="Filling" value={form.filling} onChange={(e) => update("filling", e.target.value)} />
          <input placeholder="Theme" value={form.theme} onChange={(e) => update("theme", e.target.value)} />
          <input placeholder="Colours" value={form.colours} onChange={(e) => update("colours", e.target.value)} />
          <textarea placeholder="Design description" value={form.designDescription} onChange={(e) => update("designDescription", e.target.value)} />
          <input placeholder="Inscription" value={form.inscription} onChange={(e) => update("inscription", e.target.value)} />
          <h3>Fulfilment</h3>
          <input type="date" value={form.requiredDate} onChange={(e) => update("requiredDate", e.target.value)} />
          <select value={form.fulfilmentType} onChange={(e) => update("fulfilmentType", e.target.value)}>
            <option value="collection">Collection</option>
            <option value="delivery">Delivery</option>
          </select>
          <input placeholder="Delivery location (if applicable)" value={form.deliveryLocation} onChange={(e) => update("deliveryLocation", e.target.value)} />
          <h3>Additional Information</h3>
          <input type="number" placeholder="Optional budget (KES)" value={form.budget} onChange={(e) => update("budget", e.target.value)} />
          <textarea placeholder="Special requests and notes" value={form.specialRequests} onChange={(e) => update("specialRequests", e.target.value)} />
          <button className="btn" type="submit" disabled={status === "submitting"}>{status === "submitting" ? "Submitting..." : "Submit Enquiry"}</button>
          {status && <p className="form-status">{status}</p>}
        </form>
      </div>
    </main>
  );
}
