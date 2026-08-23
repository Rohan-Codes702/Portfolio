# Prathamesh Shinde — Portfolio (React)

This is a React + Vite conversion of the original Flask/Jinja portfolio
(`PrathameshAKAps`). All text, links, project data, skills, stats,
experience, education, and certifications from the original
`portfolio/content.py` were carried over as-is into `src/data/content.js`.
All layout, styling, animations, and interactivity from the original
`portfolio/templates/index.html` (hero 3D particle canvas, cursor ring,
mouse parallax, card tilt/specular effect, scroll reveal, typewriter,
theme toggle, sortable performance table, mobile nav) were reproduced in
React.

## What changed vs. the Flask version

- **Backend removed**: no Flask/`app.py`/Jinja — this is a fully static
  single-page app built with Vite + React.
- **Server-side syntax highlighting removed**: the original used Python's
  `pygments` library on the server to highlight the two code snippets
  shown under "Show code snippet" on some project cards. Since there's no
  Python backend anymore, this was replaced with a small client-side
  Python tokenizer (`src/utils/highlightPython.js`) that gives an
  equivalent (VS-Code-dark-like) highlight styling. If you'd rather use a
  full-featured highlighter, swap it for a library like `prismjs` or
  `highlight.js`.
- **Three.js** is now imported as an npm package (`three`) instead of
  being loaded from a CDN `<script>` tag.

## Project structure

```
src/
  data/content.js       ← all portfolio content (from content.py)
  components/
    Icons.jsx            ← GitHub/LinkedIn/LeetCode/Kaggle/Email SVG icons
    CodeSnippet.jsx       ← renders a highlighted code block
  utils/highlightPython.js ← tiny Python tokenizer for code snippets
  App.jsx                ← full page markup + all interactivity
  index.css              ← all original styling (copied from the <style> block)
  main.jsx               ← React entry point
index.html               ← Vite HTML entry point
```

## Getting started

```bash
npm install
npm run dev       # start a local dev server
npm run build     # production build → dist/
npm run preview   # preview the production build locally
```

## Editing content

Everything you'd have edited in `portfolio/content.py` before now lives
in `src/data/content.js` — same field names, same structure (just JS
object/array syntax instead of Python).
