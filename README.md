# Portfolio — Davyd Shmyhelskyi

Personal portfolio of a C# / .NET developer: experience, skills and a detailed page about **ToolSnap**, an inventory system for tools and vehicles (ASP.NET Core server, React admin panel, Flutter mobile app).

Live site: https://davydshmyhelskyi.github.io/portfolio-website/

The site itself lives in [`lab4/`](lab4). See [`lab4/README.md`](lab4/README.md) for details.

## Run locally

Requires Node.js 20 or newer.

```bash
cd lab4
npm ci
npm run dev
```

Open the address that Vite prints (usually http://localhost:5173).

## Build

```bash
cd lab4
npm run lint
npm run build      # output: lab4/dist
npm run preview    # serve the build locally
```

To check the GitHub Pages build (served from a sub-path), set the base:

```bash
VITE_BASE=/portfolio-website/ npm run build
```

## Deploy

Every push to `main` runs [`.github/workflows/pages.yml`](.github/workflows/pages.yml): it installs dependencies, lints, builds with the repository name as the base path, adds an `index.html` for each route (GitHub Pages has no SPA rewrite) and publishes `lab4/dist` to GitHub Pages.

## Stack

React 19, Vite 7, React Router 6, Material UI 5.
