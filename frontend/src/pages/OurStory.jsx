export default function OurStory() {
  return (
    <main className="page">
      <div className="container">
        <h1>Our Story</h1>
        <p className="lead">Velvet Bloom Deluxe is a luxury cake brand created around artistry, intention, and memorable celebrations.</p>
        <section className="content-block"><h2>Brand Philosophy</h2><p>Placeholder brand philosophy — replace with your approved business copy.</p></section>
        <section className="content-block"><h2>Cake Artistry</h2><p>Placeholder description of your cake artistry and creative approach.</p></section>
        <section className="content-block"><h2>Customer Experience</h2><p>Placeholder description of the customer experience from enquiry to collection or delivery.</p></section>
        <section className="content-block"><h2>Behind the Scenes</h2><div className="gallery-grid">{[1, 2, 3, 4].map((item) => <div className="gallery-item" key={item}><div className="gallery-item__image" /></div>)}</div></section>
      </div>
    </main>
  );
}
