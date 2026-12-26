import learnings from "../data/learnings";
import Section, { Tags } from "./Section";

export default function Learnings() {
  return (
    <Section id="exploring" title="Currently Exploring" intro="Areas I'm learning about now, beyond programming and machine learning. These are not professional expertise or certifications.">
      <Tags items={learnings} />
    </Section>
  );
}
