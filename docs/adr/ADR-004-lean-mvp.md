# ADR-004 — Lean MVP: Static Validation Map Before Platform Build

**Status:** Accepted  
**Date:** 2026-05-15  
**Deciders:** Initial planning session (confirmed by autoplan CEO review)

---

## Context

The original plan proposed building a full-stack platform (FastAPI + PostgreSQL + React, 10 milestones) as the first deliverable. The autoplan CEO review identified this as high risk: the core user assumption — that consumers will use a map to find eco-friendly shops and change their behaviour — had not been validated.

## Decision

**Build a static validation map first (v0.0), before writing any platform code.**

v0.0 is:
- A static HTML + Leaflet.js page
- Shop data stored as a JSON file (no backend, no database)
- 30–40 manually curated shops in one pilot city
- Deployed to GitHub Pages (free, zero infrastructure)
- Measured with self-hosted Plausible Analytics

The full platform (v0.1) is built only if v0.0 clears the success criteria.

## Success Criteria (go/no-go for v0.1)

**Proceed if:** >500 unique visitors within 30 days of launch, OR measurable organic social sharing (community signal), OR a partner organisation actively promotes the platform to their members.

**Pause and reassess if:** below 100 unique visitors with no organic sharing after 30 days.

## Rationale

The "information gap" hypothesis (people lack local eco-shop information) is real and documented in sustainable consumption literature. However, converting stated intent into changed behaviour is a separate and harder problem. The static map tests this cheaply:

- **Cost to build v0.0:** ~2 weeks (vs. 4–6 months for v0.1)
- **Cost of being wrong:** 2 weeks of throwaway code, not 6 months of platform engineering
- **What we learn:** whether organic discovery and return visits happen; whether people share the map with others; geographic spread of interest beyond the pilot city

The v0.0 JSON seed data is not throwaway: the curated shop records and manually computed scores become the seed data for the v0.1 database migration (ETL documented at M1).

## Consequences

- v0.0 is English-only (no i18n overhead for a 2-week experiment)
- v0.0 has no backend, no user accounts, no reviews, no shop registration
- The 30–40 seed shops must be manually curated — this doubles as supply-side validation (can we get shop owners or NGOs to participate?)
- The go/no-go decision must be made and documented before M0 (platform foundation) begins
- All technical work for v0.0 is in the `validation/` directory and is not part of the production codebase
