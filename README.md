# LostLink — IIUC Campus Lost & Found

A React single-page application prototype for the IIUC campus community.

## Features
- Lost and found item reports with controlled form inputs and validation
- Browse/search/filter reports by type, category, and campus location
- Reusable UI components built with Tailwind CSS and shadcn-inspired patterns
- React Router page navigation
- React state + effects, with localStorage persistence
- Rule-based potential-match suggestions
- Private verification prompts to encourage safe handovers

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

## Prototype limitations
Data is stored in the current browser only. Reports are not yet shared between students and there is no authentication, server database, or real notification service. Demo reports are sample data. Before production, add IIUC-approved authentication, a backend database, image storage, moderation, and a secure claim workflow.

## Assignment stack
React + Vite + Tailwind CSS + React Router. Reusable components are organized in `src/components`; the form demonstrates controlled inputs and validation; state and localStorage synchronization demonstrate `useState` and `useEffect`.
