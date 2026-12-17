# edCore demo

Role-based demo of the edCore school platform. All people and data are fictional, and sign-in is simulated in the browser (it protects nothing). Never add real student data.

## Run locally
    npm install
    npm run dev

## Deploy (GitHub Pages)
1. Push to the `main` branch of the `edCore` repo.
2. In the repo, open Settings > Pages and set Source to **GitHub Actions**.
3. The site publishes at `https://<your-user>.github.io/edCore/`.

If the repo is renamed, change `base` in `vite.config.ts`.

## Where things live
- `src/permissions/roles.ts`: roles, permissions and sections (single source of truth)
- `src/auth/`: simulated auth. The MVP swaps this for Supabase Auth.
- `src/data/`: fictional sample data. The MVP swaps this for Supabase queries.
- `src/audit/`: demo audit trail (the MVP uses a server-side append-only table).

## Stages
1. Scaffold, roles, guarded routes, audit trail
2. Role screens, consent flows and Alliance participation (this release)
