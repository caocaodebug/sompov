// Local, deterministic study engine: formula composer, exercise helper, Khmer essay rubric, mock-exam generator.
// No external AI provider is called; every result is marked as engine output that should be checked by a teacher.
import { sanitizeText, clamp } from '../shared/engine.js';

/* --------------------------------- helpers -------------------------------- */

const DISCLAIMER = {
  km: 'លទ្ធផលនេះមកពីម៉ាស៊ីនសិក្សាក្នុងតំបន់ សូមផ្ទៀងផ្ទាត់ជាមួយគ្រូរបស់អ្នក។',
  en: 'Produced by the local study engine — check each result with your teacher.'
};

function nfmt(x, digits = 4) {
  if (!Number.isFinite(x)) return '—';
  const v = Number(x.toFixed(digits));
  return Object.is(v, -0) ? '0' : String(v);
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashSeed(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/* ------------------------------ TeX conversion ----------------------------- */

const GREEK = {
  alpha: '\\alpha', beta: '\\beta', gamma: '\\gamma', delta: '\\delta', Delta: '\\Delta',
  epsilon: '\\epsilon', theta: '\\theta', lambda: '\\lambda', mu: '\\mu', pi: '\\pi',
  rho: '\\rho', sigma: '\\sigma', tau: '\\tau', phi: '\\phi', omega: '\\omega', Omega: '\\Omega', eta: '\\eta'
};
const FUNCS = new Set(['sin', 'cos', 'tan', 'cot', 'log', 'ln', 'lim', 'exp', 'max', 'min']);

export function toTex(plain) {
  let s = String(plain || '').trim();
  if (!s) return '';
  s = s
    .replace(/[×·]/g, '*')
    .replace(/÷/g, '/')
    .replace(/[−–]/g, '-')
    .replace(/→/g, '->')
    .replace(/≤/g, '\\le ')
    .replace(/≥/g, '\\ge ')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .replace(/√/g, 'sqrt')
    .replace(/π/g, 'pi')
    .replace(/λ/g, 'lambda')
    .replace(/ρ/g, 'rho')
    .replace(/Δ/g, 'Delta')
    .replace(/Ω/g, 'Omega')
    .replace(/η/g, 'eta');

  // Chemical shorthand: H2O -> H_{2}O, H+ -> H^{+}, OH- -> OH^{-}
  s = s.replace(/([A-Z][a-z]?)(\d+)/g, (m, el, d) => `${el}_{${d}}`);
  s = s.replace(/([A-Za-z\])])\+/g, '$1^{+}');
  s = s.replace(/([A-Za-z\])])-(?![>0-9A-Za-z])/g, '$1^{-}');

  // Simple fractions a/b (single token each side).
  for (let i = 0; i < 4; i++) {
    const next = s.replace(/(^|[\s(=+\-*])([A-Za-z0-9_.]+)\/([A-Za-z0-9_.]+)/g, (m, pre, a, b) => `${pre}\\frac{${a}}{${b}}`);
    if (next === s) break;
    s = next;
  }

  let out = '';
  let i = 0;
  while (i < s.length) {
    const ch = s[i];
    if (s.startsWith('->', i)) { out += ' \\rightarrow '; i += 2; continue; }
    if (/[A-Za-z]/.test(ch)) {
      let j = i;
      while (j < s.length && /[A-Za-z]/.test(s[j])) j++;
      const word = s.slice(i, j);
      if (GREEK[word]) out += GREEK[word] + ' ';
      else if (FUNCS.has(word.toLowerCase())) out += `\\${word.toLowerCase()} `;
      else out += word;
      i = j;
      continue;
    }
    if (ch === '*') { out += ' \\cdot '; i++; continue; }
    if (ch === '^' || ch === '_') {
      let j = i + 1;
      let arg = '';
      if (s[j] === '{') {
        let depth = 0;
        let k = j;
        for (; k < s.length; k++) {
          if (s[k] === '{') depth++;
          if (s[k] === '}') { depth--; if (depth === 0) break; }
        }
        arg = s.slice(j + 1, k);
        j = k + 1;
      } else if (s[j] === '(') {
        let depth = 0;
        let k = j;
        for (; k < s.length; k++) {
          if (s[k] === '(') depth++;
          if (s[k] === ')') { depth--; if (depth === 0) break; }
        }
        arg = s.slice(j + 1, k);
        j = k + 1;
      } else {
        arg = s[j] || '';
        j++;
      }
      out += `${ch}{${arg}}`;
      i = j;
      continue;
    }
    if (ch === '\\') {
      // Copy an existing command through (e.g. already-TeX input).
      let j = i + 1;
      while (j < s.length && /[A-Za-z]/.test(s[j])) j++;
      out += s.slice(i, j);
      i = j;
      continue;
    }
    out += ch;
    i++;
  }
  return out.replace(/\s{2,}/g, ' ').trim();
}

/* ----------------------------- formula composer ---------------------------- */

const KNOWN = [
  {
    test: /p?\s*v\s*=\s*n\s*r\s*t/i,
    title: { km: 'ច្បាប់ឧស្ម័នដ៏ល្អ', en: 'Ideal gas law' },
    tex: 'PV = nRT',
    meaning: { km: 'សម្ពាធ មាឌ ម៉ូល និងសីតុណ្ហភាពនៃឧស្ម័នដ៏ល្អមានទំនាក់ទំនងគ្នា។', en: 'Relates pressure, volume, moles and absolute temperature of an ideal gas.' },
    how: { km: 'ជំនួសតម្លៃដែលដឹង ហើយដោះស្រាយចំពោះអថេរដែលខ្វះ។ ប្រើ R = 8.314 J/(mol·K) ឬ 0.0821 L·atm/(mol·K)។', en: 'Substitute the known values and solve for the missing variable. Use R = 8.314 J/(mol·K) or 0.0821 L·atm/(mol·K).' },
    vars: [
      { sym: 'P', km: 'សម្ពាធ', en: 'Pressure', unit: 'Pa or atm' },
      { sym: 'V', km: 'មាឌ', en: 'Volume', unit: 'm³ or L' },
      { sym: 'n', km: 'ចំនួនម៉ូល', en: 'Moles', unit: 'mol' },
      { sym: 'R', km: 'ថេរឧស្ម័ន', en: 'Gas constant', unit: '8.314 J/(mol·K)' },
      { sym: 'T', km: 'សីតុណ្ហភាព (K)', en: 'Temperature (K)', unit: 'K' }
    ]
  },
  {
    test: /ph\s*=\s*-?\s*log/i,
    title: { km: 'កម្រិត pH', en: 'pH definition' },
    tex: '\\mathrm{pH} = -\\log[\\mathrm{H^+}]',
    meaning: { km: 'pH ជាមាត្រដ្ឋានលោការីតនៃកំហាប់អ៊ីយ៉ុងអ៊ីដ្រូសែន។', en: 'pH is the negative logarithm of the hydrogen-ion concentration.' },
    how: { km: 'គណនា -log₁₀ នៃកំហាប់ H⁺ ជាម៉ូល/លីត្រ។', en: 'Compute -log₁₀ of the H⁺ concentration in mol/L.' },
    vars: [
      { sym: '[H+]', km: 'កំហាប់អ៊ីយ៉ុង H⁺', en: 'Hydrogen-ion concentration', unit: 'mol/L' },
      { sym: 'pH', km: 'កម្រិត pH', en: 'pH value', unit: '—' }
    ]
  },
  {
    test: /^[a-z]?\s*x\s*\^?\s*2.*=.*0/i,
    title: { km: 'រូបមន្តសមីការដឺក្រេទី២', en: 'Quadratic formula' },
    tex: 'x = \\frac{-b \\pm \\sqrt{b^{2} - 4ac}}{2a}',
    meaning: { km: 'រកឫសនៃសមីការ ax² + bx + c = 0។', en: 'Finds the roots of ax² + bx + c = 0.' },
    how: { km: 'គណនាឌីស្គ្រីមីណង់ Δ = b² − 4ac បន្ទាប់មកជំនួស។', en: 'Compute the discriminant Δ = b² − 4ac, then substitute.' },
    vars: [
      { sym: 'a, b, c', km: 'មេគុណ', en: 'Coefficients', unit: '—' },
      { sym: 'x', km: 'ឫស', en: 'Root(s)', unit: '—' }
    ]
  },
  {
    test: /^(u|v|u_?r)\s*=\s*(r|i)\s*\*?\s*(i|r)?/i,
    title: { km: 'ច្បាប់អូម', en: "Ohm's law" },
    tex: 'U = RI',
    meaning: { km: 'វ៉ុលស្មើនឹងចរន្តគុណនឹងរេស៊ីស្តង់។', en: 'Voltage equals current times resistance.' },
    how: { km: 'ប្រើ U = RI, I = U/R, R = U/I។', en: 'Use U = RI, I = U/R or R = U/I.' },
    vars: [
      { sym: 'U', km: 'វ៉ុល', en: 'Voltage', unit: 'V' },
      { sym: 'R', km: 'រេស៊ីស្តង់', en: 'Resistance', unit: 'Ω' },
      { sym: 'I', km: 'ចរន្ត', en: 'Current', unit: 'A' }
    ]
  },
  {
    test: /^f\s*=\s*m\s*\*?\s*a/i,
    title: { km: 'ច្បាប់ទី២ របស់ញូតុន', en: "Newton's second law" },
    tex: 'F = ma',
    meaning: { km: 'កម្លាំងស្មើនឹងម៉ាសគុណនឹងសន្ទុះ។', en: 'Force equals mass times acceleration.' },
    how: { km: 'ជំនួសម៉ាស (kg) និងសន្ទុះ (m/s²)។', en: 'Substitute mass (kg) and acceleration (m/s²).' },
    vars: [
      { sym: 'F', km: 'កម្លាំង', en: 'Force', unit: 'N' },
      { sym: 'm', km: 'ម៉ាស', en: 'Mass', unit: 'kg' },
      { sym: 'a', km: 'សន្ទុះ', en: 'Acceleration', unit: 'm/s²' }
    ]
  },
  {
    test: /^(d|rho|ρ)\s*=\s*m\s*\/\s*v/i,
    title: { km: 'ដង់ស៊ីតេ', en: 'Density' },
    tex: 'd = \\frac{m}{V}',
    meaning: { km: 'ដង់ស៊ីតេជាម៉ាសក្នុងមួយឯកតាមាឌ។', en: 'Density is mass per unit volume.' },
    how: { km: 'ចែកម៉ាសជាគីឡូក្រាមដោយមាឌជាម៉ែត្រគូប។', en: 'Divide mass in kg by volume in m³.' },
    vars: [
      { sym: 'd', km: 'ដង់ស៊ីតេ', en: 'Density', unit: 'kg/m³' },
      { sym: 'm', km: 'ម៉ាស', en: 'Mass', unit: 'kg' },
      { sym: 'V', km: 'មាឌ', en: 'Volume', unit: 'm³' }
    ]
  },
  {
    test: /^(e_?k|ek|w_?k)?\s*=?\s*1\s*\/\s*2\s*m\s*v/i,
    title: { km: 'ថាមពលសន្ទុះ', en: 'Kinetic energy' },
    tex: 'E_k = \\frac{1}{2}mv^{2}',
    meaning: { km: 'ថាមពលចលនាអាស្រ័យលើម៉ាស និងល្បឿន។', en: 'Kinetic energy depends on mass and speed.' },
    how: { km: 'គុណ ½ × ម៉ាស × ល្បឿន²។', en: 'Multiply ½ × mass × speed².' },
    vars: [
      { sym: 'E_k', km: 'ថាមពលសន្ទុះ', en: 'Kinetic energy', unit: 'J' },
      { sym: 'm', km: 'ម៉ាស', en: 'Mass', unit: 'kg' },
      { sym: 'v', km: 'ល្បឿន', en: 'Speed', unit: 'm/s' }
    ]
  },
  {
    test: /^(c|cm)\s*=\s*n\s*\/\s*v/i,
    title: { km: 'កំហាប់ម៉ូល', en: 'Molar concentration' },
    tex: 'C = \\frac{n}{V}',
    meaning: { km: 'កំហាប់ស្មើនឹងចំនួនម៉ូលក្នុងមួយលីត្រសូលុយស្យុង។', en: 'Concentration equals moles of solute per litre of solution.' },
    how: { km: 'ចែកម៉ូលដោយមាឌសូលុយស្យុងជាលីត្រ។', en: 'Divide moles by solution volume in litres.' },
    vars: [
      { sym: 'C', km: 'កំហាប់', en: 'Concentration', unit: 'mol/L' },
      { sym: 'n', km: 'ម៉ូល', en: 'Moles', unit: 'mol' },
      { sym: 'V', km: 'មាឌ', en: 'Volume', unit: 'L' }
    ]
  },
  {
    test: /^n\s*=\s*m\s*\/\s*m/i,
    title: { km: 'ចំនួនម៉ូល', en: 'Number of moles' },
    tex: 'n = \\frac{m}{M}',
    meaning: { km: 'ម៉ូលស្មើនឹងម៉ាសចែកម៉ាសម៉ូល។', en: 'Moles equal mass divided by molar mass.' },
    how: { km: 'ចែកម៉ាស (g) ដោយម៉ាសម៉ូល (g/mol)។', en: 'Divide mass (g) by molar mass (g/mol).' },
    vars: [
      { sym: 'n', km: 'ម៉ូល', en: 'Moles', unit: 'mol' },
      { sym: 'm', km: 'ម៉ាស', en: 'Mass', unit: 'g' },
      { sym: 'M', km: 'ម៉ាសម៉ូល', en: 'Molar mass', unit: 'g/mol' }
    ]
  },
  {
    test: /^(e|w)\s*=\s*m\s*c\s*\^?\s*2/i,
    title: { km: 'សមីការអ៊ីនស្តែន', en: 'Mass–energy equivalence' },
    tex: 'E = mc^{2}',
    meaning: { km: 'ម៉ាស និងថាមពលអាចបំប្លែងគ្នាទៅវិញទៅមក។', en: 'Mass and energy are equivalent.' },
    how: { km: 'គុណម៉ាស (kg) ដោយល្បឿនពន្លឺ² (c ≈ 3×10⁸ m/s)។', en: 'Multiply mass (kg) by the speed of light squared (c ≈ 3×10⁸ m/s).' },
    vars: [
      { sym: 'E', km: 'ថាមពល', en: 'Energy', unit: 'J' },
      { sym: 'm', km: 'ម៉ាស', en: 'Mass', unit: 'kg' },
      { sym: 'c', km: 'ល្បឿនពន្លឺ', en: 'Speed of light', unit: '3×10⁸ m/s' }
    ]
  },
  {
    test: /^p\s*=\s*u\s*\*?\s*i/i,
    title: { km: 'ថាមពលអគ្គិសនី', en: 'Electric power' },
    tex: 'P = UI',
    meaning: { km: 'ថាមពលស្មើនឹងវ៉ុលគុណនឹងចរន្ត។', en: 'Power equals voltage times current.' },
    how: { km: 'គុណវ៉ុល (V) និងចរន្ត (A) ដើម្បីបានវ៉ាត់។', en: 'Multiply voltage (V) by current (A) to get watts.' },
    vars: [
      { sym: 'P', km: 'ថាមពល', en: 'Power', unit: 'W' },
      { sym: 'U', km: 'វ៉ុល', en: 'Voltage', unit: 'V' },
      { sym: 'I', km: 'ចរន្ត', en: 'Current', unit: 'A' }
    ]
  }
];

export function composeFormula(input, subject = 'math') {
  const plain = sanitizeText(String(input || '')).trim().slice(0, 240);
  if (!plain) {
    return { ok: false, error: 'empty', message: { km: 'សូមវាយរូបមន្តជាមុនសិន។', en: 'Type a formula first.' } };
  }
  const hit = KNOWN.find((k) => k.test.test(plain));
  if (hit) {
    return {
      ok: true,
      source: 'study-engine',
      verified: false,
      subject,
      title: hit.title,
      plain,
      tex: hit.tex,
      meaning: hit.meaning,
      how: hit.how,
      vars: hit.vars,
      warnings: [DISCLAIMER],
      disclaimer: DISCLAIMER
    };
  }
  const tex = toTex(plain);
  const symbols = [...new Set((plain.match(/\b[A-Za-z][A-Za-z0-9]?\b/g) || []).filter((w) => !FUNCS.has(w.toLowerCase()) && !GREEK[w]) )].slice(0, 8);
  return {
    ok: true,
    source: 'study-engine',
    verified: false,
    subject,
    title: { km: 'រូបមន្តផ្ទាល់ខ្លួន', en: 'Custom formula' },
    plain,
    tex,
    meaning: { km: 'រូបមន្តដែលអ្នកបានវាយ។ សូមពិនិត្យសញ្ញាសម្គាល់ជាមួយគ្រូ។', en: 'Your typed formula. Check the notation with your teacher.' },
    how: { km: 'ប្រើរូបមន្តនេះដើម្បីជំនួសតម្លៃដែលដឹង ហើយដោះស្រាយចំពោះអថេរដែលខ្វះ។', en: 'Use this formula by substituting known values and solving for the unknown.' },
    vars: symbols.map((s) => ({ sym: s, km: `អថេរ ${s}`, en: `Variable ${s}`, unit: '' })),
    warnings: [
      { km: 'រូបមន្តនេះមិនត្រូវបានទទួលស្គាល់ដោយស្វ័យប្រវត្តិទេ — សូមផ្ទៀងផ្ទាត់ជាមួយគ្រូ។', en: 'This formula was not auto-recognised — verify it with your teacher.' },
      DISCLAIMER
    ],
    disclaimer: DISCLAIMER
  };
}

/* --------------------------- safe expression eval -------------------------- */

function evalExpression(src) {
  const s = String(src).replace(/\s+/g, '').replace(/\^/g, '^');
  let i = 0;
  const peek = () => s[i];
  function parseExpr() {
    let v = parseTerm();
    while (peek() === '+' || peek() === '-') {
      const op = s[i++];
      const r = parseTerm();
      v = op === '+' ? v + r : v - r;
    }
    return v;
  }
  function parseTerm() {
    let v = parsePower();
    while (peek() === '*' || peek() === '/' || peek() === '%') {
      const op = s[i++];
      const r = parsePower();
      if (op === '*') v *= r;
      else if (op === '/') v /= r;
      else v %= r;
    }
    return v;
  }
  function parsePower() {
    const base = parseUnary();
    if (peek() === '^') {
      i++;
      return Math.pow(base, parsePower());
    }
    return base;
  }
  function parseUnary() {
    if (peek() === '-') { i++; return -parseUnary(); }
    if (peek() === '+') { i++; return parseUnary(); }
    return parsePrimary();
  }
  function parsePrimary() {
    if (peek() === '(') {
      i++;
      const v = parseExpr();
      if (s[i] !== ')') throw new Error('paren');
      i++;
      return v;
    }
    if (/[0-9.]/.test(peek() || '')) {
      let j = i;
      while (j < s.length && /[0-9.eE]/.test(s[j])) {
        if ((s[j] === 'e' || s[j] === 'E') && !/[0-9]/.test(s[j + 1] || '') && s[j + 1] !== '-') break;
        j++;
      }
      const num = Number(s.slice(i, j));
      if (!Number.isFinite(num)) throw new Error('number');
      i = j;
      return num;
    }
    let j = i;
    while (j < s.length && /[A-Za-z]/.test(s[j])) j++;
    const name = s.slice(i, j).toLowerCase();
    if (!name) throw new Error('token');
    i = j;
    if (name === 'pi') return Math.PI;
    if (name === 'e') return Math.E;
    const fnMap = { sqrt: Math.sqrt, cbrt: Math.cbrt, sin: Math.sin, cos: Math.cos, tan: Math.tan, log: Math.log10, ln: Math.log, abs: Math.abs, exp: Math.exp };
    if (fnMap[name]) {
      if (s[i] !== '(') throw new Error('fnparen');
      i++;
      const arg = parseExpr();
      if (s[i] !== ')') throw new Error('fnparen');
      i++;
      return fnMap[name](arg);
    }
    throw new Error('unknown');
  }
  const val = parseExpr();
  if (i !== s.length) throw new Error('trailing');
  if (!Number.isFinite(val)) throw new Error('nan');
  return val;
}

/* ---------------------------- exercise helper ----------------------------- */

function varValue(text, syms) {
  for (const sym of syms) {
    const re = new RegExp(`(?:^|[^A-Za-z])${sym}\\s*(?:=|is|:)?\\s*(-?\\d+(?:\\.\\d+)?)`, 'i');
    const m = text.match(re);
    if (m) return Number(m[1]);
  }
  return null;
}

function numUnit(text, re) {
  const m = text.match(re);
  return m ? Number(m[1]) : null;
}

function answer(value, unit, digits = 4) {
  const v = nfmt(value, digits);
  const tex = unit ? `${v}\\ \\mathrm{${unit}}` : v;
  return { value: Number(value.toFixed(digits)), text: unit ? `${v} ${unit}` : v, tex };
}

function step(en, km, tex, noteEn = '', noteKm = '') {
  return { label: { en, km }, tex: tex || '', note: { en: noteEn, km: noteKm } };
}

export function solveExercise({ subject = 'math', text = '', topic = '' } = {}) {
  const raw = sanitizeText(String(text || '')).trim().slice(0, 600);
  const input = raw.replace(/[−–]/g, '-').replace(/×/g, '*').replace(/÷/g, '/').replace(/,/g, '.');
  if (!input) return { ok: false, error: 'empty', message: { km: 'សូមបញ្ចូលលំហាត់ជាមុនសិន។', en: 'Enter an exercise first.' } };

  const base = { ok: true, source: 'study-engine', verified: false, disclaimer: DISCLAIMER, subject, topic };

  // 1. Quadratic equation
  const q = input.match(/(-?\d*)\s*x\s*(?:\^\s*2|²|2)\s*([+-]\s*\d*)\s*x\s*([+-]\s*\d+)\s*=\s*0/i);
  if (q) {
    const parseCoef = (s, def) => {
      const t = String(s).replace(/\s+/g, '');
      if (t === '' || t === '+') return def;
      if (t === '-') return -def;
      return Number(t);
    };
    const a = parseCoef(q[1], 1);
    const b = parseCoef(q[2], 1);
    const c = parseCoef(q[3], 1);
    const D = b * b - 4 * a * c;
    const steps = [
      step('Identify coefficients', 'កំណត់មេគុណ', `a=${a},\\ b=${b},\\ c=${c}`),
      step('Compute discriminant', 'គណនាឌីស្គ្រីមីណង់', `\\Delta = b^{2}-4ac = ${b}^{2}-4(${a})(${c}) = ${nfmt(D)}`)
    ];
    let ans;
    if (D > 0) {
      const x1 = (-b + Math.sqrt(D)) / (2 * a);
      const x2 = (-b - Math.sqrt(D)) / (2 * a);
      steps.push(step('Apply the quadratic formula', 'ប្រើរូបមន្តដឺក្រេទី២', `x = \\frac{${-b} \\pm \\sqrt{${nfmt(D)}}}{${2 * a}}`));
      ans = { value: [Number(x1.toFixed(4)), Number(x2.toFixed(4))], text: `x₁ = ${nfmt(x1)}, x₂ = ${nfmt(x2)}`, tex: `x_1 = ${nfmt(x1)},\\quad x_2 = ${nfmt(x2)}` };
    } else if (D === 0) {
      const x = -b / (2 * a);
      steps.push(step('One repeated root', 'ឫសស្មើគ្នាពីរ', `x = \\frac{-b}{2a} = ${nfmt(x)}`));
      ans = { value: Number(x.toFixed(4)), text: `x = ${nfmt(x)}`, tex: `x = ${nfmt(x)}` };
    } else {
      const re = -b / (2 * a);
      const im = Math.sqrt(-D) / (2 * a);
      steps.push(step('Discriminant is negative: complex roots', 'ឌីស្គ្រីមីណង់អវិជ្ជមាន៖ ឫសកុំផ្លិច', `x = \\frac{${-b} \\pm i\\sqrt{${nfmt(-D)}}}{${2 * a}}`));
      ans = { value: [Number(re.toFixed(4)), Number(im.toFixed(4))], text: `x = ${nfmt(re)} ± ${nfmt(im)}i`, tex: `x = ${nfmt(re)} \\pm ${nfmt(im)}i` };
    }
    return { ...base, method: 'quadratic', title: { en: 'Quadratic equation', km: 'សមីការដឺក្រេទី២' }, steps, answer: ans };
  }

  // 2. pH from concentration
  if (/\bph\b/i.test(input) && !/poh/i.test(input)) {
    const conc = numUnit(input, /(-?\d+(?:\.\d+)?)\s*(?:m|mol\/l|molar)/i) ?? numUnit(input, /(?:concentration|c)\s*(?:=|is|:)?\s*(-?\d+(?:\.\d+)?)/i);
    if (conc && conc > 0) {
      const ph = -Math.log10(conc);
      return {
        ...base,
        method: 'ph',
        title: { en: 'pH calculation', km: 'គណនា pH' },
        steps: [
          step('Write the formula', 'សរសេររូបមន្ត', '\\mathrm{pH} = -\\log[\\mathrm{H^{+}}]'),
          step('Substitute the concentration', 'ជំនួសកំហាប់', `\\mathrm{pH} = -\\log(${conc})`),
          step('Evaluate the logarithm', 'គណនាលោការីត', `\\mathrm{pH} = ${nfmt(ph, 2)}`)
        ],
        answer: { value: Number(ph.toFixed(2)), text: `pH = ${nfmt(ph, 2)}`, tex: `\\mathrm{pH} = ${nfmt(ph, 2)}` }
      };
    }
  }

  // 3. Ohm's law / electric power (find the missing quantity)
  if (subject === 'physics' || /\b(ohm|resistor|voltage|current|resistance|circuit)\b/i.test(input)) {
    const U = varValue(input, ['U', 'V', 'voltage']);
    const I = varValue(input, ['I', 'current']);
    const R = varValue(input, ['R', 'resistance']);
    const P = varValue(input, ['P', 'power']);
    const known = [U, I, R].filter((v) => v !== null).length;
    if (known >= 2 || (P !== null && (U !== null || I !== null || R !== null))) {
      const steps = [];
      let ans = null;
      let title = { en: 'Electric circuit', km: 'សៀគ្វីអគ្គិសនី' };
      if (U !== null && I !== null && R === null) {
        const r = U / I;
        steps.push(step("Ohm's law", 'ច្បាប់អូម', 'R = \\frac{U}{I}'), step('Substitute', 'ជំនួស', `R = \\frac{${U}}{${I}} = ${nfmt(r)}`));
        ans = { ...answer(r, 'Ω'), label: { en: 'Resistance', km: 'រេស៊ីស្តង់' } };
      } else if (U !== null && R !== null && I === null) {
        const i = U / R;
        steps.push(step("Ohm's law", 'ច្បាប់អូម', 'I = \\frac{U}{R}'), step('Substitute', 'ជំនួស', `I = \\frac{${U}}{${R}} = ${nfmt(i)}`));
        ans = { ...answer(i, 'A'), label: { en: 'Current', km: 'ចរន្ត' } };
      } else if (I !== null && R !== null && U === null) {
        const u = I * R;
        steps.push(step("Ohm's law", 'ច្បាប់អូម', 'U = RI'), step('Substitute', 'ជំនួស', `U = ${R} \\times ${I} = ${nfmt(u)}`));
        ans = { ...answer(u, 'V'), label: { en: 'Voltage', km: 'វ៉ុល' } };
      } else if (P !== null && U !== null) {
        const i = P / U;
        const r = U / i;
        steps.push(step('Electric power', 'ថាមពលអគ្គិសនី', 'P = UI \\Rightarrow I = \\frac{P}{U}'), step('Substitute', 'ជំនួស', `I = \\frac{${P}}{${U}} = ${nfmt(i)}`), step("Ohm's law", 'ច្បាប់អូម', `R = \\frac{U}{I} = ${nfmt(r)}`));
        ans = { ...answer(i, 'A'), label: { en: 'Current (and R = ' + nfmt(r) + ' Ω)', km: 'ចរន្ត (និង R = ' + nfmt(r) + ' Ω)' } };
      } else if (P !== null && I !== null) {
        const u = P / I;
        steps.push(step('Electric power', 'ថាមពលអគ្គិសនី', 'P = UI \\Rightarrow U = \\frac{P}{I}'), step('Substitute', 'ជំនួស', `U = \\frac{${P}}{${I}} = ${nfmt(u)}`));
        ans = { ...answer(u, 'V'), label: { en: 'Voltage', km: 'វ៉ុល' } };
      } else if (P !== null && R !== null) {
        const i = Math.sqrt(P / R);
        const u = i * R;
        steps.push(step('Electric power', 'ថាមពលអគ្គិសនី', 'P = RI^{2} \\Rightarrow I = \\sqrt{\\frac{P}{R}}'), step('Substitute', 'ជំនួស', `I = \\sqrt{\\frac{${P}}{${R}}} = ${nfmt(i)}`), step("Ohm's law", 'ច្បាប់អូម', `U = RI = ${nfmt(u)}`));
        ans = { ...answer(i, 'A'), label: { en: 'Current (and U = ' + nfmt(u) + ' V)', km: 'ចរន្ត (និង U = ' + nfmt(u) + ' V)' } };
      }
      if (ans) return { ...base, method: 'circuit', title, steps, answer: ans };
    }
  }

  // 4. Ideal gas law
  if (/pv\s*=\s*nrt|ideal gas|gas law/i.test(input)) {
    const P = varValue(input, ['P', 'pressure']);
    const V = varValue(input, ['V', 'volume']);
    const n = varValue(input, ['n', 'moles']);
    const T = varValue(input, ['T', 'temperature']);
    const missing = [P, V, n, T].filter((x) => x === null).length;
    if (missing === 1) {
      const R = 8.314;
      let value, unit, labelEn, labelKm, formula;
      if (P === null) { value = (n * R * T) / V; unit = 'Pa'; labelEn = 'Pressure'; labelKm = 'សម្ពាធ'; formula = 'P = \\frac{nRT}{V}'; }
      else if (V === null) { value = (n * R * T) / P; unit = 'm^{3}'; labelEn = 'Volume'; labelKm = 'មាឌ'; formula = 'V = \\frac{nRT}{P}'; }
      else if (n === null) { value = (P * V) / (R * T); unit = 'mol'; labelEn = 'Moles'; labelKm = 'ម៉ូល'; formula = 'n = \\frac{PV}{RT}'; }
      else { value = (P * V) / (n * R); unit = 'K'; labelEn = 'Temperature'; labelKm = 'សីតុណ្ហភាព'; formula = 'T = \\frac{PV}{nR}'; }
      const sub = [P !== null ? `P=${P}` : null, V !== null ? `V=${V}` : null, n !== null ? `n=${n}` : null, T !== null ? `T=${T}` : null].filter(Boolean).join(',\\ ');
      return {
        ...base,
        method: 'gas-law',
        title: { en: 'Ideal gas law', km: 'ច្បាប់ឧស្ម័នដ៏ល្អ' },
        steps: [
          step('Write the ideal gas law', 'សរសេរច្បាប់ឧស្ម័នដ៏ល្អ', 'PV = nRT'),
          step('Rearrange for the unknown', 'រៀបចំសម្រាប់អថេរដែលខ្វះ', formula),
          step('Substitute with R = 8.314 J/(mol·K)', 'ជំនួសដោយ R = 8.314 J/(mol·K)', `${formula.replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, '\\frac{$1}{$2}')} \\quad (${sub})`),
          step('Evaluate', 'គណនា', `${formula.replace(/^[A-Za-z]+\s*=\s*/, '')} = ${nfmt(value)}`)
        ],
        answer: { ...answer(value, unit), label: { en: labelEn, km: labelKm } }
      };
    }
  }

  // 5. RLC series circuit
  if (/\b(rlc|impedance|reactance|capacitor|inductor)\b/i.test(input) || (subject === 'physics' && /\bL\s*=/.test(input) && /\bC\s*=/.test(input))) {
    const R = varValue(input, ['R', 'resistance']);
    const L = varValue(input, ['L', 'inductance']);
    const C = varValue(input, ['C', 'capacitance']);
    const f = varValue(input, ['f', 'frequency']);
    const U = varValue(input, ['U', 'V', 'voltage']) ?? 0;
    if (R !== null && L !== null && C !== null && f !== null) {
      const w = 2 * Math.PI * f;
      const XL = w * L;
      const XC = 1 / (w * C);
      const Z = Math.sqrt(R * R + (XL - XC) ** 2);
      const I = U ? U / Z : null;
      const phi = Math.atan2(XL - XC, R);
      const steps = [
        step('Angular frequency', 'ប្រេកង់មុំ', `\\omega = 2\\pi f = 2\\pi(${f}) = ${nfmt(w)}`),
        step('Inductive reactance', 'រេអាក់តង់អាំងឌុចទ័រ', `X_L = \\omega L = ${nfmt(XL)}`),
        step('Capacitive reactance', 'រេអាក់តង់កាប៉ាស៊ីទ័រ', `X_C = \\frac{1}{\\omega C} = ${nfmt(XC)}`),
        step('Impedance', 'អាំប៉េដង់', `Z = \\sqrt{R^{2} + (X_L - X_C)^{2}} = ${nfmt(Z)}`)
      ];
      if (I !== null) steps.push(step("Current from Ohm's law", 'ចរន្តតាមច្បាប់អូម', `I = \\frac{U}{Z} = ${nfmt(I)}`));
      steps.push(step('Phase angle', 'មុំផាស', `\\varphi = \\arctan\\frac{X_L - X_C}{R} = ${nfmt((phi * 180) / Math.PI, 2)}^{\\circ}`));
      return {
        ...base,
        method: 'rlc',
        title: { en: 'Series RLC circuit', km: 'សៀគ្វី RLC ស៊េរី' },
        steps,
        answer: { value: Number(Z.toFixed(4)), text: `Z = ${nfmt(Z)} Ω${I !== null ? `, I = ${nfmt(I)} A` : ''}`, tex: `Z = ${nfmt(Z)}\\ \\Omega${I !== null ? `,\\ I = ${nfmt(I)}\\ \\mathrm{A}` : ''}`, label: { en: 'Impedance', km: 'អាំប៉េដង់' } }
      };
    }
  }

  // 6. Moles, concentration, density, mechanics shortcuts
  const mass = varValue(input, ['m', 'mass']);
  const molar = varValue(input, ['M', 'molar mass']);
  if (/\bmoles?\b/i.test(input) && mass !== null && molar !== null && molar > 0) {
    const n = mass / molar;
    return {
      ...base, method: 'moles', title: { en: 'Moles from mass', km: 'ម៉ូលពីម៉ាស' },
      steps: [step('Formula', 'រូបមន្ត', 'n = \\frac{m}{M}'), step('Substitute', 'ជំនួស', `n = \\frac{${mass}}{${molar}} = ${nfmt(n)}`)],
      answer: { ...answer(n, 'mol'), label: { en: 'Moles', km: 'ម៉ូល' } }
    };
  }
  const cMoles = varValue(input, ['n', 'moles']);
  const cVol = varValue(input, ['V', 'volume']);
  if (/\bconcentration|molarity\b/i.test(input) && cMoles !== null && cVol !== null && cVol > 0) {
    const c = cMoles / cVol;
    return {
      ...base, method: 'concentration', title: { en: 'Molar concentration', km: 'កំហាប់ម៉ូល' },
      steps: [step('Formula', 'រូបមន្ត', 'C = \\frac{n}{V}'), step('Substitute', 'ជំនួស', `C = \\frac{${cMoles}}{${cVol}} = ${nfmt(c)}`)],
      answer: { ...answer(c, 'mol/L'), label: { en: 'Concentration', km: 'កំហាប់' } }
    };
  }
  if (/\b(kinetic energy)\b/i.test(input) && mass !== null) {
    const v = varValue(input, ['v', 'speed', 'velocity']);
    if (v !== null) {
      const E = 0.5 * mass * v * v;
      return {
        ...base, method: 'kinetic', title: { en: 'Kinetic energy', km: 'ថាមពលសន្ទុះ' },
        steps: [step('Formula', 'រូបមន្ត', 'E_k = \\frac{1}{2}mv^{2}'), step('Substitute', 'ជំនួស', `E_k = \\frac{1}{2}(${mass})(${v})^{2} = ${nfmt(E)}`)],
        answer: { ...answer(E, 'J'), label: { en: 'Kinetic energy', km: 'ថាមពលសន្ទុះ' } }
      };
    }
  }
  if (/\b(force)\b/i.test(input)) {
    const a = varValue(input, ['a', 'acceleration']);
    if (mass !== null && a !== null) {
      const F = mass * a;
      return {
        ...base, method: 'newton2', title: { en: "Newton's second law", km: 'ច្បាប់ទី២ ញូតុន' },
        steps: [step('Formula', 'រូបមន្ត', 'F = ma'), step('Substitute', 'ជំនួស', `F = (${mass})(${a}) = ${nfmt(F)}`)],
        answer: { ...answer(F, 'N'), label: { en: 'Force', km: 'កម្លាំង' } }
      };
    }
  }
  if (/\bdensity\b/i.test(input) && mass !== null) {
    const V = varValue(input, ['V', 'volume']);
    if (V !== null && V > 0) {
      const d = mass / V;
      return {
        ...base, method: 'density', title: { en: 'Density', km: 'ដង់ស៊ីតេ' },
        steps: [step('Formula', 'រូបមន្ត', 'd = \\frac{m}{V}'), step('Substitute', 'ជំនួស', `d = \\frac{${mass}}{${V}} = ${nfmt(d)}`)],
        answer: { ...answer(d, 'kg/m^{3}'), label: { en: 'Density', km: 'ដង់ស៊ីតេ' } }
      };
    }
  }

  // 7. Plain arithmetic / algebra expression
  const expr = input.replace(/^[^0-9(+\-.]*?(?=[-0-9(])/, '').replace(/[?=].*$/, '').replace(/[a-zA-Z]+$/g, '').trim();
  if (/^[\d\s+\-*/^().%a-zA-Z]+$/.test(expr) && /[0-9]/.test(expr)) {
    try {
      const val = evalExpression(expr);
      return {
        ...base,
        method: 'expression',
        title: { en: 'Numerical evaluation', km: 'គណនាកន្សោមលេខ' },
        steps: [
          step('Read the expression', 'អានកន្សោម', toTex(expr)),
          step('Apply order of operations (PEMDAS/BODMAS)', 'ប្រើលំដាប់ប្រមាណវិធី', `= ${nfmt(val, 6)}`)
        ],
        answer: { value: Number(val.toFixed(6)), text: nfmt(val, 6), tex: nfmt(val, 6) }
      };
    } catch {
      // fall through to guided response
    }
  }

  // 8. Guided fallback (no fabricated numeric answer)
  return {
    ...base,
    method: 'guided',
    title: { en: 'Guided approach', km: 'វិធីសាស្ត្រណែនាំ' },
    steps: [
      step('List the given quantities', 'រាយបរិមាណដែលដឹង', '', 'Write every value with its unit.', 'សរសេរតម្លៃនីមួយៗជាមួយឯកតា។'),
      step('Choose the formula that links them', 'ជ្រើសរូបមន្តដែលភ្ជាប់ពួកវា', '', 'Look for a law or definition containing the known and unknown symbols.', 'រកច្បាប់ ឬនិយមន័យដែលមានទាំងតម្លៃដឹង និងតម្លៃខ្វះ។'),
      step('Rearrange, substitute, then check units', 'រៀបចំ ជំនួស រួចពិនិត្យឯកតា', '', 'Check that the unit of the result matches the quantity asked.', 'ពិនិត្យថាឯកតាលទ្ធផលត្រូវនឹងបរិមាណដែលសួរ។')
    ],
    answer: { value: null, text: '—', tex: '', label: { en: 'Not enough information', km: 'ព័ត៌មានមិនគ្រប់គ្រាន់' } },
    note: { en: 'The engine could not identify a standard solvable pattern in this problem. Write it as an equation (for example “2x^2 - 3x + 1 = 0”, “pH of 0.01 M HCl”, “U=12 V, R=4 Ω, find I”) or use the guided steps.', km: 'ម៉ាស៊ីនមិនអាចកំណត់លំនាំស្តង់ដារដែលអាចដោះស្រាយបានទេ។ សូមសរសេរជាសមីការ (ឧ. “2x^2 - 3x + 1 = 0”, “pH of 0.01 M HCl”, “U=12 V, R=4 Ω, find I”) ឬប្រើជំហានណែនាំ។' }
  };
}

/* ------------------------------ essay grading ------------------------------ */

const KM_CONNECTIVES = ['ដូច្នេះ', 'ហេតុដូច្នេះ', 'ទីមួយ', 'ទីពីរ', 'ទីបី', 'បន្ទាប់មក', 'សរុបមក', 'ដូច្នេះយើងអាចនិយាយបានថា', 'ផ្ទុយទៅវិញ', 'ឧទាហរណ៍', 'ដោយសារតែ', 'ដើម្បី'];
const EN_CONNECTIVES = ['however', 'therefore', 'firstly', 'secondly', 'finally', 'in conclusion', 'for example', 'because', 'moreover', 'in addition', 'on the other hand', 'as a result'];

function countKhmerWords(text) {
  const kmChars = (text.match(/[\u1780-\u17FF]/g) || []).length;
  const latinWords = (text.replace(/[\u1780-\u17FF]/g, ' ').match(/[A-Za-z0-9]+/g) || []).length;
  // Khmer script has no spaces between words: approximate ~4 characters per word.
  return latinWords + Math.round(kmChars / 4);
}

export function gradeEssay({ text = '', genre = 'discussion', prompt = '' } = {}) {
  const clean = sanitizeText(String(text || '')).replace(/\r\n/g, '\n').trim();
  if (!clean) return { ok: false, error: 'empty', message: { km: 'សូមសរសេរអត្ថបទជាមុនសិន។', en: 'Write an essay first.' } };
  const chars = clean.length;
  const words = countKhmerWords(clean);
  const paragraphs = clean.split(/\n\s*\n|\n/).map((p) => p.trim()).filter(Boolean);
  const sentences = clean.split(/[។.!?]+/).map((s) => s.trim()).filter((s) => s.length > 3);
  const lower = clean.toLowerCase();
  const kmHits = KM_CONNECTIVES.filter((c) => clean.includes(c)).length;
  const enHits = EN_CONNECTIVES.filter((c) => lower.includes(c)).length;
  const connectives = kmHits + enHits;
  const promptWords = (String(prompt || '').toLowerCase().match(/[\u1780-\u17FFA-Za-z]{3,}/g) || []).slice(0, 12);
  const promptHits = promptWords.filter((w) => lower.includes(w.toLowerCase())).length;
  const longSentences = sentences.filter((s) => s.length > 160).length;
  const repeated = /(.)\1{5,}/.test(clean);

  // Introduction: 0-10
  let intro = 2;
  if (paragraphs.length >= 2) intro += 2;
  if (sentences.length >= 3) intro += 2;
  if (connectives >= 1 || promptHits > 0) intro += 2;
  if (words >= 40) intro += 2;
  intro = clamp(intro, 0, 10);

  // Body: 0-35
  let body = 0;
  const bodyText = paragraphs.slice(1, -1).join(' ') || clean;
  const bodyWords = countKhmerWords(bodyText);
  body += clamp(Math.round((bodyWords / 180) * 14), 0, 14);
  body += clamp(Math.round((connectives / 5) * 9), 0, 9);
  body += clamp((paragraphs.length - 2) * 2 + 2, 0, 6);
  if (sentences.length >= 6) body += 3;
  if (/\d/.test(clean)) body += 3;
  body = clamp(body, 0, 35);

  // Conclusion: 0-10
  let conclusion = 0;
  const last = paragraphs[paragraphs.length - 1] || '';
  if (paragraphs.length >= 3) conclusion += 2;
  if (/សរុប|ដូច្នេះ|conclusion|therefore|to sum/i.test(last)) conclusion += 3;
  if (countKhmerWords(last) >= 20) conclusion += 3;
  if (promptHits > 0) conclusion += 2;
  conclusion = clamp(conclusion, 0, 10);

  // Language & mechanics: 0-20
  let language = 6;
  if (words >= 80) language += 3;
  if (words >= 150) language += 3;
  if (sentences.length >= 5 && longSentences <= 1) language += 3;
  if (connectives >= 3) language += 3;
  if (!repeated) language += 2;
  if (genre === 'explanatory' && /ដោយសារតែ|because|ឧទាហរណ៍|for example/i.test(clean)) language += 1;
  language = clamp(language, 0, 20);

  const score = Math.round((intro + body + conclusion + language) * 10) / 10;

  const strengths = [];
  const improvements = [];
  const bi = (km, en) => ({ km, en });
  if (paragraphs.length >= 3) strengths.push(bi('អត្ថបទមានកថាខណ្ឌច្បាស់លាស់។', 'The essay is organised into clear paragraphs.'));
  if (connectives >= 3) strengths.push(bi('ប្រើពាក្យភ្ជាប់បានល្អ។', 'Good use of linking words.'));
  if (words >= 120) strengths.push(bi('មានខ្លឹមសារគ្រប់គ្រាន់។', 'The essay has enough substance.'));
  if (!strengths.length) strengths.push(bi('អ្នកបានចាប់ផ្តើមសរសេរគំនិតរបស់អ្នក។', 'You have started putting your ideas in writing.'));

  if (words < 120) improvements.push(bi('សូមបន្ថែមខ្លឹមសារ និងឧទាហរណ៍ ដើម្បីឈានដល់ប្រហែល ២៥០ ពាក្យ។', 'Add more content and examples to reach roughly 250 words.'));
  if (paragraphs.length < 3) improvements.push(bi('សូមបែងចែកជា ៣ ផ្នែក៖ ការណែនាំ ខ្លឹមសារ និងសេចក្តីសន្និដ្ឋាន។', 'Separate the essay into three parts: introduction, body and conclusion.'));
  if (connectives < 3) improvements.push(bi('ប្រើពាក្យភ្ជាប់ដូចជា “ទីមួយ” “ដូច្នេះ” “សរុបមក” ដើម្បីភ្ជាប់គំនិត។', 'Use linking words such as “firstly”, “therefore”, “in conclusion” to connect ideas.'));
  if (longSentences > 0) improvements.push(bi('បំបែកប្រយោគវែងជាប្រយោគខ្លីៗ ដើម្បីងាយស្រួលអាន។', 'Split very long sentences into shorter ones for clarity.'));
  if (promptHits === 0 && promptWords.length > 0) improvements.push(bi('សូមយោងទៅប្រធានបទដែលបានផ្តល់ឱ្យឱ្យបានច្បាស់លាស់។', 'Refer more directly to the given prompt.'));
  if (genre === 'explanatory') improvements.push(bi('ក្នុងអត្ថបទពន្យល់ ត្រូវបញ្ជាក់មូលហេតុ និងលទ្ធផលឱ្យបានច្បាស់។', 'In an explanatory essay, state causes and effects explicitly.'));
  if (repeated) improvements.push(bi('ជៀសវាងការសរសេរអក្សរដូចគ្នាដូចជា “.....”។', 'Avoid repeated filler characters.'));

  const band = score >= 60 ? 'A' : score >= 50 ? 'B' : score >= 40 ? 'C' : score >= 30 ? 'D' : score >= 22 ? 'E' : 'F';

  return {
    ok: true,
    source: 'study-engine',
    gradedBy: 'local-rubric',
    score,
    max: 75,
    band,
    genre,
    counts: { chars, words, paragraphs: paragraphs.length, sentences: sentences.length },
    breakdown: {
      introduction: { score: intro, max: 10 },
      body: { score: body, max: 35 },
      conclusion: { score: conclusion, max: 10 },
      language: { score: language, max: 20 }
    },
    feedback: {
      introduction: bi(
        intro >= 8 ? 'ការណែនាំច្បាស់លាស់ និងទាក់ទាញ។' : 'សូមបន្ថែមការណែនាំដែលបញ្ជាក់ប្រធានបទ និងទស្សនៈរបស់អ្នក។',
        intro >= 8 ? 'Clear and engaging introduction.' : 'Strengthen the introduction by stating the topic and your position.'
      ),
      body: bi(
        body >= 26 ? 'ខ្លឹមសារមានហេតុផល និងឧទាហរណ៍គ្រប់គ្រាន់។' : 'សូមបន្ថែមហេតុផល ឧទាហរណ៍ និងការពន្យល់ក្នុងខ្លឹមសារ។',
        body >= 26 ? 'The body has solid reasoning and examples.' : 'Add more reasons, examples and explanation in the body.'
      ),
      conclusion: bi(
        conclusion >= 8 ? 'សេចក្តីសន្និដ្ឋានសង្ខេបបានល្អ។' : 'សូមបញ្ចប់ដោយសេចក្តីសន្និដ្ឋានដែលសង្ខេបគំនិតសំខាន់។',
        conclusion >= 8 ? 'The conclusion summarises well.' : 'End with a conclusion that summarises the main points.'
      )
    },
    strengths,
    improvements,
    disclaimer: DISCLAIMER
  };
}

/* ----------------------------- exam generator ------------------------------ */

const EXAM_META = {
  math: { points: 125, minutes: 140, exercises: 5 },
  physics: { points: 75, minutes: 80, exercises: 5 },
  chemistry: { points: 75, minutes: 80, exercises: 5 },
  biology: { points: 75, minutes: 80, exercises: 5 },
  khmer: { points: 75, minutes: 80, exercises: 1 },
  english: { points: 50, minutes: 50, exercises: 5 }
};

function stage(id, maxPoints, km, en, ansKm, ansEn, tex = '') {
  return { id, maxPoints, prompt: { km, en }, answer: { km: ansKm, en: ansEn, tex } };
}

function genMath(rng) {
  const ex = [];
  // Ex 1: derivative and tangent (25 pts)
  const a = 2 + Math.floor(rng() * 4);
  const b = 1 + Math.floor(rng() * 5);
  const x0 = 1 + Math.floor(rng() * 3);
  const f = (x) => a * x * x + b * x;
  const df = (x) => 2 * a * x + b;
  const slope = df(x0);
  const y0 = f(x0);
  ex.push({
    title: { km: 'លំហាត់ទី១៖ ដេរីវេ និងបន្ទាត់ប៉ះ', en: 'Exercise 1: Derivative and tangent line' },
    stages: [
      stage(1, 5, `គណនាដេរីវេនៃ f(x) = ${a}x² + ${b}x។`, `Find the derivative of f(x) = ${a}x² + ${b}x.`, `f′(x) = ${2 * a}x + ${b}`, `f′(x) = ${2 * a}x + ${b}`, `f'(x) = ${2 * a}x + ${b}`),
      stage(2, 5, `គណនា f′(${x0})។`, `Evaluate f′(${x0}).`, `f′(${x0}) = ${slope}`, `f′(${x0}) = ${slope}`, `f'(${x0}) = ${slope}`),
      stage(3, 5, `គណនា f(${x0})។`, `Evaluate f(${x0}).`, `f(${x0}) = ${y0}`, `f(${x0}) = ${y0}`, `f(${x0}) = ${y0}`),
      stage(4, 5, `សរសេរសមីការបន្ទាត់ប៉ះត្រង់ x = ${x0}។`, `Write the tangent line at x = ${x0}.`, `y = ${slope}(x − ${x0}) + ${y0}`, `y = ${slope}(x − ${x0}) + ${y0}`, `y = ${slope}(x - ${x0}) + ${y0}`),
      stage(5, 5, `រកតម្លៃ y នៅ x = ${x0 + 1} លើបន្ទាត់ប៉ះ។`, `Find y on the tangent line at x = ${x0 + 1}.`, `y = ${y0 + slope}`, `y = ${y0 + slope}`, `y = ${y0 + slope}`)
    ]
  });
  // Ex 2: quadratic / complex roots (25 pts)
  const qa = 1;
  const qb = -2 * Math.floor(rng() * 4 + 1);
  const qc = Math.floor(rng() * 6 + 2);
  const disc = qb * qb - 4 * qa * qc;
  const roots = disc >= 0 ? `${nfmt((-qb + Math.sqrt(disc)) / 2)}, ${nfmt((-qb - Math.sqrt(disc)) / 2)}` : `${nfmt(-qb / 2)} ± ${nfmt(Math.sqrt(-disc) / 2)}i`;
  ex.push({
    title: { km: 'លំហាត់ទី២៖ សមីការដឺក្រេទី២ និងចំនួនកុំផ្លិច', en: 'Exercise 2: Quadratic equations and complex numbers' },
    stages: [
      stage(1, 5, `គណនាឌីស្គ្រីមីណង់នៃ x² ${qb < 0 ? '−' : '+'} ${Math.abs(qb)}x + ${qc} = 0។`, `Find the discriminant of x² ${qb < 0 ? '−' : '+'} ${Math.abs(qb)}x + ${qc} = 0.`, `Δ = ${disc}`, `Δ = ${disc}`, `\\Delta = ${disc}`),
      stage(2, 5, `ដោះស្រាយសមីការ x² ${qb < 0 ? '−' : '+'} ${Math.abs(qb)}x + ${qc} = 0។`, `Solve x² ${qb < 0 ? '−' : '+'} ${Math.abs(qb)}x + ${qc} = 0.`, `x = ${roots}`, `x = ${roots}`, `x = ${roots}`),
      stage(3, 5, `គណនាផលបូកឫស x₁ + x₂។`, `Find the sum of the roots x₁ + x₂.`, `x₁ + x₂ = ${-qb}`, `x₁ + x₂ = ${-qb}`, `x_1 + x_2 = ${-qb}`),
      stage(4, 5, `គណនាផលគុណឫស x₁·x₂។`, `Find the product of the roots x₁·x₂.`, `x₁·x₂ = ${qc}`, `x₁·x₂ = ${qc}`, `x_1 x_2 = ${qc}`),
      stage(5, 5, `សរសេរម៉ូឌុលនៃឫសកុំផ្លិច (បើមាន) ឬ |x₁ − x₂|។`, `Write the modulus of the complex roots (if any), or |x₁ − x₂|.`, disc < 0 ? `|z| = ${nfmt(Math.sqrt(qc))}` : `|x₁ − x₂| = ${nfmt(Math.sqrt(disc))}`, disc < 0 ? `|z| = ${nfmt(Math.sqrt(qc))}` : `|x₁ − x₂| = ${nfmt(Math.sqrt(disc))}`, disc < 0 ? `|z| = ${nfmt(Math.sqrt(qc))}` : `|x_1 - x_2| = ${nfmt(Math.sqrt(disc))}`)
    ]
  });
  // Ex 3: integral (25 pts)
  const k = 1 + Math.floor(rng() * 3);
  ex.push({
    title: { km: 'លំហាត់ទី៣៖ អាំងតេក្រាល', en: 'Exercise 3: Integration' },
    stages: [
      stage(1, 5, `គណនាអាំងតេក្រាលមិនកំណត់ ∫${k}x² dx។`, `Find the indefinite integral ∫${k}x² dx.`, `${k}x³/3 + C`, `${k}x³/3 + C`, `\\frac{${k}x^{3}}{3} + C`),
      stage(2, 5, `គណនា ∫₀¹ ${k}x² dx។`, `Evaluate ∫₀¹ ${k}x² dx.`, `${nfmt(k / 3)}`, `${nfmt(k / 3)}`, `\\frac{${k}}{3}`),
      stage(3, 5, `គណនា ∫₀² (${k}x² + 1) dx។`, `Evaluate ∫₀² (${k}x² + 1) dx.`, `${nfmt((k * 8) / 3 + 2)}`, `${nfmt((k * 8) / 3 + 2)}`, `${nfmt((k * 8) / 3 + 2)}`),
      stage(4, 5, `គណនាផ្ទៃក្រឡារវាង y = ${k}x² និង y = 0 ពី x = 0 ដល់ x = 1។`, `Find the area between y = ${k}x² and y = 0 from x = 0 to x = 1.`, `${nfmt(k / 3)}`, `${nfmt(k / 3)}`, `\\frac{${k}}{3}`),
      stage(5, 5, `គណនាមធ្យមនៃ f(x) = ${k}x² លើ [0, 1]។`, `Find the average value of f(x) = ${k}x² on [0, 1].`, `${nfmt(k / 3)}`, `${nfmt(k / 3)}`, `\\frac{${k}}{3}`)
    ]
  });
  // Ex 4: probability (25 pts)
  const r = 2 + Math.floor(rng() * 4);
  const bl = 1 + Math.floor(rng() * 3);
  const total = r + bl;
  ex.push({
    title: { km: 'លំហាត់ទី៤៖ ប្រូបាប', en: 'Exercise 4: Probability' },
    stages: [
      stage(1, 5, `ថង់មួយមានបាល់ក្រហម ${r} និងបាល់ខ្មៅ ${bl}។ គណនាប្រូបាបទាញបានបាល់ក្រហម។`, `A bag has ${r} red and ${bl} black balls. Find P(red).`, `${r}/${total}`, `${r}/${total}`, `\\frac{${r}}{${total}}`),
      stage(2, 5, `គណនាប្រូបាបទាញបានបាល់ខ្មៅ។`, `Find P(black).`, `${bl}/${total}`, `${bl}/${total}`, `\\frac{${bl}}{${total}}`),
      stage(3, 5, `បើទាញពីរដងដោយមិនដាក់ចូលវិញ គណនាប្រូបាបបានក្រហមទាំងពីរ។`, `Two balls are drawn without replacement. Find P(both red).`, `${r * (r - 1)}/${total * (total - 1)}`, `${r * (r - 1)}/${total * (total - 1)}`, `\\frac{${r * (r - 1)}}{${total * (total - 1)}}`),
      stage(4, 5, `គណនាប្រូបាបបានក្រហមមួយ និងខ្មៅមួយ (តាមលំដាប់ណាមួយ)។`, `Find P(one red and one black, in any order).`, `${2 * r * bl}/${total * (total - 1)}`, `${2 * r * bl}/${total * (total - 1)}`, `\\frac{${2 * r * bl}}{${total * (total - 1)}}`),
      stage(5, 5, `គណនាប្រូបាបមិនបានក្រហមសោះក្នុងការទាញពីរដង។`, `Find P(no red in two draws without replacement).`, `${bl * (bl - 1)}/${total * (total - 1)}`, `${bl * (bl - 1)}/${total * (total - 1)}`, `\\frac{${bl * (bl - 1)}}{${total * (total - 1)}}`)
    ]
  });
  // Ex 5: sequences (25 pts)
  const u1 = 1 + Math.floor(rng() * 4);
  const d = 1 + Math.floor(rng() * 4);
  ex.push({
    title: { km: 'លំហាត់ទី៥៖ សេក្វាន់', en: 'Exercise 5: Sequences' },
    stages: [
      stage(1, 5, `សេក្វាន់នព្វន្តមាន u₁ = ${u1}, d = ${d}។ គណនា u₅។`, `An arithmetic sequence has u₁ = ${u1}, d = ${d}. Find u₅.`, `${u1 + 4 * d}`, `${u1 + 4 * d}`, `u_5 = ${u1 + 4 * d}`),
      stage(2, 5, `គណនា u₁₀។`, `Find u₁₀.`, `${u1 + 9 * d}`, `${u1 + 9 * d}`, `u_{10} = ${u1 + 9 * d}`),
      stage(3, 5, `គណនាផលបូក ៥ តួដំបូង S₅។`, `Find the sum of the first 5 terms S₅.`, `${nfmt(5 * (2 * u1 + 4 * d) / 2)}`, `${nfmt(5 * (2 * u1 + 4 * d) / 2)}`, `S_5 = ${nfmt(5 * (2 * u1 + 4 * d) / 2)}`),
      stage(4, 5, `គណនា S₁₀។`, `Find S₁₀.`, `${nfmt(10 * (2 * u1 + 9 * d) / 2)}`, `${nfmt(10 * (2 * u1 + 9 * d) / 2)}`, `S_{10} = ${nfmt(10 * (2 * u1 + 9 * d) / 2)}`),
      stage(5, 5, `សេក្វាន់ធរណីមាត្រមាន v₁ = ${u1}, r = 2។ គណនា v₄។`, `A geometric sequence has v₁ = ${u1}, r = 2. Find v₄.`, `${u1 * 8}`, `${u1 * 8}`, `v_4 = ${u1 * 8}`)
    ]
  });
  return { subject: 'math', ...EXAM_META.math, exercises: ex };
}

function genPhysics(rng) {
  const ex = [];
  const u = 2 + Math.floor(rng() * 6);
  const acc = 1 + Math.floor(rng() * 3);
  const t = 2 + Math.floor(rng() * 4);
  const v = u + acc * t;
  const s = u * t + 0.5 * acc * t * t;
  ex.push({
    title: { km: 'លំហាត់ទី១៖ ចលនាត្រង់ប្តូរប្រែប្រួលស្មើ', en: 'Exercise 1: Uniformly accelerated motion' },
    stages: [
      stage(1, 5, `រថយន្តមានល្បឿនដើម ${u} m/s និងសន្ទុះ ${acc} m/s²។ គណនាល្បឿនក្រោយ ${t} s។`, `A car has initial speed ${u} m/s and acceleration ${acc} m/s². Find its speed after ${t} s.`, `v = ${v} m/s`, `v = ${v} m/s`, `v = ${v}\\ \\mathrm{m/s}`),
      stage(2, 5, `គណនាចម្ងាយធ្វើដំណើរក្នុង ${t} s។`, `Find the distance travelled in ${t} s.`, `s = ${nfmt(s)} m`, `s = ${nfmt(s)} m`, `s = ${nfmt(s)}\\ \\mathrm{m}`),
      stage(3, 5, `បើម៉ាសរថយន្ត 1000 kg គណនាកម្លាំងសុទ្ធ។`, `If the car's mass is 1000 kg, find the net force.`, `F = ${1000 * acc} N`, `F = ${1000 * acc} N`, `F = ${1000 * acc}\\ \\mathrm{N}`),
      stage(4, 5, `គណនាថាមពលសន្ទុះចុងក្រោយ (m = 1000 kg)។`, `Find the final kinetic energy (m = 1000 kg).`, `E_k = ${nfmt(0.5 * 1000 * v * v)} J`, `E_k = ${nfmt(0.5 * 1000 * v * v)} J`, `E_k = ${nfmt(0.5 * 1000 * v * v)}\\ \\mathrm{J}`)
    ]
  });
  const R1 = 2 + Math.floor(rng() * 6);
  const R2 = 2 + Math.floor(rng() * 6);
  const U = 6 + Math.floor(rng() * 4) * 2;
  ex.push({
    title: { km: 'លំហាត់ទី២៖ សៀគ្វីអគ្គិសនី', en: 'Exercise 2: Electric circuits' },
    stages: [
      stage(1, 5, `រេស៊ីស្តង់ ${R1} Ω និង ${R2} Ω ភ្ជាប់ជាស៊េរី។ គណនារេស៊ីស្តង់សរុប។`, `Resistors ${R1} Ω and ${R2} Ω are in series. Find the total resistance.`, `R = ${R1 + R2} Ω`, `R = ${R1 + R2} Ω`, `R = ${R1 + R2}\\ \\Omega`),
      stage(2, 5, `បើវ៉ុល ${U} V គណនាចរន្ត។`, `With a voltage of ${U} V, find the current.`, `I = ${nfmt(U / (R1 + R2))} A`, `I = ${nfmt(U / (R1 + R2))} A`, `I = ${nfmt(U / (R1 + R2))}\\ \\mathrm{A}`),
      stage(3, 5, `គណនាវ៉ុលធ្លាក់លើរេស៊ីស្តង់ ${R1} Ω។`, `Find the voltage across the ${R1} Ω resistor.`, `U₁ = ${nfmt((U * R1) / (R1 + R2))} V`, `U₁ = ${nfmt((U * R1) / (R1 + R2))} V`, `U_1 = ${nfmt((U * R1) / (R1 + R2))}\\ \\mathrm{V}`),
      stage(4, 5, `គណនាថាមពលអគ្គិសនីសរុប។`, `Find the total electric power.`, `P = ${nfmt((U * U) / (R1 + R2))} W`, `P = ${nfmt((U * U) / (R1 + R2))} W`, `P = ${nfmt((U * U) / (R1 + R2))}\\ \\mathrm{W}`)
    ]
  });
  const m = 1 + Math.floor(rng() * 5);
  const h = 2 + Math.floor(rng() * 8);
  ex.push({
    title: { km: 'លំហាត់ទី៣៖ ម៉ាស៊ីនសាមញ្ញ និងថាមពល', en: 'Exercise 3: Simple machines and energy' },
    stages: [
      stage(1, 5, `វត្ថុម៉ាស ${m} kg ត្រូវលើកឡើងកម្ពស់ ${h} m។ គណនាការងារប្រឆាំងទំនាញ (g = 10 m/s²)។`, `A mass of ${m} kg is lifted ${h} m. Find the work done against gravity (g = 10 m/s²).`, `W = ${m * 10 * h} J`, `W = ${m * 10 * h} J`, `W = ${m * 10 * h}\\ \\mathrm{J}`),
      stage(2, 5, `គណនាថាមពលសក្តានុពលទំនាញ។`, `Find the gravitational potential energy.`, `E_p = ${m * 10 * h} J`, `E_p = ${m * 10 * h} J`, `E_p = ${m * 10 * h}\\ \\mathrm{J}`),
      stage(3, 5, `បើលើកក្នុងរយៈពេល 5 s គណនាថាមពលម៉ាស៊ីន។`, `If lifted in 5 s, find the power output.`, `P = ${nfmt((m * 10 * h) / 5)} W`, `P = ${nfmt((m * 10 * h) / 5)} W`, `P = ${nfmt((m * 10 * h) / 5)}\\ \\mathrm{W}`),
      stage(4, 5, `បើម៉ាស៊ីនមានប្រសិទ្ធភាព 80% គណនាថាមពលដែលបានបញ្ចូល។`, `If the machine is 80% efficient, find the energy input.`, `${nfmt((m * 10 * h) / 0.8)} J`, `${nfmt((m * 10 * h) / 0.8)} J`, `${nfmt((m * 10 * h) / 0.8)}\\ \\mathrm{J}`)
    ]
  });
  const L = 0.2 + Math.floor(rng() * 5) * 0.1;
  const C = 2e-5 + Math.floor(rng() * 4) * 1e-5;
  const f = 50 + Math.floor(rng() * 4) * 10;
  const w = 2 * Math.PI * f;
  ex.push({
    title: { km: 'លំហាត់ទី៤៖ សៀគ្វីចរន្តឆ្លាស់', en: 'Exercise 4: Alternating current circuit' },
    stages: [
      stage(1, 5, `គណនា ω សម្រាប់ f = ${f} Hz។`, `Find ω for f = ${f} Hz.`, `ω = ${nfmt(w)} rad/s`, `ω = ${nfmt(w)} rad/s`, `\\omega = ${nfmt(w)}\\ \\mathrm{rad/s}`),
      stage(2, 5, `L = ${L} H។ គណនា X_L = ωL។`, `L = ${L} H. Find X_L = ωL.`, `X_L = ${nfmt(w * L)} Ω`, `X_L = ${nfmt(w * L)} Ω`, `X_L = ${nfmt(w * L)}\\ \\Omega`),
      stage(3, 5, `C = ${C} F។ គណនា X_C = 1/(ωC)។`, `C = ${C} F. Find X_C = 1/(ωC).`, `X_C = ${nfmt(1 / (w * C))} Ω`, `X_C = 1/(ωC) = ${nfmt(1 / (w * C))} Ω`, `X_C = ${nfmt(1 / (w * C))}\\ \\Omega`),
      stage(4, 5, `R = 10 Ω។ គណនា Z = √(R² + (X_L − X_C)²)។`, `R = 10 Ω. Find Z = √(R² + (X_L − X_C)²).`, `Z = ${nfmt(Math.sqrt(100 + (w * L - 1 / (w * C)) ** 2))} Ω`, `Z = ${nfmt(Math.sqrt(100 + (w * L - 1 / (w * C)) ** 2))} Ω`, `Z = ${nfmt(Math.sqrt(100 + (w * L - 1 / (w * C)) ** 2))}\\ \\Omega`),
      stage(5, 5, `បើ U = 12 V គណនាចរន្ត I = U/Z។`, `If U = 12 V, find I = U/Z.`, `I = ${nfmt(12 / Math.sqrt(100 + (w * L - 1 / (w * C)) ** 2))} A`, `I = ${nfmt(12 / Math.sqrt(100 + (w * L - 1 / (w * C)) ** 2))} A`, `I = ${nfmt(12 / Math.sqrt(100 + (w * L - 1 / (w * C)) ** 2))}\\ \\mathrm{A}`)
    ]
  });
  const lam = 300 + Math.floor(rng() * 5) * 100;
  ex.push({
    title: { km: 'លំហាត់ទី៥៖ រលក និងអុបទិក', en: 'Exercise 5: Waves and optics' },
    stages: [
      stage(1, 5, `រលកពន្លឺមានប្រវែងរលក ${lam} nm។ បំប្លែងជាម៉ែត្រ។`, `Light has wavelength ${lam} nm. Convert to metres.`, `${lam}e-9 m`, `${lam} × 10⁻⁹ m`, `${lam} \\times 10^{-9}\\ \\mathrm{m}`),
      stage(2, 5, `គណនាប្រេកង់ f = c/λ (c = 3×10⁸ m/s)។`, `Find the frequency f = c/λ (c = 3×10⁸ m/s).`, `${nfmt(3e8 / (lam * 1e-9), 2)} Hz`, `${nfmt(3e8 / (lam * 1e-9), 2)} Hz`, `f = ${nfmt(3e8 / (lam * 1e-9), 2)}\\ \\mathrm{Hz}`),
      stage(3, 5, `គណនាថាមពលហ្វូតុង E = hf (h = 6.63×10⁻³⁴ J·s)។`, `Find the photon energy E = hf (h = 6.63×10⁻³⁴ J·s).`, `${nfmt(6.63e-34 * (3e8 / (lam * 1e-9)), 2)} J`, `${nfmt(6.63e-34 * (3e8 / (lam * 1e-9)), 2)} J`, `E = ${nfmt(6.63e-34 * (3e8 / (lam * 1e-9)), 2)}\\ \\mathrm{J}`)
    ]
  });
  return { subject: 'physics', ...EXAM_META.physics, exercises: ex };
}

function genChemistry(rng) {
  const ex = [];
  const c = 0.01 * (1 + Math.floor(rng() * 9));
  const ph = -Math.log10(c);
  ex.push({
    title: { km: 'លំហាត់ទី១៖ សូលុយស្យុង និង pH', en: 'Exercise 1: Solutions and pH' },
    stages: [
      stage(1, 5, `សូលុយស្យុង HCl មានកំហាប់ ${c} M។ គណនា pH។`, `An HCl solution has concentration ${c} M. Find the pH.`, `pH = ${nfmt(ph, 2)}`, `pH = ${nfmt(ph, 2)}`, `\\mathrm{pH} = ${nfmt(ph, 2)}`),
      stage(2, 5, `គណនា pOH = 14 − pH។`, `Find pOH = 14 − pH.`, `pOH = ${nfmt(14 - ph, 2)}`, `pOH = ${nfmt(14 - ph, 2)}`, `\\mathrm{pOH} = ${nfmt(14 - ph, 2)}`),
      stage(3, 5, `គណនាកំហាប់ OH⁻។`, `Find [OH⁻].`, `${nfmt(Math.pow(10, -(14 - ph)), 2)} M`, `${nfmt(Math.pow(10, -(14 - ph)), 2)} M`, `[\\mathrm{OH^{-}}] = ${nfmt(Math.pow(10, -(14 - ph)), 2)}\\ \\mathrm{M}`),
      stage(4, 5, `បើមានសូលុយស្យង់ 0.5 L គណនាម៉ូល HCl។`, `If there is 0.5 L of solution, find the moles of HCl.`, `${nfmt(0.5 * c)} mol`, `${nfmt(0.5 * c)} mol`, `n = ${nfmt(0.5 * c)}\\ \\mathrm{mol}`)
    ]
  });
  const mass = 4 + Math.floor(rng() * 12);
  const M = 40;
  const moles = mass / M;
  ex.push({
    title: { km: 'លំហាត់ទី២៖ ម៉ូល និងម៉ាស', en: 'Exercise 2: Moles and mass' },
    stages: [
      stage(1, 5, `គណនាម៉ូលក្នុង NaOH ${mass} g (M = 40 g/mol)។`, `Find the moles in ${mass} g of NaOH (M = 40 g/mol).`, `n = ${nfmt(moles)} mol`, `n = ${nfmt(moles)} mol`, `n = ${nfmt(moles)}\\ \\mathrm{mol}`),
      stage(2, 5, `បើលាយក្នុងទឹក 0.5 L គណនាកំហាប់។`, `Dissolved in 0.5 L of water, find the concentration.`, `C = ${nfmt(moles / 0.5)} M`, `C = ${nfmt(moles / 0.5)} M`, `C = ${nfmt(moles / 0.5)}\\ \\mathrm{M}`),
      stage(3, 5, `NaOH មានចំនួនម៉ូលស្មើគ្នាជាមួយ HCl ក្នុងសមីការ NaOH + HCl → NaCl + H₂O។ គណនាម៉ាស HCl ត្រូវការ (M = 36.5)។`, `NaOH reacts 1:1 with HCl in NaOH + HCl → NaCl + H₂O. Find the mass of HCl needed (M = 36.5).`, `${nfmt(moles * 36.5)} g`, `${nfmt(moles * 36.5)} g`, `m = ${nfmt(moles * 36.5)}\\ \\mathrm{g}`)
    ]
  });
  const nA = 0.1 + Math.floor(rng() * 4) * 0.1;
  const vA = 20;
  const cB = 0.2;
  const vB = (nA * vA) / cB;
  ex.push({
    title: { km: 'លំហាត់ទី៣៖ ការកាត់បន្ថយកំហាប់', en: 'Exercise 3: Titration and dilution' },
    stages: [
      stage(1, 5, `បរិមាណ ${vA} mL នៃ ${nA} M ត្រូវធ្វើប្រតិកម្មជាមួយ ${cB} M។ គណនាម៉ូលអាស៊ីត។`, `${vA} mL of ${nA} M acid reacts with ${cB} M base. Find the moles of acid.`, `${nfmt((nA * vA) / 1000, 4)} mol`, `${nfmt((nA * vA) / 1000, 4)} mol`, `n = ${nfmt((nA * vA) / 1000, 4)}\\ \\mathrm{mol}`),
      stage(2, 5, `គណនាបរិមាណបាសដែលត្រូវការ (1:1)។`, `Find the volume of base needed (1:1).`, `${nfmt(vB)} mL`, `${nfmt(vB)} mL`, `V = ${nfmt(vB)}\\ \\mathrm{mL}`),
      stage(3, 5, `ពន្លាត 10 mL នៃ ${nA} M ទៅ 100 mL។ គណនាកំហាប់ថ្មី។`, `Dilute 10 mL of ${nA} M to 100 mL. Find the new concentration.`, `${nfmt(nA / 10)} M`, `${nfmt(nA / 10)} M`, `C_2 = ${nfmt(nA / 10)}\\ \\mathrm{M}`)
    ]
  });
  const yieldP = 70 + Math.floor(rng() * 25);
  ex.push({
    title: { km: 'លំហាត់ទី៤៖ ប្រតិកម្ម និងប្រសិទ្ធភាព', en: 'Exercise 4: Reactions and yield' },
    stages: [
      stage(1, 5, `ប្រតិកម្មបង្កើតផលទ្រឹស្តី 20 g។ បើប្រសិទ្ធភាព ${yieldP}% គណនាផលពិត។`, `A reaction gives a theoretical yield of 20 g. At ${yieldP}% efficiency, find the actual yield.`, `${nfmt(20 * yieldP / 100)} g`, `${nfmt(20 * yieldP / 100)} g`, `m = ${nfmt(20 * yieldP / 100)}\\ \\mathrm{g}`),
      stage(2, 5, `សរសេរសមីការគីមីដុត CH₄ ក្នុង O₂។`, `Write the balanced combustion equation of CH₄ in O₂.`, `CH₄ + 2O₂ → CO₂ + 2H₂O`, `CH₄ + 2O₂ → CO₂ + 2H₂O`, `\\mathrm{CH_4 + 2O_2 \\rightarrow CO_2 + 2H_2O}`),
      stage(3, 5, `គណនាម៉ូល CO₂ ពី 2 mol CH₄។`, `Find the moles of CO₂ from 2 mol CH₄.`, `2 mol`, `2 mol`, `n = 2\\ \\mathrm{mol}`)
    ]
  });
  ex.push({
    title: { km: 'លំហាត់ទី៥៖ លំនឹងគីមី', en: 'Exercise 5: Chemical equilibrium' },
    stages: [
      stage(1, 5, `សម្រាប់ N₂ + 3H₂ ⇌ 2NH₃ សរសេរកន្សោម K_c។`, `For N₂ + 3H₂ ⇌ 2NH₃ write the K_c expression.`, `K_c = [NH₃]² / ([N₂][H₂]³)`, `K_c = [NH₃]² / ([N₂][H₂]³)`, `K_c = \\frac{[\\mathrm{NH_3}]^{2}}{[\\mathrm{N_2}][\\mathrm{H_2}]^{3}}`),
      stage(2, 5, `បើ [NH₃] = 0.2, [N₂] = 0.1, [H₂] = 0.3 គណនា K_c។`, `If [NH₃] = 0.2, [N₂] = 0.1, [H₂] = 0.3, find K_c.`, `${nfmt(0.04 / (0.1 * 0.027), 2)}`, `${nfmt(0.04 / (0.1 * 0.027), 2)}`, `K_c = ${nfmt(0.04 / (0.1 * 0.027), 2)}`),
      stage(3, 5, `បើ K_c ធំជាង 1 តើលំនឹងទំនោរទៅផលណា?`, `If K_c > 1, which side does equilibrium favour?`, `ផលបង្កើត (NH₃)`, `Products (NH₃)`, '')
    ]
  });
  return { subject: 'chemistry', ...EXAM_META.chemistry, exercises: ex };
}

function genBiology(rng) {
  const ex = [];
  const n = 2 + Math.floor(rng() * 4);
  ex.push({
    title: { km: 'លំហាត់ទី១៖ មន្ទីរពេទ្យហ្សែន (Monohybrid)', en: 'Exercise 1: Monohybrid cross' },
    stages: [
      stage(1, 5, `ឆ្លង Aa × Aa។ សរសេរហ្សែនបង្កើត (gametes) របស់ឪពុកម្តាយ។`, `Cross Aa × Aa. List the gametes of each parent.`, `A, a និង A, a`, `A, a and A, a`, ''),
      stage(2, 5, `សរសេរតារាង Punnett និងហ្សែនកូន។`, `Write the Punnett square and offspring genotypes.`, `AA, Aa, Aa, aa`, `AA, Aa, Aa, aa`, ''),
      stage(3, 5, `គណនាសមាមាត្រហ្សែនកូន។`, `Find the genotypic ratio.`, `1 AA : 2 Aa : 1 aa`, `1 AA : 2 Aa : 1 aa`, '1:2:1'),
      stage(4, 5, `គណនាសមាមាត្របង្ហាញ (A លេចធ្លោ)។`, `Find the phenotypic ratio (A dominant).`, `3 លេចធ្លោ : 1 អន់`, `3 dominant : 1 recessive`, '3:1')
    ]
  });
  ex.push({
    title: { km: 'លំហាត់ទី២៖ ឈាម និងហ្សែន', en: 'Exercise 2: Blood groups and inheritance' },
    stages: [
      stage(1, 5, `ឪពុកម្តាយមានឈាម O (ii) និង AB (I^A I^B)។ សរសេរហ្សែនកូនដែលអាចមាន។`, `Parents have blood O (ii) and AB (I^A I^B). List possible child genotypes.`, `I^A i, I^B i`, `I^A i, I^B i`, 'I^{A}i,\\ I^{B}i'),
      stage(2, 5, `គណនាប្រូបាបកូនមានឈាម A ឬ B។`, `Find the probability of blood A or B.`, `A = 50%, B = 50%`, `A = 50%, B = 50%`, ''),
      stage(3, 5, `ប្រូបាបកូនមានឈាម O?`, `Probability of blood O?`, `0%`, `0%`, ''),
      stage(4, 5, `ប្រូបាបកូនមានឈាម AB?`, `Probability of blood AB?`, `0%`, `0%`, '')
    ]
  });
  ex.push({
    title: { km: 'លំហាត់ទី៣៖ DNA និង RNA', en: 'Exercise 3: DNA and RNA' },
    stages: [
      stage(1, 5, `ខ្សែ DNA មានលំដាប់ ATG CCA GGT។ សរសេរខ្សែបំពេញ។`, `A DNA strand reads ATG CCA GGT. Write the complementary strand.`, `TAC GGT CCA`, `TAC GGT CCA`, ''),
      stage(2, 5, `សរសេរ mRNA ដែលចម្លងពីខ្សែគំរូ TAC GGT CCA។`, `Write the mRNA transcribed from the template TAC GGT CCA.`, `AUG CCA GGU`, `AUG CCA GGU`, ''),
      stage(3, 5, `តើកូដុង AUG បង្កើតអាស៊ីតអាមីណូណា?`, `Which amino acid does the codon AUG code for?`, `Methionine (Met)`, `Methionine (Met)`, '')
    ]
  });
  ex.push({
    title: { km: 'លំហាត់ទី៤៖ ជីវសាស្ត្រកោសិកា', en: 'Exercise 4: Cell biology' },
    stages: [
      stage(1, 5, `កោសិកាមួយមានក្រូម៉ូសូម 2n = ${2 * n}។ សរសេរ n។`, `A cell has 2n = ${2 * n} chromosomes. State n.`, `n = ${n}`, `n = ${n}`, `n = ${n}`),
      stage(2, 5, `គណនាចំនួនក្រូម៉ូសូមក្រោយមីតូស (mitosis)។`, `Find the chromosome number after mitosis.`, `${2 * n}`, `${2 * n}`, `${2 * n}`),
      stage(3, 5, `គណនាចំនួនក្រូម៉ូសូមក្រោយមីយ៉ូស (meiosis)។`, `Find the chromosome number after meiosis.`, `${n}`, `${n}`, `${n}`)
    ]
  });
  ex.push({
    title: { km: 'លំហាត់ទី៥៖ អេកូឡូស៊ី', en: 'Exercise 5: Ecology' },
    stages: [
      stage(1, 5, `ខ្សែអាហារ៖ ស្មៅ → គោ → តោ។ តើស្មៅជាអ្វី?`, `Food chain: grass → cow → lion. What is grass?`, `អ្នកផលិត (producer)`, `Producer`, ''),
      stage(2, 5, `តើតោជាអ្វី?`, `What is the lion?`, `អ្នកប្រើប្រាស់លំដាប់ទី៣ (secondary consumer)`, `Secondary consumer`, ''),
      stage(3, 5, `បើថាមពលស្មៅ 10,000 J ហើយបញ្ជូន 10% តើគោទទួលបានប៉ុន្មាន?`, `If grass has 10,000 J and 10% transfers, how much does the cow get?`, `1000 J`, `1000 J`, `1000\\ \\mathrm{J}`)
    ]
  });
  return { subject: 'biology', ...EXAM_META.biology, exercises: ex };
}

const KH_ESSAY_PROMPTS = [
  {
    genre: 'discussion',
    km: 'ចូរសរសេរអត្ថបទពិភាក្សាអំពី «គុណសម្បត្តិ និងគុណវិបត្តិនៃបច្ចេកវិទ្យាសម្រាប់សិស្សថ្នាក់ទី១២»។',
    en: 'Write a discussion essay on “The advantages and disadvantages of technology for Grade 12 students”.'
  },
  {
    genre: 'explanatory',
    km: 'ចូរសរសេរអត្ថបទពន្យល់អំពី «មូលហេតុនៃការធ្លាក់ចុះលទ្ធផលសិក្សា និងវិធីកែលម្អ»។',
    en: 'Write an explanatory essay on “Causes of declining academic results and how to improve them”.'
  },
  {
    genre: 'discussion',
    km: 'ចូរសរសេរអត្ថបទពិភាក្សាអំពី «តួនាទីរបស់យុវជនក្នុងការអភិរក្សបរិស្ថាន»។',
    en: 'Write a discussion essay on “The role of youth in environmental conservation”.'
  },
  {
    genre: 'explanatory',
    km: 'ចូរសរសេរអត្ថបទពន្យល់អំពី «គុណប្រយោជន៍នៃការអានសៀវភៅ»។',
    en: 'Write an explanatory essay on “The benefits of reading books”.'
  }
];

function genKhmer(rng) {
  const p = KH_ESSAY_PROMPTS[Math.floor(rng() * KH_ESSAY_PROMPTS.length)];
  return {
    subject: 'khmer',
    ...EXAM_META.khmer,
    essayType: p.genre,
    essayPrompt: p,
    exercises: [
      {
        title: { km: 'អត្ថបទសាកល្បង', en: 'Mock essay' },
        stages: [stage(1, 75, p.km, p.en, 'វាយតម្លៃដោយរូបមន្តពិន្ទុ ០–៧៥', 'Graded with the 0–75 rubric', '')]
      }
    ]
  };
}

function genEnglish(rng) {
  const ex = [];
  const words = [
    ['ubiquitous', 'present everywhere', 'ដែលមានគ្រប់ទីកន្លែង'],
    ['diligent', 'hard-working', 'ឧស្សាហ៍'],
    ['resilient', 'able to recover quickly', 'អាចងើបឡើងវិញបាន'],
    ['meticulous', 'very careful and precise', 'ល្អិតល្អន់'],
    ['pragmatic', 'practical', 'ជាក់ស្តែង']
  ];
  const pick = words[Math.floor(rng() * words.length)];
  ex.push({
    title: { km: 'លំហាត់ទី១៖ វាក្យសព្ទ', en: 'Exercise 1: Vocabulary' },
    stages: [
      stage(1, 5, `What does “${pick[0]}” mean?`, `What does “${pick[0]}” mean?`, pick[2], pick[1], ''),
      stage(2, 5, `Use “${pick[0]}” in a sentence.`, `Use “${pick[0]}” in a sentence.`, 'គ្រូពិនិត្យប្រយោគ', 'Teacher checks the sentence', '')
    ]
  });
  ex.push({
    title: { km: 'លំហាត់ទី២៖ វេយ្យាករណ៍', en: 'Exercise 2: Grammar' },
    stages: [
      stage(1, 5, 'Choose the correct form: She ____ (go) to school every day.', 'Choose the correct form: She ____ (go) to school every day.', 'goes', 'goes', ''),
      stage(2, 5, 'Correct the sentence: He don’t like coffee.', 'Correct the sentence: He don’t like coffee.', 'He doesn’t like coffee.', 'He doesn’t like coffee.', ''),
      stage(3, 5, 'Change to passive: The teacher corrected the papers.', 'Change to passive: The teacher corrected the papers.', 'The papers were corrected by the teacher.', 'The papers were corrected by the teacher.', '')
    ]
  });
  ex.push({
    title: { km: 'លំហាត់ទី៣៖ ការអាន', en: 'Exercise 3: Reading comprehension' },
    stages: [
      stage(1, 5, 'Read: “Sophy studies every evening because she wants to become a doctor.” Why does Sophy study?', 'Read: “Sophy studies every evening because she wants to become a doctor.” Why does Sophy study?', 'ដើម្បីក្លាយជាវេជ្ជបណ្ឌិត', 'To become a doctor', ''),
      stage(2, 5, 'What tense is “wants”?', 'What tense is “wants”?', 'បច្ចុប្បន្នកាលធម្មតា', 'Present simple', ''),
      stage(3, 5, 'Write a synonym for “studies”.', 'Write a synonym for “studies”.', 'learns', 'learns', '')
    ]
  });
  ex.push({
    title: { km: 'លំហាត់ទី៤៖ ការសរសេរ', en: 'Exercise 4: Writing' },
    stages: [
      stage(1, 5, 'Write a topic sentence about the benefits of exercise.', 'Write a topic sentence about the benefits of exercise.', 'គ្រូពិនិត្យ', 'Teacher checks', ''),
      stage(2, 5, 'Give one supporting example.', 'Give one supporting example.', 'គ្រូពិនិត្យ', 'Teacher checks', '')
    ]
  });
  ex.push({
    title: { km: 'លំហាត់ទី៥៖ ការបកប្រែ', en: 'Exercise 5: Translation' },
    stages: [
      stage(1, 5, 'Translate: “Education changes lives.”', 'Translate: “Education changes lives.”', 'ការអប់រំផ្លាស់ប្តូរជីវិត។', 'ការអប់រំផ្លាស់ប្តូរជីវិត។', ''),
      stage(2, 5, 'Translate: “I will try my best.”', 'Translate: “I will try my best.”', 'ខ្ញុំនឹងខិតខំប្រឹងប្រែងឱ្យអស់ពីសមត្ថភាព។', 'ខ្ញុំនឹងខិតខំប្រឹងប្រែងឱ្យអស់ពីសមត្ថភាព។', '')
    ]
  });
  return { subject: 'english', ...EXAM_META.english, exercises: ex };
}

const GENERATORS = { math: genMath, physics: genPhysics, chemistry: genChemistry, biology: genBiology, khmer: genKhmer, english: genEnglish };

export function generateExam({ subject = 'math', seed = null, essayType = null } = {}) {
  const gen = GENERATORS[subject];
  if (!gen) return { ok: false, error: 'unknown-subject', message: { km: 'មុខវិជ្ជាមិនត្រឹមត្រូវ។', en: 'Unknown subject.' } };
  const s = seed == null ? hashSeed(`${subject}-${Date.now()}-${Math.random()}`) : hashSeed(`${subject}-${seed}`);
  const rng = mulberry32(s);
  const exam = gen(rng);
  if (subject === 'khmer' && essayType) {
    const chosen = KH_ESSAY_PROMPTS.find((p) => p.genre === essayType);
    if (chosen) {
      exam.essayType = chosen.genre;
      exam.essayPrompt = chosen;
      exam.exercises[0].stages[0].prompt = { km: chosen.km, en: chosen.en };
    }
  }
  exam.seed = seed == null ? null : String(seed);
  exam.source = 'study-engine';
  exam.disclaimer = DISCLAIMER;
  exam.totalPoints = exam.exercises.reduce((sum, e) => sum + e.stages.reduce((a, st) => a + st.maxPoints, 0), 0);
  return { ok: true, ...exam };
}
