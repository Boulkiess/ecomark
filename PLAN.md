# EcoMark — Product & Architecture Plan

> Free, open-source map and rating platform for eco-friendly commercial venues.
> Every shop, rated by what packaging it uses — so consumers can vote with their feet.

---

## Validation Experiment (Before Any Platform Code)

The riskiest assumption is: *consumers will use a map to find eco-friendly shops and change where they shop as a result.* This must be tested before building the full platform.

**v0.0 — Static Validation Map (2 weeks)**
- Hand-curate 30–40 shops in one pilot city (e.g., Paris or Lyon)
- Build a static HTML + Leaflet.js map, data stored as JSON (no backend)
- Pre-compute eco scores manually for the seed set
- Deploy to GitHub Pages (free, open source, zero infra)
- Measure with Plausible Analytics (self-hosted, GDPR-compliant, open source)
- Seed data from: OSM amenity data + manual NGO partnerships (zero-waste shop associations)
- **30-day experiment window:** measure unique visitors, return visits, geographic spread, share events
- **Proceed to v0.1 if:** >500 unique visitors in 30 days OR demonstrable social sharing (community signal). Otherwise: reassess the premise before building the platform.

**Supply-side seeding strategy:**
- Partner with one zero-waste shop association (they exist in every major French/European city) who will register 20+ shops in exchange for a featured placement
- This solves cold-start AND provides credibility validation simultaneously

---

## Vision

Plastic waste from retail packaging is one of the most preventable sources of household waste. The blocker isn't consumer will — it's information: people don't know where to buy groceries in glass jars, which bakery uses paper bags, or which take-away place skips the plastic lid.

EcoMark solves the information problem. It is a map and directory of commercial venues rated on the eco-friendliness of their packaging, per product category. Shops self-declare what they sell and what materials they use. Users confirm or challenge those declarations. Over time, shops that reduce their packaging score better — and score better shops attract more customers.

The app is free, open source (AGPL-3.0), and built entirely on open technology.

---

## Premises

1. **Consumers want to make better choices but lack local information.** Eco-labeling exists at the product level (e.g., organic labels) but not at the shop + category level. A map fills that gap.
2. **Shops respond to customer incentives.** A visible eco score creates a reputational incentive to reduce packaging, especially for locally-owned shops competing on values.
3. **Self-declaration is the only scalable data entry model.** Manual auditing of every shop in every city is impossible. Self-declaration with community verification is the only path.
4. **Per-category scoring is more useful than a single shop score.** A shop may be excellent for bulk dry goods and poor for personal care products. Collapsing this to one number loses the actionable signal.
5. **Open source and community-driven is the right business model.** No subscription fees, no lock-in, no ad targeting. Credibility requires independence.

---

## App Name & Identity

**Name:** EcoMark
**Tagline:** *Find shops that care about packaging.*
**License:** AGPL-3.0
**i18n:** English (en) + French (fr) at launch. Community-contributed translations thereafter.

---

## Core User Flows

### Consumer
1. Open the app → sees a map of shops near them, color-coded by eco score
2. Taps a shop → sees overall eco score + breakdown by product category
3. Filters by category (e.g., "groceries", "takeaway") and minimum eco score
4. Switches to list view → sorted by distance or eco score
5. Submits a review: confirms or challenges the shop's declared packaging

### Shop Owner
1. Registers an account, claims or creates their shop listing
2. Declares packaging per product category (e.g., "loose vegetables: paper bags", "prepared meals: aluminium containers")
3. Sees their current eco score and how to improve it
4. Receives notifications when users confirm or challenge their declarations

---

## Rating System

### Material Hierarchy (0–10 eco points per material)

| Score | Material |
|-------|----------|
| 10 | No packaging (bulk, bring your own container) |
| 9 | Glass (reusable, accepted for return) |
| 8 | Paper / cardboard (recycled or FSC) |
| 7 | Aluminium / metal (easily recycled) |
| 5 | Bioplastic / compostable material (requires industrial composting — not equivalent to glass/paper in practice) |
| 4 | Recycled plastic (rPET, etc.) |
| 2 | Conventional plastic |
| 0 | Single-use plastic (straws, bags, film) |

### Category Score

Each shop declares one or more materials per product category.
Category score = average of the material scores declared for that category.

### Shop Aggregate Score

Weighted average of all category scores (weights reflect category breadth, e.g., a category with 5 declared material types counts more than one with 1).

### Trust Adjustment

- Declared but unverified: score shown with an "unverified" badge.
- 3+ user confirmations: "community-verified" badge, score shown at full weight.
- 1+ credible user challenge (with photo evidence): score shown at 50% weight, flagged for moderation.
- Admin override: score locked at audited value.

**Sybil resistance mechanisms (v0.1+):**
- Minimum 7-day account age before a verification counts toward community-verified status
- Max 1 verification per user per shop (prevents sockpuppet pile-on)
- IP diversity check: if 3 verifications come from the same /24 subnet, they are collapsed to 1 vote
- Challenge mechanism is deferred to v0.1 with moderation panel — shipping challenges without moderation creates a denial-of-service vector against shops (competitors could mass-challenge rivals)

**Note:** In v0.0 (static validation map), there is no trust system — scores are manually curated and all shops are marked "editorially reviewed."

---

## Product Categories

Initial set (extensible by admins):

- Fresh produce (fruits, vegetables)
- Dry goods / bulk (grains, legumes, pasta)
- Dairy & eggs
- Meat & fish
- Bread & pastry
- Beverages
- Frozen foods
- Personal care & cleaning
- Prepared meals / take-away
- Non-food retail (household goods, clothing)

---

## Competitive Landscape

| Competitor | Scope | Advantage vs EcoMark |
|------------|-------|----------------------|
| Open Food Facts | Product-level packaging data | Millions of products; but **product ≠ shop** — OFE doesn't tell you which shops near you stock low-waste goods |
| OpenStreetMap | Shop locations + some tags | Global coverage; but no eco scoring, no community verification workflow |
| Google Maps | Shop locations, reviews, attributes | Distribution; but no eco-packaging focus and not open source |
| Yuka / CodeCheck | Product barcode scanning | Mobile-first; but product-level only, no shop-level aggregation |
| Local gov initiatives | City-specific green shop directories | Official credibility; but siloed, rarely updated, no community layer |

**EcoMark's durable advantage:** shop-level + category-level granularity, open data (AGPL), community verification, self-hostable. None of the above are all of these simultaneously.

**Key risk:** Google Maps could add an eco-packaging attribute to business profiles in a single product update. EcoMark's defense is community trust, open data, and AGPL licensing (any SaaS fork must be open).

---

## Sustainability & Funding

The project is AGPL-3.0. No subscription model. Funding options to pursue before launch:

| Source | Type | Timeline |
|--------|------|----------|
| NLNet Foundation (EU) | Grant | 3–6 months application |
| Mozilla Open Source Support | Grant | Rolling applications |
| Open Collective | Community donations | At launch |
| French ADEME / ANCT | Public sector grant | 6–12 months |
| Zero-waste NGO partnerships | In-kind (data + promotion) | Pre-launch |

**Sustainability rule:** If the project does not have at least one institutional partner (NGO, city, or grant) within 6 months of the v0.1 launch, pause new feature development and reassess.

---

## Technical Architecture

### Stack

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| Backend API | FastAPI (Python 3.12+) | Async, typed, auto OpenAPI docs, active ecosystem |
| Database | PostgreSQL 16 + PostGIS | Best-in-class geo support, open source |
| Frontend | React 18 + TypeScript + Vite | Fast builds, strong ecosystem, required by user |
| Map | Leaflet.js + OpenStreetMap tiles | Fully open source, no API key required |
| State / data fetching | TanStack Query (React Query) | Server state, caching, background refresh |
| UI state | Zustand | Lightweight, no boilerplate |
| i18n | react-i18next (frontend) + Babel (backend) | Standard, well-maintained |
| Auth | JWT (access + refresh) | Stateless, easy to extend to OAuth later |
| Email | self-hosted SMTP / Mailpit (dev) | No SaaS dependency |
| Container | Docker + Docker Compose | Reproducible local dev and deployment |
| Code quality | ruff, mypy, pytest (backend); ESLint, Prettier, Vitest (frontend) | Per CLAUDE.md |

### Repository Layout

```
ecomark/
├── backend/                  # FastAPI application
│   ├── pyproject.toml        # All Python config (deps, ruff, mypy, pytest)
│   ├── app/
│   │   ├── main.py
│   │   ├── api/              # Route handlers, grouped by resource
│   │   ├── models/           # SQLAlchemy ORM models
│   │   ├── schemas/          # Pydantic request/response schemas
│   │   ├── services/         # Business logic (scoring engine, etc.)
│   │   ├── db/               # Alembic migrations, session management
│   │   └── core/             # Config, security, i18n
│   └── tests/
├── frontend/                 # React SPA
│   ├── package.json
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── features/         # Feature-sliced: shops, map, auth, etc.
│   │   ├── i18n/             # Translation files (en.json, fr.json)
│   │   ├── hooks/
│   │   └── lib/              # API client, utils
│   └── tests/
├── docker-compose.yml
├── CLAUDE.md
├── CHANGELOG.md
├── README.md
└── PLAN.md
```

### Data Model

```
User
  id, email, password_hash, role (consumer | shop_owner | moderator | admin)
  created_at, verified_at, locale, deleted_at (soft delete)

Shop
  id, name, slug (UNIQUE constraint at DB level), description
  address, city, country, postal_code
  lat, lng, geom (PostGIS Point — GIST index required)
  owner_id (FK User, nullable — claimed shops)
  status (pending | active | suspended)
  created_at, updated_at, deleted_at (soft delete)

ProductCategory
  id, slug, name_en, name_fr, icon, sort_order

PackagingMaterial
  id, slug, name_en, name_fr, eco_score (0–10)

ShopCategoryDeclaration
  id, shop_id, category_id
  notes (text, optional)
  declared_at, declared_by (FK User)

ShopDeclarationMaterial  ← junction table (1 declaration → N materials)
  declaration_id (FK ShopCategoryDeclaration)
  material_id (FK PackagingMaterial)
  PRIMARY KEY (declaration_id, material_id)

EcoScore (materialized / computed on write)
  shop_id + category_id  ← COMPOSITE PK (shop_id, category_id)
  category_id = NULL means the aggregate row
  raw_score (float, NULL when no declarations exist — never divide by zero)
  trust_level (unverified | community_verified | moderated)
  score_version (int, incremented on each recompute — enables trend charts in v0.2)
  last_computed_at

UserReview
  id, shop_id, user_id, category_id (nullable)
  action (confirm | challenge), evidence_url (nullable, max 2048 chars, validated as HTTPS URL)
  created_at, moderated_at, moderation_outcome

Badge
  id, shop_id, badge_type (e.g., plastic_free, bulk_hero, glass_champion)
  awarded_at, awarded_by
  UNIQUE(shop_id, badge_type)  ← prevents duplicate badges
```

**Required DB indexes (must be in M1 migrations):**
- `GIST index on Shop.geom` (critical for ST_DWithin performance)
- `INDEX on EcoScore(shop_id)` for shop detail joins
- `INDEX on UserReview(shop_id, created_at)` for listing reviews
- `INDEX on Shop(status)` for filtering active shops

### API Structure (REST — all routes under `/api/v1/`)

```
GET  /api/v1/shops?lat=&lng=&radius=&bbox=&category=&min_score=&cursor=  # map/list query
                                                                           # radius capped at 50km server-side
                                                                           # bbox= alternative for viewport queries
                                                                           # cursor= for pagination
GET  /api/v1/shops/{slug}                                    # shop detail (eager-loads EcoScore via JOIN)
POST /api/v1/shops                                           # create shop (auth)
PUT  /api/v1/shops/{slug}                                    # full update (owner/admin)
PATCH /api/v1/shops/{slug}                                   # partial update (owner/admin)

GET  /api/v1/shops/{slug}/declarations                       # packaging declarations
POST /api/v1/shops/{slug}/declarations                       # declare packaging (owner)
PATCH /api/v1/shops/{slug}/declarations/{id}                 # update declaration (owner)

GET  /api/v1/shops/{slug}/reviews                            # community reviews
POST /api/v1/shops/{slug}/reviews                            # submit review (auth, rate-limited: 5/day per user)

GET  /api/v1/categories                                      # product categories
GET  /api/v1/materials                                       # packaging materials + scores

POST /api/v1/auth/register    # rate-limited: 3/hour per IP
POST /api/v1/auth/login       # rate-limited: 10/hour per IP
POST /api/v1/auth/refresh     # refresh token rotation (family tracking for reuse detection)
POST /api/v1/auth/verify-email

GET  /api/v1/users/me
PATCH /api/v1/users/me
DELETE /api/v1/users/me       # GDPR deletion (soft delete, anonymises associated reviews)
```

**Security constraints:**
- `evidence_url`: validated as HTTPS URL, max 2048 chars, stored only — not fetched server-side (SSRF prevention)
- `slug` uniqueness enforced at DB level (UNIQUE constraint), not just application level
- JWT refresh token family tracking: reuse of a consumed refresh token revokes the entire family
- All mutating endpoints require explicit role check (owner OR admin, never just "authenticated")

---

## UI Spec — Core Decisions

**Map pin design:**
- Colour thresholds: 0–3 = red, 4–6 = amber, 7–10 = green (accessible: also use icon shape, not colour alone)
- Pin shows aggregate score as a number inside a coloured circle
- Persistent legend widget bottom-right: "EcoScore: 0–3 🔴 Poor · 4–6 🟡 OK · 7–10 🟢 Great"

**Shop detail (mobile — bottom sheet; desktop — sidebar):**
- Order: Shop name → aggregate badge → address + hours → per-category score bar chart → trust badge → reviews
- Category scores as horizontal bar chart (not a table) — readable at a glance
- Bottom sheet slides up on pin tap; full-screen on swipe-up

**Empty states (all must be specified before M4):**
- No shops in visible area: "No shops in this area yet. [Browse the pilot city →] or [Suggest a shop]"
- Zero-result filter: "No shops match these filters. [Clear filters]"
- Map tile load failure: skeleton grey tiles + "Map unavailable — retrying…" toast
- v0.0 outside pilot city: detect viewport → show banner "EcoMark is piloting in [City]. [See pilot map →]"

**First-run onboarding (v0.1):**
- One-time overlay on first visit: "EcoMark shows how eco-friendly shops are with their packaging. Green = great, red = lots of plastic." Dismiss on tap.

## v0.0 — Validation Feature Set (Static Map, 2 weeks)

- [ ] Static HTML + Leaflet.js map with 30–40 manually curated shops
- [ ] Shop data as JSON file (categories, scores, address, hours)
- [ ] Simple marker color-coding by aggregate eco score
- [ ] Shop popup on click (name, categories, score breakdown)
- [ ] GitHub Pages deployment + Plausible analytics (self-hosted)
- [ ] OSM-seeded shop locations (coordinates from OSM Overpass API query)
- [ ] Basic responsive layout (mobile-readable)
- [ ] English only for v0.0

## Full Platform Feature Set (v0.1) — After Validation

- [ ] Shop map view (Leaflet + OSM, clustered markers color-coded by eco score)
- [ ] Shop list view (sortable by distance / eco score, filterable by category)
- [ ] Shop detail page (name, address, category scores, badge list)
- [ ] Shop search (by name or address/city)
- [ ] Shop self-registration (owner creates listing, claims address)
- [ ] Packaging declaration form (owner declares material per category)
- [ ] Eco score engine (compute from declarations)
- [ ] User registration + email verification + login
- [ ] User review submission (confirm / challenge a declaration)
- [ ] i18n: English + French
- [ ] Responsive design (mobile-first)
- [ ] Docker Compose local dev setup

## Post-Platform (v0.2+)

- Shop owner dashboard (analytics: views, score trend, reviews received)
- Photo upload for user reviews (evidence)
- Admin moderation panel (resolve challenges, lock scores, manage shops)
- Notification emails (new review on your shop, score changed)
- OpenStreetMap import (pre-populate shops from OSM amenity data)
- PWA / offline map caching
- Barcode scanning (look up product packaging on the go)
- Third-party API (read-only, for integrations)
- Community translation management (Weblate or similar)

---

## Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|-----------|
| Shop gaming (false declarations) | Erodes trust | Community verification + photo evidence + moderation layer |
| Cold start (no shops on map at launch) | Low initial utility | OSM import script to seed shops; manual curation for pilot city |
| Shops ignore the platform | No network effect | Launch with a curated set of eco-friendly shops; PR to local media |
| Score complexity confuses users | Low engagement | Show one aggregate badge on the map; detail only on click |
| Moderation burden | Unsustainable | Threshold-based automation (3 confirmations = verified); human moderators only for escalations |
| GDPR / privacy | Legal risk | Minimal data collection; user data deletion endpoint; no tracking |

---

## Open Source Strategy

- License: **AGPL-3.0** (requires derivative works to be open-sourced, even when run as SaaS)
- Hosting: self-hostable via Docker Compose; official hosted instance at ecomark.app (TBD)
- Contributions: CONTRIBUTING.md + GitHub Issues + Discussions
- Translations: community-contributed via a dedicated translation tool (Weblate or GitHub PRs)
- Governance: BDFL model initially (solo maintainer), transition to steering committee when community grows

---

## Development Milestones

### Phase 0 — Validation (2 weeks, static, no backend)
| Milestone | Deliverables |
|-----------|-------------|
| V0 — Seed data | OSM Overpass query + example query committed to repo; manual curation of 30–40 shops; JSON seed file with documented schema |
| V1 — Static map | HTML + Leaflet.js map, JSON-driven markers, colour-coded pins (per UI spec), popup with scores, empty-city banner, GitHub Pages deploy |
| V2 — Analytics | Self-hosted Plausible; 30-day measurement window; go/no-go criteria: >500 uniques OR social shares within 30 days |

### Phase 1 — Full Platform (after validation confirms demand)
| Milestone | Deliverables |
|-----------|-------------|
| M0 — Foundation | Repo structure, Docker Compose (`postgis/postgis` image), FastAPI skeleton, React + Vite skeleton, CI config (ruff, mypy, pytest, eslint, prettier, tsc, vitest); **README quickstart**; **.env.example**; **CONTRIBUTING.md** (setup, test commands, PR checklist); **self-hosting doc stub** (env var inventory, reverse proxy example) |
| M1 — Data layer | All ORM models (with corrected data model above), Alembic migrations, required DB indexes (GIST + all listed), seed data (categories + materials); **OSM import script** (`scripts/import_osm.py --city=<name>`); ETL from V0 JSON → DB with explicit field mapping |
| M2 — Core API | Shop CRUD, declaration endpoints (junction table), eco score engine (zero-declaration → NULL, not 0); map query with radius cap + bbox + cursor pagination; eager-load EcoScore via JOIN; rate limiting on auth + review endpoints; tests including geo query correctness |
| M3 — Auth | User registration, email verification, JWT auth with refresh token family tracking; protected endpoints with explicit role checks; rate limits on register/login |
| M4 — Frontend map | Leaflet map, shop markers, cluster (Leaflet.MarkerCluster), colour coding per spec, shop popup, **all empty/error states** (no shops, map failure, outside pilot area) |
| M5 — Frontend list & detail | List view, filters, shop detail page (bottom sheet mobile / sidebar desktop), category score bar chart |
| M6 — Shop owner flow | Declaration form (supports multiple materials per category), score preview, shop claim workflow |
| M7 — Reviews & trust | Review submission, Sybil resistance (account age, IP /24 collapsing, 1-per-user), moderation queue UI |
| M8 — i18n | EN + FR translation files; locale switching; backend locale-aware responses; **TRANSLATING.md** (JSON file location, key convention, GitHub PR workflow) |
| M9 — Polish & launch | Mobile responsiveness audit (thumb zones, touch targets ≥44px), first-run onboarding overlay, performance audit (N+1 check), GDPR deletion endpoint, admin CLI for seeding/scoring |

---

## NOT in scope (v0.1)

- Native mobile apps (iOS / Android)
- Barcode scanning
- Push notifications
- Payment / monetization of any kind
- Admin panel UI (CLI commands for M0 admin tasks)
- Federated / multi-instance architecture

---

<!-- AUTONOMOUS DECISION LOG -->
## Decision Audit Trail

| # | Phase | Decision | Classification | Principle | Rationale | Rejected |
|---|-------|----------|----------------|-----------|-----------|---------|
| 1 | Planning | App name: EcoMark | Taste | P3 | User selected from presented options | Verdure, Wasteless, LeafMap |
| 2 | Planning | Rating: per product category | Taste | P1 | More actionable signal; user confirmed | Per-shop aggregate only |
| 3 | Planning | Backend: FastAPI over Django | Mechanical | P5 | Pure API backend, async, lighter | Django (overkill for API-only) |
| 4 | Planning | Database: PostgreSQL + PostGIS | Mechanical | P3 | Best geo support, open source | SQLite (no geo), MySQL (weaker PostGIS) |
| 5 | Planning | License: AGPL-3.0 | Mechanical | P6 | Requires derivative SaaS to be open; aligns with mission | MIT (too permissive for community project) |
| 6 | Planning | Auth: JWT (no Keycloak at MVP) | Mechanical | P5 | Keycloak is overkill for MVP; JWT is simple and extensible | Keycloak, Auth0 (non-free) |
| 7 | CEO | Bioplastic score 6→5 | Mechanical | P3 | Industrial composting required; score 6 overstates real-world benefit | Keep at 6 |
| 8 | CEO | Add static validation v0.0 before platform build | User Challenge | P1 | User confirmed: validate before engineering the full stack | Build full platform first |
| 9 | CEO | Add competitive analysis section | Mechanical | P1 | Completeness; missing context for strategic decisions | Skip |
| 10 | CEO | Add sustainability/funding section | Mechanical | P1 | Completeness; solo AGPL project without funding path is high burnout risk | Skip |
| 11 | CEO | Sybil resistance mechanisms added | Mechanical | P1 | Self-declaration model requires trust infrastructure from day one | Defer to v0.2 |
| 12 | CEO | Challenge mechanism deferred to v0.1 (needs moderation panel) | Mechanical | P5 | Shipping challenges without moderation = DoS vector against shops | Ship challenge in v0.0 |
| 13 | CEO | OSM import moved from M9 to M1 | Mechanical | P2 | Data layer milestone is the right home; needed before full platform launches | Keep at M9 |
| 14 | Design | Color thresholds: 0-3 red / 4-6 amber / 7-10 green | Mechanical | P5 | Standard 3-tier traffic-light; accessible with shape supplement | Custom scale |
| 15 | Design | Mobile: bottom sheet for shop detail | Taste | P5 | Standard map app pattern; thumb-reachable; Leaflet native | Desktop-style modal on mobile |
| 16 | Design | Empty/error states moved from M9 to M4 | Mechanical | P2 | Empty states are features, not polish; define alongside the feature | Keep at M9 |
| 17 | Design | Empty-city state added to v0.0 scope | Mechanical | P1 | Any user outside pilot city sees an empty map — must be handled | Defer to v0.1 |
| 18 | Design | First-run onboarding overlay added | Mechanical | P1 | Score scale is non-obvious; one-time overlay costs ~30min | Skip |
| 19 | Eng | ShopCategoryDeclaration: add junction table for multiple materials | Mechanical | P1 | Plan text says "one or more materials"; single FK can't represent this | Use array field |
| 20 | Eng | EcoScore PK: composite (shop_id, category_id) | Mechanical | P5 | Single shop_id PK prevents storing per-category rows | Single PK with separate category column |
| 21 | Eng | Add GIST index on Shop.geom | Mechanical | P1 | Without it, ST_DWithin does a full table scan; kills map query at 1000+ shops | Add later |
| 22 | Eng | Add radius cap (50km) + viewport bbox query + cursor pagination | Mechanical | P1 | Unbounded queries are a DoS vector; bbox is the dominant access pattern for maps | Add later |
| 23 | Eng | API: /api/v1/ prefix from day one | Mechanical | P5 | Adding versioning later requires a breaking change for all clients | No versioning |
| 24 | Eng | API: add PATCH endpoints alongside PUT | Mechanical | P5 | Declaration partial updates need PATCH; PUT-only forces full resend | Skip PATCH |
| 25 | Eng | Evidence_url: HTTPS-only, no server-side fetch (SSRF prevention) | Mechanical | P1 | Any server-side fetch of user-supplied URLs is an SSRF vector | Allow HTTP |
| 26 | Eng | Slug: UNIQUE constraint at DB level, not app level | Mechanical | P5 | Race condition on concurrent creates otherwise | App-level only |
| 27 | Eng | JWT: refresh token family tracking (reuse detection) | Mechanical | P1 | Token theft goes undetected without family tracking | Simple expiry |
| 28 | Eng | Score engine: NULL for zero declarations, not 0 | Mechanical | P5 | Score of 0 = terrible; NULL = unknown — semantically different | Default to 0 |
| 29 | Eng | Score versioning column added to EcoScore | Mechanical | P1 | v0.2 trend chart has no data without version tracking | Add in v0.2 |
| 30 | Eng | N+1: JOIN EcoScore in map query | Mechanical | P1 | 500 shops in viewport = 500+ extra queries without JOIN | Add later |
| 31 | DX | README quickstart + .env.example + CONTRIBUTING.md to M0 | Mechanical | P1 | Every contributor is blocked on day one without this | Add in M1 |
| 32 | DX | Self-hosting doc stub to M0 | Mechanical | P1 | Stated audience (self-hosters) cannot proceed without env var inventory | Add in M1 |
| 33 | DX | OSM import promoted to M1 (from M9) | Mechanical | P2 | Self-hosters need data seeding path; M9 is too late | Keep at M9 |
| 34 | DX | TRANSLATING.md added to M8 | Mechanical | P1 | Community translators have no documented entry point without it | Add informally |
| 35 | DX | Translations: GitHub PR workflow for v0.1, Weblate for v0.2 | Taste | P5 | No Weblate infra to set up in v0.1; GitHub PRs are simpler | Weblate from day one |
