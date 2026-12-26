import experience from "../data/experience";
import Section from "./Section";

export default function Experience() {
  return (
    <Section id="experience" title="Experience & involvement">
      <ol className="timeline">
        {experience.map((e) => (
          <li key={e.org}>
            <span className="muted">{e.date}</span>
            <article className="card">
              <h3>{e.role}</h3>
              <p className="org">{e.org}</p>
              <p>{e.text}</p>
              {e.details && <details><summary>Responsibilities</summary><ul>{e.details.map((d) => <li key={d}>{d}</li>)}</ul></details>}
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}
