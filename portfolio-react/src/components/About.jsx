import Section from "./Section";
const facts = { Education: "B.Tech Computer Science and Engineering", Institution: "PES University", Duration: "2024–2028", "Current year": "Third year" };

export default function About() {
  return (
    <Section id="about" title="A little about me.">
      <div className="about">
        <div>
          <p>I'm a third-year Computer Science and Engineering student at PES University, curious about technology and constantly exploring new areas.</p>
          <p>I enjoy understanding concepts, experimenting with ideas and building projects. My current interests include Data Science, Data Analytics, Machine Learning, Business Intelligence and Cloud Technologies.</p>
          <p>Alongside technical development, I'm also exploring enterprise systems, particularly ERP and Supply Chain Management, to understand how technology supports business operations and decision-making.</p>
        </div>
        <dl className="card">{Object.entries(facts).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </div>
    </Section>
  );
}
