# Emborg prototype frontend

Standalone React/Vite user interface. This folder contains its own dependencies, lockfile, build, and deployment settings.

## Local development

1. Install frontend packages: `npm install`
2. Leave `VITE_API_BASE_URL` unset or blank for local development. Vite proxies `/api` requests to `http://127.0.0.1:4000`.
3. Start the interface: `npm run dev`

Run the backend separately from `../backend/`.

## Build and preview

- Build: `npm run build`
- Preview the build: `npm run preview`

The production build calls `/api` on the frontend domain. `vercel.json` forwards those requests to the Render API, keeping the browser session cookie first-party. Do not set `VITE_API_BASE_URL` in Vercel; production builds intentionally use the same-origin proxy. Never add database credentials or other secrets to frontend environment variables.

## Vercel deployment

Import the frontend repository into Vercel and set the project root to this folder (or leave it blank if this folder is the repository root). Vercel builds the Vite app. The `vercel.json` file proxies `/api/*` to `https://emborg-backend.onrender.com/api/*` and routes page paths to the React app. The backend's `CLIENT_ORIGIN` must exactly match the Vercel production origin.

Do not set `VITE_API_BASE_URL` in Vercel; the production build uses the same-origin `/api` path. For local development, that variable can point directly at an API, although cross-site session cookies may be blocked by browser privacy settings.
