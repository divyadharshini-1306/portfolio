import Hero from "./components/Hero";
import About from "./components/About";
import Tech from "./components/Tech";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Footer from "./components/Footer";
import ParticleBackground from "./components/ParticleBackground";
import "./App.css";

function App() {
  return (
    <>
      <ParticleBackground />
      <div className="App">

        {/* Part 1: intro */}
        <div className="screen-part">
          <Hero />
        </div>

        {/* Part 2: who I am / what I know */}
        <div className="screen-part">
          <About />
          <Tech />
          <Experience />
        </div>

        {/* Part 3: work + contact */}
        <div className="screen-part">
          <Projects />
          <Footer />
        </div>

      </div>
    </>
  );
}

export default App;