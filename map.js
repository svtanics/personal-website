// Interactive "places I've been" map (Leaflet + CartoDB dark tiles)
(function () {
  const mapEl = document.getElementById('map');
  if (!mapEl) return;

  const panel = document.getElementById('mapPanel');
  const titleEl = document.getElementById('mpTitle');
  const regionEl = document.getElementById('mpRegion');
  const descEl = document.getElementById('mpDesc');
  const photosEl = document.getElementById('mpPhotos');
  const closeBtn = document.getElementById('mapPanelClose');

  const places = [
    { name: "London", region: "Great Britain", lat: 51.5074, lng: -0.1278, r: 22000, desc: "Photos and notes coming soon.", photos: [] },
    { name: "Amman", region: "Jordan", lat: 31.9454, lng: 35.9284, r: 18000, desc: "Photos and notes coming soon.", photos: [] },
    { name: "Zarqa", region: "Jordan", lat: 32.0728, lng: 36.0880, r: 12000, desc: "Photos and notes coming soon.", photos: [] },
    { name: "Ajloun", region: "Jordan", lat: 32.3333, lng: 35.7528, r: 8000, desc: "Photos and notes coming soon.", photos: [] },
    { name: "Aqaba", region: "Jordan", lat: 29.5321, lng: 35.0060, r: 12000, desc: "Photos and notes coming soon.", photos: [] },
    { name: "Dubai", region: "UAE", lat: 25.2048, lng: 55.2708, r: 30000, desc: "Photos and notes coming soon.", photos: [] },
    { name: "Seattle", region: "Washington, USA", lat: 47.6062, lng: -122.3321, r: 35000, desc: "Photos and notes coming soon.", photos: [] },
    { name: "Houston", region: "Texas, USA", lat: 29.7604, lng: -95.3698, r: 45000, desc: "Photos and notes coming soon.", photos: [] },
    { name: "Dallas", region: "Texas, USA", lat: 32.7767, lng: -96.7970, r: 30000, desc: "Photos and notes coming soon.", photos: [] },
    { name: "Castle Rock", region: "Colorado, USA", lat: 39.3722, lng: -104.8561, r: 10000, desc: "Photos and notes coming soon.", photos: [] },
    { name: "Colorado Springs", region: "Colorado, USA", lat: 38.8339, lng: -104.8214, r: 18000, desc: "Photos and notes coming soon.", photos: [] },
    { name: "Wichita", region: "Kansas, USA", lat: 37.6872, lng: -97.3301, r: 18000, desc: "Photos and notes coming soon.", photos: [] },
    { name: "Bella Vista", region: "Arkansas, USA", lat: 36.4790, lng: -94.2630, r: 8000, desc: "Photos and notes coming soon.", photos: [] },
    { name: "Little Rock", region: "Arkansas, USA", lat: 34.7465, lng: -92.2896, r: 18000, desc: "Photos and notes coming soon.", photos: [] },
    { name: "Oklahoma (Tulsa → OKC region)", region: "Oklahoma, USA", lat: 35.7, lng: -96.4, r: 150000, desc: "Home base. Covered the area from Tulsa to Tahlequah, Sallisaw, McAlester, Oklahoma City, and Stillwater.", photos: [] },
    { name: "Costa Maya", region: "Mexico", lat: 18.7200, lng: -87.7000, r: 10000, desc: "Sailed here from Houston. Photos and notes coming soon.", photos: [] },
    { name: "Isla Cozumel", region: "Mexico", lat: 20.4230, lng: -86.9223, r: 12000, desc: "Sailed here from Costa Maya. Photos and notes coming soon.", photos: [] }
  ];

  const map = L.map('map', { zoomControl: true, worldCopyJump: true }).setView([30, 0], 2);
  // Carto dark basemap. Key is read from window.CARTO_API_KEY (set via config.js, gitignored)
  // or falls back to a no-key provider (Esri) so the map never breaks.
  const cartoKey = (typeof window !== 'undefined' && window.CARTO_API_KEY) ? window.CARTO_API_KEY : '';
  let baseLayer;
  if (cartoKey) {
    baseLayer = L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png?key=' + cartoKey, {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
      subdomains: 'abcd',
      maxZoom: 19
    });
  } else {
    // No key available: use free Esri dark basemap (no key required)
    baseLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
      attribution: 'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ',
      maxZoom: 16
    });
  }
  baseLayer.addTo(map);

  const blue = { color: '#6ee7ff', weight: 1.5, fillColor: '#6ee7ff', fillOpacity: 0.25 };

  places.forEach(p => {
    const c = L.circle([p.lat, p.lng], { radius: p.r }).setStyle(blue).addTo(map);
    c.on('click', () => showPlace(p));
    // also a small center marker for clickability on small circles
    const m = L.circleMarker([p.lat, p.lng], { radius: 6, color: '#6ee7ff', fillColor: '#6ee7ff', fillOpacity: 0.9, weight: 1 }).addTo(map);
    m.on('click', () => showPlace(p));
  });

  // Sailing route
  L.polyline([[29.7604, -95.3698], [18.7200, -87.7000], [20.4230, -86.9223]], {
    color: '#a78bfa', weight: 2, dashArray: '6,6', opacity: 0.8
  }).addTo(map);

  function showPlace(p) {
    titleEl.textContent = p.name;
    regionEl.textContent = p.region;
    descEl.textContent = p.desc;
    photosEl.innerHTML = '';
    if (p.photos && p.photos.length) {
      p.photos.forEach(src => {
        const img = document.createElement('img');
        img.src = src;
        img.alt = p.name;
        img.loading = 'lazy';
        photosEl.appendChild(img);
      });
    } else {
      const ph = document.createElement('div');
      ph.className = 'mp-photo-placeholder';
      ph.textContent = 'Photos coming soon';
      photosEl.appendChild(ph);
    }
    panel.classList.add('open');
  }

  function closePanel() {
    panel.classList.remove('open');
  }
  closeBtn.addEventListener('click', closePanel);

  // expose for debugging
  window.__places = places;
})();