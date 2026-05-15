/* EcoMark — Validation Map (v0.0)
 * Static, no backend. Shop data loaded from data/shops.json.
 */

const PARIS_CENTER = [48.8566, 2.3522];
const DEFAULT_ZOOM  = 13;

// Score thresholds must match the legend and CSS class names
function scoreClass(score) {
  if (score === null || score === undefined) return 'unknown';
  if (score >= 7) return 'great';
  if (score >= 4) return 'ok';
  return 'poor';
}

function scoreLabel(score) {
  if (score === null || score === undefined) return '?';
  return Math.round(score * 10) / 10;
}

function materialName(slug) {
  const names = {
    bulk_no_packaging:  'Vrac / sans emballage',
    glass_reusable:     'Verre réutilisable',
    paper_cardboard:    'Papier / carton',
    aluminium:          'Aluminium',
    bioplastic:         'Bioplastique',
    recycled_plastic:   'Plastique recyclé',
    conventional_plastic: 'Plastique classique',
    single_use_plastic: 'Plastique à usage unique',
  };
  return names[slug] || slug;
}

function trustLabel(level) {
  const labels = {
    editorial:           '✎ Sélection éditoriale',
    community_verified:  '✓ Vérifié par la communauté',
    unverified:          '○ Non vérifié',
  };
  return labels[level] || level;
}

/* Build the Leaflet divIcon for a shop marker */
function buildIcon(score) {
  const cls   = scoreClass(score);
  const label = score !== null ? Math.round(score) : '?';
  return L.divIcon({
    html: `<div class="eco-marker score-${cls}" title="EcoScore ${label}/10">${label}</div>`,
    className: '',
    iconSize:   [36, 36],
    iconAnchor: [18, 18],
    popupAnchor:[0, -22],
  });
}

/* Build the HTML popup for a shop */
function buildPopup(shop) {
  const cls   = scoreClass(shop.aggregate_score);
  const score = scoreLabel(shop.aggregate_score);

  const categoryRows = (shop.categories || []).map(cat => {
    const c   = scoreClass(cat.score);
    const pct = Math.round((cat.score / 10) * 100);
    return `
      <div class="category-row">
        <span class="cat-label">${escapeHtml(cat.label)}</span>
        <div class="cat-score-bar">
          <div class="cat-score-fill ${c}" style="width:${pct}%"></div>
        </div>
        <span class="cat-score-num">${scoreLabel(cat.score)}</span>
      </div>`;
  }).join('');

  return `
    <div class="shop-popup">
      <div class="popup-header">
        <h3>${escapeHtml(shop.name)}</h3>
        <div class="popup-address">${escapeHtml(shop.address)}</div>
      </div>
      <div class="popup-score-row">
        <div class="score-circle ${cls}">
          <span class="num">${score}</span>
          <span class="denom">/10</span>
        </div>
        <div class="score-meta">
          <div class="trust-badge">${trustLabel(shop.trust_level)}</div>
          ${shop.opening_hours
            ? `<div class="opening-hours">🕐 ${escapeHtml(shop.opening_hours)}</div>`
            : ''}
        </div>
      </div>
      ${categoryRows.length ? `
      <div class="popup-categories">
        <h4>Par catégorie</h4>
        ${categoryRows}
      </div>` : ''}
    </div>`;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* ── Legend control ───────────────────────────────────────────── */
function addLegend(map) {
  const legend = L.control({ position: 'bottomright' });
  legend.onAdd = () => {
    const div = L.DomUtil.create('div', 'map-legend');
    div.innerHTML = `
      <strong>EcoScore</strong>
      <div class="legend-row"><div class="legend-dot great"></div> 7–10 — Super</div>
      <div class="legend-row"><div class="legend-dot ok"></div> 4–6 — Correct</div>
      <div class="legend-row"><div class="legend-dot poor"></div> 0–3 — À améliorer</div>`;
    return div;
  };
  legend.addTo(map);
}

/* ── Empty-area detection ─────────────────────────────────────── */
function setupEmptyDetection(map, markers) {
  const banner    = document.getElementById('empty-banner');
  const pilotLink = document.getElementById('pilot-link');

  function checkVisible() {
    const bounds = map.getBounds();
    const anyVisible = markers.some(m => bounds.contains(m.getLatLng()));
    banner.style.display = anyVisible ? 'none' : 'block';
  }

  map.on('moveend zoomend', checkVisible);
  checkVisible();

  if (pilotLink) {
    pilotLink.addEventListener('click', () => {
      map.setView(PARIS_CENTER, DEFAULT_ZOOM);
    });
  }
}

/* ── Count bar (mobile) ───────────────────────────────────────── */
function setupCountBar(map, markers) {
  const bar = document.getElementById('count-bar');
  if (!bar) return;

  function update() {
    const bounds = map.getBounds();
    const n = markers.filter(m => bounds.contains(m.getLatLng())).length;
    bar.textContent = n === 1
      ? '1 commerce EcoMark dans cette zone'
      : `${n} commerces EcoMark dans cette zone`;
  }

  map.on('moveend zoomend', update);
  update();
}

/* ── Main ─────────────────────────────────────────────────────── */
async function init() {
  // 1. Init map
  const map = L.map('map', {
    center: PARIS_CENTER,
    zoom:   DEFAULT_ZOOM,
    zoomControl: false,
  });

  L.control.zoom({ position: 'topright' }).addTo(map);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 19,
  }).addTo(map);

  // 2. Load data
  let data;
  try {
    const res = await fetch('data/shops.json');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    data = await res.json();
  } catch (err) {
    console.error('Failed to load shops.json:', err);
    document.getElementById('empty-banner').style.display = 'block';
    document.getElementById('empty-banner').innerHTML =
      'Impossible de charger les données. Vérifiez la console.';
    return;
  }

  // 3. Create marker cluster group
  const clusterGroup = L.markerClusterGroup({
    maxClusterRadius: 50,
    iconCreateFunction(cluster) {
      const children = cluster.getAllChildMarkers();
      const avg = children.reduce((s, m) => s + (m._shopScore || 0), 0) / children.length;
      const cls = avg >= 7 ? 'large' : avg >= 4 ? 'medium' : 'small';
      return L.divIcon({
        html: `<div><span>${children.length}</span></div>`,
        className: `marker-cluster marker-cluster-${cls}`,
        iconSize: L.point(40, 40),
      });
    },
  });

  // 4. Add shop markers
  const markers = [];
  (data.shops || []).forEach(shop => {
    if (!shop.lat || !shop.lng) return;
    const marker = L.marker([shop.lat, shop.lng], {
      icon: buildIcon(shop.aggregate_score),
    });
    marker._shopScore = shop.aggregate_score || 0;
    marker.bindPopup(buildPopup(shop), {
      maxWidth: 320,
      className: 'eco-popup',
    });
    clusterGroup.addLayer(marker);
    markers.push(marker);
  });

  map.addLayer(clusterGroup);

  // 5. UI features
  addLegend(map);
  setupEmptyDetection(map, markers);
  setupCountBar(map, markers);

  // 6. Locate user (non-blocking)
  map.locate({ setView: false, maxZoom: 14 });
  map.on('locationfound', e => {
    L.circleMarker(e.latlng, {
      radius: 8,
      color: '#2563eb',
      fillColor: '#3b82f6',
      fillOpacity: 0.6,
      weight: 2,
    }).addTo(map).bindPopup('Vous êtes ici');
  });
}

document.addEventListener('DOMContentLoaded', init);
