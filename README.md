# Orbit — 3D Portfolio Generator

A browser-based portfolio builder with an interactive Three.js preview. Update your profile, skills, projects, and visual style, then export a standalone portfolio HTML file or save your content as JSON.

![Orbit Portfolio Generator](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=111) ![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white) ![Three.js](https://img.shields.io/badge/Three.js-WebGL-black?logo=threedotjs) ![License](https://img.shields.io/badge/License-MIT-green)

## Features

- **Interactive 3D preview** powered by React Three Fiber and Three.js. Drag the object to explore it.
- **Four-step editor** for your profile, expertise, selected projects, and appearance.
- **Three 3D scenes:** Twist, Orb, and Orbit.
- **Five colour presets** plus a custom colour picker.
- **Automatic local saving** with `localStorage` so your edits remain in the same browser.
- **Export portfolio** as a responsive HTML page with an animated Three.js hero scene.
- **Export content** as formatted JSON for backup or later reuse.
- Responsive layout for desktop, tablet, and mobile.
- No backend, account, or API key required.

## Tech stack

- React 19 + TypeScript
- Vite 7
- Three.js
- React Three Fiber + Drei
- Lucide React
- CSS (custom responsive styling)

## Requirements

- Node.js **20.19+** or **22.12+**
- npm 10+ recommended
- A modern browser with WebGL support for the 3D preview

Vite's current getting-started guide documents the Node.js requirement. React Three Fiber 9 is paired with React 19.

## Run locally

1. **Clone the repository**

   ```bash
   git clone https://github.com/YOUR-USERNAME/3d-portfolio-generator.git
   ```

2. **Open the project folder**

   ```bash
   cd 3d-portfolio-generator
   ```

3. **Install dependencies**

   ```bash
   npm install
   ```

4. **Start the development server**

   ```bash
   npm run dev
   ```

5. Open the local URL printed in your terminal. Vite commonly uses `http://localhost:5173`.

## Production build

Create an optimised production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

Run TypeScript checks without creating a production bundle:

```bash
npm run typecheck
```

The production files are written to `dist/`.

## How to use

1. Open **Profile** and replace the sample name, role, introduction, location, contact details, and social links.
2. Open **Expertise** and enter your skills separated by commas.
3. Open **Projects** to edit the sample projects, add new ones, or remove projects.
4. Open **Appearance** to change the accent colour and choose a 3D object.
5. Check the live preview as you edit. Your changes are saved automatically in your browser.
6. Select **Export Site** to download an HTML portfolio or **JSON** to download your portfolio content.

### About exported HTML

The exported HTML is a single file containing the page markup, styles, portfolio content, and Three.js scene code. It loads Three.js from jsDelivr and fonts from Google Fonts, so an internet connection is required for those external assets. You can host the HTML file on GitHub Pages, Netlify, Vercel, or any static web host.

## Project structure

```text
3d-portfolio-generator/
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── README.md
├── LICENSE
├── .gitignore
└── src/
    ├── App.tsx
    ├── main.tsx
    ├── styles.css
    ├── types.ts
    ├── components/
    │   ├── EditorPanel.tsx
    │   ├── PortfolioPreview.tsx
    │   └── Scene3D.tsx
    ├── data/
    │   └── defaultPortfolio.ts
    └── utils/
        └── exportPortfolio.ts
```

## Deploy

This is a static frontend and can be deployed to GitHub Pages, Netlify, or Vercel.

For GitHub Pages, configure the project with the appropriate Vite `base` path if you are publishing under `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`. Then build with `npm run build` and publish the `dist/` directory. For a custom domain or root-domain deployment, the default Vite base path is suitable.

## Browser storage and privacy

Portfolio edits are saved in the current browser's local storage. This starter project does not send portfolio content to a backend. Exported HTML and JSON files are created locally in your browser.

## License

This project is licensed under the MIT License. See [LICENSE](./LICENSE).
