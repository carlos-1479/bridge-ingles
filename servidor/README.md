# Conversación con IA

Servidor pequeño (Cloudflare Worker) que guarda la clave de Claude, comprueba el código de cada alumno y limita el uso. No guarda las conversaciones, solo contadores.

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

## Publicar

1. Cuenta gratuita en Cloudflare y `npm exec wrangler login`.
2. `npm exec wrangler d1 create bridge-ia` y copia el `database_id` en `wrangler.jsonc`.
3. `npm run publicar`
4. `npm exec wrangler secret put ANTHROPIC_API_KEY` y pega la clave cuando la pida.
5. Pon la dirección que te da Cloudflare en `PUBLISHED`, en `js/config.js`, sube `VERSION` en `sw.js` y publica la app.
6. `npm run codigos -- "Nombre del grupo" 20 --publicado`

Mientras `PUBLISHED` esté vacío, la función no aparece en la app pública.

## Ver uso y coste

`npm run uso` (o `npm run uso -- --publicado`). Si cambias `MODEL`, cambia también los precios en `uso.mjs`.

## Antes de dárselo a alumnos

- Probarlo con la clave real, en un iPhone y en un Android, y que un profesor revise unas cuantas correcciones.
- Política de privacidad y acuerdo con la academia sobre los datos. Solo mayores de 18: la casilla es una declaración del alumno, no lo comprueba.
