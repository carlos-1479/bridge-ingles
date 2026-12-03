// Clases de prueba: los alumnos envían su progreso y la profesora lo ve en su panel.
// El servidor decide cuándo se abre y se cierra, y borra los datos 30 días después.
import { HttpError } from './http.js';

const DAY = 864e5;
export const KEEP_DAYS = 30;
const MAX_STUDENTS = 40;
const PARTS = ['notices', 'uoe1', 'uoe2', 'uoe3', 'uoe4', 'read', 'write', 'listen', 'speak'];

const hash = async (t) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(t))))]
  .map((b) => b.toString(16).padStart(2, '0')).join('');

const int = (v, min, max) => {
  if (!Number.isInteger(v) || v < min || v > max) throw new HttpError(400, 'datos');
  return v;
};
const plain = (v) => { if (!v || typeof v !== 'object' || Array.isArray(v)) throw new HttpError(400, 'datos'); return v; };

// Se reconstruye campo a campo: no se guarda nada más de lo que envíe el móvil.
function cleanReport(r) {
  plain(r);
  const parts = {};
  for (const id of PARTS) {
    const p = plain(r.parts)[id];
    if (!p) continue;
    if (!(Number.isFinite(p[0]) && p[0] >= 0 && p[0] <= 1)) throw new HttpError(400, 'datos');
    parts[id] = [Math.round(p[0] * 100) / 100, int(p[1], 0, 1e5)];
  }
  const days = {};
  for (const [d, v] of Object.entries(plain(r.days)).slice(0, 14)) {
    if (!/^\d{4}-\d\d-\d\d$/.test(d)) throw new HttpError(400, 'datos');
    days[d] = [int(v?.[0], 0, 1000), int(v?.[1], 0, 1e5), int(v?.[2], 0, 1e5)];
  }
  return JSON.stringify({ overall: int(r.overall, 0, 230), parts, days });
}

function cleanName(n) {
  const s = typeof n === 'string' ? n.replace(/[\p{C}<>]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 30) : '';
  if (!s) throw new HttpError(400, 'nombre');
  return s;
}

const phase = (c, now) => (now < c.start_at ? 'before' : now < c.end_at ? 'open' : 'closed');
const publicInfo = (c, now) => ({
  academia: c.academia, grupo: c.grupo, color: c.color, accent: c.accent, exam: c.exam,
  start: c.start_at, end: c.end_at, now, phase: phase(c, now),
});

async function classByCode(env, code) {
  const c = await env.DB.prepare('SELECT * FROM classes WHERE code = ?').bind(String(code || '').toUpperCase()).first();
  if (!c) throw new HttpError(404, 'clase');
  return c;
}

// La profesora pierde el acceso al cerrarse la prueba; el enlace de Bridge sigue hasta que se borran los datos.
async function classByToken(env, token) {
  const h = await hash(token);
  const c = await env.DB.prepare('SELECT * FROM classes WHERE teacher_hash = ?1 OR owner_hash = ?1').bind(h).first();
  if (!c) throw new HttpError(404, 'clase');
  const now = Date.now();
  const owner = c.owner_hash === h;
  if (!owner && phase(c, now) === 'closed') throw new HttpError(403, 'cerrada', publicInfo(c, now));
  return { c, now, owner };
}

export const classRoutes = {
  async '/clase/info'(b, env) {
    return publicInfo(await classByCode(env, b.code), Date.now());
  },

  // Alta y actualización en una sola llamada: si se repite, no duplica al alumno.
  async '/clase/progreso'(b, env) {
    const c = await classByCode(env, b.code);
    const now = Date.now();
    if (phase(c, now) !== 'open') throw new HttpError(403, 'cerrada', publicInfo(c, now));
    if (!/^[0-9a-f-]{36}$/.test(b.id) || !/^[0-9a-f-]{36}$/.test(b.secret)) throw new HttpError(400, 'datos');
    const [name, report, secret] = [cleanName(b.name), cleanReport(b.report), await hash(b.secret)];
    const up = await env.DB.prepare(
      `UPDATE students SET name = CASE removed WHEN 1 THEN name ELSE ?1 END, report = CASE removed WHEN 1 THEN report ELSE ?2 END, last_at = ?3
       WHERE id = ?4 AND secret_hash = ?5 AND class_id = ?6`,
    ).bind(name, report, now, b.id, secret, c.id).run();
    if (!up.meta.changes) {
      const ins = await env.DB.prepare(
        `INSERT INTO students (id, class_id, secret_hash, name, report, last_at)
         SELECT ?1, ?2, ?3, ?4, ?5, ?6 WHERE (SELECT COUNT(*) FROM students WHERE class_id = ?2 AND removed = 0) < ?7
         ON CONFLICT(id) DO NOTHING`,
      ).bind(b.id, c.id, secret, name, report, now, MAX_STUDENTS).run();
      if (!ins.meta.changes) throw new HttpError(409, 'llena');
    }
    return publicInfo(c, now);
  },

  async '/profe/panel'(b, env) {
    const { c, now, owner } = await classByToken(env, b.token);
    const { results } = await env.DB.prepare('SELECT id, name, report, last_at FROM students WHERE class_id = ? AND removed = 0 ORDER BY name COLLATE NOCASE').bind(c.id).all();
    return { ...publicInfo(c, now), owner, code: c.code, students: results.map((s) => ({ id: s.id, name: s.name, last: s.last_at, ...JSON.parse(s.report) })) };
  },

  async '/profe/quitar'(b, env) {
    const { c } = await classByToken(env, b.token);
    await env.DB.prepare(`UPDATE students SET removed = 1, name = '', report = '{}' WHERE id = ? AND class_id = ?`).bind(String(b.id), c.id).run();
    return { ok: true };
  },
};

// Cada noche: fuera las clases cerradas hace más de 30 días.
export async function purge(env) {
  const limit = Date.now() - KEEP_DAYS * DAY;
  await env.DB.batch([
    env.DB.prepare('DELETE FROM students WHERE class_id IN (SELECT id FROM classes WHERE end_at < ?)').bind(limit),
    env.DB.prepare('DELETE FROM classes WHERE end_at < ?').bind(limit),
  ]);
}
