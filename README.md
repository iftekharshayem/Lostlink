# LostLink — IIUC Campus Lost & Found

A React single-page application prototype for the IIUC campus community.

## Features
- Lost and found item reports with controlled form inputs and client-side validation
- Browse/search/filter reports by type, category, and campus location
- Reusable components that demonstrate props and children
- shadcn/ui component setup with reusable Button, Input, and Textarea primitives
- React Router page navigation
- React state + effects, with localStorage persistence
- Rule-based potential-match suggestions
- Private verification prompts to encourage safe handovers

## Technology
- React 18 and Vite
- Tailwind CSS
- React Router
- shadcn/ui-compatible component structure and configuration
- Radix UI Slot, class-variance-authority, clsx, and tailwind-merge

The reusable UI primitives are kept in `src/components/ui/` and exported through `src/components/ui.jsx`. The repository includes `components.json` with the shadcn/ui configuration and JavaScript path aliases.

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

## Assignment requirement map

| Requirement | Where it is demonstrated |
|---|---|
| React + Vite | `src/main.jsx`, `vite.config.js` |
| Tailwind CSS | `src/index.css`, `tailwind.config.js`, page/component class names |
| shadcn/ui | `components.json`, `src/components/ui/` |
| Controlled form inputs | `src/pages/Report.jsx`, `src/pages/ItemDetails.jsx` |
| Form validation | Submit handlers and error state in the form pages |
| Reusable components, props and children | `ItemCard`, `Card`, `Badge`, `Field`, `Layout` |
| useState | Form state, filters, mobile menu, reports and claims |
| useEffect | localStorage synchronization in `src/App.jsx` |
| React Router | `HashRouter`, `Routes`, `Route`, `Link`, `NavLink` |
| Debugging practice | `DEBUGGING.md` |

## Debugging practice
See [DEBUGGING.md](./DEBUGGING.md) for a practical walkthrough of debugging state, props, forms, and component rendering in this project.

## Prototype limitations
Data is stored in the current browser only. Reports are not shared between students and there is no authentication, server database, or real notification service. Demo reports are sample data. Claim requests are saved locally and are not delivered to another device. Before production, add IIUC-approved authentication, a backend database, image storage, moderation, and a secure claim workflow.

## GitHub Pages deployment
A GitHub Actions workflow builds the Vite app and deploys the `dist` folder when changes are pushed to `main`. In the repository, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**. Then check the **Actions** tab for the deployment run.

The expected site URL is https://iftekharshayem.github.io/Lostlink/ .

## Privacy and demo note
The current claim-request flow is a local demonstration. Claim requests, reports, and verification responses are stored in the visitor's own browser and are not delivered to the report owner on another device. Do not use this prototype to exchange sensitive contact or identity information. A real launch requires server-side authorization, database row-level security, and protected private claim data.
