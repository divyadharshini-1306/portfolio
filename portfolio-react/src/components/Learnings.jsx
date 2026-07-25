import learnings from "../data/learnings";

function Learnings() {
  return (
    <section className="learnings">
      <h2>Learnings & Documentation</h2>
      <p>
        Alongside my main projects, I'm continuously exploring and documenting new
        concepts as I learn — building small templates and notes to reinforce my
        understanding and track my growth over time.
      </p>

      {learnings.map((item, index) => (
        <a
          href={item.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="project-row"
          key={item.id}
        >
          <span className="project-num">{String(index + 1).padStart(2, "0")}</span>
          <span className="project-info">
            <span className="project-title">{item.title}</span>
            <span className="project-desc">{item.description}</span>
          </span>
          <span className="project-arrow">↗</span>
        </a>
      ))}
    </section>
  );
}

export default Learnings;