# CipherStudio

CipherStudio is a lightweight browser-based React IDE demo built with Vite + React and Sandpack.

Features
- Create, delete, and manage files for a React project in the sidebar
- Edit React code in the browser using Sandpack's editor
- Live preview that autoruns and updates as you edit
- Save and load projects via browser localStorage using a projectId

Quick start

1. Install dependencies (PowerShell):

```powershell
cd C:\Users\91950\Desktop\CipherSchool\cipherstudio
npm install
cd server
npm install
cd ..
```

2. Start the server and frontend (two options):

- Run server and frontend separately (recommended):

```powershell
npm run server:start   # starts backend on port 4000
# CipherStudio

CipherStudio is a lightweight browser-based React IDE demo built with Vite + React and Sandpack. It aims to provide a compact, local playground that demonstrates the core behaviour of an online editor: create/edit files, live preview, and project persistence.

This repository contains a frontend (Vite + React + Sandpack) and a small demo backend (Express) used for optional persistence during local development.

---

## Features implemented

Core features
- File management: create, rename, delete, and select files within the project viewport.
- Code editor + preview: integrated with `@codesandbox/sandpack-react` for an in-browser, autorunning React preview.
- Live preview: the preview updates automatically as you edit files.
- Save & load: the frontend attempts to save to the included backend first (POST /api/projects). If the backend is not available the app falls back to `localStorage`. Projects are identified with a `projectId`.
- UI: a sidebar + editor layout with simple, accessible controls.

Optional features implemented
- Theme switcher (dark / light).
- Rename file support.
- Autosave toggle (saves to localStorage every 3 seconds when enabled).

Backend (demo)
- Minimal Express server in `server/` with two endpoints:
	- `POST /api/projects` — save a project under `id` (body: `{ id, project }`)
	- `GET /api/projects/:id` — retrieve a saved project
- Server is intentionally simple: it uses an in-memory store. Replace with MongoDB and add authentication to make it production-ready.

---

## Project structure

```
cipherstudio/
	index.html                # Vite HTML entry
	package.json              # Frontend scripts & dependencies
	README.md                 # This file
	server/
		index.js                # Minimal Express API (save/load)
		package.json            # Server dependencies & start script
	src/
		main.jsx                # React entry
		App.jsx                 # Main CipherStudio UI + Sandpack integration
		styles.css              # App styling
```

Key files
- `src/App.jsx` — Implements the editor UI, file management, Sandpack integration, autosave, and save/load logic (server first, then `localStorage`).
- `server/index.js` — Minimal Express server. In-memory store; intended for local testing.

---

## Getting started (local)

Prerequisites: Node.js (16+), npm

1. From your workspace root (this repo):

```powershell
cd C:\Users\91950\Desktop\CipherSchool\cipherstudio
```

2. Install frontend dependencies (use `--legacy-peer-deps` if you see peer dependency conflicts):

```powershell
npm install --legacy-peer-deps
```

3. Install server dependencies:

```powershell
cd server
npm install
cd ..
```

4. Start the backend (recommended in a separate terminal):

```powershell
npm run server:start
```

5. Start the frontend (Vite dev server):

```powershell
npm run dev
```

6. Open the Vite URL (usually `http://localhost:5173`). The frontend will attempt to contact the backend at `http://localhost:4000` for save/load. If the backend is unreachable the app saves/loads from `localStorage`.

Tip: to run both at once you can use:

```powershell
npm run start-all
```

(`start-all` uses `concurrently`; install dev dependencies if needed.)

---

## How to use CipherStudio

- Click "+ New File" and enter a path (e.g. `/src/Example.jsx`).
- Select a file to open it in the editor pane. Edits are autorun in the Sandpack preview.
- Rename a file with the ✎ button. Delete a file with x.
- Toggle Autosave to store changes automatically in `localStorage` (every 3s).
- Use Save to persist a snapshot. The app will try the backend first; if unavailable it falls back to `localStorage`.
- Use Load to retrieve a project by `projectId` (server first, then `localStorage`).

---

## Next steps / Improvements

- Add MongoDB persistence and swap the in-memory store for production.
- Add authentication and per-user storage.
- Improve the file tree UI (folders, drag/drop, re-ordering).
- Add unit/integration tests and CI for build validation.

---

## Development notes

- Sandpack runs bundling and compilation in the browser; keep peer dependency versions in mind when upgrading.
- If you run into peer dependency conflicts with Sandpack, try `npm install --legacy-peer-deps`.

---

License: MIT
