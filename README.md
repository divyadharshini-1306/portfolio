# Divyadharshini | Portfolio

A one-page personal portfolio built with React, showcasing projects, tech stack, and experience featuring a custom interactive particle background, a dot-grid texture layer, and a minimal editorial design system.

**Live site:** : https://portfolio-hnb0.onrender.com/
<br/>
**Repository:** https://github.com/divyadharshini-1306/portfolio

---

## Overview

This is a single-page, scroll-based portfolio designed around a warm, minimal aesthetic a bold serif display font paired with a geometric sans body font, a soft lavender-grey background, and hairline dividers instead of boxed cards. The page is composed of independent React components, each pulling its content from simple JavaScript data files, so updating a project or experience entry never requires touching layout code.

The standout technical feature is a **from-scratch interactive particle background**  no external animation library  built directly on the HTML5 Canvas API, with particles that drift, bounce off screen edges, connect to nearby particles with lines, and physically react to the user's mouse cursor.

---

## Tech Stack

### Core
| Technology | Purpose |
|---|---|
| **React 18** | Component-based UI |
| **Vite** | Build tool and dev server |
| **JavaScript (ES6+)** | Application logic |
| **CSS3** (custom properties, Flexbox, Grid) | Styling no CSS framework, hand-written throughout |

### Fonts
| Font | Used for |
|---|---|
| **Fraunces** (Google Fonts) | Headings, name, section titles bold serif display font |
| **Space Grotesk** (Google Fonts) | Body text geometric sans-serif for a technical feel |

### Key Features & How They're Built
| Feature | Implementation |
|---|---|
| Interactive particle background | Custom `<canvas>` + `requestAnimationFrame` loop — no third-party particle library |
| Mouse-reactive particles | Real-time distance calculation between cursor and each particle, with a push-force effect |
| Dot-grid texture | Pure CSS `radial-gradient` background pattern, no image assets |
| Ghost-style project numbers | CSS `position: absolute` + low-opacity large typography layered behind project text |
| Responsive layout | CSS media queries (breakpoint at 600px) |
| Data-driven content | Projects, experience, and tech stack pulled from separate `.js` data files and rendered via `.map()` |

### Deployment
| Tool | Purpose |
|---|---|
| **Render** | Static site hosting, auto-deploys from GitHub on push |
| **Git / GitHub** | Version control and CI trigger for deployment |

### Design Reference Palette
| Token | Value | Usage |
|---|---|---|
| `--color-bg` | `#E5E2E6` | Page background (lavender-grey) |
| `--color-text` | `#171614` | Primary text |
| `--color-text-muted` | `#1F1E1BC7` | Secondary/description text |
| `--color-border` | `#1F1E1B33` | Hairline dividers |

---

## Project Structure

```
portfolio-react/
├── public/
│   └── resume.pdf              # Resume PDF, served at /resume.pdf
├── src/
│   ├── assets/
│   │   └── hero.png            # Profile photo
│   ├── components/
│   │   ├── Hero.jsx            # Name, photo, tagline, links
│   │   ├── About.jsx           # Bio
│   │   ├── Tech.jsx            # Tech stack icons + categorized skills
│   │   ├── Experience.jsx      # Experience timeline
│   │   ├── Projects.jsx        # Project list with GitHub links
│   │   ├── Footer.jsx          # Email contact
│   │   └── ParticleBackground.jsx  # Canvas-based animated background
│   ├── data/
│   │   ├── projects.js         # Project entries (title, description, GitHub URL)
│   │   ├── experience.js       # Experience entries (year, description)
│   │   └── techStack.js        # Skill categories and items
│   ├── App.jsx                 # Root component - assembles all sections
│   ├── App.css                 # All styling, CSS variables, responsive rules
│   ├── index.css
│   └── main.jsx                # React entry point
├── index.html                  # HTML shell, Google Fonts links
├── package.json
└── vite.config.js
```

---

## Sections

1. **Hero** — Profile photo, name, tagline, and links to LinkedIn, GitHub, and Resume (PDF)
2. **About** — Short bio
3. **Tech** — Skill icons (via [skillicons.dev](https://skillicons.dev)) plus categorized lists: Languages, Databases, ML & Data, Tools
4. **Experience** — Timeline-style entries with year + description
5. **Projects** — Clickable rows (open the linked GitHub repo in a new tab), each with a large faint "ghost" number, title, and one-line description
6. **Footer** — Email contact link

---

## Featured Projects Linked

- [ShiftSafe AI](https://github.com/divyadharshini-1306/ShiftSafeAI) — Occupational air quality exposure prediction system
- [Neural Network from Scratch](https://github.com/divyadharshini-1306/neural_network-from-scratch-and-pytorch) — NumPy vs PyTorch backprop comparison
- [Online Advertising Performance Analysis & Prediction](https://github.com/divyadharshini-1306/Online-Advertising-Performance-Analysis-Prediction)
- [Multi-Room Secure Chat System with File Transfer](https://github.com/divyadharshini-1306/Multi-Room-Secure-Chat-System-with-File-Transfer)

---

## Getting Started Locally

### Prerequisites
- Node.js and npm installed ([nodejs.org](https://nodejs.org))
- Git installed

### Setup

```bash
# Clone the repository
git clone https://github.com/divyadharshini-1306/portfolio.git
cd portfolio

# Install dependencies
npm install

# Start the local dev server
npm run dev
```

The site will be running at `http://localhost:5173`.

### Adding your own photo/resume
- Place a profile photo in `src/assets/` and reference it in `src/components/Hero.jsx`
- Place a resume PDF in `public/resume.pdf` — it will automatically be served at the `/resume.pdf` path

### Build for production
```bash
npm run build
```
Outputs a production-ready build to the `dist/` folder.

---

## Deployment (Render)

This project deploys as a **Static Site** on Render:

1. Push the repository to GitHub
2. On Render: **New +** → **Static Site**
3. Connect the GitHub repository
4. **Build Command:** `npm run build`
5. **Publish Directory:** `dist`
6. Deploy — Render auto-redeploys on every push to the main branch

---

## Customization Notes

- All colors and fonts are defined once as CSS custom properties in `App.css` under `:root` — update them there to re-theme the entire site
- Projects, experience, and tech stack content live in `src/data/` as plain JavaScript arrays — no component code needs to change when adding/removing an entry
- The particle background's density, speed, and interactivity are all tunable via variables near the top of `ParticleBackground.jsx` (`particleCount`, velocity ranges, `pushRadius`, connection `dist` thresholds)

---

## Author

**Divyadharshini**

[LinkedIn](https://www.linkedin.com/in/divyadharshini-manika-balaji-287a3134b) · [GitHub](https://github.com/divyadharshini-1306)

---

## License

This project is open for personal reference. Feel free to fork the structure for your own portfolio, but please don't reuse the personal content directly.
