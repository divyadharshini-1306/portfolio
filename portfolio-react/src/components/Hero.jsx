import heroPhoto from "../assets/profile.jpeg"; // adjust filename/extension if different

function Hero() {
  return (
    <header className="hero">
      <img src={heroPhoto} alt="Divyadharshini" className="hero-photo" />

      <div className="hero-text">
        <h1 className="hero-name">M.B.Divyadharshini</h1>
        <p className="hero-tagline">
          ML Lead @ ShiftSafe AI (IEEE CS Bangalore) &middot; CSE Student, PES University
        </p>

       <div className="hero-links">
  <a href="https://www.linkedin.com/in/divyadharshini-manika-balaji-287a3134b" target="_blank" rel="noreferrer">LinkedIn</a>
  <a href="https://github.com/divyadharshini-1306" target="_blank" rel="noreferrer">GitHub</a>
  <a href="Divyadharshini_Resume.pdf" target="_blank" rel="noreferrer">Resume</a>
        </div>
      </div>
    </header>
  );
}

export default Hero;