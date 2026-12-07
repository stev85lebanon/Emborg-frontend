# Project instructions

## Purpose
This repository contains an academic UX prototype for an Emborg Professional customer portal. It is a standalone demonstration and is not connected to Emborg's production website, identity provider, CRM, inventory, or order systems.

## Working rules
- Keep the public product pages visually consistent with the public Emborg Professional site: purple navigation, product categories, clear product cards, breadcrumbs, and prominent contact paths.
- Keep authentication and personalized content understandable to a first-time visitor. Provide visible login, registration, profile, and logout states.
- Use synthetic customer, product, and order data only. Mark all sample orders and account data as demo data.
- Never add real credentials, API keys, customer records, or production order data to the repository. Keep backend secrets in `backend/.env`, which is ignored by Git, and document required variables in `backend/.env.example`.
- Validate all server inputs. Hash passwords. Protect customer and dashboard routes with the authenticated session.
- Do not describe regional product availability as live stock. The prototype has no inventory integration.
- Make controls keyboard reachable, give fields visible labels, use semantic headings, and announce form errors and save states.
- Keep documentation aligned with implemented behavior. Update `README.md`, `project_overview.md`, `architecture.md`, and `database.md` when routes, data, or setup change.

## Project structure
- `frontend/`: independently installable and deployable React/Vite client
- `backend/`: independently installable and deployable Express API, Mongoose models, and synthetic seed data
- Each application folder owns its package manifest, lockfile, environment example, README, ignore rules, and Render Blueprint
- `frontend/public/images/`: runtime logo, hero, and product images
- `assets/images/`: supplied source images and visual-reference screenshots; preserve these when rebuilding `dist/`
- `README.md`: project overview and links to the standalone application instructions
- `project_overview.md`: product scope and prototype goals
- `architecture.md`: frontend, API, session, and data flow
- `database.md`: MongoDB collections and demo-data rules

## Scope boundary
The prototype may simulate profile-based recommendations, favorites, a cart, and sample orders stored only in the local prototype database. Label this flow clearly. It must not imply that it processes payment, confirms stock, arranges delivery, or sends orders to Emborg systems.
