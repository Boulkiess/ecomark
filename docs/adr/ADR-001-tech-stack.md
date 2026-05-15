# ADR-001 — Tech Stack: FastAPI + PostgreSQL/PostGIS + React + Vite

**Status:** Accepted  
**Date:** 2026-05-15  
**Deciders:** Initial planning session

---

## Context

EcoMark needs a backend API, a geospatial database, and a frontend map interface — all using free, open-source technology only.

## Decision

| Layer | Choice | Rejected alternatives |
|-------|--------|----------------------|
| Backend API | **FastAPI (Python 3.12+)** | Django, Flask, Node/Express |
| Database | **PostgreSQL 16 + PostGIS** | SQLite, MySQL, MongoDB |
| Frontend | **React 18 + TypeScript + Vite** | Vue, Svelte, plain HTML |
| Map library | **Leaflet.js + OpenStreetMap tiles** | Google Maps, Mapbox |
| State / data | **TanStack Query (React Query)** | Redux, SWR |
| UI state | **Zustand** | Redux, Context API |
| Containerisation | **Docker + Docker Compose** | bare metal, k8s (overkill) |

## Rationale

**FastAPI over Django:** EcoMark's backend is a pure API — no server-rendered HTML, no admin panel in scope for v0.1. FastAPI is lighter, async-native, and auto-generates OpenAPI docs. Django adds ORM, admin, and templating overhead that won't be used.

**PostgreSQL + PostGIS over alternatives:** The core map query (`shops within N km of point`) requires geospatial indexing. PostGIS is the industry standard for spatial queries in open source. SQLite has limited PostGIS support; MySQL's spatial extension is weaker.

**Leaflet + OpenStreetMap:** Both are fully open source and free with no API key or usage cap. Mapbox and Google Maps have costs at scale and terms-of-service constraints incompatible with an AGPL project.

**React + Vite:** React was specified as the preferred frontend framework. Vite provides fast HMR and modern build tooling. TypeScript is non-negotiable for a community project where contributors must understand the codebase quickly.

## Consequences

- Python dependency management via `uv` and `pyproject.toml` (single config file per CLAUDE.md)
- Frontend uses ESLint + Prettier + Vitest for quality gates
- PostGIS requires `postgis/postgis` Docker image, not plain `postgres` — documented in README
- Self-hosters must have Docker installed; bare-metal deployment is possible but not officially documented in v0.1
