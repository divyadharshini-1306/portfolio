# M.B. Divyadharshini | Portfolio

A responsive single-page portfolio covering my background, experience, projects, skills and certifications.

**Live site:** https://portfolio-hnb0.onrender.com/

## Tech stack

| Area | Used |
|---|---|
| UI | React 19 |
| Build tool | Vite |
| Language | JavaScript (ES6+) |
| Styling | Plain CSS (custom properties, Flexbox, Grid) |
| Background | HTML5 Canvas, no animation library |
| Fonts | Fraunces (headings), Space Grotesk (body) |
| Linting | ESLint |
| Hosting | Render |

## Features

- Sticky navigation that highlights the current section
- Project cards with expandable highlights and links
- Particle network background that reacts to the mouse
- Layouts for desktop, tablet and mobile
- Keyboard focus styles and reduced-motion support

## Project structure

The app lives in `portfolio-react/`.

```
portfolio-react/
├── public/
│   └── Divyadharshini_Resume.pdf
├── src/
│   ├── assets/
│   │   └── profile.jpeg
│   ├── components/
│   │   ├── Nav.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Experience.jsx
│   │   ├── Projects.jsx
│   │   ├── Tech.jsx
│   │   ├── Certifications.jsx
│   │   ├── Learnings.jsx        # "Currently Exploring"
│   │   ├── Contact.jsx          # Contact and footer
│   │   ├── Section.jsx          # Shared section, tag and link helpers
│   │   └── ParticleBackground.jsx
│   ├── data/
│   │   ├── projects.js
│   │   ├── experience.js
│   │   ├── techStack.js
│   │   ├── certifications.js
│   │   └── learnings.js
│   ├── App.jsx                  # Assembles the page
│   ├── App.css                  # All styles
│   ├── index.css
│   └── main.jsx                 # Entry point
├── index.html
├── package.json
└── vite.config.js
```

## Run locally

Requires Node.js (20.19+ or 22.12+) and Git.

```bash
git clone https://github.com/divyadharshini-1306/portfolio.git
cd portfolio/portfolio-react
npm install
npm run dev
```

Open http://localhost:5173.

## Update content

Edit the files in `src/data/` to change projects, experience, skills, certifications or learning areas. The intro, About and contact text are in their components.

## Deploy on Render

Create a Static Site with these settings:

| Setting | Value |
|---|---|
| Root directory | `portfolio-react` |
| Build command | `npm install && npm run build` |
| Publish directory | `dist` |

## Author

[LinkedIn](https://www.linkedin.com/in/divyadharshini-manika-balaji-287a3134b) · [GitHub](https://github.com/divyadharshini-1306)

## License

Open for personal reference. Feel free to reuse the structure, but not the personal content.
