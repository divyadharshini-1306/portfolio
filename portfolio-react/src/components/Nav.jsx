import { useEffect, useState } from "react";
const links = [["about", "About"], ["experience", "Experience"], ["projects", "Projects"], ["tech", "Tech Stack"], ["certifications", "Certifications"], ["contact", "Contact"]];

export default function Nav() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const update = () => {
      const atEnd = window.innerHeight + window.scrollY >= document.body.scrollHeight - 2;
      const passed = links.filter(([id]) => document.getElementById(id).getBoundingClientRect().top < 140);
      setActive(atEnd ? "contact" : passed.at(-1)?.[0] ?? "");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <nav className="nav" aria-label="Main">
      <div className="wrap">
        <a className="mono" href="#top" aria-label="M.B. Divyadharshini, back to top">MBD</a>
        <ul>{links.map(([id, label]) => <li key={id}><a href={`#${id}`} aria-current={active === id ? "location" : undefined}>{label}</a></li>)}</ul>
      </div>
    </nav>
  );
}
