# ADR-005 — Authentication: JWT with Refresh Token Family Tracking

**Status:** Accepted  
**Date:** 2026-05-15  
**Deciders:** Initial planning session

---

## Context

EcoMark requires user accounts for shop owners (to declare packaging) and consumers (to submit reviews). The authentication system must be secure, self-hostable, and require no proprietary services.

## Decision

**JWT (JSON Web Tokens)** for stateless authentication, with:
- Short-lived access tokens (15 minutes)
- Long-lived refresh tokens (30 days) with **family tracking** (token reuse detection)
- Email + password registration with email verification
- Rate limiting on all auth endpoints

## Rejected Alternatives

| Alternative | Reason rejected |
|-------------|----------------|
| Keycloak | Heavy infrastructure for a solo-maintainer v0.1 project; adds operational complexity for self-hosters |
| Auth0 / Clerk / Supabase Auth | Proprietary SaaS — violates the "open source and free only" constraint |
| Session-based auth (cookies) | Stateful; requires shared session store across instances; complicates horizontal scaling |
| OAuth-only (no password) | Requires third-party identity providers; unacceptable dependency for self-hosters without a Google/GitHub account |

## Rationale

**JWT is the right default for v0.1:** It is stateless, works across services, and requires no additional infrastructure. FastAPI has mature JWT support via `python-jose` or `PyJWT`.

**Refresh token family tracking** is required to detect token theft. Without it: if an attacker steals a refresh token, they can silently obtain access tokens indefinitely. Family tracking works as follows:
- Each refresh token belongs to a family (UUID)
- When a refresh token is used, it is invalidated and a new one is issued in the same family
- If a refresh token is presented that has already been used (consumed), the entire family is revoked immediately — this is the theft signal

**Rate limiting on auth endpoints:**
- `POST /api/v1/auth/register`: 3 requests/hour per IP
- `POST /api/v1/auth/login`: 10 requests/hour per IP
- Implemented via `slowapi` (FastAPI rate limiting middleware)

## Future Extensions

- OAuth2 social login (GitHub, Google) can be added as an alternative login path in v0.2 without changing the token model
- 2FA (TOTP) can be added in v0.2 for shop owners and moderators
- The JWT secret must be rotatable without invalidating all existing tokens — document the rotation procedure before v0.1 launch

## Consequences

- Refresh token state must be stored in PostgreSQL (a `refresh_token_family` table) — JWT is not fully stateless once family tracking is added
- Self-hosters must set a strong `SECRET_KEY` env var; .env.example must warn about this
- JWT secret rotation invalidates all active sessions — acceptable for v0.1, must be documented
