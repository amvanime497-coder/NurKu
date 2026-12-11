'use strict';

const { ai } = require('../server');

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 20;
const clients = new Map();

function limited(ip) {
  const now = Date.now();
  if (clients.size > 2000) for (const [k, v] of clients) if (now - v.start >= WINDOW_MS) clients.delete(k);
  const e = clients.get(ip);
  if (!e || now - e.start >= WINDOW_MS) { clients.set(ip, { start: now, count: 1 }); return false; }
  return ++e.count > MAX_REQUESTS;
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ error: 'Metode tidak diizinkan.' }); }
  if (!String(req.headers['content-type'] || '').includes('application/json')) return res.status(415).json({ error: 'Permintaan harus berupa JSON.' });
  const fwd = req.headers['x-forwarded-for'];
  const ip = typeof fwd === 'string' ? fwd.split(',')[0].trim() : 'unknown';
  if (limited(ip)) { res.setHeader('Retry-After', String(WINDOW_MS / 1000)); return res.status(429).json({ error: 'Terlalu banyak permintaan. Coba lagi dalam beberapa menit.' }); }
  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    return res.status(200).json(await ai(body && typeof body === 'object' ? body : {}));
  } catch (e) {
    const status = Number.isInteger(e.status) ? e.status : 502;
    if (status >= 500) console.error(e.message);
    return res.status(status).json({ error: e.message || 'Permintaan gagal.' });
  }
};
