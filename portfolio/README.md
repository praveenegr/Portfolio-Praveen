# Satheeskumar Praveen — Portfolio

A personal portfolio site built with React (Vite) and Bootstrap, featuring a
dark/light theme toggle, scroll animations, and an animated node-network hero
visual.

## Run locally

```bash
npm install
npm run dev
```

Then open the URL shown in the terminal (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

The production-ready files will be in the `dist/` folder — upload that
folder's contents to any static host (Netlify, Vercel, GitHub Pages,
Hostinger, etc.).

## Project structure

```
src/
  components/   Navbar, Hero, About, Skills, Experience, Projects, Contact, Footer
  data/         projects.js, skills.js — edit these to update content
  hooks/        useReveal.js — scroll-in animation hook
  ThemeContext.jsx  dark/light mode state
public/images/  profile photo
```

## Customizing

- **Projects** — edit `src/data/projects.js`.
- **Skills** — edit `src/data/skills.js`.
- **Experience/Education timeline** — edit the `TIMELINE` array in
  `src/components/Experience.jsx`.
- **Contact links** — edit the `CHANNELS` array in
  `src/components/Contact.jsx`.
- **Colors/fonts** — CSS variables at the top of `src/index.css`.
