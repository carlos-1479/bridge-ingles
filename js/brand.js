// Marca de la academia: settings.brand = { name, color, accent, sample, until }.
// En una clase la pone el servidor (js/clase.js). Para enseñar una propuesta llega en el propio enlace:
//   …/bridge-ingles/#academia=Nombre,b84f00,d96500,muestra,2027-01-08
// (color principal y secundario; «muestra» avisa de que es una propuesta y añade vocabulario de ejemplo;
// la fecha, opcional, es el último día que se puede abrir). #academia= (vacío) vuelve a Bridge.
import { get, save, CLASS_CODE } from './store.js';
import { addCustomWord } from './engine.js';
import { CLASS_SAMPLE } from './content/class-sample.js';

const HEX = /^#[0-9a-f]{6}$/i;

export function brand() { return get().settings.brand || null; }

function readLink() {
  const m = location.hash.match(/^#academia=(.*)$/);
  if (!m || CLASS_CODE) return;
  history.replaceState(null, '', location.pathname + location.search);
  let parts;
  try { parts = decodeURIComponent(m[1]).split(','); } catch { return; }
  const name = parts[0].replace(/[^\p{L}\p{N} .'’·-]/gu, '').trim().slice(0, 28);
  const s = get();
  const until = /^\d{4}-\d\d-\d\d$/.test(parts[4] || '') ? new Date(parts[4] + 'T23:59:59').getTime() : 0;
  if (!name) delete s.settings.brand;
  else {
    const sample = parts[3] === 'muestra';
    s.settings.brand = { name, color: `#${parts[1]}`, accent: `#${parts[2]}`, sample, ...(until ? { until } : {}) };
    if (sample) for (const [en, es, ex] of CLASS_SAMPLE) {
      const id = addCustomWord(en, es, 'Clase');
      const w = s.customWords.find((x) => x.id === id);
      if (w) Object.assign(w, { ex, fromClass: true });
    }
  }
  save();
}

export function applyColors(c) {
  const el = document.documentElement;
  if (HEX.test(c.color) && HEX.test(c.accent)) {
    el.dataset.brand = '';
    el.style.setProperty('--brand', c.color);
    el.style.setProperty('--brand-2', c.accent);
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', c.color);
  }
}

export function applyBrand() {
  // Sin manifiesto, «Añadir a inicio» guarda el enlace completo y no se pierde la clase.
  if (CLASS_CODE) document.querySelector('link[rel=manifest]')?.remove();
  readLink();
  const b = brand();
  if (!b) return;
  applyColors(b);
  document.title = `${b.name} · Tu inglés a medida`;
}

// Si se pulsa el enlace con la app ya abierta
window.addEventListener('hashchange', () => { if (/^#(academia|clase)=/.test(location.hash)) location.reload(); });
