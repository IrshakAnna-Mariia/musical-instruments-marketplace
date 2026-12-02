# Musical Instruments Marketplace

Monorepo (npm workspaces) with a separate **server** and **client**, runnable together with one command and deployable independently.

| Part     | Stack                                                                                              |
| -------- | -------------------------------------------------------------------------------------------------- |
| `server` | Node.js, Express 5, TypeScript, PostgreSQL, Drizzle ORM, Zod, Vitest/Supertest                     |
| `client` | React 19, TypeScript, Vite, Tailwind CSS v4, Redux Toolkit + RTK Query, Vitest/Testing Library/MSW |
| Tooling  | ESLint (flat config), Prettier, GitHub Actions CI/CD, Docker                                       |

```
.
├── server/            Express API (src/, drizzle/ migrations, Dockerfile)
├── client/            React SPA (src/, Dockerfile, nginx config)
├── .github/workflows/ ci.yml (checks) + cd.yml (publish images / deploy)
├── docker-compose.yml production-like stack (db + server + client)
└── package.json       workspace root & shared scripts
```

## Prerequisites

- Node.js 24 (`nvm use`)
- PostgreSQL running locally — e.g. [Postgres.app](https://postgresapp.com/) or `brew install postgresql`, or `docker compose up db`

## Getting started

```bash
npm install
cp server/.env.example server/.env     # then adjust DATABASE_URL
createdb instruments_marketplace       # skip if using `docker compose up db`
npm run db:migrate
npm run db:seed
npm run dev                            # server :4000 + client :5173
```

Open http://localhost:5173. In dev the client calls `/api/*`, and Vite proxies it to the Express server, so there are no CORS issues and no hard-coded URLs.

## Scripts (run from the root)

| Command               | What it does                                            |
| --------------------- | ------------------------------------------------------- |
| `npm run dev`         | Start server (tsx watch) and client (Vite) together     |
| `npm run build`       | Build both apps                                         |
| `npm run lint`        | ESLint across the repo (`lint:fix` to autofix)          |
| `npm run format`      | Prettier write (`format:check` to verify)               |
| `npm run typecheck`   | TypeScript checks for both apps                         |
| `npm test`            | Unit tests for both apps                                |
| `npm run check`       | lint + format check + typecheck + tests (same as CI)    |
| `npm run db:generate` | Generate a SQL migration from `server/src/db/schema.ts` |
| `npm run db:migrate`  | Apply migrations                                        |
| `npm run db:seed`     | Insert sample data (only into an empty table)           |
| `npm run db:studio`   | Open Drizzle Studio                                     |

Run a script in one app only with `-w`, e.g. `npm run test:watch -w client`.

### Changing the database schema

1. Edit `server/src/db/schema.ts`
2. `npm run db:generate` → commit the new file in `server/drizzle/`
3. `npm run db:migrate`

CI fails if the schema and the committed migrations are out of sync.

## Client state & API (Redux Toolkit)

```
client/src/
├── app/store.ts        configureStore + makeStore() factory; RootState / AppDispatch types
├── app/hooks.ts        typed useAppDispatch / useAppSelector — use these, not the plain hooks
├── services/api.ts     the single RTK Query `api` (base URL, tag types)
└── features/<feature>/
    ├── <feature>Api.ts     endpoints via api.injectEndpoints(...) → generated hooks
    ├── <feature>Slice.ts   createSlice for client-only state
    └── *.test.tsx          tests with renderWithProviders + MSW handlers
```

- **Server data** (anything from `/api`) goes through **RTK Query** — don't copy it into slices.
- **Client-only state** (filters, UI, cart draft…) goes in **slices**, added to `combineSlices(...)` in `app/store.ts`.
- **Tests** render with `renderWithProviders` (`src/test/render.tsx`), which creates a fresh store per test; API calls are mocked with MSW (`src/test/server.ts`, override per test with `server.use(...)`).

## Git conventions

Enforced locally by [husky](https://typicode.github.io/husky/) hooks (installed automatically by `npm install`) and again in CI on pull requests.

**Branches** (`pre-commit` → `scripts/check-branch-name.sh`):

- `main`, `stage`, `develop`
- `feat/<task>`, `fix/<task>`, `style/<task>` — `<task>` is a task number or short name, e.g. `feat/123`, `fix/cart-total`, `style/MIM-42-header`

**Commit messages** (`commit-msg` → [commitlint](https://commitlint.js.org/), [Conventional Commits](https://www.conventionalcommits.org/)):

```
<type>(<optional scope>): <subject>

feat(client): add instrument card
fix(server): return 404 for missing instrument
```

Allowed types: `build`, `chore`, `ci`, `docs`, `feat`, `fix`, `perf`, `refactor`, `revert`, `style`, `test`.

## CI/CD

- **CI** (`.github/workflows/ci.yml`, on PRs and pushes to `main`):
  branch & commit naming (PRs) → ESLint → Prettier check → typecheck → tests → migrations against a real Postgres service → build apps and Docker images.
- **CD** (`.github/workflows/cd.yml`, after CI succeeds on `main`):
  builds and pushes `ghcr.io/<owner>/<repo>-server` and `-client` images, then runs a `deploy` job — a placeholder where you plug in your host (Render, Fly.io, Railway, VPS via SSH, Kubernetes…).

## Deployment

Each app has its own Dockerfile (build context = repo root, because of the shared lockfile):

- **server** — compiled Node app. Needs `DATABASE_URL`, `PORT`, `CORS_ORIGIN`. Run `node dist/db/migrate.js` as a release step before starting.
- **client** — static build served by nginx, which proxies `/api` to `API_UPSTREAM` (default `http://server:4000`). Alternatively, host `client/dist` on any static host/CDN and build with `VITE_API_URL=https://api.example.com`.

Try the production setup locally:

```bash
docker compose up --build   # http://localhost:8080
```
