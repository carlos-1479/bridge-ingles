// Dirección del servidor de la conversación con IA (carpeta servidor/).
// Vacía = la función no aparece en la app.
import { IS_DEMO } from './store.js';

const PUBLISHED = '';
export const TALK_URL = IS_DEMO ? '' : ['localhost', '127.0.0.1'].includes(location.hostname) ? 'http://localhost:8787' : PUBLISHED;
