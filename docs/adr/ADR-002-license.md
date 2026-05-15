# ADR-002 — License: AGPL-3.0

**Status:** Accepted  
**Date:** 2026-05-15  
**Deciders:** Initial planning session

---

## Context

EcoMark is intended to be free and open source. The license choice determines what third parties can do with the code — including running commercial SaaS forks without contributing back.

## Decision

**AGPL-3.0** (GNU Affero General Public License v3)

## Rationale

AGPL-3.0 is the strongest copyleft license compatible with the project's mission:

- **Prevents proprietary SaaS forks:** Any entity running a modified EcoMark as a network service must publish their changes. This prevents a commercial actor from taking the codebase, adding proprietary features, and running a competing paid service without contributing back.
- **Preserves the open data commons:** EcoMark's value is its community-verified data. AGPL ensures that any derivative platform must also be open, keeping the data ecosystem transparent.
- **Aligns with similar projects:** OpenStreetMap (ODbL), Open Food Facts (CC BY-SA + AGPL), Plausible Analytics (AGPL) — all use copyleft licenses for the same reasons.

**Why not MIT or Apache-2.0:** Permissive licenses would allow a well-funded competitor to fork the project, close the source, and undermine the community. For a trust-based civic tool, credibility requires independence and openness.

**Why not GPL-3.0 (non-Affero):** GPL-3.0 does not cover the "network use loophole" — a company could run a modified EcoMark as a SaaS without distributing their changes. AGPL closes this loophole.

## Consequences

- All contributors must agree to license their contributions under AGPL-3.0 (no CLA required, but must be noted in CONTRIBUTING.md)
- Dependencies must be compatible with AGPL-3.0 (most MIT/Apache/LGPL libraries are; GPLv2-only libraries are not)
- Any future API clients or mobile apps built on EcoMark's public API are NOT subject to AGPL (the API is a service, not a derivative work)
- Commercial use of the code is permitted as long as the source is published
