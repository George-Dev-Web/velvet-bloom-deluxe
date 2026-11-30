import { useEffect, useState } from "react";
import { apiGet } from "../../lib/auth.js";

export default function Calendar() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    apiGet("/admin/calendar").then(setEvents).catch(() => setEvents([]));
  }, []);

  return (
    <div>
      <h1>Calendar</h1>
      <p className="studio-muted">Upcoming enquiries and orders by required date.</p>
      <table className="studio-table">
        <thead><tr><th>Date</th><th>Type</th><th>Details</th></tr></thead>
        <tbody>
          {events.map((event, index) => (
            <tr key={index}><td>{event.date}</td><td>{event.type}</td><td>{event.title}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
