// Atomic JSON file storage for server-side data (accounts, sync records, waitlist, caches).
import fsp from 'node:fs/promises';
import path from 'node:path';

const DATA_DIR = process.env.DATA_DIR || path.resolve(process.cwd(), 'data');
let dirReady = null;

async function ensureDir() {
  if (!dirReady) dirReady = fsp.mkdir(DATA_DIR, { recursive: true }).catch(() => {});
  await dirReady;
}
 
function fileFor(name) {
  return path.join(DATA_DIR, name.replace(/[^a-z0-9._-]/gi, '_'));
}

export async function readJson(name, fallback) {
  try {
    const raw = await fsp.readFile(fileFor(name), 'utf8');
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export async function writeJson(name, value) {
  await ensureDir();
  const target = fileFor(name);
  const tmp = `${target}.${process.pid}.${Date.now()}.tmp`;
  await fsp.writeFile(tmp, JSON.stringify(value, null, 2), 'utf8');
  await fsp.rename(tmp, target);
}

export async function readDataDirInfo() {
  return { dataDir: DATA_DIR };
}

export const FILES = {
  users: 'users.json',
  sync: 'sync.json',
  waitlist: 'waitlist.json',
  videoCache: 'video-cache.json'
};

export function videoCachePath() {
  return fileFor(FILES.videoCache);
}
