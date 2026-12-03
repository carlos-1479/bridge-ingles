// Crea códigos de alumno:  npm run codigos -- "Nombre del grupo" 20 [--publicado]
import { execFileSync } from 'node:child_process';
import { randomInt } from 'node:crypto';

const args = process.argv.slice(2);
const remote = args.includes('--publicado');
const [grupo, n] = args.filter((a) => a !== '--publicado');
const total = Number(n);
if (!grupo || !Number.isInteger(total) || total < 1 || total > 200) {
  console.error('Uso: npm run codigos -- "Nombre del grupo" 20 [--publicado]');
  process.exit(1);
}
const ABC = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // sin 0/O ni 1/I/L
const codes = Array.from({ length: total }, () => Array.from({ length: 8 }, () => ABC[randomInt(ABC.length)]).join(''));
const name = grupo.replace(/'/g, "''");
const sql = `INSERT INTO codes (code, grupo) VALUES ${codes.map((c) => `('${c}', '${name}')`).join(', ')}`;
execFileSync('node_modules/.bin/wrangler', ['d1', 'execute', 'bridge-ia', remote ? '--remote' : '--local', '--yes', '--command', sql], { stdio: ['ignore', 'ignore', 'inherit'] });
console.log(`${total} códigos para «${grupo}» (${remote ? 'servidor publicado' : 'pruebas en este ordenador'}):`);
console.log(codes.map((c) => `${c.slice(0, 4)}-${c.slice(4)}`).join('\n'));
