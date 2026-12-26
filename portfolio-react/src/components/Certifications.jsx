import certs from "../data/certifications";
import Section, { Out } from "./Section";

export default function Certifications() {
  return (
    <Section id="certifications" title="Certifications & Learning">
      <div className="grid two">
        {certs.map((c) => (
          <article className="card cert" key={c.title}>
            {c.image && <img src={c.image} alt={`${c.title} certificate`} />}
            <p className="org">{[c.issuer, c.date].filter(Boolean).join(" · ")}</p>
            <h3>{c.title}</h3>
            <p>{c.skills}</p>
            {c.id && <p className="note">Credential ID: {c.id}</p>}
            {c.url && <Out href={c.url}>Show credential</Out>}
          </article>
        ))}
      </div>
    </Section>
  );
}
