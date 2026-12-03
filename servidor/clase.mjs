// Crea una clase de prueba y sus enlaces:
//   npm run clase -- "Academia" "First martes" 2027-01-11T15:00 [--dias 5] [--examen b2first] [--colores b84f00,d96500] [--publicado]
import { execFileSync } from 'node:child_process';
import { createHash, randomBytes, randomInt, randomUUID } from 'node:crypto';
import { parseArgs } from 'node:util';

const { values: o, positionals } = parseArgs({ allowPositionals: true, options: {
  dias: { type: 'string', default: '5' }, examen: { type: 'string', default: 'b2first' },
  colores: { type: 'string', default: '5b4fe0,8b5cf6' }, publicado: { type: 'boolean', default: false },
} });
const [academia, grupo, inicio] = positionals;
const start = new Date(inicio);
const days = Number(o.dias);
const colors = o.colores.split(',');
const bad = (m) => { console.error(m + '\nUso: npm run clase -- "Academia" "First martes" 2027-01-11T15:00 [--dias 5] [--colores b84f00,d96500] [--publicado]'); process.exit(1); };
if (!academia || !grupo || academia.length > 28 || grupo.length > 40) bad('Falta la academia o el grupo, o son muy largos.');
if (!/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(inicio || '') || isNaN(start)) bad('La fecha de inicio debe ser como 2027-01-11T15:00.');
if (!Number.isInteger(days) || days < 1 || days > 60) bad('Los días deben ser un número de 1 a 60.');
if (!['a2key', 'b1prelim', 'b2first', 'c1adv'].includes(o.examen)) bad('Examen no válido.');
if (colors.length !== 2 || colors.some((c) => !/^[0-9a-f]{6}$/i.test(c))) bad('Los colores son dos códigos como b84f00,d96500.');

const end = new Date(start);
end.setDate(end.getDate() + days);
const ABC = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const code = Array.from({ length: 10 }, () => ABC[randomInt(ABC.length)]).join('');
const [teacher, owner] = [0, 0].map(() => randomBytes(24).toString('base64url'));
const h = (t) => createHash('sha256').update(t).digest('hex');
const q = (s) => `'${String(s).replace(/'/g, "''")}'`;
const sql = `INSERT INTO classes (id, code, teacher_hash, owner_hash, academia, grupo, color, accent, exam, start_at, end_at) VALUES (${
  [randomUUID(), code, h(teacher), h(owner), academia, grupo, '#' + colors[0], '#' + colors[1], o.examen].map(q).join(', ')}, ${start.getTime()}, ${end.getTime()})`;
execFileSync('node_modules/.bin/wrangler', ['d1', 'execute', 'bridge-ia', o.publicado ? '--remote' : '--local', '--yes', '--command', sql], { stdio: ['ignore', 'ignore', 'inherit'] });

const base = o.publicado ? 'https://carlos-1479.github.io/bridge-ingles/' : 'http://localhost:5173/';
const f = (d) => d.toLocaleString('es-ES', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
console.log(`${academia} · ${grupo}\nSe abre el ${f(start)} y se cierra el ${f(end)}.\n
Enlace de la profesora (solo para ella):\n${base}profe.html#${teacher}\n
Enlace de los alumnos (lo reparte ella):\n${base}#clase=${code}\n
Tu enlace para la reunión final (no lo compartas; funciona 30 días más):\n${base}profe.html#${owner}`);
