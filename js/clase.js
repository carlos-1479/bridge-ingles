// Clase de prueba (enlace #clase=CÓDIGO): marca y fechas las pone el servidor, y el progreso del
// alumno se envía solo para que lo vea su profesor. Sin enlace de clase, nada de esto actúa.
import { get, save, CLASS_CODE } from './store.js';
import { api } from './api.js';
import { brand } from './brand.js';
import * as rd from './readiness.js';

const klass = () => {
  const s = get();
  s.klass ||= { id: crypto.randomUUID(), secret: crypto.randomUUID(), info: null, skew: 0, sent: '' };
  return s.klass;
};
export const classInfo = () => (CLASS_CODE ? klass().info : null);

// Cuándo se puede usar la app: null = siempre. skew corrige el reloj del móvil con el del servidor.
export function access() {
  const i = classInfo();
  const end = i ? i.end : brand()?.until;
  if (!end) return null;
  const now = Date.now() + (i ? klass().skew : 0);
  const start = i?.start || 0;
  return { kind: i ? 'class' : 'sample', start, end, left: end - now, phase: now < start ? 'before' : now < end ? 'open' : 'closed' };
}

function setInfo(i) {
  const k = klass();
  k.info = { academia: i.academia, grupo: i.grupo, exam: i.exam, start: i.start, end: i.end };
  k.skew = i.now - Date.now();
  get().settings.brand = { name: i.academia, color: i.color, accent: i.accent };
  if (get().profile) get().profile.goal = i.exam;
  save();
}

// Devuelve '' si todo va bien, 'clase' si el enlace no existe o 'red' si no hay conexión.
export async function refreshClass() {
  try { setInfo(await api('/clase/info', { code: CLASS_CODE })); return ''; }
  catch (e) {
    const k = klass();
    if (e.code !== 'clase') return 'red';
    if (k.info) { k.info.end = Math.min(k.info.end, Date.now() + k.skew); save(); } // ya borrada: cerrada
    return 'clase';
  }
}

// Solo lo que necesita el profesor: nada de textos ni respuestas concretas.
function summary() {
  const r = rd.report();
  const days = Object.entries(get().days).filter(([, d]) => d.total || d.lessons).sort().slice(-14);
  return {
    overall: r.overall,
    parts: Object.fromEntries(r.parts.filter((p) => p.n).map((p) => [p.id, [p.pct, p.n]])),
    days: Object.fromEntries(days.map(([d, v]) => [d, [v.lessons, v.total, v.correct]])),
  };
}

let busy = false;
let full = false;
export const classFull = () => full;

export async function sync(leaving = false) {
  if (!CLASS_CODE || full || (busy && !leaving) || !get().profile || access()?.phase !== 'open') return;
  const k = klass();
  const body = { name: get().profile.name, report: summary() };
  const sig = JSON.stringify(body);
  if (k.sent === sig) return;
  busy = true;
  try {
    setInfo(await api('/clase/progreso', { code: CLASS_CODE, id: k.id, secret: k.secret, ...body }, leaving ? { keepalive: true } : {}));
    k.sent = sig;
    save();
  } catch (e) {
    if (e.code === 'cerrada') setInfo(e.data);
    if (e.code === 'llena') full = true;
  } finally { busy = false; }
}

if (CLASS_CODE) {
  setInterval(sync, 20000);
  document.addEventListener('visibilitychange', () => (document.hidden ? sync(true) : refreshClass()));
  window.addEventListener('online', () => sync());
}
