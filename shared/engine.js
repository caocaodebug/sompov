// Study Sanctuary — shared rules engine (used by browser app, server and tests).
// Pure functions only: no DOM, no storage, no network.

export const MIN_BLOCK_MINUTES = 30;
export const PRESENT_SECONDS = 1800; // 30 active minutes
export const DAY_SECONDS = 86400;

export const SUBJECT_META = [
  { id: 'math', km: 'គណិតវិទ្យា', en: 'Mathematics', coefficient: 4, points: 125, minutes: 140, lessons: 9, formulas: 22, color: 'coral', icon: 'sigma' },
  { id: 'physics', km: 'រូបវិទ្យា', en: 'Physics', coefficient: 3, points: 75, minutes: 80, lessons: 10, formulas: 17, color: 'sky', icon: 'atom' },
  { id: 'chemistry', km: 'គីមីវិទ្យា', en: 'Chemistry', coefficient: 3, points: 75, minutes: 80, lessons: 8, formulas: 12, color: 'pink', icon: 'flask' },
  { id: 'biology', km: 'ជីវវិទ្យា', en: 'Biology', coefficient: 3, points: 75, minutes: 80, lessons: 3, formulas: 5, color: 'yellow', icon: 'dna' },
  { id: 'khmer', km: 'អក្សរសាស្ត្រខ្មែរ', en: 'Khmer Literature', coefficient: 4, points: 75, minutes: 80, lessons: 2, formulas: 0, color: 'purple', icon: 'book' },
  { id: 'english', km: 'ភាសាអង់គ្លេស', en: 'English', coefficient: 2, points: 50, minutes: 50, lessons: 2, formulas: 0, color: 'teal', icon: 'globe' }
];

export const SUBJECT_IDS = SUBJECT_META.map((s) => s.id);

// Default weekly schedule. Weekdays: two evening blocks. Weekends: mock-exam days.
export const DEFAULT_WEEKLY = {
  1: [
    { id: 'mon-a', subject: 'math', start: '19:00', end: '20:15' },
    { id: 'mon-b', subject: 'chemistry', start: '20:40', end: '21:55' }
  ],
  2: [
    { id: 'tue-a', subject: 'biology', start: '19:00', end: '20:15' },
    { id: 'tue-b', subject: 'physics', start: '20:40', end: '21:55' }
  ],
  3: [
    { id: 'wed-a', subject: 'math', start: '19:00', end: '20:15' },
    { id: 'wed-b', subject: 'khmer', start: '20:40', end: '21:55' }
  ],
  4: [
    { id: 'thu-a', subject: 'chemistry', start: '19:00', end: '20:15' },
    { id: 'thu-b', subject: 'english', start: '20:40', end: '21:55' }
  ],
  5: [
    { id: 'fri-a', subject: 'math', start: '19:00', end: '20:15' },
    { id: 'fri-b', subject: 'physics', start: '20:40', end: '21:55' }
  ]
};

export const DEFAULT_WEEKEND = {
  6: { subjects: ['math', 'chemistry', 'physics'], cutoff: '07:30' },
  0: { subjects: ['biology', 'khmer', 'english'], cutoff: '07:30' }
};

export const DEFAULT_SCHEDULE = {
  weekly: DEFAULT_WEEKLY,
  weekend: DEFAULT_WEEKEND,
  schoolExam: { active: false, subject: null, lessonId: null, start: '19:00', end: '21:00', note: '' }
};

export function cloneSchedule(schedule) {
  return JSON.parse(JSON.stringify(schedule || DEFAULT_SCHEDULE));
}

/* ------------------------------ time helpers ------------------------------ */

export function parseTime(str) {
  if (typeof str !== 'string') return NaN;
  const m = /^(\d{1,2}):(\d{2})$/.exec(str.trim());
  if (!m) return NaN;
  const h = Number(m[1]);
  const mi = Number(m[2]);
  if (h > 23 || mi > 59) return NaN;
  return h * 60 + mi;
}

export function formatTime(mins) {
  const m = ((Math.round(mins) % 1440) + 1440) % 1440;
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
}

export function dateKey(date) {
  const d = date instanceof Date ? date : new Date(date);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function keyToDate(key) {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function addDays(key, n) {
  const d = keyToDate(key);
  d.setDate(d.getDate() + n);
  return dateKey(d);
}

export function prevDayKey(key) {
  return addDays(key, -1);
}

export function minutesOfDay(date) {
  return date.getHours() * 60 + date.getMinutes() + date.getSeconds() / 60;
}

/* --------------------------- schedule validation -------------------------- */

/**
 * Validate a single weekday's slots.
 * Rules: at least 30 minutes each, no overlaps, subject multiset locked to defaults,
 * valid HH:MM times, both slots inside the day.
 */
export function validateDaySlots(slots, defaultSlots) {
  const errors = [];
  if (!Array.isArray(slots) || slots.length !== defaultSlots.length) {
    return { ok: false, errors: ['slot-count'] };
  }
  const subjects = slots.map((s) => s.subject).slice().sort();
  const locked = defaultSlots.map((s) => s.subject).slice().sort();
  if (subjects.join('|') !== locked.join('|')) errors.push('subject-locked');

  const ranges = [];
  for (const slot of slots) {
    const start = parseTime(slot.start);
    const end = parseTime(slot.end);
    if (Number.isNaN(start) || Number.isNaN(end)) {
      errors.push('bad-time');
      continue;
    }
    if (end <= start) errors.push('bad-range');
    if (end - start < MIN_BLOCK_MINUTES) errors.push('min-duration');
    ranges.push({ start, end, id: slot.id });
  }
  ranges.sort((a, b) => a.start - b.start);
  for (let i = 1; i < ranges.length; i++) {
    if (ranges[i].start < ranges[i - 1].end) {
      errors.push('overlap');
      break;
    }
  }
  return { ok: errors.length === 0, errors: [...new Set(errors)] };
}

export function validateWeekSchedule(weekly, defaults = DEFAULT_WEEKLY) {
  const errors = {};
  for (const day of [1, 2, 3, 4, 5]) {
    const res = validateDaySlots(weekly[day], defaults[day]);
    if (!res.ok) errors[day] = res.errors;
  }
  return { ok: Object.keys(errors).length === 0, errors };
}

/** Swap the two slot positions of a weekday (keeps times, swaps subjects). */
export function swapDaySlots(slots) {
  if (!Array.isArray(slots) || slots.length < 2) return slots;
  const out = slots.map((s) => ({ ...s }));
  const first = out[0];
  const last = out[out.length - 1];
  out[0] = { ...first, subject: last.subject };
  out[out.length - 1] = { ...last, subject: first.subject };
  return out;
}

export function validateSchoolExam(schoolExam) {
  const errors = [];
  if (!schoolExam || !schoolExam.active) return { ok: true, errors };
  if (!SUBJECT_IDS.includes(schoolExam.subject)) errors.push('subject');
  const s = parseTime(schoolExam.start);
  const e = parseTime(schoolExam.end);
  if (Number.isNaN(s) || Number.isNaN(e)) errors.push('time');
  else {
    if (e <= s) errors.push('range');
    if (e - s < MIN_BLOCK_MINUTES) errors.push('min-duration');
  }
  if (typeof schoolExam.note === 'string' && schoolExam.note.length > 300) errors.push('note-length');
  return { ok: errors.length === 0, errors };
}

/** Cutoff (minutes of day) for a date, or null when not scheduled. */
export function cutoffForDate(date, schedule = DEFAULT_SCHEDULE, schoolExamOverride = null) {
  const dow = date.getDay();
  if (schoolExamOverride && schoolExamOverride.active) {
    if (dow >= 1 && dow <= 5) return parseTime(schoolExamOverride.start);
    return parseTime(DEFAULT_WEEKEND[dow].cutoff);
  }
  if (dow === 0 || dow === 6) return parseTime(schedule.weekend[dow].cutoff);
  const slots = schedule.weekly[dow] || [];
  if (!slots.length) return null;
  return Math.min(...slots.map((s) => parseTime(s.start)));
}

export function cutoffLabel(date, schedule = DEFAULT_SCHEDULE, schoolExamOverride = null) {
  const m = cutoffForDate(date, schedule, schoolExamOverride);
  return m == null || Number.isNaN(m) ? null : formatTime(m);
}

/** Subjects scheduled on a date. */
export function subjectsForDate(date, schedule = DEFAULT_SCHEDULE, schoolExamOverride = null) {
  const dow = date.getDay();
  if (schoolExamOverride && schoolExamOverride.active && dow >= 1 && dow <= 5) {
    return [schoolExamOverride.subject];
  }
  if (dow === 0 || dow === 6) return schedule.weekend[dow].subjects.slice();
  return (schedule.weekly[dow] || []).map((s) => s.subject);
}

/** Today's blocks with start minutes. */
export function blocksForDate(date, schedule = DEFAULT_SCHEDULE, schoolExamOverride = null) {
  const dow = date.getDay();
  if (schoolExamOverride && schoolExamOverride.active) {
    return [{ subject: schoolExamOverride.subject, start: schoolExamOverride.start, end: schoolExamOverride.end, override: true }];
  }
  if (dow === 0 || dow === 6) {
    return [{ subjects: schedule.weekend[dow].subjects.slice(), start: schedule.weekend[dow].cutoff, end: null, mock: true }];
  }
  return (schedule.weekly[dow] || []).map((s) => ({ ...s }));
}

/** The next upcoming block (for the dashboard "next cutoff" + schedule banner). */
export function nextBlock(date, schedule = DEFAULT_SCHEDULE, schoolExamOverride = null) {
  const now = minutesOfDay(date);
  const blocks = blocksForDate(date, schedule, schoolExamOverride).filter((b) => !b.mock);
  for (const b of blocks.sort((x, y) => parseTime(x.start) - parseTime(y.start))) {
    if (parseTime(b.start) > now) return { ...b, inMinutes: parseTime(b.start) - now };
  }
  return null;
}

/* ----------------------------- streak engine ------------------------------ */

/** Level of attendance for a day record. Never mutates the input. */
export function dayStatus(record) {
  if (!record) return 'pending';
  if (record.present) return 'present';
  if (record.absent) return 'absent';
  return 'pending';
}

/** Compute current streak from records (consecutive present days ending today or yesterday). */
export function computeStreak(records, todayKey) {
  let cursor = todayKey;
  const today = records[todayKey];
  if (today && today.absent) return 0;
  if (!today || !today.present) {
    cursor = prevDayKey(todayKey);
  }
  let streak = 0;
  let guard = 0;
  while (guard++ < 400) {
    const rec = records[cursor];
    if (rec && rec.present) {
      streak += 1;
      cursor = prevDayKey(cursor);
    } else break;
  }
  return streak;
}

/** Mark a day as present when 30 active minutes are reached. Streak increments once/day. */
export function registerActiveSeconds(records, todayKey, seconds, opts = {}) {
  const out = { ...records };
  const rec = { ...(out[todayKey] || {}) };
  const prevSeconds = rec.activeSeconds || 0;
  rec.activeSeconds = Math.max(0, Math.min(DAY_SECONDS, prevSeconds + seconds));
  if (!rec.present && rec.activeSeconds >= PRESENT_SECONDS) {
    rec.present = true;
    rec.presentAt = opts.nowIso || new Date().toISOString();
    delete rec.absent;
  }
  out[todayKey] = rec;
  const streakBefore = computeStreak(records, todayKey);
  const streak = computeStreak(out, todayKey);
  return { records: out, streak, increased: streak > streakBefore };
}

/** Roll over days that closed without 30 minutes: mark absent and reset streak. */
export function rollOverDays(records, todayKey) {
  const out = { ...records };
  let changed = false;
  let reset = false;
  for (const key of Object.keys(out)) {
    if (key >= todayKey) continue;
    const rec = { ...out[key] };
    if (rec.present) continue;
    if (!rec.absent) {
      rec.absent = true;
      out[key] = rec;
      changed = true;
      reset = true;
    }
  }
  const streak = computeStreak(out, todayKey);
  return { records: out, streak, changed, reset };
}

/** Daily focus minutes = active seconds / 60 + pomodoro bonus minutes. */
export function focusMinutes(record) {
  if (!record) return 0;
  return Math.round(((record.activeSeconds || 0) / 60 + (record.pomodoroMinutes || 0)) * 10) / 10;
}

/** Seven-day attendance grid ending today. */
export function weekGrid(records, todayKey) {
  const out = [];
  for (let i = 6; i >= 0; i--) {
    const key = addDays(todayKey, -i);
    const rec = records[key] || null;
    let status = dayStatus(rec);
    if (!rec || status === 'pending') {
      if (rec && rec.absent) status = 'absent';
    }
    out.push({
      key,
      status: rec ? (rec.present ? 'present' : rec.absent ? 'absent' : 'pending') : 'pending',
      minutes: rec ? Math.round((rec.activeSeconds || 0) / 60) : 0,
      future: key > todayKey
    });
  }
  return out;
}

/* --------------------------- exam grade helpers --------------------------- */

export function gradeFor(percent) {
  const p = Number(percent);
  if (!Number.isFinite(p)) return 'F';
  if (p >= 90) return 'A';
  if (p >= 80) return 'B';
  if (p >= 70) return 'C';
  if (p >= 60) return 'D';
  if (p >= 50) return 'E';
  return 'F';
}

export function gradeLabel(grade) {
  const map = { A: { km: 'A — ល្អប្រសើរ', en: 'A — Excellent' }, B: { km: 'B — ល្អណាស់', en: 'B — Very good' }, C: { km: 'C — ល្អ', en: 'C — Good' }, D: { km: 'D — មធ្យម', en: 'D — Fair' }, E: { km: 'E — តិចតួច', en: 'E — Pass' }, F: { km: 'F — មិនជាប់', en: 'F — Below pass' } };
  return map[grade] || map.F;
}

export function monthKey(date = new Date()) {
  const d = date instanceof Date ? date : new Date(date);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

export function monthLabel(key, lang = 'en') {
  const [y, m] = key.split('-').map(Number);
  const d = new Date(y, m - 1, 1);
  if (lang === 'km') {
    const names = ['មករា', 'កុម្ភៈ', 'មីនា', 'មេសា', 'ឧសភា', 'មិថុនា', 'កក្កដា', 'សីហា', 'កញ្ញា', 'តុលា', 'វិច្ឆិកា', 'ធ្នូ'];
    return `${names[m - 1]} ${y}`;
  }
  return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

/* ---------------------------- exam timer format --------------------------- */

export function formatClock(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(s / 60);
  const sec = s % 60;
  if (m >= 60) {
    const h = Math.floor(m / 60);
    return `${String(h).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  }
  return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}

/* ------------------------- exam scoring / grading ------------------------- */

/**
 * stages: [{ maxPoints, score }]
 * Returns { score, total, percent, grade }.
 */
export function scoreExam(stages) {
  let score = 0;
  let total = 0;
  for (const st of stages) {
    const max = Number(st.maxPoints) || 0;
    const got = Math.max(0, Math.min(max, Number(st.score) || 0));
    total += max;
    score += got;
  }
  const percent = total > 0 ? (score / total) * 100 : 0;
  return { score: Math.round(score * 100) / 100, total, percent: Math.round(percent * 100) / 100, grade: gradeFor(percent) };
}

/** Count-up target for progress: A=90, B=80, C=70. */
export function targetPercent(targetGrade) {
  return targetGrade === 'A' ? 90 : targetGrade === 'B' ? 80 : targetGrade === 'C' ? 70 : 80;
}

/* --------------------------- sanitisation helpers ------------------------- */

const DISALLOWED_SCRIPT = /[\u0400-\u04FF\u0590-\u06FF\u0900-\u0DFF\u0E00-\u0E7F\u3040-\u30FF\u4E00-\u9FFF\uAC00-\uD7AF]/g;

/** Keep only Khmer, Latin, digits, punctuation, symbols (removes stray scripts). */
export function sanitizeText(value) {
  if (typeof value !== 'string') return '';
  return value.replace(DISALLOWED_SCRIPT, '');
}

/** Trim to n chars with ellipsis. */
export function truncate(str, n = 60) {
  const s = String(str ?? '');
  return s.length > n ? s.slice(0, Math.max(0, n - 1)).trimEnd() + '…' : s;
}

export function clamp(value, min, max) {
  const n = Number(value);
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, n));
}

/* -------------------------------- defaults -------------------------------- */

export const DEFAULT_STATE = {
  version: 1,
  profile: {
    name: '',
    school: '',
    stream: 'science',
    targetGrade: 'B',
    dailyGoal: 60,
    avatar: 0
  },
  prefs: {
    lang: 'km',
    theme: 'aurora',
    fontSize: 'normal',
    mist: 70,
    wind: 1,
    chimes: true,
    reducedMotion: false,
    volume: 60,
    soundscape: null,
    examDate: '2027-08-16',
    examDateProvisional: true,
    lowPower: false
  },
  completedLessons: {}, // { lessonId: ISO date }
  bookmarks: [null, null, null, null],
  slotOrder: [],
  dailyFocus: '', // "Today's focus" note
  mottoIndex: 0,
  personalFormulas: [],
  schedule: DEFAULT_SCHEDULE,
  attendance: {},
  streak: 0,
  examResults: [],
  schoolScores: {}, // { 'YYYY-MM': { score, baseline } }
  exerciseHistory: [],
  essayDrafts: {},
  weeklyGoal: 'week',
  focus: { mode: 'focus', remainingSeconds: 1500, running: false }
};
