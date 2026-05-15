# EcoMark — Phase 0 Validation Map

Static HTML map for the Paris pilot. No backend, no database — just a JSON file and Leaflet.js.

**Purpose:** Validate that users will use a map to find eco-friendly shops before building the full platform.
**Success criteria:** >500 unique visitors within 30 days, or measurable organic sharing.

---

## Open locally

No build step required. Just open the file in a browser:

```bash
# Option 1 — Python (any modern Python)
cd validation/
python -m http.server 8000
# Open http://localhost:8000

# Option 2 — Node.js
npx serve .
# Open http://localhost:3000
```

> **Do not open `index.html` directly as a `file://` URL** — the browser will block the `fetch()` call to `data/shops.json` due to CORS restrictions.

---

## How to add real shop data

The map currently shows **placeholder shops**. Here's how to replace them with real data.

### Option A — OSM seed script (fastest start)

Fetch shop locations from OpenStreetMap for Paris:

```bash
cd validation/scripts/
python fetch_osm.py --city "Paris" --country "France" --output ../data/shops.json
```

This pulls eco-relevant shops (zero waste, organic, bulk, bakeries, etc.) from OSM and creates a `shops.json` template. You then manually add packaging declarations.

### Option B — Manual curation

Edit `data/shops.json` directly. Add one entry per shop following this schema:

```json
{
  "id": "unique-slug",
  "name": "Nom du commerce",
  "address": "12 Rue Exemple, 75003 Paris",
  "lat": 48.8629,
  "lng": 2.3598,
  "website": "https://...",
  "opening_hours": "Lun–Sam 10h–19h",
  "aggregate_score": 8.5,
  "trust_level": "editorial",
  "categories": [
    {
      "slug": "dry_goods",
      "label": "Épicerie sèche / vrac",
      "materials": ["bulk_no_packaging", "paper_cardboard"],
      "score": 9.0,
      "notes": "Vrac intégral, sacs papier"
    }
  ]
}
```

### Material slugs and scores

| Slug | Score | Label |
|------|-------|-------|
| `bulk_no_packaging` | 10 | Vrac / sans emballage |
| `glass_reusable` | 9 | Verre réutilisable |
| `paper_cardboard` | 8 | Papier / carton |
| `aluminium` | 7 | Aluminium |
| `bioplastic` | 5 | Bioplastique / compostable |
| `recycled_plastic` | 4 | Plastique recyclé |
| `conventional_plastic` | 2 | Plastique classique |
| `single_use_plastic` | 0 | Plastique à usage unique |

### Category slugs

| Slug | Label |
|------|-------|
| `fresh_produce` | Fruits & légumes |
| `dry_goods` | Épicerie sèche / vrac |
| `dairy` | Produits laitiers & œufs |
| `meat_fish` | Viande & poisson |
| `bread_pastry` | Boulangerie & pâtisserie |
| `beverages` | Boissons |
| `frozen` | Surgelés |
| `personal_care` | Hygiène & beauté |
| `cleaning` | Entretien & ménage |
| `takeaway` | Plats à emporter |

---

## Deploy to GitHub Pages

1. Push the `validation/` directory to your GitHub repo
2. Go to **Settings → Pages → Source → Deploy from branch**
3. Select `main` branch, root or `/validation` folder
4. Your map is live at `https://your-org.github.io/ecomark/`

Or use [Netlify](https://netlify.com) for drag-and-drop deployment:
- Drag the `validation/` folder onto netlify.com/drop
- Live in 30 seconds, free tier, custom domain supported

---

## Enable analytics

Edit `index.html` and uncomment the Plausible snippet:

```html
<script defer data-domain="ecomark.app"
  src="https://plausible.yourhost.com/js/script.js"></script>
```

Replace `ecomark.app` with your domain and point the `src` to your self-hosted Plausible instance (see [plausible.io/self-host](https://plausible.io/self-host) for setup).

Track these events manually for richer data:
- Map panned or zoomed (built-in pageview from Plausible)
- Popup opened (add `plausible('Shop viewed', {props: {shop: shop.name}})`)
- External link clicked

---

## Go / No-Go criteria

After 30 days:

| Metric | Go | Pause & reassess |
|--------|----|-----------------|
| Unique visitors | >500 | <100 |
| Returning visitors | >10% | <3% |
| Organic shares (social / link) | Any | None |
| NGO/partner engagement | 1+ organisation | None |

If Go: proceed to build the full platform (M0–M9 in ROADMAP.md).
If Pause: run user interviews with the 100 visitors you did get before deciding to pivot or proceed.

---

## What's deliberately missing

- No user accounts
- No reviews
- No shop self-registration
- No i18n (French only for the pilot)
- No backend
- No database

These all go into the full platform (v0.1). The only goal here is to answer: **"Will anyone use this?"**
