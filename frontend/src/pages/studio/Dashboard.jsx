import { useEffect, useState } from "react";
import { apiGet } from "../../lib/auth.js";

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    apiGet("/admin/overview").then(setData).catch(() => setError("Unable to load dashboard."));
  }, []);

  if (error) return <p className="studio-error">{error}</p>;
  if (!data) return <p>Loading dashboard...</p>;

  return (
    <div>
      <h1>Overview</h1>
      <div className="stat-grid">
        <div className="stat"><span>Total Orders</span><strong>{data.totalOrders}</strong></div>
        <div className="stat"><span>Active Orders</span><strong>{data.activeOrders}</strong></div>
        <div className="stat"><span>Completed Orders</span><strong>{data.completedOrders}</strong></div>
        <div className="stat"><span>Pending Enquiries</span><strong>{data.pendingEnquiries}</strong></div>
      </div>
      <h2>Upcoming Orders</h2>
      <table className="studio-table">
        <thead><tr><th>Reference</th><th>Status</th><th>Required Date</th></tr></thead>
        <tbody>
          {data.upcomingOrders.map((order) => (
            <tr key={order.id}><td>{order.reference}</td><td>{order.status}</td><td>{order.requiredDate || "—"}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
