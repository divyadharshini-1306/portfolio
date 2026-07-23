import experience from "../data/experience";

function Experience() {
  return (
    <section className="experience">
      <h2>Experience</h2>

      {/* .map() loops over our data array and returns one JSX block per item.
          The "key" prop is required by React to track each item efficiently -
          always use a unique id, never the array index if avoidable. */}
      {experience.map((item) => (
        <div className="experience-row" key={item.id}>
          <span className="experience-year">{item.year}</span>
          <span className="experience-desc">{item.description}</span>
        </div>
      ))}
    </section>
  );
}

export default Experience;