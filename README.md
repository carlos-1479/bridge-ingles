# Bridge · Tu inglés a medida

App web (PWA) para aprender inglés cada día desde el móvil. Sin cuentas: el progreso se guarda en el propio dispositivo. Solo la conversación con IA (opcional, en pruebas) usa un servidor.

## Arrancar en el ordenador

```bash
python3 -m http.server 5173
```

Abre http://localhost:5173

## Estructura

- `js/content/` → contenido: vocabulario, frases, gramática, textos de reading, test de nivel y glosario para analizar ofertas de trabajo. Para añadir material basta con añadir líneas a estos archivos.
- `js/content/exam.js` → ejercicios con formato A2 Key, B1 Preliminary, B2 First y C1 Advanced (avisos, Use of English 1–4, listening, speaking, writing) y escalas de nota. Material original, no oficial.
- `js/readiness.js` → nivel por parte del examen, nota estimada en escala Cambridge, prioridades e informe para el profesor.
- `js/engine.js` → motor adaptativo: nivel por destreza (modelo tipo Elo), selección de ejercicios según nivel/objetivo/intereses y repaso espaciado (Leitner).
- `js/analyzer.js` → convierte un texto pegado (oferta de LinkedIn, email…) en glosario y ejercicios.
- `js/lesson.js` → reproductor de lecciones y tipos de ejercicio.
- `js/app.js` → pantallas.
- `js/brand.js` → nombre y colores de una academia, que llegan en el enlace (`#academia=Nombre,color,color2`).
- `js/talk.js` y `servidor/` → conversación con IA. Cómo activarla: `servidor/README.md`.
- `sw.js` → funcionamiento sin conexión. **Sube `VERSION` cada vez que cambies archivos.**

## Limitaciones conocidas

- El micrófono (speaking) solo funciona en HTTPS o en `localhost`. Para usarlo en el móvil hay que publicarla (GitHub Pages, Netlify…).
- El reconocimiento de voz depende del navegador: Chrome en Android y Safari en iPhone. Si no está disponible, el speaking pasa a autoevaluación.
- El análisis de textos no usa IA, sino un glosario fijo (~300 expresiones). Las palabras que no reconoce las puedes añadir tú con tu traducción.
