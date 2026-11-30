import { contact } from "../data/siteContent.js";

export default function Contact() {
  return (
    <main className="page">
      <div className="container">
        <h1>Contact</h1>
        <p className="lead">We would love to hear about your celebration.</p>
        <div className="contact-grid">
          <div>
            <h3>WhatsApp</h3><p>{contact.whatsapp}</p>
            <h3>Instagram</h3><p>{contact.instagram}</p>
            <h3>Telephone</h3><p>{contact.phone}</p>
            <h3>Email</h3><p>{contact.email}</p>
            <h3>Location</h3><p>{contact.location}</p>
          </div>
          <div>
            <h3>FAQs</h3>
            {contact.faqs.map((faq) => (
              <div key={faq.question} className="faq"><h4>{faq.question}</h4><p>{faq.answer}</p></div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
