// Optional accounts: scrypt password hashing and HMAC-signed session cookies.
import crypto from 'node:crypto';
import { readJson, writeJson, FILES } from './store.js';

const COOKIE = 'ss_session';
const SESSION_DAYS = 30;
const SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const SECRET_EPHEMERAL = !process.env.SESSION_SECRET;

function b64url(buf) {
  return buf.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function sign(payload) {
  return b64url(crypto.createHmac('sha256', SECRET).update(payload).digest());
}

export function hashPassword(password) {
  const salt = crypto.randomBytes(16);
  const hash = crypto.scryptSync(password, salt, 32, { N: 16384, r: 8, p: 1 });
  return `scrypt$${salt.toString('hex')}$${hash.toString('hex')}`;
}

export function verifyPassword(password, stored) {
  try {
    const [scheme, saltHex, hashHex] = String(stored).split('$');
    if (scheme !== 'scrypt') return false;
    const salt = Buffer.from(saltHex, 'hex');
    const expected = Buffer.from(hashHex, 'hex');
    const actual = crypto.scryptSync(password, salt, expected.length, { N: 16384, r: 8, p: 1 });
    return crypto.timingSafeEqual(expected, actual);
  } catch {
    return false;
  }
}

export function createSessionToken(userId) {
  const exp = Date.now() + SESSION_DAYS * 86400 * 1000;
  const payload = `v1.${userId}.${exp}`;
  return `${payload}.${sign(payload)}`;
}

export function verifySessionToken(token) {
  if (typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 4 || parts[0] !== 'v1') return null;
  const payload = parts.slice(0, 3).join('.');
  const expected = sign(payload);
  const given = parts[3];
  if (expected.length !== given.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(given))) return null;
  const exp = Number(parts[2]);
  if (!Number.isFinite(exp) || exp < Date.now()) return null;
  return { userId: parts[1], exp };
}

export function sessionCookie(token) {
  return {
    name: COOKIE,
    value: token,
    opts: { maxAge: SESSION_DAYS * 86400, httpOnly: true, sameSite: 'Lax', path: '/' }
  };
}

export function clearSessionCookie() {
  return { name: COOKIE, value: '', opts: { maxAge: 0, httpOnly: true, sameSite: 'Lax', path: '/' } };
}

export function cookieName() {
  return COOKIE;
}

export async function loadUsers() {
  const data = await readJson(FILES.users, { users: [] });
  return Array.isArray(data.users) ? data.users : [];
}

export async function saveUsers(users) {
  await writeJson(FILES.users, { users, updatedAt: new Date().toISOString() });
}

export function publicUser(u) {
  return { id: u.id, email: u.email, name: u.name || '', createdAt: u.createdAt, updatedAt: u.updatedAt };
}

export function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

export function validEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 254;
}

export function sessionSecretInfo() {
  return { ephemeral: SECRET_EPHEMERAL };
}
