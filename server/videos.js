// Video classroom backend: server-side video search, embed check and caching.
// Every returned video must pass the embed check (provider oEmbed endpoint).
import { readJson, writeJson, FILES } from './store.js';

const TRUSTED_CHANNELS = [
  'khan academy',
  'khan academy khmer',
  '3blue1brown',
  'crashcourse',
  'ted-ed',
  'the organic chemistry tutor',
  'professor dave explains',
  'fuseschool',
  'mit opencourseware',
  'amoeba sisters',
  'kurzgesagt',
  'physics girl',
  'numberphile'
];

const SUBJECT_QUERY = {
  math: 'គណិតវិទ្យា ថ្នាក់ទី១២',
  physics: 'រូបវិទ្យា ថ្នាក់ទី១២',
  chemistry: 'គីមីវិទ្យា ថ្នាក់ទី១២',
  biology: 'ជីវវិទ្យា ថ្នាក់ទី១២',
  khmer: 'អក្សរសាស្ត្រខ្មែរ ថ្នាក់ទី១២',
  english: 'English grade 12 Cambodia'
};
const SUBJECT_QUERY_EN = {
  math: 'mathematics grade 12',
  physics: 'physics grade 12',
  chemistry: 'chemistry grade 12',
  biology: 'biology grade 12',
  khmer: 'Khmer literature grade 12',
  english: 'English grade 12 grammar'
};
const SUBJECT_SUMMARY = {
  km: { math: 'មេរៀនគណិតវិទ្យាថ្នាក់ទី១២', physics: 'មេរៀនរូបវិទ្យាថ្នាក់ទី១២', chemistry: 'មេរៀនគីមីវិទ្យាថ្នាក់ទី១២', biology: 'មេរៀនជីវវិទ្យាថ្នាក់ទី១២', khmer: 'មេរៀនអក្សរសាស្ត្រខ្មែរ', english: 'មេរៀនភាសាអង់គ្លេស' },
  en: { math: 'Grade 12 mathematics lesson', physics: 'Grade 12 physics lesson', chemistry: 'Grade 12 chemistry lesson', biology: 'Grade 12 biology lesson', khmer: 'Khmer literature lesson', english: 'English lesson' }
};

const CACHE_TTL_MS = 24 * 60 * 60 * 1000;
const memoryCache = new Map();
let diskCache = null;

function isTrustedChannel(name) {
  const n = String(name || '').toLowerCase().trim();
  if (!n) return false;
  return TRUSTED_CHANNELS.some((c) => n === c || n.includes(c));
}

function decodeJsonString(raw) {
  try {
    return JSON.parse(`"${raw.replace(/"/g, '\\"')}"`);
  } catch {
    return raw;
  }
}

function parseSearchHtml(html, limit = 10) {
  const out = [];
  const seen = new Set();
  const chunks = html.split('"videoRenderer":{').slice(1);
  for (const chunk of chunks) {
    const seg = chunk.slice(0, 4000);
    const idMatch = /"videoId":"([\w-]{11})"/.exec(seg);
    if (!idMatch) continue;
    const videoId = idMatch[1];
    if (seen.has(videoId)) continue;
    const titleMatch = /"title":\{"runs":\[\{"text":"((?:[^"\\]|\\.)*)"/.exec(seg);
    const channelMatch = /"ownerText":\{"runs":\[\{"text":"((?:[^"\\]|\\.)*)"/.exec(seg);
    const channelIdMatch = /"browseId":"(UC[\w-]{10,})"/.exec(seg);
    const lengthMatch = /"lengthText":\{[^}]*"simpleText":"([\d:]+)"/.exec(seg);
    seen.add(videoId);
    out.push({
      videoId,
      title: titleMatch ? decodeJsonString(titleMatch[1]) : '',
      channel: channelMatch ? decodeJsonString(channelMatch[1]) : '',
      channelId: channelIdMatch ? channelIdMatch[1] : '',
      length: lengthMatch ? lengthMatch[1] : '',
      thumbnail: `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`
    });
    if (out.length >= limit) break;
  }
  return out;
}

async function fetchWithTimeout(url, options = {}, ms = 8000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

export async function searchVideosRaw(query) {
  const url = `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}&hl=en&gl=KH`;
  const res = await fetchWithTimeout(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36',
      'Accept-Language': 'en-US,en;q=0.8,km;q=0.7'
    }
  });
  if (!res.ok) throw new Error(`search-status-${res.status}`);
  const html = await res.text();
  return parseSearchHtml(html, 10);
}

export async function checkEmbed(videoId) {
  const url = `https://www.youtube.com/oembed?url=${encodeURIComponent(`https://www.youtube.com/watch?v=${videoId}`)}&format=json`;
  try {
    const res = await fetchWithTimeout(url, { headers: { 'User-Agent': 'StudySanctuary/1.0' } }, 6000);
    if (!res.ok) return null;
    const data = await res.json();
    if (!data || !data.title) return null;
    return {
      embeddable: true,
      title: String(data.title),
      channel: String(data.author_name || ''),
      thumbnail: `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`
    };
  } catch {
    return null;
  }
}

export function buildQuery({ subject, lessonTitle, lessonTitleKm, keyword = 'both', part = '', q = '' }) {
  if (typeof q === 'string' && q.trim()) return q.trim().slice(0, 120);
  const parts = [];
  if (lessonTitle) parts.push(lessonTitle);
  parts.push(SUBJECT_QUERY[subject] || SUBJECT_QUERY_EN[subject] || 'BACII');
  if (keyword === 'both') parts.push('BACII grade 12');
  else if (keyword === 'bacii') parts.push('BACII');
  else if (keyword === 'grade12') parts.push('Grade 12');
  if (part) parts.push(`ភាគ ${part}`);
  return parts.join(' ').replace(/\s+/g, ' ').trim().slice(0, 160);
}

function buildSummary(subject, lessonTitle, channel, trusted) {
  const subEn = SUBJECT_SUMMARY.en[subject] || 'Lesson video';
  const subKm = SUBJECT_SUMMARY.km[subject] || 'វីដេអូមេរៀន';
  const topicKm = lessonTitle?.km || '';
  const topicEn = lessonTitle?.en || '';
  const trustedKm = trusted ? 'ឆានែលដែលបានផ្ទៀងផ្ទាត់ (trusted)។' : 'ឆានែលមិនទាន់មាននៅក្នុងបញ្ជីដែលបានផ្ទៀងផ្ទាត់ទេ។';
  const trustedEn = trusted ? 'Verified trusted channel.' : 'Channel not yet on the verified list.';
  return {
    km: `${subKm}${topicKm ? ' — ' + topicKm : ''}។ វីដេអូនេះបានឆ្លងកាត់ការត្រួតពិនិត្យអាចបង្កប់បាន។ ${trustedKm}`,
    en: `${subEn}${topicEn ? ' — ' + topicEn : ''}. This video passed the embed check. ${trustedEn}`
  };
}

function courseKeyParts(opts) {
  return [opts.subject || '', opts.lessonId || '', opts.mode || 'single', opts.keyword || 'both', String(opts.part || ''), String(opts.q || '').trim().toLowerCase()].join('|');
}

async function loadDiskCache() {
  if (diskCache) return diskCache;
  diskCache = await readJson(FILES.videoCache, { entries: {} });
  if (!diskCache.entries) diskCache.entries = {};
  return diskCache;
}

function pruneDiskCache(cache) {
  const now = Date.now();
  const keys = Object.keys(cache.entries);
  if (keys.length <= 200) return;
  keys.sort((a, b) => (cache.entries[a].fetchedAt || 0) - (cache.entries[b].fetchedAt || 0));
  for (const k of keys.slice(0, keys.length - 200)) delete cache.entries[k];
}

export async function getVideos(opts) {
  const { refresh = false, mode = 'single', keyword = 'both', part = '', q = '', subject = '' } = opts;
  const lessonTitle = opts.lessonTitle || null;
  const query = buildQuery({ subject, lessonTitle, keyword, part, q });
  const key = courseKeyParts(opts) + `|${query}`;
  const now = Date.now();

  if (!refresh) {
    const mem = memoryCache.get(key);
    if (mem && now - mem.fetchedAt < CACHE_TTL_MS) return { ...mem.value, cached: true };
    const cache = await loadDiskCache();
    const disk = cache.entries[key];
    if (disk && now - disk.fetchedAt < CACHE_TTL_MS) {
      memoryCache.set(key, { fetchedAt: disk.fetchedAt, value: disk.value });
      return { ...disk.value, cached: true };
    }
  }

  let candidates = [];
  try {
    candidates = await searchVideosRaw(query);
  } catch (err) {
    return {
      ok: false,
      error: 'upstream-unavailable',
      message: 'Video search is unavailable right now.',
      query,
      results: [],
      cached: false
    };
  }

  // Bias part-specific results to videos whose titles mention the requested part.
  if (part) {
    const p = String(part);
    candidates = candidates.slice().sort((a, b) => {
      const am = new RegExp(`(ភាគ|part|ផ្នែក)\\s*0?${p}\\b`, 'i').test(a.title) ? 0 : 1;
      const bm = new RegExp(`(ភាគ|part|ផ្នែក)\\s*0?${p}\\b`, 'i').test(b.title) ? 0 : 1;
      return am - bm;
    });
  }

  const checked = [];
  for (const cand of candidates) {
    if (checked.length >= 8) break;
    const meta = await checkEmbed(cand.videoId);
    if (!meta || !meta.embeddable) continue;
    const channel = meta.channel || cand.channel;
    const trusted = isTrustedChannel(channel);
    checked.push({
      videoId: cand.videoId,
      title: meta.title || cand.title || 'Lesson video',
      channel,
      channelId: cand.channelId || '',
      length: cand.length || '',
      trusted,
      thumbnail: meta.thumbnail,
      watchUrl: `https://www.youtube.com/watch?v=${cand.videoId}`,
      embedUrl: `https://www.youtube-nocookie.com/embed/${cand.videoId}`,
      summary: buildSummary(subject, lessonTitle, channel, trusted),
      part: part || null
    });
  }

  const value = {
    ok: true,
    query,
    mode: mode === 'playlist' ? 'playlist' : 'single',
    keyword,
    part: part || null,
    results: checked,
    source: 'provider-search+oembed-embed-check',
    fetchedAt: now,
    cached: false
  };

  memoryCache.set(key, { fetchedAt: now, value });
  try {
    const cache = await loadDiskCache();
    cache.entries[key] = { fetchedAt: now, value };
    pruneDiskCache(cache);
    await writeJson(FILES.videoCache, cache);
  } catch {
    // disk cache is best-effort
  }
  return value;
}

export function exposedTrustedChannels() {
  return TRUSTED_CHANNELS.slice();
}
