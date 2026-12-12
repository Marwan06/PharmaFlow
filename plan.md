# PDMS React + Express/MongoDB Plan

## Implementation
- Preserve the current visual design and reusable dashboard UI.
- Keep React pages in `src/pages`, reusable UI in `src/components`, app shell in `src/layouts`, and route declarations in `src/routes`.
- Add an API client and service layer in `src/services`, a small global API status store in `src/store`, and shared constants/utilities.
- Add a standalone `backend/` Express application using MongoDB through Mongoose and a Laravel-inspired organization: `app/Http/Controllers`, `Requests`, `Resources`, `Models`, `Services`, `Repositories`, `Enums`, `Exceptions`, `Providers`; plus `database`, `routes`, `config`, `tests`, `bootstrap`, and environment files.
- Implement health, dashboard summary, and generic entity CRUD endpoints. Entity names are whitelisted so the frontend can safely evolve from mock data to live MongoDB data.
- Keep secrets out of source control. The MongoDB SRV URI is configured through `MONGODB_URI` in `backend/.env`.

## Project structure
- `src/assets`: existing visual assets.
- `src/components`: reusable UI and overlays.
- `src/features`: future business feature modules.
- `src/hooks`: reusable React hooks.
- `src/layouts`: dashboard/auth layouts.
- `src/pages`: one page component per application route.
- `src/routes`: React Router configuration.
- `src/services`: HTTP/API services.
- `src/store`: global client state.
- `src/utils`: formatting and helpers.
- `backend/app`: HTTP, domain, model, and infrastructure layers.
- `backend/database`: connection, migrations notes, seeders, factories.
- `backend/routes`: API endpoints.
- `backend/config`: environment configuration.
- `backend/tests`: health and API test scaffolding.

## Design
- **Alternative A (0.06):** Calm clinical operations console — the existing navy, blue, and teal system with restrained cards and high data density.
- **Alternative B (0.04):** Warm pharmacy workspace — cream surfaces and orange accents with softer tables.
- **Alternative C (0.03):** Dark logistics command center — dark canvas and neon route indicators.

Chosen: **Alternative A**, because it matches the supplied interface and keeps operational information readable on desktop and mobile.

- **Design movement:** modern B2B SaaS dashboard with clinical precision.
- **Core principles:** hierarchy first, compact data tables, clear status colors, predictable navigation.
- **Color philosophy:** navy conveys trust, blue indicates action, teal signals healthy operations, amber/danger reserve attention for exceptions.
- **Layout paradigm:** fixed navigation on desktop, collapsible navigation on mobile, responsive content grids and horizontally scrollable data tables.
- **Signature elements:** teal active-nav rail, metric cards with colored edge, compact status pills.
- **Interaction philosophy:** actions are explicit, reversible, and provide toast feedback.
- **Animation:** short hover lifts and color transitions only; no motion that blocks operational reading.
- **Typography:** DM Sans for UI text and Manrope for high-level values/headings.
- **Brand essence:** a reliable control center for medicine distribution; clear, dependable, operational.
- **Brand voice:** direct and calm. Example: “Review the next decision.” / “All systems operational.”
- **Wordmark:** retain the existing compact mark and two-line workspace lockup.
- **Signature color:** teal `#0D9488`.

## Frontend/backend serving
- React/Vite runs on port 5173.
- Express API runs on port 4000.
- `VITE_API_URL` controls the frontend API origin; default is `/api` for a reverse-proxy deployment.
- CORS accepts configured frontend origins and localhost development origins.
