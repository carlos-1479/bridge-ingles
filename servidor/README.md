# Servidor de Bridge

Servidor pequeño (Cloudflare Worker con base de datos D1). Hace dos cosas independientes: las **clases de prueba** y la **conversación con IA**. Las clases no necesitan clave de Claude.

## Clases de prueba

```bash
npm run clase -- "Academia" "First martes" 2027-01-11T15:00 --colores b84f00,d96500 --publicado
```

Da tres enlaces: el de la profesora (panel), el de los alumnos (el mismo para todos, hasta 40) y el tuyo para la reunión final. Dura 5 días; se cambia con `--dias`. El examen se cambia con `--examen` (`a2key`, `b1prelim`, `b2first`, `c1adv`). Sin `--publicado`, la clase se crea solo en este ordenador.

- El servidor decide cuándo se abre y se cierra. Al cerrarse, ni la profesora ni los alumnos pueden entrar.
- Los enlaces no se pueden recuperar después: guárdalos al crearlos.
- Se guarda nombre o apodo, días de práctica, aciertos por parte y nota estimada. Se borra solo a los 30 días del cierre.
- Para salir de una clase en tu propio móvil, abre la app con `#clase=` al final.

Probar en este ordenador: `npm run demo` aquí, `python3 -m http.server 5173` en la carpeta principal y los enlaces que dé `npm run clase`.

## Publicar

1. Cuenta gratuita en Cloudflare y `npm exec wrangler login`.
2. `npm exec wrangler -- d1 create bridge-ia --jurisdiction eu` (datos en la Unión Europea) y copia el `database_id` en `wrangler.jsonc`.
3. `npm run publicar`
4. Pon la dirección que te da Cloudflare en `PUBLISHED`, en `js/config.js`, sube `VERSION` en `sw.js` y publica la app.

# Conversación con IA

Guarda la clave de Claude, comprueba el código de cada alumno y limita el uso. No guarda las conversaciones, solo contadores.

Límites: 3 conversaciones por código cada 7 días, 12 respuestas por conversación y 100 conversaciones al día entre todos (`DAILY_LIMIT` en `wrangler.jsonc`).

Todos los comandos se lanzan desde esta carpeta. La primera vez: `npm install`.

## Probar sin clave (respuestas fijas)

1. `npm run codigos -- "Pruebas" 3`
2. `npm run demo`
3. En otra terminal, en la carpeta principal: `python3 -m http.server 5173`
4. Abre http://localhost:5173 → Practicar → Conversación con IA.

## Probar con la IA de verdad en este ordenador

1. Crea una cuenta en https://platform.claude.com, carga 5 $ y crea una clave. Pon un límite de gasto mensual y deja desactivada la recarga automática.
2. Copia `.dev.vars.example` como `.dev.vars` y pega la clave dentro. Ese archivo no se sube a GitHub. No pegues la clave en ningún otro sitio.
3. Igual que arriba, pero con `npm run dev` en lugar de `npm run demo`.

## Activarla para alumnos

Está oculta en la app publicada. Para activarla, con el servidor ya publicado: `npm exec wrangler secret put ANTHROPIC_API_KEY`, usa `SERVER_URL` como `TALK_URL` en `js/config.js` y crea códigos con `npm run codigos -- "Nombre del grupo" 20 --publicado`.

## Ver uso y coste

`npm run uso` (o `npm run uso -- --publicado`). Si cambias `MODEL`, cambia también los precios en `uso.mjs`.

## Antes de dárselo a alumnos

- Probarlo con la clave real, en un iPhone y en un Android, y que un profesor revise unas cuantas correcciones.
- Política de privacidad y acuerdo con la academia sobre los datos (también para las clases de prueba). Solo mayores de 18: la casilla es una declaración del alumno, no lo comprueba.
