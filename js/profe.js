// Panel del profesor: ve a su grupo mientras dura la prueba. Se entra con profe.html#TOKEN.
import { api } from './api.js';
import { applyColors } from './brand.js';
import { EXAMS, partInfo } from './content/exam.js';
import { gradeFor } from './readiness.js';
import { today } from './store.js';
import { icon } from './icons.js';
import { escapeHtml as esc } from './text.js';

const KEY = 'bridge-profe';
const root = document.getElementById('app');
const $ = (s, el = root) => el.querySelector(s);
const pct = (x) => Math.round(x * 100) + '%';
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
const dateTime = (d) => new Date(d).toLocaleString('es-ES', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });

// Datos de ejemplo para enseñar el panel en el ordenador (comercial/demo).
const DEMO = ['localhost', '127.0.0.1'].includes(location.hostname) && new URLSearchParams(location.search).has('demo');

function readToken() {
  const t = location.hash.slice(1);
  if (/^[\w-]{20,60}$/.test(t)) {
    localStorage.setItem(KEY, t);
    // Fuera de la barra de direcciones, para que no se comparta por error con los alumnos.
    history.replaceState(null, '', location.pathname + location.search);
  }
  return localStorage.getItem(KEY);
}
const token = DEMO ? 'demo' : readToken();

let data = null; // última respuesta del servidor
let skew = 0;
let at = null; // cuándo llegó
let offline = false;
let showInvite = null; // null = abierto solo si aún no hay alumnos

const now = () => Date.now() + skew;

// ---------- Cálculos ----------
const answers = (s) => Object.values(s.parts).reduce((a, [, n]) => a + n, 0);
const practised = (s, d) => (s.days[d]?.[1] || 0) > 0;
const daysDone = (s) => Object.keys(s.days).filter((d) => practised(s, d)).length;
const order = (exam) => Object.keys(exam.parts);
const weakest = (s, exam) => order(exam).filter((id) => s.parts[id]?.[1] >= 5 && s.parts[id][0] < exam.passPct + 0.12)
  .sort((a, b) => s.parts[a][0] - s.parts[b][0])[0];

// Días de la prueba, como mucho los 7 últimos.
function calendar() {
  const out = [];
  const last = Math.min(data.end - 1, Math.max(now(), data.start + 6 * 864e5));
  const d = new Date(data.start);
  for (d.setHours(12, 0, 0, 0); out.length < 70 && today(d) <= today(new Date(last)); d.setDate(d.getDate() + 1)) out.push(today(d));
  return out.slice(-7);
}

function groupFocus(exam) {
  return order(exam).map((id) => {
    const with_ = data.students.filter((s) => s.parts[id]?.[1] >= 5);
    const low = with_.filter((s) => s.parts[id][0] < exam.passPct).sort((a, b) => a.parts[id][0] - b.parts[id][0]);
    return { id, n: with_.length, low, avg: with_.reduce((a, s) => a + s.parts[id][0], 0) / (with_.length || 1) };
  }).filter((p) => p.n && p.avg < exam.passPct + 0.12).sort((a, b) => a.avg - b.avg).slice(0, 3);
}

function mark(s, exam) {
  const n = answers(s);
  if (n < 20) return { big: '—', small: 'pocos datos' };
  return { big: s.overall, small: n < 60 ? 'provisional' : gradeFor(s.overall, exam), ok: s.overall >= exam.pass };
}

const level = (x, exam) => (x >= exam.passPct ? 'good' : x >= exam.passPct - 0.15 ? 'mid' : 'low');
const bar = (x, exam) => `<span class="mini ${level(x, exam)}"><i style="width:${pct(x)}"></i></span>`;
const partName = (id, exam) => { const i = partInfo(id, exam); return id.startsWith('uoe') ? `${i.name} · ${i.short}` : i.name; };

function names(list) {
  const n = list.slice(0, 5).map((s) => esc(s.name));
  if (list.length > 5) return `${n.join(', ')} y ${list.length - 5} más`;
  return n.length > 1 ? `${n.slice(0, -1).join(', ')} y ${n.at(-1)}` : n[0];
}

function timeLeft() {
  if (DEMO) return 'Datos de ejemplo';
  if (now() < data.start) return 'Aún no ha empezado';
  const h = Math.ceil((data.end - now()) / 36e5);
  if (h <= 0) return 'Prueba cerrada';
  return h > 48 ? `Quedan ${Math.ceil(h / 24)} días` : h > 1 ? `Quedan ${h} horas` : 'Última hora';
}

// ---------- Pantallas ----------
function message(title, text) {
  closeDetail();
  root.innerHTML = `<div class="onb"><div class="onb-hero"><div class="logo">${data?.academia ? esc(data.academia[0]) : icon('bolt')}</div><h1>${title}</h1><p>${text}</p></div></div>`;
}

const inviteLink = () => `${location.origin}${location.pathname.replace(/profe\.html$/, '')}#clase=${data.code}`;
const inviteText = (exam) => `Esta semana practicamos el ${exam.name} con la app de ${data.academia}: unos 10 minutos al día en el móvil. Entra aquí: ${inviteLink()}\nSe abre el ${dateTime(data.start)} y se cierra el ${dateTime(data.end)}.`;

function render() {
  const exam = EXAMS[data.exam];
  const st = data.students;
  const t = today(new Date(now()));
  const cal = calendar();
  const focus = groupFocus(exam);
  const total = st.reduce((a, s) => a + answers(s), 0);
  const closed = now() >= data.end;
  root.innerHTML = `
    <div class="profe">
      <header class="p-head">
        <div class="logo">${esc(data.academia[0])}</div>
        <div class="grow"><h1>${esc(data.academia)}</h1><p class="muted">${esc(data.grupo)} · ${exam.name}</p></div>
        <span class="pill ${closed ? 'warn' : ''}">${timeLeft()}</span>
      </header>
      ${offline ? `<p class="note">Sin conexión. Estos son los datos de las ${at.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}.</p>` : ''}
      ${data.owner ? `<p class="note">Tu acceso de Bridge para la reunión.${closed ? ' La profesora y los alumnos ya no pueden entrar.' : ''}</p>` : ''}

      ${closed ? '' : `<details class="card invite" ${showInvite ?? !st.length ? 'open' : ''}>
        <summary><b>Invitar a los alumnos</b></summary>
        <p class="muted small">Todos usan el mismo enlace. Cuando empiecen a practicar, aparecerán aquí solos. ${now() < data.start ? `Se abre el <b>${dateTime(data.start)}</b> y se cierra` : 'Se cierra'} el <b>${dateTime(data.end)}</b>, para ellos y para este panel.</p>
        <div class="link-row"><code>${esc(inviteLink())}</code></div>
        <div class="add-row">
          <button class="btn primary" data-copy>Copiar enlace</button>
          <a class="btn soft" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(inviteText(exam))}">Enviar por WhatsApp</a>
        </div>
      </details>`}

      ${st.length ? `
      <div class="p-stats">
        <div><b>${st.filter((s) => (closed ? daysDone(s) : practised(s, t))).length} de ${st.length}</b><small>han practicado${closed ? '' : ' hoy'}</small></div>
        <div><b>${(st.reduce((a, s) => a + daysDone(s), 0) / st.length).toLocaleString('es-ES', { maximumFractionDigits: 1 })}</b><small>días de práctica por alumno</small></div>
        <div><b>${total.toLocaleString('es-ES')}</b><small>respuestas de examen</small></div>
      </div>

      <section class="card">
        <h2>En qué insistir en clase</h2>
        ${focus.length ? focus.map((f, i) => `<div class="prio">
          <div class="prio-head"><span class="prio-n">${i + 1}</span><b>${partName(f.id, exam)}</b><span class="part-pct">${pct(f.avg)}</span></div>
          <p class="small">${f.low.length ? `Les cuesta más a <b>${names(f.low)}</b>.` : 'El grupo va justo en esta parte.'}</p>
          <p class="muted small">Consejo para ellos: ${partInfo(f.id, exam).tip}</p>
        </div>`).join('') : `<p class="muted">${total < 20 ? 'Todavía hay pocas respuestas. En cuanto practiquen un par de días verás aquí las partes más flojas del grupo.' : 'Ninguna parte destaca por floja en el grupo.'}</p>`}
      </section>

      <section class="card">
        <h2>${plural(st.length, 'alumno', 'alumnos')}</h2>
        <div class="p-list">${st.map((s) => {
          const m = mark(s, exam);
          const w = weakest(s, exam);
          return `<button class="p-row" data-id="${esc(s.id)}">
            <span class="p-name"><b>${esc(s.name)}</b><small>${w ? `Floja: ${partName(w, exam)}` : `${plural(answers(s), 'respuesta', 'respuestas')}`}</small></span>
            <span class="p-days" role="img" aria-label="Ha practicado ${plural(daysDone(s), 'día', 'días')}">${cal.map((d) => `<i class="${practised(s, d) ? 'on' : d >= t ? 'next' : ''}" title="${new Date(d + 'T12:00').toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric' })}">${'DLMXJVS'[new Date(d + 'T12:00').getDay()]}</i>`).join('')}</span>
            <span class="p-mark ${m.ok ? 'okc' : ''}"><b>${m.big}</b><small>${m.small}</small></span>
          </button>`;
        }).join('')}</div>
        <p class="muted small">La nota es una estimación orientativa hecha con las respuestas en la app, no una nota oficial. Empieza a ser útil con unas 60 respuestas. El aprobado de ${exam.name} es ${exam.pass}.</p>
      </section>` : `<section class="card"><h2>Aún no hay alumnos</h2><p class="muted">Envíales el enlace de arriba. Esta página se actualiza sola.</p></section>`}
    </div>`;
  $('details.invite')?.addEventListener('toggle', (e) => { showInvite = e.target.open; });
  $('[data-copy]')?.addEventListener('click', async (e) => {
    const b = e.currentTarget;
    try { await navigator.clipboard.writeText(inviteLink()); b.textContent = 'Enlace copiado'; } catch {
      getSelection().selectAllChildren($('.link-row code'));
      b.textContent = 'Selecciónalo y cópialo';
    }
  });
  root.querySelectorAll('[data-id]').forEach((b) => b.addEventListener('click', () => detail(b.dataset.id)));
}

// ---------- Detalle de un alumno ----------
function closeDetail() { document.querySelector('dialog')?.close(); }

function detail(id) {
  const s = data.students.find((x) => x.id === id);
  if (!s) return;
  const exam = EXAMS[data.exam];
  const m = mark(s, exam);
  const last = Object.keys(s.days).filter((d) => practised(s, d)).sort().at(-1);
  const d = document.createElement('dialog');
  d.className = 'p-dialog';
  d.innerHTML = `
    <div class="card-head"><h2>${esc(s.name)}</h2><button class="icon-btn" data-close aria-label="Cerrar">${icon('close')}</button></div>
    <div class="p-stats">
      <div><b class="${m.ok ? 'okc' : ''}">${m.big}</b><small>nota estimada<br>${m.small}</small></div>
      <div><b>${daysDone(s)}</b><small>días de práctica${last ? `<br>último: ${new Date(last + 'T12:00').toLocaleDateString('es-ES', { weekday: 'short', day: 'numeric' })}` : ''}</small></div>
      <div><b>${answers(s)}</b><small>respuestas</small></div>
    </div>
    <div>${order(exam).map((p) => {
      const [x, n] = s.parts[p] || [0, 0];
      const i = partInfo(p, exam);
      return `<div class="part-row"><span class="grow"><b>${i.name}</b><small>${i.short} · ${n ? plural(n, 'respuesta', 'respuestas') : 'sin evaluar'}${n && n < 5 ? ', pocos datos' : ''}</small>${n ? bar(x, exam) : ''}</span><span class="part-pct">${n ? pct(x) : '—'}</span></div>`;
    }).join('')}</div>
    <p class="muted small">Writing y Speaking salen de la autoevaluación del alumno.</p>
    ${DEMO ? '' : '<button class="btn danger-ghost" data-remove>Quitar del grupo</button>'}`;
  document.body.append(d);
  d.addEventListener('close', () => d.remove());
  d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
  $('[data-close]', d).addEventListener('click', () => d.close());
  $('[data-remove]', d)?.addEventListener('click', async (e) => {
    if (!confirm(`¿Quitar a ${s.name}? Se borran sus resultados del panel y no se pueden recuperar.`)) return;
    const b = e.currentTarget;
    b.disabled = true;
    try { await api('/profe/quitar', { token, id }); d.close(); load(); }
    catch { b.disabled = false; b.textContent = 'No se ha podido. Inténtalo otra vez'; }
  });
  d.showModal();
}

// ---------- Datos ----------
let shown = '';
let stopped = false;
async function load() {
  if (stopped) return;
  try {
    data = DEMO ? await (await fetch('comercial/demo/panel.json', { cache: 'no-store' })).json() : await api('/profe/panel', { token });
    if (DEMO) toNow(data);
    skew = data.now - Date.now();
    at = new Date();
    offline = false;
  } catch (e) {
    if (e.code === 'cerrada') {
      data = e.data;
      applyColors(data);
      stopped = true;
      return message('La prueba ha terminado', `El panel de ${esc(data.grupo)} se cerró el ${dateTime(data.end)}, igual que la app de los alumnos. Comentamos los resultados en la reunión.`);
    }
    if (e.code === 'clase') { stopped = true; return message('Este enlace no funciona', 'Comprueba que lo has copiado entero o pide otro a quien te lo envió.'); }
    offline = true;
    if (!data) return message('Sin conexión', 'No se ha podido abrir el panel. Se volverá a intentar solo en unos segundos.');
  }
  applyColors(data);
  document.title = `${data.grupo} · ${data.academia}`;
  // Solo se repinta si cambia algo, para no molestar mientras se lee.
  const sig = JSON.stringify([data.students, offline, timeLeft(), today()]);
  if (sig !== shown || !$('.profe')) { shown = sig; render(); }
}

// La demo enseña un grupo que lleva tres semanas, con las fechas movidas a hoy.
function toNow(d) {
  const shift = Math.round((new Date(today() + 'T12:00') - new Date(d.hoy + 'T12:00')) / 864e5);
  const move = (s) => { const x = new Date(s + 'T12:00'); x.setDate(x.getDate() + shift); return today(x); };
  Object.assign(d, { now: Date.now(), start: Date.now() - 20 * 864e5, end: new Date(today() + 'T15:00').getTime() + 2 * 864e5 });
  for (const s of d.students) s.days = Object.fromEntries(Object.entries(s.days).map(([k, v]) => [move(k), v]));
}

if (!token) message('Panel del profesor', 'Abre el enlace que te enviaron para ver a tu grupo.');
else {
  load();
  setInterval(() => { if (!document.hidden) load(); }, 30000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) load(); });
  window.addEventListener('hashchange', () => location.reload());
}
