import Hero from "./components/Hero";
import About from "./components/About";
import Tech from "./components/Tech";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Learnings from "./components/Learnings";
import Footer from "./components/Footer";
import ParticleBackground from "./components/ParticleBackground";
import "./App.css";

function App() {
  return (
    <>
      <ParticleBackground />
      <div className="App">

        <div className="screen-part screen-part--centered">
          <Hero />
        </div>

        <div className="screen-part">
          <About />
          <Tech />
          <Experience />
        </div>

        <div className="screen-part">
          <Projects />
        </div>

        <div className="screen-part">
          <Learnings />
          <Footer />
        </div>

      </div>
    </>
  );
}

export default App;