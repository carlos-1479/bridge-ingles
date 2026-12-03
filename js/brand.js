// Marca de la academia: settings.brand = { name, color, accent, sample }.
// Llega en el propio enlace y se guarda en el móvil, así no hay que publicar una app por academia:
//   …/bridge-ingles/#academia=Nombre,b84f00,d96500,muestra
// (color principal y secundario; «muestra» avisa de que es una propuesta y añade vocabulario de ejemplo).
// #academia= (vacío) vuelve a Bridge.
import { get, save } from './store.js';
import { addCustomWord } from './engine.js';
import { CLASS_SAMPLE } from './content/class-sample.js';

const HEX = /^#[0-9a-f]{6}$/i;
export function brand() { return get().settings.brand || null; }

function readLink() {
  const m = location.hash.match(/^#academia=(.*)$/);
  if (!m) return;
  history.replaceState(null, '', location.pathname + location.search);
  let parts;
  try { parts = decodeURIComponent(m[1]).split(','); } catch { return; }
  const name = parts[0].replace(/[^\p{L}\p{N} .'’·-]/gu, '').trim().slice(0, 28);
  const s = get();
  if (!name) delete s.settings.brand;
  else {
    const sample = parts[3] === 'muestra';
    s.settings.brand = { name, color: `#${parts[1]}`, accent: `#${parts[2]}`, sample };
    if (sample) for (const [en, es, ex] of CLASS_SAMPLE) {
      const id = addCustomWord(en, es, 'Clase');
      const w = s.customWords.find((x) => x.id === id);
      if (w) Object.assign(w, { ex, fromClass: true });
    }
  }
  save();
}

export function applyBrand() {
  readLink();
  const b = brand();
  if (!b) return;
  const el = document.documentElement;
  if (HEX.test(b.color) && HEX.test(b.accent)) {
    el.dataset.brand = '';
    el.style.setProperty('--brand', b.color);
    el.style.setProperty('--brand-2', b.accent);
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', b.color);
  }
  document.title = `${b.name} · Tu inglés a medida`;
}

// Si se pulsa el enlace con la app ya abierta
window.addEventListener('hashchange', () => { if (location.hash.startsWith('#academia=')) location.reload(); });
