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

For a separate production deployment, set `VITE_API_BASE_URL` to the backend's public origin at build time, for example `https://your-api.example.com`. Do not add database credentials or other secrets to frontend environment variables; Vite values are public in the built JavaScript.

## Render Static Site

The `render.yaml` in this folder configures the frontend as a separate Render Static Site. Select this file as the Blueprint file when creating the service. Confirm the `VITE_API_BASE_URL` value points to the deployed backend. Render builds the Vite app and publishes `dist/`.

The frontend sends credentialed requests. The backend must allow this exact frontend origin. For reliable session cookies across separate services, use frontend and API hostnames under a custom domain you control (for example `app.example.com` and `api.example.com`). Separate provider-hosted domains can be treated as third-party cookies and blocked by browser privacy settings.
