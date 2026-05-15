# EcoMark — Roadmap

> EcoMark is a free, open-source map that shows how eco-friendly shops are with their packaging — per product category.

---

## Phase 0 — Validation (target: 2 weeks)

**Goal:** Confirm that consumers will open a map to find eco-friendly shops before building the full platform.

**Success criteria:** >500 unique visitors OR measurable social sharing within 30 days of launch.

| # | Deliverable | Notes |
|---|------------|-------|
| V0 | Seed data — 30–40 manually curated shops in one pilot city | OSM Overpass query + hand-curation |
| V1 | Static HTML + Leaflet.js map, GitHub Pages deploy | JSON-driven markers, colour-coded pins, empty-city banner |
| V2 | Plausible analytics, 30-day measurement window | Go/no-go decision documented |

**Not in scope for Phase 0:** backend, user accounts, reviews, self-registration, i18n.

---

## Phase 1 — Full Platform v0.1 (target: 4–6 months after validation)

**Goal:** A fully functional platform where shops self-declare packaging and users can verify declarations.

| Milestone | Focus |
|-----------|-------|
| M0 — Foundation | Monorepo, Docker Compose, CI/CD, README, CONTRIBUTING.md, .env.example |
| M1 — Data layer | ORM models, Alembic migrations, PostGIS indexes, OSM import script |
| M2 — Core API | Shop CRUD, declaration endpoints, eco score engine, map query with pagination |
| M3 — Auth | JWT with refresh token family tracking, email verification, rate limiting |
| M4 — Frontend map | Leaflet map, colour-coded markers, empty/error states, shop popup |
| M5 — Frontend list & detail | List view, filters, shop detail (bottom sheet mobile / sidebar desktop) |
| M6 — Shop owner flow | Declaration form (multi-material), score preview, shop claim |
| M7 — Reviews & trust | User reviews, Sybil resistance, moderation queue |
| M8 — i18n | English + French, locale switching, TRANSLATING.md |
| M9 — Polish & launch | Mobile audit, first-run onboarding, N+1 audit, GDPR deletion, admin CLI |

**v0.1 is complete when:** a shop owner can register, declare packaging, and a user in the pilot city can find and review that shop.

---

## Phase 2 — Community & Growth v0.2 (post-launch)

| Feature | Priority |
|---------|----------|
| Shop owner dashboard (score trend, review insights) | High |
| Admin moderation panel UI | High |
| Notification emails (new review on your shop) | Medium |
| PWA / offline map tile caching | Medium |
| Community translation via Weblate | Medium |
| Photo uploads on user reviews | Medium |
| Institutional partnerships (NGO data imports) | High |
| Grant funding applications (NLnet, MOSS, ADEME) | High |

---

## Phase 3 — Platform Expansion v0.3+

| Feature | Notes |
|---------|-------|
| Multi-city OSM auto-import | Scheduled job to pull new shops from OSM |
| Barcode scanning integration | Link product barcodes to packaging data (Open Food Facts API) |
| Read-only public API | Third-party integrations, mobile apps |
| Federation / multi-instance | Self-hosted instances sharing a common data pool |
| Mobile app (React Native) | After public API is stable |

---

## Governance

- **v0.0–v0.1:** Solo maintainer (BDFL model)
- **v0.2+:** Steering committee when ≥3 active contributors exist
- **Sustainability target:** At least one institutional partner or active grant by 6 months post v0.1 launch

---

## What We Are NOT Building

- Any paid tier or freemium model
- Proprietary data that isn't accessible via the public API
- An app that requires account creation to view the map
- Native iOS/Android apps before the web platform is stable
