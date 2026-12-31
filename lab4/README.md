# Portfolio site

Vite + React 19 + Material UI 5 + React Router 6.

## Commands

```bash
npm ci            # install dependencies
npm run dev       # development server
npm run lint      # ESLint
npm run build     # production build in dist/
npm run preview   # serve the production build
```

`VITE_BASE` sets the public base path. It is empty by default (site served from `/`); the GitHub Pages workflow sets it to `/<repository-name>/`.

## Pages

| Route | Content |
|---|---|
| `/` | Introduction, links, hard and soft skills, projects |
| `/experience` | Work experience, recommendation letter and education |
| `/toolsnap` | ToolSnap: source code, overview, architecture, tech stack, key decisions, usage examples, status |
| `/todo-list` | Early lab exercise, not linked from the navigation |

## Content

- Texts and data: `src/content/` (`toolsnap.js`, `portfolio.js`).
- ToolSnap screenshots: `src/assets/toolsnap/`. File names are listed in `src/content/toolsnap.js`; in production only existing files are shown, in `npm run dev` missing ones appear as placeholders.
- `vercel.json` keeps direct links working if the site is also deployed to Vercel.
