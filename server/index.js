// Study Sanctuary — single-process HTTP server: static front-end + JSON API.
import http from 'node:http';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { sendJson, sendText, readJsonBody, parseCookies, setCookie, clearCookie, clientIp, RateLimiter } from './util.js';
import {
  loadUsers, saveUsers, publicUser, normalizeEmail, validEmail, hashPassword, verifyPassword,
  createSessionToken, verifySessionToken, sessionCookie, clearSessionCookie, cookieName, sessionSecretInfo
} from './accounts.js';
import { readJson, writeJson, FILES } from './store.js';
import { getVideos, exposedTrustedChannels } from './videos.js';
import { composeFormula, solveExercise, gradeEssay, generateExam } from './study.js';
import { SUBJECT_META, SUBJECT_IDS, DEFAULT_STATE, sanitizeText, clamp } from '../shared/engine.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT, 'public');
const SHARED_DIR = path.join(ROOT, 'shared');
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const MAX_SYNC_BYTES = 1024 * 1024;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.txt': 'text/plain; charset=utf-8',
  '.webmanifest': 'application/manifest+json'
};

const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https://i.ytimg.com https://img.youtube.com",
  "font-src 'self'",
  "frame-src https://www.youtube-nocookie.com https://www.youtube.com",
  "connect-src 'self'",
  "media-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'"
].join('; ');

const limiter = new RateLimiter();

function baseHeaders(extra = {}) {
  return {
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'SAMEORIGIN',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
    'Content-Security-Policy': CSP,
    ...extra
  };
}

function rateLimited(req, res, bucket, limit, windowMs) {
  const r = limiter.check(`${bucket}:${clientIp(req)}`, limit, windowMs);
  if (!r.allowed) {
    sendJson(res, 429, { ok: false, error: 'rate-limited', retryAfterMs: r.retryAfterMs });
    return true;
  }
  return false;
}

function safeJoin(base, relPath) {
  const decoded = decodeURIComponent(relPath.split('?')[0]);
  const target = path.normalize(path.join(base, decoded));
  if (!target.startsWith(base + path.sep) && target !== base) return null;
  return target;
}

async function serveFile(req, res, filePath, { immutable = false } = {}) {
  let stat;
  try {
    stat = await fsp.stat(filePath);
  } catch {
    return false;
  }
  if (!stat.isFile()) return false;
  const ext = path.extname(filePath).toLowerCase();
  const type = MIME[ext] || 'application/octet-stream';
  const isHtml = ext === '.html';
  const cache = immutable ? 'public, max-age=31536000, immutable' : isHtml ? 'no-cache' : 'public, max-age=300';
  const headers = baseHeaders({
    'Content-Type': type,
    'Content-Length': stat.size,
    'Cache-Control': cache
  });
  res.writeHead(200, headers);
  if (req.method === 'HEAD') return res.end(), true;
  fs.createReadStream(filePath).on('error', () => res.destroy()).pipe(res);
  return true;
}

async function getSessionUser(req) {
  const cookies = parseCookies(req);
  const token = cookies[cookieName()];
  if (!token) return null;
  const session = verifySessionToken(token);
  if (!session) return null;
  const users = await loadUsers();
  const user = users.find((u) => u.id === session.userId);
  return user || null;
}

function cleanStateForSync(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return null;
  const raw = JSON.stringify(input);
  if (raw.length > MAX_SYNC_BYTES) return null;
  const state = { ...DEFAULT_STATE, ...input };
  if (state.profile && typeof state.profile === 'object') {
    state.profile = {
      ...DEFAULT_STATE.profile,
      ...state.profile,
      name: sanitizeText(String(state.profile.name || '')).slice(0, 80),
      school: sanitizeText(String(state.profile.school || '')).slice(0, 120)
    };
  }
  if (state.prefs && typeof state.prefs === 'object') {
    state.prefs = { ...DEFAULT_STATE.prefs, ...state.prefs };
  }
  state.personalFormulas = Array.isArray(state.personalFormulas) ? state.personalFormulas.slice(0, 60) : [];
  state.examResults = Array.isArray(state.examResults) ? state.examResults.slice(0, 100) : [];
  state.exerciseHistory = Array.isArray(state.exerciseHistory) ? state.exerciseHistory.slice(0, 40) : [];
  state.completedLessons = state.completedLessons && typeof state.completedLessons === 'object' ? state.completedLessons : {};
  state.bookmarks = Array.isArray(state.bookmarks) ? state.bookmarks.slice(0, 4) : [null, null, null, null];
  state.updatedAt = new Date().toISOString();
  return state;
}

async function handleApi(req, res, url) {
  const p = url.pathname;
  const method = req.method || 'GET';

  if (method !== 'GET' && method !== 'HEAD' && method !== 'POST') {
    return sendJson(res, 405, { ok: false, error: 'method-not-allowed' });
  }
  if (!limiter.check(`api:${clientIp(req)}`, 600, 60_000).allowed) {
    return sendJson(res, 429, { ok: false, error: 'rate-limited' });
  }

  // GET /api/health
  if (p === '/api/health' && method === 'GET') {
    return sendJson(res, 200, {
      ok: true,
      name: 'Study Sanctuary',
      version: '1.0.0',
      time: new Date().toISOString(),
      subjects: SUBJECT_IDS.length,
      sessionSecret: sessionSecretInfo(),
      dataDir: process.env.DATA_DIR ? 'configured' : 'default'
    });
  }

  // GET /api/meta
  if (p === '/api/meta' && method === 'GET') {
    return sendJson(res, 200, {
      ok: true,
      subjects: SUBJECT_META,
      trustedChannels: exposedTrustedChannels(),
      videoSource: 'provider-search+oembed-embed-check',
      engine: 'local-study-engine'
    });
  }

  // GET /api/videos?subject=math&lessonTitle=...&mode=single|playlist&keyword=both&part=1&q=...&refresh=0
  if (p === '/api/videos' && method === 'GET') {
    const subject = String(url.searchParams.get('subject') || '').toLowerCase();
    if (!SUBJECT_IDS.includes(subject)) return sendJson(res, 400, { ok: false, error: 'unknown-subject' });
    if (!limiter.check(`videos:${clientIp(req)}`, 30, 60_000).allowed) {
      return sendJson(res, 429, { ok: false, error: 'rate-limited', message: 'Too many video lookups. Please wait a moment.' });
    }
    const opts = {
      subject,
      lessonTitle: sanitizeText(String(url.searchParams.get('lessonTitle') || '')).slice(0, 120) || null,
      mode: url.searchParams.get('mode') === 'playlist' ? 'playlist' : 'single',
      keyword: ['km', 'en', 'both'].includes(url.searchParams.get('keyword')) ? url.searchParams.get('keyword') : 'both',
      part: String(url.searchParams.get('part') || '').replace(/[^0-9]/g, '').slice(0, 2),
      q: sanitizeText(String(url.searchParams.get('q') || '')).slice(0, 120),
      refresh: url.searchParams.get('refresh') === '1'
    };
    try {
      const data = await getVideos(opts);
      return sendJson(res, 200, data);
    } catch (err) {
      return sendJson(res, 200, { ok: false, results: [], source: 'provider-search+oembed-embed-check', error: 'video-provider-unavailable', message: 'Video search is temporarily unavailable.' });
    }
  }

  // ---------------- AI study engine endpoints ----------------
  if (p === '/api/ai/compose' && method === 'POST') {
    if (rateLimited(req, res, 'compose', 40, 10 * 60_000)) return;
    const body = await readJsonBody(req);
    const result = composeFormula(body.text, SUBJECT_IDS.includes(body.subject) ? body.subject : 'math');
    return sendJson(res, result.ok ? 200 : 400, result);
  }

  if (p === '/api/ai/exercise' && method === 'POST') {
    if (rateLimited(req, res, 'exercise', 60, 10 * 60_000)) return;
    const body = await readJsonBody(req);
    const result = solveExercise({
      subject: SUBJECT_IDS.includes(body.subject) ? body.subject : 'math',
      text: body.text,
      topic: sanitizeText(String(body.topic || '')).slice(0, 80)
    });
    return sendJson(res, result.ok ? 200 : 400, result);
  }

  if (p === '/api/ai/essay' && method === 'POST') {
    if (rateLimited(req, res, 'essay', 20, 10 * 60_000)) return;
    const body = await readJsonBody(req, 512 * 1024);
    const genre = body.genre === 'explanatory' ? 'explanatory' : 'discussion';
    const result = gradeEssay({ text: body.text, genre, prompt: sanitizeText(String(body.prompt || '')) });
    return sendJson(res, result.ok ? 200 : 400, result);
  }

  if (p === '/api/exam/generate' && method === 'POST') {
    if (rateLimited(req, res, 'exam', 60, 10 * 60_000)) return;
    const body = await readJsonBody(req);
    const subject = SUBJECT_IDS.includes(body.subject) ? body.subject : 'math';
    const seed = body.seed == null ? null : String(body.seed).slice(0, 40);
    const result = generateExam({ subject, seed, essayType: body.essayType });
    return sendJson(res, result.ok ? 200 : 400, result);
  }

  // ---------------- auth ----------------
  if (p === '/api/auth/me' && method === 'GET') {
    const user = await getSessionUser(req);
    return sendJson(res, 200, { ok: true, user: user ? publicUser(user) : null, accounts: true });
  }

  if (p === '/api/auth/register' && method === 'POST') {
    if (rateLimited(req, res, 'register', 10, 60 * 60_000)) return;
    const body = await readJsonBody(req);
    const email = normalizeEmail(body.email);
    const password = String(body.password || '');
    const name = sanitizeText(String(body.name || '')).slice(0, 80);
    if (!validEmail(email)) return sendJson(res, 400, { ok: false, error: 'invalid-email' });
    if (password.length < 8) return sendJson(res, 400, { ok: false, error: 'weak-password' });
    const users = await loadUsers();
    if (users.some((u) => u.email === email)) return sendJson(res, 409, { ok: false, error: 'email-in-use' });
    const user = {
      id: `u_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`,
      email,
      name,
      passwordHash: hashPassword(password),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    users.push(user);
    await saveUsers(users);
    const c = sessionCookie(createSessionToken(user.id));
    setCookie(res, c.name, c.value, c.opts);
    return sendJson(res, 201, { ok: true, user: publicUser(user) });
  }

  if (p === '/api/auth/login' && method === 'POST') {
    if (rateLimited(req, res, 'login', 20, 10 * 60_000)) return;
    const body = await readJsonBody(req);
    const email = normalizeEmail(body.email);
    const password = String(body.password || '');
    const users = await loadUsers();
    const user = users.find((u) => u.email === email);
    if (!user || !verifyPassword(password, user.passwordHash)) {
      return sendJson(res, 401, { ok: false, error: 'invalid-credentials' });
    }
    const c = sessionCookie(createSessionToken(user.id));
    setCookie(res, c.name, c.value, c.opts);
    return sendJson(res, 200, { ok: true, user: publicUser(user) });
  }

  if (p === '/api/auth/logout' && method === 'POST') {
    const c = clearSessionCookie();
    setCookie(res, c.name, c.value, c.opts);
    return sendJson(res, 200, { ok: true });
  }

  // ---------------- sync ----------------
  if (p === '/api/sync' && method === 'GET') {
    const user = await getSessionUser(req);
    if (!user) return sendJson(res, 401, { ok: false, error: 'unauthorized' });
    const store = await readJson(FILES.sync, { records: {} });
    const record = store.records?.[user.id] || null;
    return sendJson(res, 200, { ok: true, record });
  }

  if (p === '/api/sync' && method === 'POST') {
    const user = await getSessionUser(req);
    if (!user) return sendJson(res, 401, { ok: false, error: 'unauthorized' });
    if (rateLimited(req, res, 'sync', 60, 10 * 60_000)) return;
    const body = await readJsonBody(req, MAX_SYNC_BYTES);
    const state = cleanStateForSync(body.state);
    if (!state) return sendJson(res, 400, { ok: false, error: 'invalid-state' });
    const store = await readJson(FILES.sync, { records: {} });
    if (!store.records || typeof store.records !== 'object') store.records = {};
    const record = { state, updatedAt: new Date().toISOString(), email: user.email };
    store.records[user.id] = record;
    await writeJson(FILES.sync, store);
    return sendJson(res, 200, { ok: true, record: { updatedAt: record.updatedAt } });
  }

  // ---------------- waitlist ----------------
  if (p === '/api/waitlist' && method === 'POST') {
    if (rateLimited(req, res, 'waitlist', 10, 60 * 60_000)) return;
    const body = await readJsonBody(req);
    const email = normalizeEmail(body.email);
    if (!validEmail(email)) return sendJson(res, 400, { ok: false, error: 'invalid-email' });
    const store = await readJson(FILES.waitlist, { entries: [] });
    const entries = Array.isArray(store.entries) ? store.entries : [];
    if (!entries.some((e) => e.email === email)) {
      entries.push({ email, at: new Date().toISOString() });
      await writeJson(FILES.waitlist, { entries });
    }
    return sendJson(res, 200, { ok: true });
  }

  return sendJson(res, 404, { ok: false, error: 'not-found' });
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    const p = url.pathname;

    if (p.startsWith('/api/')) {
      await handleApi(req, res, url);
      return;
    }

    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, baseHeaders({ 'Content-Type': 'text/plain; charset=utf-8' }));
      return res.end('Method Not Allowed');
    }

    // Shared ES modules used by the browser (/shared/engine.js, /shared/content.js).
    if (p.startsWith('/shared/')) {
      const target = safeJoin(SHARED_DIR, p.slice('/shared/'.length));
      if (target && (await serveFile(req, res, target))) return;
      res.writeHead(404, baseHeaders({ 'Content-Type': 'text/plain; charset=utf-8' }));
      return res.end('Not found');
    }

    if (p === '/' || p === '') {
      if (await serveFile(req, res, path.join(PUBLIC_DIR, 'index.html'))) return;
    }

    const target = safeJoin(PUBLIC_DIR, p.slice(1));
    if (target) {
      const immutable = p.startsWith('/vendor/') || p.startsWith('/fonts/');
      if (await serveFile(req, res, target, { immutable })) return;
    }

    // SPA fallback for extensionless paths.
    if (!path.extname(p)) {
      if (await serveFile(req, res, path.join(PUBLIC_DIR, 'index.html'))) return;
    }

    res.writeHead(404, baseHeaders({ 'Content-Type': 'text/plain; charset=utf-8' }));
    res.end('Not found');
  } catch (err) {
    if (err && err.status === 413) return sendJson(res, 413, { ok: false, error: 'payload-too-large' });
    if (err && err.status === 400) return sendJson(res, 400, { ok: false, error: 'invalid-json' });
    console.error('[server] request failed:', err && err.message ? err.message : err);
    if (!res.headersSent) sendJson(res, 500, { ok: false, error: 'server-error' });
    else res.end();
  }
});

server.listen(PORT, HOST, () => {
  console.log(`Study Sanctuary listening on http://${HOST}:${PORT}`);
});

function shutdown(signal) {
  console.log(`Received ${signal}, shutting down.`);
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(0), 4000).unref();
}
process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
