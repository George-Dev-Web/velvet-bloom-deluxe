import { Link, NavLink } from "react-router-dom";
import "./Layout.css";

const links = [
  { to: "/", label: "Home" },
  { to: "/our-story", label: "Our Story" },
  { to: "/collections", label: "Collections" },
  { to: "/gallery", label: "Gallery" },
  { to: "/catalogue", label: "Catalogue" },
  { to: "/contact", label: "Contact" },
];

export default function Layout({ children }) {
  return (
    <div className="site">
      <header className="header">
        <div className="container header__inner">
          <Link to="/" className="header__brand">
            <img src="/brand/vb-logo.svg" alt="Velvet Bloom Deluxe" />
            <span>VELVET BLOOM <em>DELUXE</em></span>
          </Link>
          <nav className="nav">
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} className={({ isActive }) => isActive ? "nav__link nav__link--active" : "nav__link"}>
                {link.label}
              </NavLink>
            ))}
          </nav>
          <Link to="/enquire" className="btn header__cta">Custom Order</Link>
        </div>
      </header>
      <main className="main">{children}</main>
      <footer className="footer">
        <div className="container footer__inner">
          <div>
            <h3>Velvet Bloom Deluxe</h3>
            <p>Made with artistry. Created for your moments.</p>
          </div>
          <div>
            <h4>Contact</h4>
            <p>WhatsApp: +254 XXX XXX XXX</p>
            <p>Instagram: @velvetbloomdeluxe</p>
            <p>Email: hello@velvetbloomdeluxe.com</p>
          </div>
          <div>
            <h4>Information</h4>
            <Link to="/policies">Policies</Link>
            <Link to="/enquire">Custom Order Enquiry</Link>
          </div>
        </div>
        <p className="footer__copy">© {new Date().getFullYear()} Velvet Bloom Deluxe. All rights reserved.</p>
      </footer>
    </div>
  );
}
