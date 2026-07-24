import techStack from "../data/techStack";

function Tech() {
  // skillicons.dev builds an icon row from a comma-separated list in the URL -
  // no downloading or hosting icons yourself
  const iconList = "python,c,html,css,js,mongodb,mysql,pytorch,git,github,vscode";

  return (
    <section className="tech">
      <h2>Tech</h2>

      <img
        src={`https://skillicons.dev/icons?i=${iconList}`}
        alt="Tech stack icons"
        className="tech-icons"
      />

      {techStack.map((row) => (
        <p className="tech-row" key={row.id}>
          <span className="tech-category">{row.category}</span>
          {" — "}
          {row.items.join(" · ")}
        </p>
      ))}
    </section>
  );
}

export default Tech;