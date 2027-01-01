/**
 * محرك الخرائط الحقيقية باستخدام Leaflet + OpenStreetMap (مجاني بدون API Key مدفوع)
 * مدمج محلياً داخل الـ build لاحترام CSP الصارم بالكامل، مع بديل تفاعلي آمن عند انقطاع الشبكة.
 */
import L from 'leaflet';
import { esc } from '../security/shield';

export interface MapMarkerItem {
  id: string;
  lat: number;
  lng: number;
  title: string;
  subtitle?: string;
  kind: 'user' | 'provider' | 'request' | 'live_pro';
  action?: string;
  actionAttr?: string;
}

export interface SmartMapOptions {
  center: [number, number];
  zoom?: number;
  radiusKm?: number;
  markers: MapMarkerItem[];
  route?: Array<[number, number]>;
  onMarkerAction?: (kind: string, id: string) => void;
}

const _instances = new Map<string, { map: L.Map; layer: L.LayerGroup; circle?: L.Circle; liveMarker?: L.Marker }>();

function makePinIcon(kind: MapMarkerItem['kind'], label?: string): L.DivIcon {
  const cls =
    kind === 'user'
      ? 'wm-pin wm-pin-user'
      : kind === 'live_pro'
      ? 'wm-pin wm-pin-live'
      : kind === 'request'
      ? 'wm-pin wm-pin-req'
      : 'wm-pin wm-pin-pro';
  const shortLbl = label ? `<span class="wm-pin-lbl">${esc(label.slice(0, 18))}</span>` : '';
  return L.divIcon({
    className: 'wm-div-icon',
    html: `<div class="${cls}"><i class="wm-dot"></i>${shortLbl}</div>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  });
}

export function destroySmartMap(containerId: string): void {
  const existing = _instances.get(containerId);
  if (existing) {
    try {
      existing.map.remove();
    } catch {
      // تجاهل أخطاء التنظيف
    }
    _instances.delete(containerId);
  }
}

export function destroyAllSmartMaps(): void {
  for (const id of Array.from(_instances.keys())) {
    destroySmartMap(id);
  }
}

export function renderSmartMap(container: HTMLElement | null, id: string, opts: SmartMapOptions): void {
  if (!container) return;
  destroySmartMap(id);

  // تحقق من الاتصال بالإنترنت لبلاطات OpenStreetMap، مع بقاء الخريطة التفاعلية تعمل بحدودها
  try {
    container.innerHTML = '';
    const map = L.map(container, {
      center: opts.center,
      zoom: opts.zoom || 12,
      zoomControl: true,
      attributionControl: true,
      scrollWheelZoom: false,
    });

    const tiles = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '&copy; OpenStreetMap',
    });
    const satelliteTiles = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 18,
      attribution: 'Tiles &copy; Esri',
    });

    const MapTools = L.Control.extend({
      options: { position: 'topright' },
      onAdd: () => {
      const wrap = L.DomUtil.create('div', 'wm-map-controls');
      wrap.innerHTML = `
        <button type="button" class="wm-map-tool is-active" data-map-mode="street" aria-pressed="true">خريطة</button>
        <button type="button" class="wm-map-tool" data-map-mode="satellite" aria-pressed="false">قمر صناعي</button>
        <span class="wm-map-tool-divider"></span>
        <button type="button" class="wm-map-tool wm-map-icon-tool" data-map-action="fullscreen" aria-label="ملء الشاشة" aria-pressed="false"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/></svg></button>
        <button type="button" class="wm-map-tool wm-map-icon-tool" data-map-action="locate" aria-label="موقعي"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3"/></svg></button>
      `;
      L.DomEvent.disableClickPropagation(wrap);
      wrap.querySelectorAll<HTMLButtonElement>('[data-map-mode]').forEach(btn => {
        btn.addEventListener('click', () => {
          const mode = btn.dataset.mapMode;
          if (mode === 'satellite') {
            map.removeLayer(tiles);
            satelliteTiles.addTo(map);
          } else {
            map.removeLayer(satelliteTiles);
            tiles.addTo(map);
          }
          wrap.querySelectorAll('[data-map-mode]').forEach(node => {
            node.classList.toggle('is-active', node === btn);
            node.setAttribute('aria-pressed', String(node === btn));
          });
        });
      });
      wrap.querySelector('[data-map-action="locate"]')?.addEventListener('click', () => {
        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(pos => {
            map.flyTo([pos.coords.latitude, pos.coords.longitude], Math.max(map.getZoom(), 14), { duration: 0.7 });
          });
        }
      });
      const fullButton = wrap.querySelector<HTMLButtonElement>('[data-map-action="fullscreen"]');
      const setFull = (full: boolean) => {
        container.classList.toggle('wm-map-fullscreen', full);
        fullButton?.setAttribute('aria-pressed', String(full));
        fullButton?.setAttribute('aria-label', full ? 'تصغير الخريطة' : 'ملء الشاشة');
        window.setTimeout(() => map.invalidateSize(), 220);
      };
      const onFullChange = () => setFull(document.fullscreenElement === container);
      const onEscape = (event: KeyboardEvent) => {
        if (event.key === 'Escape' && !document.fullscreenElement && container.classList.contains('wm-map-fullscreen')) setFull(false);
      };
      document.addEventListener('fullscreenchange', onFullChange);
      document.addEventListener('keydown', onEscape);
      map.on('unload', () => {
        document.removeEventListener('fullscreenchange', onFullChange);
        document.removeEventListener('keydown', onEscape);
      });
      fullButton?.addEventListener('click', async () => {
        if (document.fullscreenElement === container) {
          try { await document.exitFullscreen(); } catch { setFull(false); }
        } else if (container.classList.contains('wm-map-fullscreen')) {
          setFull(false);
        } else {
          setFull(true);
          try { if (container.requestFullscreen) await container.requestFullscreen(); } catch { /* CSS fallback */ }
        }
      });
        return wrap;
      },
    });
    const mapTools = new MapTools();
    mapTools.addTo(map);

    let tileErrors = 0;
    tiles.on('tileerror', () => {
      tileErrors++;
      if (tileErrors >= 4 && !container.querySelector('.wm-offline-note')) {
        const note = document.createElement('div');
        note.className = 'wm-offline-note';
        note.textContent = 'تعذر تحميل بلاطات الخريطة الآن — يتم عرض الإحداثيات الحقيقية والمسافات.';
        container.appendChild(note);
      }
    });
    tiles.addTo(map);

    const layer = L.layerGroup().addTo(map);
    const boundsPts: Array<[number, number]> = [];
    let liveMarker: L.Marker | undefined;

    if (opts.radiusKm && opts.radiusKm > 0) {
      L.circle(opts.center, {
        radius: opts.radiusKm * 1000,
        color: '#176B59',
        weight: 2,
        opacity: 0.72,
        fillColor: '#176B59',
        fillOpacity: 0.08,
        dashArray: '6 5',
      }).addTo(layer);
    }

    if (opts.route && opts.route.length >= 2) {
      L.polyline(opts.route, {
        color: '#176B59',
        weight: 4,
        opacity: 0.9,
        dashArray: '8 6',
      }).addTo(layer);
      for (const pt of opts.route) boundsPts.push(pt);
    }

    for (const m of opts.markers) {
      if (!Number.isFinite(m.lat) || !Number.isFinite(m.lng)) continue;
      const pt: [number, number] = [m.lat, m.lng];
      boundsPts.push(pt);
      const label = m.kind === 'provider' ? m.title.trim().split(/\s+/)[0] : m.title;
      const marker = L.marker(pt, { icon: makePinIcon(m.kind, label) }).addTo(layer);
      const pop = `<div dir="rtl" class="wm-popup"><strong>${esc(m.title)}</strong>${m.subtitle ? `<br><small>${esc(m.subtitle)}</small>` : ''}</div>`;
      marker.bindPopup(pop);
      if (m.kind === 'live_pro') liveMarker = marker;
      if (opts.onMarkerAction) {
        marker.on('click', () => opts.onMarkerAction?.(m.kind, m.id));
      }
    }

    if (boundsPts.length >= 2) {
      try {
        map.fitBounds(L.latLngBounds(boundsPts), { padding: [34, 34], maxZoom: 14 });
      } catch {
        map.setView(opts.center, opts.zoom || 12);
      }
    } else {
      map.setView(opts.center, opts.zoom || 12);
    }

    _instances.set(id, { map, layer, liveMarker });
    window.setTimeout(() => {
      try {
        map.invalidateSize();
      } catch {
        // Ignore invalidated container
      }
    }, 180);
  } catch {
    // Fallback أنيق عند أي خطأ في بيئة المتصفح
    container.innerHTML = `<div class="wm-fallback">
      <b>خريطة التغطية</b>
      <small>مركز البحث: ${opts.center[0].toFixed(4)}, ${opts.center[1].toFixed(4)}</small>
      <small>${opts.markers.length} نقطة مسجّلة</small>
    </div>`;
  }
}

export function updateSmartMapRadius(id: string, center: [number, number], radiusKm: number): void {
  const inst = _instances.get(id);
  if (!inst) return;
  if (inst.circle) {
    try {
      inst.layer.removeLayer(inst.circle);
    } catch {
      // ignore
    }
  }
  inst.circle = L.circle(center, {
    radius: radiusKm * 1000,
    color: '#176B59',
    weight: 2,
    opacity: 0.72,
    fillColor: '#176B59',
    fillOpacity: 0.08,
    dashArray: '6 5',
  }).addTo(inst.layer);
  try {
    inst.map.fitBounds(inst.circle.getBounds(), { padding: [18, 18], maxZoom: 14 });
  } catch {
    // ignore
  }
}
