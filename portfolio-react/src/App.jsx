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
        <Hero />
        <About />
        <Tech />
        <Experience />
        <Projects />
        <Footer />
      </div>
    </>
  );
}

export default App;