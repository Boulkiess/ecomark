# ADR-003 — Eco Score Model: Per-Category with Aggregate

**Status:** Accepted  
**Date:** 2026-05-15  
**Deciders:** Initial planning session

---

## Context

EcoMark needs a scoring model that is accurate, resistant to gaming, and understandable to consumers. The core question: should shops receive a single score, or a score per product category?

## Decision

**Per-category scores, with a computed aggregate.** Shops declare packaging materials per product category (e.g., "for loose produce: paper bags"; "for prepared meals: aluminium containers"). Each category receives a score. The aggregate is a weighted average displayed on the map pin.

## Material Hierarchy (eco points, 0–10)

| Score | Material | Notes |
|-------|----------|-------|
| 10 | No packaging (bulk, BYOC) | Best possible |
| 9 | Glass — reusable + deposit return | |
| 8 | Paper / cardboard — recycled or FSC | |
| 7 | Aluminium / metal — easily recycled | |
| 5 | Bioplastic / compostable | Score is 5, not 6: requires industrial composting infrastructure; in practice degrades like plastic in landfill without it |
| 4 | Recycled plastic (rPET, etc.) | |
| 2 | Conventional plastic | |
| 0 | Single-use plastic (bags, straws, film) | Worst |

## Rationale

**Per-category over single score:** A shop may be excellent for bulk dry goods (score 10) and poor for personal care products (score 2). A single score of 6 conveys no useful information and provides no incentive for the shop to improve any specific category. Per-category scores tell the user *where* to shop for *what*, and tell the shop *what* to improve.

**Weighted aggregate:** Categories with more declared material types receive more weight, reflecting the shop's engagement with those categories. A shop that only declares one category shouldn't have that one score represent its entire eco profile.

**Bioplastic at 5, not 6:** The initial plan scored bioplastic at 6. Revised to 5 after review: industrial composting is required for these materials to biodegrade as claimed. Most cities lack industrial composting infrastructure accessible to residents, making the real-world environmental benefit equivalent to or worse than recycled plastic in many contexts.

**NULL for zero declarations:** A shop with no declarations receives NULL (unknown), not 0 (terrible). These are semantically different. A score of 0 would defame shops that simply haven't registered yet.

## Consequences

- `ShopDeclarationMaterial` junction table is required (one declaration → multiple materials)
- `EcoScore` table uses composite PK `(shop_id, category_id)` where `category_id IS NULL` = aggregate row
- Score engine must handle NULL gracefully at every display point
- Score computation is async (background task) to avoid blocking declaration writes
- Score versioning column enables trend charts in v0.2
