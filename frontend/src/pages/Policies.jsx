import { policies } from "../data/siteContent.js";

export default function Policies() {
  return (
    <main className="page">
      <div className="container">
        <h1>Policies</h1>
        <p className="lead">These policies can be edited from the Velvet Bloom Studio settings area.</p>
        {policies.map((policy) => (
          <section className="content-block" key={policy.title}><h2>{policy.title}</h2><p>{policy.body}</p></section>
        ))}
      </div>
    </main>
  );
}
