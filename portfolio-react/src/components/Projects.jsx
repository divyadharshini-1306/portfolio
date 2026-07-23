import projects from "../data/projects";

function Projects() {
  return (
    <section className="projects">
      <h2>Projects</h2>

      {projects.map((project, index) => (
        <a
        
          href={project.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="project-row"
          key={project.id}
        >
          <span className="project-num">{String(index + 1).padStart(2, "0")}</span>
          <span className="project-info">
            <span className="project-title">{project.title}</span>
            <span className="project-desc">{project.description}</span>
          </span>
          <span className="project-arrow">↗</span>
        </a>
      ))}
    </section>
  );
}

export default Projects;