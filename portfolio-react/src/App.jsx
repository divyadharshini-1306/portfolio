
import { useEffect } from "react";

import ParticleBackground from "./components/ParticleBackground";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Tech from "./components/Tech";
import Certifications from "./components/Certifications";
import Learnings from "./components/Learnings";
import Contact from "./components/Contact";

import "./App.css";

export default function App() {
  // Gentle one-time entrance animation for each section
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("seen");
          io.unobserve(entry.target);
        }
      });
    });

    document.querySelectorAll(".section").forEach((section) => {
      io.observe(section);
    });

    return () => io.disconnect();
  }, []);

  return (
    <div id="top">
      <ParticleBackground />

      <Nav />

      <main className="wrap">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Tech />
        <Certifications />
        <Learnings />
        <Contact />
      </main>
    </div>
  );
}
