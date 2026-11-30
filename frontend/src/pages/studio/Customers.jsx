import { useEffect, useState } from "react";
import { apiGet, apiPost } from "../../lib/auth.js";

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState({ fullName: "", phone: "", email: "", notes: "" });

  async function load() {
    setCustomers(await apiGet("/admin/customers"));
  }

  useEffect(() => { load(); }, []);

  async function submit(event) {
    event.preventDefault();
    await apiPost("/admin/customers", form);
    setForm({ fullName: "", phone: "", email: "", notes: "" });
    load();
  }

  return (
    <div>
      <h1>Customers</h1>
      <form className="studio-form" onSubmit={submit}>
        <input placeholder="Full name" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} required />
        <input placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
        <input placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <textarea placeholder="Notes" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
        <button className="btn">Add Customer</button>
      </form>
      <table className="studio-table">
        <thead><tr><th>Name</th><th>Phone</th><th>Email</th></tr></thead>
        <tbody>
          {customers.map((customer) => (
            <tr key={customer.id}><td>{customer.fullName}</td><td>{customer.phone}</td><td>{customer.email || "—"}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
