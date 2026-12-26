import projects from "../data/projects";
import Section, { Tags, Out } from "./Section";

export default function Projects() {
  return (
    <Section id="projects" title="Projects & Research" intro="Selected work across machine learning, data analytics, software engineering and applied research.">
      <div className="grid">
        {projects.map((p) => (
          <article key={p.title} className={`card project${p.featured ? " featured" : ""}${p.link ? " linked" : ""}`}>
            <p className="category">{p.category}</p>
            <h3>{p.title}</h3>
            {p.subtitle && <p className="org">{p.subtitle}</p>}
            <p>{p.description}</p>
            {p.status && <p className="status">{p.status}</p>}
            {p.highlights[0] && <details><summary>Highlights</summary><ul>{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul></details>}
            {p.note && <p className="note">{p.note}</p>}
            <Tags items={p.tags} />
            <div className="card-links">
              {p.link ? <Out href={p.link} className="main-link">{p.repo ? "Live app" : "Repository"} <span aria-hidden="true">→</span></Out> : <span className="muted">Link coming later</span>}
              {p.repo && <Out href={p.repo}>Repository</Out>}
              {p.docs && <Out href={p.docs}>API docs</Out>}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
