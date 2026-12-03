// Llamadas al servidor. El error lleva code ('red' si no hay conexión) y data con lo que respondió.
import { SERVER_URL } from './config.js';

export async function api(path, body, opts = {}) {
  const fail = (code, data = {}) => Object.assign(new Error(code), { code, data });
  let res, data;
  try {
    res = await fetch(SERVER_URL + path, { method: 'POST', body: JSON.stringify(body), signal: AbortSignal.timeout(15000), ...opts });
    data = await res.json();
  } catch { throw fail('red'); }
  if (!res.ok) throw fail(data.error || 'red', data);
  return data;
}
