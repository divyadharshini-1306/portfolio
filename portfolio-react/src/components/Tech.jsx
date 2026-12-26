import stack from "../data/techStack";
import Section, { Tags } from "./Section";

export default function Tech() {
  return (
    <Section id="tech" title="The tools behind the work.">
      <div className="grid">
        {stack.map(([title, items], i) => (
          <article className="card" key={title}>
            <div className="card-head"><h3>{title}</h3><span aria-hidden="true">0{i + 1}</span></div>
            <Tags items={items.split(", ")} />
          </article>
        ))}
      </div>
    </Section>
  );
}
