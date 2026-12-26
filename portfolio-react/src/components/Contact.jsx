import Section, { Out } from "./Section";

export default function Contact() {
  return (
    <>
      <Section id="contact" title="Let's connect." intro="I'm always interested in learning, collaborating and working on meaningful technical projects.">
        <div className="buttons">
          <a className="primary" href="mailto:divyadharshini.mb.13@gmail.com">divyadharshini.mb.13@gmail.com</a>
          <Out href="https://github.com/divyadharshini-1306">GitHub</Out>
          <Out href="https://www.linkedin.com/in/divyadharshini-manika-balaji-287a3134b">LinkedIn</Out>
        </div>
      </Section>
      <footer>© {new Date().getFullYear()} M.B. Divyadharshini</footer>
    </>
  );
}
