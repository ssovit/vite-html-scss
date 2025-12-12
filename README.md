# Multi-Page Frontend Boilerplate

A Vite + Tailwind CSS boilerplate for frontend developers converting **Figma/Photoshop designs** into **vanilla HTML, CSS (SCSS supported), and JS**.  

Supports **multi-level folder structure** for HTML files, with associated JS and SCSS files. Ideal for fast prototyping and building static sites from design files.  

---

## Features

- All source files live in the `src/` folder.  
- Supports **nested/multi-level folders** with HTML files.  
- Automatically bundles all **JS files into a single bundle**.  
- Supports SCSS and CSS imports in your HTML/JS.  
- Single **CSS output** file for all pages (`style.css`).  
- Relative asset paths so the build works in any folder.  
- Hot Module Replacement (HMR) during development.  
- Output cleaned automatically on each build.  

---

## Project Structure

```
project-root/
├─ src/
│  ├─ index.html
│  ├─ about.html
│  ├─ pages/
│  │  └─ contact.html
│  ├─ scripts.js
│  ├─ stgyle.scss
│  └─ other-js-or-scss-files.js/scss
├─ vite.config.js
└─ package.json
```

- Drop your HTML, JS, and SCSS files into `src/`.  
- HTML files can reference JS/SCSS as usual:

```html
<script type="module" src="./scripts.js"></script>
```

---

## Setup

1. Install dependencies:

```bash
npm install
```

2. Start development server with HMR:

```bash
npm start
```

> Vite will serve the `src/` folder with live reload and CSS/JS updates.

---

## Build

Build all HTML, CSS, and JS files into the `build/` folder:

```bash
npm run build
```

- All JS files are merged into a single bundle.  
- All CSS/SCSS files are compiled and merged into `styles.css`.  
- Output folder is cleaned automatically before building.  
- Relative paths ensure the site works locally or on static hosting.  

---

## Usage

- Perfect for **frontend devs converting Figma/Photoshop designs** into static pages.  
- Keep your design assets organized in `src/`.  
- SCSS files can be imported in `scripts.js` or referenced in HTML using `<link>` tag.  
- Add as many HTML pages and nested folders as you like — the build system will handle everything.  

---

## Scripts

| Command          | Description                                      |
|-----------------|--------------------------------------------------|
| `npm start`     | Start dev server with HMR                        |
| `npm run build` | Build all HTML/CSS/JS into `build/` folder      |