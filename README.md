# EcoMark

**Find shops that care about packaging.**

EcoMark is a free, open-source map that rates commercial venues by the eco-friendliness of their packaging — per product category. Users discover where to shop with less waste. Shop owners declare what they sell and how it's packaged. The community verifies. Everyone wins.

[![License: AGPL-3.0](https://img.shields.io/badge/License-AGPL_3.0-blue.svg)](https://www.gnu.org/licenses/agpl-3.0)
[![i18n: EN FR](https://img.shields.io/badge/i18n-EN%20%7C%20FR-green)]()

---

## What it does

- **Map view** — shops plotted and colour-coded by eco score (green = great, amber = ok, red = lots of plastic)
- **List view** — filter by product category, minimum eco score, distance
- **Shop detail** — per-category score breakdown, community trust level, badges
- **Shop owner flow** — self-declare packaging per product category (loose produce: paper bags; take-away meals: aluminium containers)
- **Community verification** — users confirm or challenge declarations; Sybil-resistant trust model

---

## Project Status

| Phase | Status |
|-------|--------|
| v0.0 — Static validation map | 🔜 In planning |
| v0.1 — Full platform | 🔜 Planned (after v0.0 validates demand) |
| v0.2 — Community & growth | 💭 Roadmap |

See [ROADMAP.md](ROADMAP.md) for the full plan and [PLAN.md](PLAN.md) for the architecture decisions.

---

## Getting Started (Development)

### Prerequisites

- [Docker](https://docs.docker.com/get-docker/) + [Docker Compose](https://docs.docker.com/compose/)
- [Node.js](https://nodejs.org/) 20+ and [pnpm](https://pnpm.io/) (frontend)
- [uv](https://docs.astral.sh/uv/) (Python package manager, replaces pip/poetry)
- [Git](https://git-scm.com/)

### 1. Clone the repo

```bash
git clone https://github.com/your-org/ecomark.git
cd ecomark
```

### 2. Configure environment

```bash
cp .env.example .env
# Edit .env — at minimum set SECRET_KEY to a strong random string
# All other defaults work for local development
```

### 3. Start the stack

```bash
docker compose up -d
```

This starts:
- **PostgreSQL 16 + PostGIS** on port 5432
- **Mailpit** (local SMTP + web UI) on port 1025 / 8025
- **Plausible Analytics** (self-hosted) on port 8000 *(optional, for v0.0 analytics)*

### 4. Run database migrations

```bash
cd backend
uv run alembic upgrade head
```

### 5. Seed initial data (categories + materials)

```bash
uv run python -m app.scripts.seed
```

### 6. Start the backend API

```bash
uv run uvicorn app.main:app --reload --port 8080
```

API docs available at: [http://localhost:8080/docs](http://localhost:8080/docs)

### 7. Start the frontend

```bash
cd frontend
pnpm install
pnpm dev
```

App available at: [http://localhost:5173](http://localhost:5173)

---

## Running Tests

### Backend

```bash
cd backend
uv run pytest                          # all tests
uv run pytest -k test_geo              # geo query tests only
uv run ruff check .                    # linting
uv run ruff format --check .           # formatting
uv run mypy app/                       # type checking
```

### Frontend

```bash
cd frontend
pnpm test                              # vitest (unit tests)
pnpm lint                              # eslint
pnpm format:check                      # prettier
pnpm tsc --noEmit                      # type checking
```

### All quality gates (run before committing)

```bash
# From repo root:
make check                             # runs all backend + frontend quality gates
```

---

## Seeding a New City (OSM Import)

To seed shops from OpenStreetMap for a city:

```bash
cd backend
uv run python -m app.scripts.import_osm --city "Lyon" --country "France"
```

This queries the Overpass API and imports amenities tagged as shops/markets/restaurants. You will then manually review and add packaging declarations.

The Overpass query template is in `scripts/overpass_query.overpassql` — edit it to adjust which amenity types are imported.

---

## Project Structure

```
ecomark/
├── validation/              # Phase 0 — static HTML map (no backend)
│   ├── index.html
│   ├── data/shops.json      # seed data for pilot city
│   └── README.md
├── backend/                 # FastAPI application
│   ├── pyproject.toml       # all Python config: deps, ruff, mypy, pytest
│   ├── app/
│   │   ├── main.py
│   │   ├── api/v1/          # route handlers grouped by resource
│   │   ├── models/          # SQLAlchemy ORM models
│   │   ├── schemas/         # Pydantic request/response schemas
│   │   ├── services/        # business logic (scoring engine, trust, etc.)
│   │   ├── db/              # Alembic config + migrations
│   │   └── core/            # config, security, i18n, dependencies
│   └── tests/
├── frontend/                # React SPA
│   ├── package.json
│   ├── src/
│   │   ├── features/        # feature-sliced: shops/, map/, auth/, reviews/
│   │   ├── components/      # shared UI components
│   │   ├── pages/           # route-level components
│   │   ├── i18n/            # en.json, fr.json translation files
│   │   ├── hooks/
│   │   └── lib/             # API client, utils, constants
│   └── tests/
├── docs/
│   └── adr/                 # Architecture Decision Records
├── docker-compose.yml
├── .env.example
├── CLAUDE.md                # development rules (read this first)
├── CONTRIBUTING.md
├── TRANSLATING.md
├── CHANGELOG.md
├── ROADMAP.md
└── PLAN.md                  # full architecture plan
```

---

## Architecture Overview

```
                    ┌─────────────┐
                    │   Browser   │
                    └──────┬──────┘
                           │ HTTPS
              ┌────────────▼───────────┐
              │   React + Vite SPA     │
              │   Leaflet.js + OSM     │
              │   react-i18next        │
              └────────────┬───────────┘
                           │ /api/v1/
              ┌────────────▼───────────┐
              │   FastAPI (Python)     │
              │   JWT auth             │
              │   Eco score engine     │
              └──────┬─────────────────┘
                     │
         ┌───────────▼────────────┐
         │  PostgreSQL + PostGIS  │
         │  GIST index on geom    │
         │  Soft deletes          │
         └────────────────────────┘
```

**Key design constraints:**
- All shop queries use `ST_DWithin` on a GIST-indexed geometry column
- Map query radius is capped at 50 km server-side
- Eco scores are materialised on write (computed asynchronously, not on every request)
- Refresh tokens use family tracking to detect reuse/theft

---

## Eco Score Model

Shops are rated per **product category** (e.g., fresh produce, take-away, personal care), not as a single number. The per-category scores are aggregated into one badge shown on the map.

**Material scores (0–10):**

| Score | Material |
|-------|----------|
| 10 | No packaging (bulk / bring your own) |
| 9 | Glass — reusable + deposit return |
| 8 | Paper / cardboard — recycled or FSC |
| 7 | Aluminium / metal |
| 5 | Bioplastic / compostable *(requires industrial composting)* |
| 4 | Recycled plastic |
| 2 | Conventional plastic |
| 0 | Single-use plastic |

**Map colours:** 0–3 🔴 · 4–6 🟡 · 7–10 🟢

See [ADR-003](docs/adr/ADR-003-scoring-model.md) for full rationale.

---

## Self-Hosting

To run your own EcoMark instance:

1. Clone the repo and copy `.env.example` to `.env`
2. Set all required env vars (see `.env.example` for the full list including `SECRET_KEY`, `DATABASE_URL`, `SMTP_HOST`)
3. Run `docker compose up -d`
4. Run migrations: `docker compose exec backend uv run alembic upgrade head`
5. Seed data: `docker compose exec backend uv run python -m app.scripts.seed`
6. Put a reverse proxy (nginx or Caddy) in front of port 8080 (API) and 5173/built frontend

A `DEPLOYMENT.md` with nginx/Caddy config examples is included in the repo.

**Tile server:** By default EcoMark uses OSM's public tile servers. If your instance receives significant traffic, switch to a self-hosted tile server via the `TILE_URL` env var. See [ADR-006](docs/adr/ADR-006-map-provider.md).

---

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) first — it covers setup, test commands, commit style, and the PR checklist.

All contributions must:
- Pass the full quality gate (`make check`)
- Include tests for new behaviour
- Update [CHANGELOG.md](CHANGELOG.md) under `[Unreleased]`
- Follow the [Conventional Commits](https://www.conventionalcommits.org/) spec

### Adding a translation

See [TRANSLATING.md](TRANSLATING.md). Translation files live in `frontend/src/i18n/`. Open a PR with your new `<locale>.json` file.

---

## Architecture Decision Records

Key decisions are documented in [`docs/adr/`](docs/adr/):

| ADR | Decision |
|-----|---------|
| [ADR-001](docs/adr/ADR-001-tech-stack.md) | FastAPI + PostgreSQL/PostGIS + React + Vite |
| [ADR-002](docs/adr/ADR-002-license.md) | AGPL-3.0 license |
| [ADR-003](docs/adr/ADR-003-scoring-model.md) | Per-category eco score model |
| [ADR-004](docs/adr/ADR-004-lean-mvp.md) | Lean MVP: static map before platform build |
| [ADR-005](docs/adr/ADR-005-authentication.md) | JWT with refresh token family tracking |
| [ADR-006](docs/adr/ADR-006-map-provider.md) | Leaflet.js + OpenStreetMap |

---

## License

[AGPL-3.0](LICENSE) — see [ADR-002](docs/adr/ADR-002-license.md) for why.

Free to use, study, modify, and distribute. If you run a modified version as a network service, you must publish your changes under the same license.
