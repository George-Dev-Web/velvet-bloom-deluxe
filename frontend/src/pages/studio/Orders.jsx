import { useEffect, useState } from "react";
import { apiGet, apiPatch, apiPost } from "../../lib/auth.js";

const statuses = ["new_enquiry", "under_review", "quotation_prepared", "awaiting_customer_approval", "awaiting_deposit", "confirmed", "in_preparation", "ready", "completed", "cancelled_or_declined"];

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState({ customerId: "", requiredDate: "", fulfilmentType: "collection", deliveryLocation: "", productionNotes: "" });

  async function load() {
    setOrders(await apiGet("/admin/orders"));
    setCustomers(await apiGet("/admin/customers"));
  }

  useEffect(() => { load(); }, []);

  async function create(event) {
    event.preventDefault();
    await apiPost("/admin/orders", form);
    load();
  }

  async function changeStatus(order, status) {
    await apiPatch(`/admin/orders/${order.id}/status`, { status });
    load();
  }

  return (
    <div>
      <h1>Orders</h1>
      <form className="studio-form" onSubmit={create}>
        <select value={form.customerId} onChange={(e) => setForm({ ...form, customerId: e.target.value })} required>
          <option value="">Select customer</option>
          {customers.map((customer) => <option key={customer.id} value={customer.id}>{customer.fullName}</option>)}
        </select>
        <input type="date" value={form.requiredDate} onChange={(e) => setForm({ ...form, requiredDate: e.target.value })} />
        <select value={form.fulfilmentType} onChange={(e) => setForm({ ...form, fulfilmentType: e.target.value })}>
          <option value="collection">Collection</option>
          <option value="delivery">Delivery</option>
        </select>
        <input placeholder="Delivery location" value={form.deliveryLocation} onChange={(e) => setForm({ ...form, deliveryLocation: e.target.value })} />
        <textarea placeholder="Production notes" value={form.productionNotes} onChange={(e) => setForm({ ...form, productionNotes: e.target.value })} />
        <button className="btn">Create Order</button>
      </form>
      <table className="studio-table">
        <thead><tr><th>Reference</th><th>Status</th><th>Required Date</th><th>Change Status</th></tr></thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td>{order.reference}</td>
              <td>{order.status}</td>
              <td>{order.requiredDate || "—"}</td>
              <td>
                <select value={order.status} onChange={(e) => changeStatus(order, e.target.value)}>
                  {statuses.map((status) => <option key={status} value={status}>{status}</option>)}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
