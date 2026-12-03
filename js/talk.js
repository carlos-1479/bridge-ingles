// Conversación con IA: código y tema → charla por voz o texto → corrección.
import { get, save, addXp, completeLesson } from './store.js';
import { speak, listen, canListen } from './speech.js';
import { icon } from './icons.js';
import { escapeHtml } from './text.js';
import { currentExam } from './readiness.js';
import { TALK_URL } from './config.js';
import { TALK_TOPICS, TALK_MAX_TURNS, TALK_MAX_CHARS, talkOpening } from './content/talk.js';

const ERRORS = {
  codigo: 'Ese código no es válido. Revísalo con tu academia.',
  limite_semanal: 'Ya has hecho tus conversaciones de esta semana. Vuelve en unos días.',
  tope_diario: 'Hoy se ha llegado al máximo de conversaciones. Prueba mañana.',
  sesion: 'Esta conversación ha caducado o ya ha terminado. Pide la corrección o empieza otra.',
  rechazado: 'La IA no puede responder a eso. Prueba a decirlo de otra forma.',
  sin_clave: 'La conversación con IA todavía no está activada.',
  red: 'No hay conexión con el servidor. Comprueba tu internet e inténtalo otra vez.',
};
const errorText = (e) => ERRORS[e.message] || 'La IA no ha podido responder. Inténtalo otra vez.';

async function api(path, body) {
  let res;
  try {
    res = await fetch(TALK_URL + path, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
      signal: AbortSignal.timeout(90_000),
    });
  } catch { throw new Error('red'); }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(data.error || 'ia'), { session: data.session });
  return data;
}

export function runTalk(root, { onExit }) {
  const $ = (s) => root.querySelector(s);
  const settings = get().settings;
  const lvl = currentExam()?.lvl || Math.max(1, Math.min(5, Math.floor(get().ability.speaking)));
  let alive = true; // evita que una respuesta tardía pinte encima de otra pantalla
  const exit = () => { alive = false; listen.stop?.(); window.speechSynthesis?.cancel(); onExit(); };
  const bar = (title) => `<header class="subbar"><button class="icon-btn" data-back aria-label="Salir">${icon('back')}</button><h2>${title}</h2><span></span></header>`;
  const demoNote = '<p class="note"><b>Modo demostración:</b> las respuestas son fijas, no hay IA detrás.</p>';

  // ----- 1. Código, aviso y tema -----
  function setup() {
    let topic = null;
    root.innerHTML = `
      <div class="screen">
        ${bar('Conversación con IA')}
        <p class="muted">Habla unos 10 minutos en inglés sobre un tema. Al terminar te digo qué has hecho bien y qué corregir.</p>
        <label class="lbl" for="t-code">Código de tu academia</label>
        <input class="field" id="t-code" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="12" placeholder="XXXX-XXXX" value="${escapeHtml(settings.talkCode || '')}">
        <p class="lbl">Elige un tema</p>
        <div class="chips">${TALK_TOPICS.map((t) => `<button class="chip" data-topic="${t.id}" aria-pressed="false">${t.label}</button>`).join('')}</div>
        <label class="check-row"><input type="checkbox" id="t-ok" ${settings.talkOk ? 'checked' : ''}>
          <span>Tengo 18 años o más y entiendo que lo que diga se envía a un servicio de IA (Claude, de Anthropic) para responderme. No daré datos personales.</span></label>
        <p class="muted small">Bridge no guarda tus conversaciones. Para pasar tu voz a texto se usa el servicio de tu navegador. La IA puede equivocarse: si dudas de una corrección, pregunta a tu profesor.</p>
        <p class="talk-error" role="alert" hidden></p>
        <button class="btn primary block" data-go disabled>Empezar a hablar</button>
      </div>`;
    const code = $('#t-code'), ok = $('#t-ok'), go = $('[data-go]'), err = $('.talk-error');
    const upd = () => { go.disabled = !(topic && ok.checked && code.value.replace(/[^a-z0-9]/gi, '').length >= 8); };
    code.addEventListener('input', upd);
    ok.addEventListener('change', upd);
    root.querySelectorAll('[data-topic]').forEach((b) => b.addEventListener('click', () => {
      topic = TALK_TOPICS.find((t) => t.id === b.dataset.topic);
      root.querySelectorAll('[data-topic]').forEach((x) => { x.classList.toggle('selected', x === b); x.setAttribute('aria-pressed', x === b); });
      upd();
    }));
    $('[data-back]').addEventListener('click', exit);
    go.addEventListener('click', async () => {
      go.disabled = true;
      go.textContent = 'Comprobando…';
      err.hidden = true;
      try {
        const st = await api('/estado', { code: code.value });
        if (!alive) return;
        if (!st.quedan) throw new Error('limite_semanal');
        settings.talkCode = code.value.trim().toUpperCase();
        settings.talkOk = true;
        save();
        chat(topic, st.demo);
      } catch (e) {
        if (!alive) return;
        err.textContent = errorText(e);
        err.hidden = false;
        go.textContent = 'Empezar a hablar';
        upd();
      }
    });
  }

  // ----- 2. Charla -----
  function chat(topic, demo) {
    const history = [];
    let session = null, busy = false, recording = false, last = talkOpening(topic, lvl);
    root.innerHTML = `
      <div class="talk">
        ${bar(topic.label)}
        ${demo ? demoNote : ''}
        <main class="talk-log" aria-live="polite"></main>
        <footer class="talk-bar">
          <p class="talk-status muted small"></p>
          <textarea class="field en" id="t-text" lang="en" rows="2" maxlength="${TALK_MAX_CHARS}" aria-label="Tu respuesta en inglés" placeholder="${canListen() ? 'Pulsa el micro y habla, o escribe…' : 'Escribe tu respuesta en inglés…'}"></textarea>
          <div class="talk-btns">
            ${canListen() ? `<button class="btn soft talk-mic" data-mic>${icon('mic')}<span>Hablar</span></button>` : ''}
            <button class="btn primary grow" data-send disabled>Enviar</button>
          </div>
          <button class="link" data-end hidden>Terminar y ver mis correcciones</button>
        </footer>
      </div>`;
    const log = $('.talk-log'), ta = $('#t-text'), send = $('[data-send]'), mic = $('[data-mic]'), end = $('[data-end]'), status = $('.talk-status');
    const bubble = (who, text) => {
      const d = document.createElement('div');
      d.className = `bubble ${who} en`;
      d.textContent = text;
      if (who === 'ai') {
        const b = document.createElement('button');
        b.className = 'bubble-say';
        b.setAttribute('aria-label', 'Escuchar otra vez');
        b.innerHTML = icon('speaker');
        b.addEventListener('click', () => speak(text));
        d.append(b);
      }
      log.append(d);
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
      return d;
    };
    const finished = () => history.length >= TALK_MAX_TURNS;
    const upd = () => {
      send.disabled = busy || recording || finished() || !ta.value.trim();
      ta.disabled = busy || finished();
      if (mic) mic.disabled = busy || finished();
      end.hidden = !history.length;
      end.disabled = busy || recording;
    };
    const idle = () => {
      status.textContent = finished() ? '¡Conversación completa! Mira tus correcciones.' : `Respuesta ${history.length + 1} de ${TALK_MAX_TURNS}`;
      end.className = finished() ? 'btn primary block' : 'link';
      upd();
    };

    const ai = (text) => { last = text; bubble('ai', text); speak(text); };
    ta.addEventListener('input', upd);

    // El móvil deja de escuchar en cada pausa: seguimos hasta que el alumno pulse «Parar».
    mic?.addEventListener('click', async () => {
      if (recording) { recording = false; listen.stop?.(); return; }
      recording = true;
      mic.classList.add('on');
      mic.querySelector('span').textContent = 'Parar';
      status.textContent = 'Te escucho… pulsa «Parar» cuando termines.';
      upd();
      let message = '', silences = 0, got = false;
      while (recording && alive && silences < 2) {
        try {
          const alts = await listen({ untilEnd: true });
          if (alts[0]) {
            silences = 0;
            got = true;
            ta.value = `${ta.value.trim()} ${alts[0]}`.trim().slice(0, TALK_MAX_CHARS);
            if (ta.value.length >= TALK_MAX_CHARS) break;
          } else silences++;
        } catch (e) {
          if (e.message === 'no-speech') { silences++; continue; }
          if (e.message !== 'aborted' && !got) message = e.message === 'not-allowed' ? 'Necesito permiso para el micrófono. También puedes escribir.' : 'No he podido escucharte. Prueba otra vez o escribe.';
          break;
        }
      }
      if (!alive) return;
      recording = false;
      mic.classList.remove('on');
      mic.querySelector('span').textContent = ta.value ? 'Añadir' : 'Hablar';
      status.textContent = message || (ta.value ? 'Revisa el texto, corrige lo que el móvil haya entendido mal y envía.' : 'No te he oído. Inténtalo otra vez.');
      upd();
    });

    send.addEventListener('click', async () => {
      const text = ta.value.replace(/\s+/g, ' ').trim();
      if (!text || busy) return;
      window.speechSynthesis?.cancel();
      busy = true;
      ta.value = '';
      const mine = bubble('me', text);
      status.textContent = 'Pensando…';
      upd();
      try {
        const r = await api('/turno', { session, text, history, ...(session ? {} : { code: settings.talkCode, topic: topic.id, lvl }) });
        if (!alive) return;
        session = r.session;
        history.push({ student: text, ai: r.reply });
        busy = false;
        if (mic) mic.querySelector('span').textContent = 'Hablar';
        ai(r.reply);
        idle();
      } catch (e) {
        if (!alive) return;
        busy = false;
        session ||= e.session || null;
        mine.remove();
        ta.value = text; // no se pierde lo que ha dicho
        upd();
        status.textContent = errorText(e);
      }
    });

    end.addEventListener('click', () => { window.speechSynthesis?.cancel(); feedback({ topic, session, history, demo }); });
    $('[data-back]').addEventListener('click', () => {
      if (history.length && !confirm('Si sales ahora no verás tus correcciones. ¿Salir?')) return;
      exit();
    });
    ai(last);
    idle();
  }

  // ----- 3. Corrección -----
  async function feedback(t) {
    window.scrollTo(0, 0);
    root.innerHTML = `<div class="screen">${bar('Tu corrección')}<p class="muted center mt" role="status">Revisando lo que has dicho… Tarda unos segundos.</p></div>`;
    $('[data-back]').addEventListener('click', exit);
    let f;
    try { f = await api('/correccion', { session: t.session, history: t.history }); } catch (e) {
      if (!alive) return;
      root.innerHTML = `<div class="screen">${bar('Tu corrección')}<p class="talk-error" role="alert">${errorText(e)}</p>
        <button class="btn primary block" data-retry>Reintentar</button></div>`;
      $('[data-back]').addEventListener('click', exit);
      $('[data-retry]').addEventListener('click', () => feedback(t));
      return;
    }
    if (!alive) return;
    if (!t.demo) { addXp(15); completeLesson(); }
    const h = escapeHtml;
    root.innerHTML = `
      <div class="screen">
        ${bar('Tu corrección')}
        ${t.demo ? demoNote : ''}
        <section class="card"><h3>${h(t.topic.label)} · ${t.history.length} ${t.history.length === 1 ? 'respuesta' : 'respuestas'}</h3><p class="task">${h(f.resumen)}</p></section>
        ${f.puntos_fuertes.length ? `<section class="card"><h3>${icon('check')} Lo que has hecho bien</h3><ul class="phrases">${f.puntos_fuertes.map((x) => `<li>${h(x)}</li>`).join('')}</ul></section>` : ''}
        <section class="card"><h3>${icon('retry')} Para corregir</h3>
          ${f.correcciones.map((c) => `<div class="fix"><p class="fix-bad en">${h(c.dijo)}</p><p class="fix-ok en">${h(c.mejor)}</p><p class="muted small">${h(c.por_que)}</p></div>`).join('')
            || '<p class="muted">No he encontrado errores claros de gramática o vocabulario.</p>'}
        </section>
        ${f.frases.length ? `<section class="card"><h3>${icon('chat')} Frases que te habrían ayudado</h3>${f.frases.map((x) => `
          <div class="g-row"><button class="g-say" data-say="${h(x.en)}" aria-label="Escuchar">${icon('speaker')}</button><div class="grow"><b class="en">${h(x.en)}</b><small>${h(x.es)}</small></div></div>`).join('')}</section>` : ''}
        <section class="card"><h3>${icon('target')} Para la próxima</h3><p class="task">${h(f.siguiente)}</p></section>
        <p class="muted small">Corrección hecha con IA a partir del texto: no valora tu pronunciación y puede tener fallos. No cambia tu nota estimada.</p>
        <button class="btn primary block" data-done>Terminar</button>
      </div>`;
    $('[data-back]').addEventListener('click', exit);
    $('[data-done]').addEventListener('click', exit);
    root.querySelectorAll('[data-say]').forEach((b) => b.addEventListener('click', () => speak(b.dataset.say)));
  }

  setup();
}
