// Uso y coste aproximado por grupo:  npm run uso [-- --publicado]
import { execFileSync } from 'node:child_process';

const remote = process.argv.includes('--publicado');
// Precio de Claude Haiku 5.5 por millón de tokens. Cámbialo si cambias MODEL.
const [IN, OUT] = [0.10, 0.50];
const sql = `SELECT c.grupo, COUNT(DISTINCT c.code) AS codigos, COUNT(DISTINCT s.code) AS activos, COUNT(s.id) AS charlas,
  ROUND(AVG(s.turns), 1) AS turnos_media, ROUND(COALESCE(SUM(s.tokens_in), 0) * ${IN} / 1e6 + COALESCE(SUM(s.tokens_out), 0) * ${OUT} / 1e6, 4) AS dolares
  FROM codes c LEFT JOIN sessions s ON s.code = c.code GROUP BY c.grupo`;
const out = execFileSync('node_modules/.bin/wrangler', ['d1', 'execute', 'bridge-ia', remote ? '--remote' : '--local', '--json', '--command', sql], { encoding: 'utf8' });
console.table(JSON.parse(out)[0].results);
