// Servidor de Bridge (carpeta servidor/): clases de prueba y conversación con IA.
import { IS_DEMO } from './store.js';

const PUBLISHED = 'https://bridge-ia.alparque-web.workers.dev';
const local = ['localhost', '127.0.0.1'].includes(location.hostname);
export const SERVER_URL = local ? 'http://localhost:8787' : PUBLISHED;
// La conversación con IA sigue en pruebas: solo aparece en el ordenador. Vacía = oculta.
export const TALK_URL = local && !IS_DEMO ? SERVER_URL : '';
