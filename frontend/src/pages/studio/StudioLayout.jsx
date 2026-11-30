import { Link, NavLink, useNavigate } from "react-router-dom";
import { clearToken } from "../../lib/auth.js";

const links = [
  { to: "/studio", label: "Overview" },
  { to: "/studio/orders", label: "Orders" },
  { to: "/studio/customers", label: "Customers" },
  { to: "/studio/products", label: "Products" },
  { to: "/studio/gallery", label: "Gallery" },
  { to: "/studio/calendar", label: "Calendar" },
];

export default function StudioLayout({ children }) {
  const navigate = useNavigate();

  function logout() {
    clearToken();
    navigate("/studio/login");
  }

  return (
    <div className="studio">
      <aside className="studio__sidebar">
        <img src="/brand/vb-logo.svg" alt="Velvet Bloom Studio" />
        <h2>VELVET BLOOM STUDIO</h2>
        <nav>
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} className={({ isActive }) => isActive ? "studio__link studio__link--active" : "studio__link"}>
              {link.label}
            </NavLink>
          ))}
        </nav>
        <button className="studio__logout" onClick={logout}>Sign Out</button>
      </aside>
      <main className="studio__main">{children}</main>
    </div>
  );
}
