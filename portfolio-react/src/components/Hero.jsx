import photo from "../assets/profile.jpeg";
import { Out } from "./Section";

export default function Hero() {
  return (
    <header className="hero">
      <img src={photo} alt="M.B. Divyadharshini at the beach at sunset" />
      <div>
        <h1>M.B. Divyadharshini</h1>
        <p className="lead">Computer Science student exploring the intersection of Machine Learning, Data Science and Software Development.</p>
        <p className="muted">Interested in understanding how intelligent systems work, building practical applications and turning data into meaningful insights.</p>
        <p className="now">Currently exploring · Machine Learning · Data Analytics · Generative AI · Cloud Technologies</p>
        <div className="buttons">
          <Out href="Divyadharshini_Resume.pdf" className="primary">View Resume</Out>
          <Out href="https://github.com/divyadharshini-1306">GitHub</Out>
          <Out href="https://www.linkedin.com/in/divyadharshini-manika-balaji-287a3134b">LinkedIn</Out>
          <a href="mailto:divyadharshini.mb.13@gmail.com">Email</a>
        </div>
      </div>
    </header>
  );
}
