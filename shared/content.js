// Grade 12 curriculum content pack: 34 lessons, 56 formula cards, 168 worked examples,
// Khmer essay prompts, scholarships and daily mottos. Bilingual Khmer / English.
import { SUBJECT_META } from './engine.js';

export { SUBJECT_META };
export const SUBJECTS = SUBJECT_META;

export const SUBJECT_INFO = {
  math: { km: 'គណិតវិទ្យា', en: 'Mathematics', code: 'M', hue: 255, icon: '∑', lessons: 9, formulas: 22, exam: { points: 125, minutes: 140, coefficient: 4 } },
  physics: { km: 'រូបវិទ្យា', en: 'Physics', code: 'P', hue: 205, icon: '⚛', lessons: 10, formulas: 17, exam: { points: 75, minutes: 80, coefficient: 3 } },
  chemistry: { km: 'គីមីវិទ្យា', en: 'Chemistry', code: 'C', hue: 160, icon: '⚗', lessons: 8, formulas: 12, exam: { points: 75, minutes: 80, coefficient: 3 } },
  biology: { km: 'ជីវវិទ្យា', en: 'Biology', code: 'B', hue: 130, icon: '🧬', lessons: 3, formulas: 5, exam: { points: 75, minutes: 80, coefficient: 3 } },
  khmer: { km: 'អក្សរសាស្ត្រខ្មែរ', en: 'Khmer Literature', code: 'K', hue: 30, icon: 'អ', lessons: 2, formulas: 0, exam: { points: 75, minutes: 80, coefficient: 4 } },
  english: { km: 'ភាសាអង់គ្លេស', en: 'English', code: 'E', hue: 340, icon: 'A', lessons: 2, formulas: 0, exam: { points: 50, minutes: 50, coefficient: 2 } }
};

/* --------------------------------- lessons -------------------------------- */

const L = (id, subject, chapterKm, chapterEn, titleKm, titleEn, minutes, summaryKm, summaryEn, keyKm, keyEn, tipKm, tipEn, errataKm = '', errataEn = '') => ({
  id, subject, chapter: { km: chapterKm, en: chapterEn }, title: { km: titleKm, en: titleEn }, minutes,
  summary: { km: summaryKm, en: summaryEn },
  keyPoints: keyKm.map((k, i) => ({ km: k, en: keyEn[i] })),
  examTip: { km: tipKm, en: tipEn },
  errata: errataKm ? [{ km: errataKm, en: errataEn }] : []
});

export const LESSONS = [
  // ---------------- Math (9) ----------------
  L('math-functions', 'math', 'អនុគមន៍', 'Functions', 'អនុគមន៍ និងក្រាហ្វ', 'Functions and graphs', 45,
    'ដែនកំណត់ វិសាលភាព អនុគមន៍ច្រាស និងការបំប្លែងក្រាហ្វ។',
    'Domain, range, inverse functions and graph transformations.',
    ['រកដែនកំណត់ដោយពិនិត្យភាគបែង និងកន្សោមក្រោមឫស', 'អនុគមន៍ច្រាសបំពេញ f(f⁻¹(x)) = x', 'ការបំប្លែង f(x − h) + k បំលែងក្រាហ្វផ្លាស់ទី'],
    ['Find the domain by checking denominators and expressions under roots', 'An inverse function satisfies f(f⁻¹(x)) = x', 'The transformation f(x − h) + k shifts the graph'],
    'សរសេរដែនកំណត់ជាចន្លោះអង្គជាក់ស្តែង ដូចជា (0, +∞)។',
    'State domains using interval notation, e.g. (0, +∞).',
    'ចងចាំថាមិនអាចចែកដោយ ០ ឬយកឫសការេនៃចំនួនអវិជ្ជមានបានទេ។',
    'Remember you cannot divide by zero or take the square root of a negative number in the reals.'),
  L('math-limits', 'math', 'លីមីត', 'Limits', 'លីមីត និងភាពជាប់', 'Limits and continuity', 40,
    'លីមីតនៃអនុគមន៍ លីមីតមានទម្រង់មិនកំណត់ និងភាពជាប់។',
    'Limits of functions, indeterminate forms and continuity.',
    ['ជំនួសតម្លៃដោយផ្ទាល់ជាមុនសិន', 'បើមាន 0/0 ត្រូវបំបែកកត្តា ឬគុណនឹងភាគបែងភ្ជាប់', 'អនុគមន៍ជាប់នៅ x = a បើ lim f(x) = f(a)'],
    ['Try direct substitution first', 'If 0/0 appears, factor or multiply by the conjugate', 'f is continuous at x = a when lim f(x) = f(a)'],
    'លីមីតអាចមាន ទោះអនុគមន៍មិនកំណត់នៅចំណុចនោះក៏ដោយ។',
    'A limit can exist even when the function is undefined at that point.'),
  L('math-derivatives', 'math', 'ដេរីវេ', 'Derivatives', 'ដេរីវេ និងការអនុវត្ត', 'Derivatives and applications', 55,
    'និយមន័យដេរីវេ ច្បាប់គុណ ច្បាប់ផលគុណ ច្បាប់ច្រវាក់ និងបន្ទាត់ប៉ះ។',
    'Derivative definition, product, quotient and chain rules, tangent lines.',
    ['ដេរីវេជាមេគុណជម្រាលនៃបន្ទាត់ប៉ះ', 'ច្បាប់ច្រវាក់៖ (f(g(x)))′ = f′(g(x))·g′(x)', 'ចំណុចសំខាន់កើតឡើងនៅពេល f′(x) = 0 ឬមិនមាន'],
    ['The derivative is the slope of the tangent line', 'Chain rule: (f(g(x)))′ = f′(g(x))·g′(x)', 'Critical points occur where f′(x) = 0 or is undefined'],
    'ប្រើ f′(x)=0 ដើម្បីរកចំណុចអតិបរមា/អប្បបរមា រួចពិនិត្យសញ្ញាជុំវិញ។',
    'Use f′(x)=0 to locate maxima/minima, then check the sign change.'),
  L('math-integrals', 'math', 'អាំងតេក្រាល', 'Integrals', 'អាំងតេក្រាល និងផ្ទៃក្រឡា', 'Integrals and areas', 55,
    'អាំងតេក្រាលមិនកំណត់ អាំងតេក្រាលកំណត់ និងការគណនាផ្ទៃក្រឡា។',
    'Indefinite and definite integrals, and computing areas.',
    ['∫xⁿ dx = xⁿ⁺¹/(n+1) + C សម្រាប់ n ≠ −1', '∫ₐᵇ f(x) dx = F(b) − F(a)', 'ផ្ទៃក្រឡារវាងក្រាហ្វ និងអ័ក្ស Ox គឺ ∫|f(x)| dx'],
    ['∫xⁿ dx = xⁿ⁺¹/(n+1) + C for n ≠ −1', '∫ₐᵇ f(x) dx = F(b) − F(a)', 'The area between a curve and the x-axis is ∫|f(x)| dx'],
    'កុំភ្លេច + C សម្រាប់អាំងតេក្រាលមិនកំណត់។',
    'Never forget + C for indefinite integrals.'),
  L('math-sequences', 'math', 'សេក្វាន់', 'Sequences', 'សេក្វាន់ និងស៊េរី', 'Sequences and series', 40,
    'សេក្វាន់នព្វន្ត សេក្វាន់ធរណីមាត្រ និងផលបូក។',
    'Arithmetic and geometric sequences and their sums.',
    ['នព្វន្ត៖ uₙ = u₁ + (n−1)d', 'ធរណីមាត្រ៖ uₙ = u₁rⁿ⁻¹', 'ផលបូកអនន្ត S = u₁/(1−r) បើ |r| < 1'],
    ['Arithmetic: uₙ = u₁ + (n−1)d', 'Geometric: uₙ = u₁rⁿ⁻¹', 'Infinite sum S = u₁/(1−r) when |r| < 1'],
    'សរសេររូបមន្តឱ្យបានច្បាស់មុនជំនួស ដើម្បីជៀសវាងកំហុសសន្ទស្សន៍។',
    'Write the formula clearly before substituting to avoid index errors.'),
  L('math-exp-log', 'math', 'អិចស្ប៉ូណង់ស្យែល', 'Exponentials & logs', 'អនុគមន៍អិចស្ប៉ូណង់ស្យែល និងលោការីត', 'Exponential and logarithmic functions', 45,
    'ច្បាប់លោការីត សមីការអិចស្ប៉ូណង់ស្យែល និងការអនុវត្ត។',
    'Logarithm laws, exponential equations and applications.',
    ['logₐ(xy) = logₐx + logₐy', 'logₐ(xⁿ) = n logₐx', 'បំប្លែង logₐ b = ln b / ln a'],
    ['logₐ(xy) = logₐx + logₐy', 'logₐ(xⁿ) = n logₐx', 'Change of base: logₐ b = ln b / ln a'],
    'ពិនិត្យដែនកំណត់៖ អាគុយម៉ង់លោការីតត្រូវវិជ្ជមានជានិច្ច។',
    'Check the domain: a logarithm argument must always be positive.'),
  L('math-trig', 'math', 'ត្រីកោណមាត្រ', 'Trigonometry', 'ត្រីកោណមាត្រ', 'Trigonometry', 50,
    'អនុគមន៍ត្រីកោណមាត្រ សមាសភាព ច្បាប់ស៊ីនុស និងកូស៊ីនុស។',
    'Trigonometric functions, identities, sine and cosine rules.',
    ['sin²x + cos²x = 1', 'sin(A±B) = sinA cosB ± cosA sinB', 'ច្បាប់ស៊ីនុស៖ a/sinA = b/sinB = c/sinC'],
    ['sin²x + cos²x = 1', 'sin(A±B) = sinA cosB ± cosA sinB', 'Sine rule: a/sinA = b/sinB = c/sinC'],
    'គណនាជាមុននូវ sin/cos នៃមុំពិសេស ៣០° ៤៥° ៦០°។',
    'Memorise sin/cos of the special angles 30°, 45°, 60°.'),
  L('math-probability', 'math', 'ប្រូបាប', 'Probability', 'ប្រូបាប និងស្ថិតិ', 'Probability and statistics', 45,
    'ប្រូបាបមានលក្ខខណ្ឌ ប្រូបាបពីរជាប់គ្នា និងការបែងចែកទ្វេធា។',
    'Conditional probability, binomial distribution and basic statistics.',
    ['P(A∪B) = P(A) + P(B) − P(A∩B)', 'P(A∩B) = P(A)·P(B) បើឯករាជ្យ', 'មធ្យម = ផលបូកតម្លៃ / ចំនួនតម្លៃ'],
    ['P(A∪B) = P(A) + P(B) − P(A∩B)', 'P(A∩B) = P(A)·P(B) if independent', 'Mean = sum of values / number of values'],
    'គណនាប្រូបាបជាប្រភាគ រួចបំប្លែងជាទសភាគ ឬភាគរយ។',
    'Work in fractions, then convert to decimals or percentages.'),
  L('math-complex', 'math', 'ចំនួនកុំផ្លិច', 'Complex numbers', 'ចំនួនកុំផ្លិច', 'Complex numbers', 35,
    'ទម្រង់ a+bi ម៉ូឌុល អាគុយម៉ង់ និងឫសនៃសមីការដឺក្រេទី២។',
    'Form a+bi, modulus, argument and roots of quadratic equations.',
    ['i² = −1', '|a+bi| = √(a²+b²)', 'ឫសស្មុគស្មាញកើតឡើងនៅពេល Δ < 0'],
    ['i² = −1', '|a+bi| = √(a²+b²)', 'Complex roots occur when Δ < 0'],
    'សរសេរចម្លើយជាទម្រង់ a+bi ជានិច្ច។',
    'Always write the final answer in the form a+bi.'),

  // ---------------- Physics (10) ----------------
  L('phy-kinematics', 'physics', 'មេកានិច', 'Mechanics', 'ចលនាត្រង់ប្តូរប្រែប្រួលស្មើ', 'Uniformly accelerated motion', 45,
    'ល្បឿន សន្ទុះ ចម្ងាយ និងក្រាហ្វចលនា។',
    'Velocity, acceleration, displacement and motion graphs.',
    ['v = u + at', 's = ut + ½at²', 'v² = u² + 2as'],
    ['v = u + at', 's = ut + ½at²', 'v² = u² + 2as'],
    'កំណត់ទិសដៅវិជ្ជមាន ហើយប្រើសញ្ញាត្រឹមត្រូវសម្រាប់ u, a, s។',
    'Choose a positive direction and use consistent signs for u, a and s.'),
  L('phy-newton', 'physics', 'មេកានិច', 'Mechanics', 'ច្បាប់ចលនាញូតុន', "Newton's laws of motion", 40,
    'កម្លាំងសុទ្ធ ម៉ាស សន្ទុះ និងការវិភាគកម្លាំងលើវត្ថុ។',
    'Net force, mass, acceleration and free-body analysis.',
    ['F = ma', 'កម្លាំងសកម្ម = កម្លាំងប្រឆាំងនៅល្បឿនថេរ', 'ទម្ងន់ W = mg'],
    ['F = ma', 'At constant velocity, applied force = opposing force', 'Weight W = mg'],
    'គូរដ្យាក្រាមកម្លាំង (free-body diagram) មុនសរសេរសមីការ។',
    'Draw a free-body diagram before writing equations.'),
  L('phy-work-energy', 'physics', 'ថាមពល', 'Energy', 'ការងារ និងថាមពល', 'Work and energy', 45,
    'ការងាររបស់កម្លាំង ថាមពលសន្ទុះ ថាមពលសក្តានុពល និងការអភិរក្សថាមពល។',
    'Work done by forces, kinetic and potential energy, conservation of energy.',
    ['W = Fs cosθ', 'E_k = ½mv²', 'E_p = mgh និង E_k + E_p = ថេរ (គ្មានកកិត)'],
    ['W = Fs cosθ', 'E_k = ½mv²', 'E_p = mgh and E_k + E_p = constant (no friction)'],
    'ការងារអាចអវិជ្ជមាន បើកម្លាំងផ្ទុយទិសចលនា។',
    'Work can be negative when the force opposes motion.'),
  L('phy-momentum', 'physics', 'មេកានិច', 'Mechanics', 'សន្ទុះ និងការទង្គិច', 'Momentum and collisions', 35,
    'សន្ទុះ ការអភិរក្សសន្ទុះ និងការទង្គិចយឺត/មិនយឺត។',
    'Momentum, conservation of momentum and elastic/inelastic collisions.',
    ['p = mv', 'm₁u₁ + m₂u₂ = m₁v₁ + m₂v₂', 'សន្ទុះអភិរក្សក្នុងគ្រប់ការទង្គិច (គ្មានកម្លាំងក្រៅ)'],
    ['p = mv', 'm₁u₁ + m₂u₂ = m₁v₁ + m₂v₂', 'Momentum is conserved in every collision with no external force'],
    'កំណត់ទិសវិជ្ជមាន ហើយដាក់សញ្ញាអវិជ្ជមានឱ្យល្បឿនផ្ទុយទិស។',
    'Fix a positive direction and mark opposite velocities negative.'),
  L('phy-gravitation', 'physics', 'ទំនាញ', 'Gravitation', 'ទំនាញសកល', 'Universal gravitation', 35,
    'ច្បាប់ទំនាញសកល កម្លាំងទំនាញ និងគន្លងវិលជុំ។',
    'Universal gravitation, gravitational force and orbits.',
    ['F = Gm₁m₂/r²', 'G = 6.67×10⁻¹¹ N·m²/kg²', 'g = GM/r²'],
    ['F = Gm₁m₂/r²', 'G = 6.67×10⁻¹¹ N·m²/kg²', 'g = GM/r²'],
    'ប្រើចម្ងាយពីចំណុចកណ្តាលទៅចំណុចកណ្តាល (មិនមែនពីផ្ទៃ)។',
    'Use the centre-to-centre distance, not the surface distance.'),
  L('phy-waves', 'physics', 'រលក', 'Waves', 'រំញ័រ និងរលក', 'Oscillations and waves', 45,
    'ចលនាអាម៉ូនិក ប៉េនឌូល រលក និងសំឡេង។',
    'Simple harmonic motion, pendulums, waves and sound.',
    ['T = 2π√(L/g) សម្រាប់ប៉េនឌូលសាមញ្ញ', 'v = fλ', 'T = 1/f'],
    ['T = 2π√(L/g) for a simple pendulum', 'v = fλ', 'T = 1/f'],
    'រំលឹកបំប្លែង cm ទៅ m និង ms ទៅ s មុនជំនួសរូបមន្ត។',
    'Convert cm to m and ms to s before substituting.'),
  L('phy-electrostatics', 'physics', 'អគ្គិសនី', 'Electricity', 'អគ្គិសនីស្តាទិច', 'Electrostatics', 40,
    'បន្ទុកអគ្គិសនី ច្បាប់គូឡុង និងដែនអគ្គិសនី។',
    'Electric charge, Coulomb’s law and electric fields.',
    ['F = kq₁q₂/r²', 'k = 9×10⁹ N·m²/C²', 'E = F/q = kQ/r²'],
    ['F = kq₁q₂/r²', 'k = 9×10⁹ N·m²/C²', 'E = F/q = kQ/r²'],
    'ប្រើតម្លៃដាច់ខាតនៃបន្ទុក រួចកំណត់ទិសដៅដោយប្រភេទបន្ទុក។',
    'Use absolute charge values, then decide direction from charge signs.'),
  L('phy-circuits', 'physics', 'អគ្គិសនី', 'Electricity', 'សៀគ្វីចរន្តផ្ទាល់', 'Direct-current circuits', 50,
    'ច្បាប់អូម ការភ្ជាប់ស៊េរី/ប៉ារ៉ាឡែល និងថាមពលអគ្គិសនី។',
    'Ohm’s law, series/parallel connections and electric power.',
    ['U = RI', 'ស៊េរី៖ R = R₁ + R₂ + …', 'ប៉ារ៉ាឡែល៖ 1/R = 1/R₁ + 1/R₂ + …'],
    ['U = RI', 'Series: R = R₁ + R₂ + …', 'Parallel: 1/R = 1/R₁ + 1/R₂ + …'],
    'ក្នុងស៊េរី ចរន្តដូចគ្នា ក្នុងប៉ារ៉ាឡែល វ៉ុលដូចគ្នា។',
    'In series the current is the same; in parallel the voltage is the same.'),
  L('phy-magnetism', 'physics', 'អេឡិចត្រូម៉ាញេទិច', 'Electromagnetism', 'ម៉ាញេទិច និងអាំងឌុចស្យុង', 'Magnetism and induction', 40,
    'ដែនម៉ាញេទិច កម្លាំងលើខ្សែចរន្ត និងច្បាប់ហ្វារ៉ាដេ។',
    'Magnetic fields, force on a current-carrying wire and Faraday’s law.',
    ['F = BIL sinθ', 'Φ = BA cosθ', 'ε = −N ΔΦ/Δt'],
    ['F = BIL sinθ', 'Φ = BA cosθ', 'ε = −N ΔΦ/Δt'],
    'សញ្ញាអវិជ្ជមានក្នុងច្បាប់ហ្វារ៉ាដេបង្ហាញទិសចរន្តអាំងឌុច (ច្បាប់ឡេន)។',
    'The minus sign in Faraday’s law shows the induced current direction (Lenz’s law).'),
  L('phy-modern', 'physics', 'រូបវិទ្យាទំនើប', 'Modern physics', 'រូបវិទ្យាសម័យទំនើប', 'Modern physics', 40,
    'ហ្វូតុន បម្រែបម្រួលថាមពល និងសមីការអ៊ីនស្តែន។',
    'Photons, quantised energy and mass–energy equivalence.',
    ['E = hf', 'E = mc²', 'c = 3×10⁸ m/s និង h = 6.63×10⁻³⁴ J·s'],
    ['E = hf', 'E = mc²', 'c = 3×10⁸ m/s and h = 6.63×10⁻³⁴ J·s'],
    'ចំណាំថាម៉ាសត្រូវជាគីឡូក្រាម និងប្រេកង់ជា Hz។',
    'Make sure mass is in kg and frequency in Hz.'),

  // ---------------- Chemistry (8) ----------------
  L('chem-atomic', 'chemistry', 'រចនាសម្ព័ន្ធអាតូម', 'Atomic structure', 'រចនាសម្ព័ន្ធអាតូម', 'Atomic structure', 40,
    'អ៊ីសូតូប ការរៀបចំអេឡិចត្រុង និងលេខកង់ទី។',
    'Isotopes, electron configuration and quantum numbers.',
    ['អាតូម = ប្រូតុង + នូយត្រុង + អេឡិចត្រុង', 'អ៊ីសូតូបមានចំនួនប្រូតុងដូចគ្នា នូយត្រុងខុសគ្នា', 'ការរៀបចំអេឡិចត្រុងតាម 1s 2s 2p 3s 3p 4s 3d'],
    ['An atom has protons, neutrons and electrons', 'Isotopes have the same protons but different neutrons', 'Electron configuration follows 1s 2s 2p 3s 3p 4s 3d'],
    'សរសេរការរៀបចំអេឡិចត្រុងឱ្យបានត្រឹមត្រូវ ព្រោះវាជាមូលដ្ឋាននៃចំណងគីមី។',
    'Write electron configurations accurately; they underpin chemical bonding.'),
  L('chem-periodic', 'chemistry', 'តារាងខួប', 'Periodic table', 'តារាងខួប និងខ្សែនិន្នាការ', 'Periodic table and trends', 35,
    'ក្រុម ខួប និងនិន្នាការអែលត្រូវនេកាត្រូនេកាទីវីតេ។',
    'Groups, periods, electronegativity and ionisation trends.',
    ['នៅខួបជាមួយគ្នា អែលត្រូវនេកាត្រូនេកាទីវីតេកើនពីឆ្វេងទៅស្តាំ', 'នៅក្រុមជាមួយគ្នា វាថយពីលើចុះក្រោម', 'លោហៈខួបទី១ មានវ៉ាឡង់ ១'],
    ['Across a period, electronegativity increases left to right', 'Down a group, it decreases', 'Group 1 metals have one valence electron'],
    'ចងចាំខ្សែនិន្នាការ ៤៖ កាំអាតូម ថាមពលអ៊ីយ៉ុងណាស់ អែលត្រូវនេកាត្រូនេកាទីវីតេ និងលោហធាតុ។',
    'Remember the four trends: atomic radius, ionisation energy, electronegativity and metallic character.'),
  L('chem-bonding', 'chemistry', 'ចំណងគីមី', 'Bonding', 'ចំណងគីមី', 'Chemical bonding', 45,
    'ចំណងអ៊ីយ៉ុង កូវ៉ាឡង់ លោហធាតុ និងរូបមន្តល្វីស។',
    'Ionic, covalent and metallic bonds and Lewis structures.',
    ['ចំណងអ៊ីយ៉ុងកើតពីការផ្ទេរអេឡិចត្រុង', 'ចំណងកូវ៉ាឡង់កើតពីការចែកអេឡិចត្រុង', 'ច្បាប់អុកតេត៖ អេឡិចត្រុងខាងក្រៅ ៨'],
    ['Ionic bonds form by electron transfer', 'Covalent bonds form by sharing electrons', 'Octet rule: eight outer electrons'],
    'គូររូបមន្តល្វីសដោយបង្ហាញគូអេឡិចត្រុងទាំងអស់ រួចរាប់អុកតេត។',
    'Draw Lewis structures showing all electron pairs, then count the octets.'),
  L('chem-stoichiometry', 'chemistry', 'ស្តូយគីយ៉ូមេទ្រី', 'Stoichiometry', 'ស្តូយគីយ៉ូមេទ្រី', 'Stoichiometry', 50,
    'ម៉ូល ម៉ាសម៉ូល សមាមាត្រប្រតិកម្ម និងបរិមាណឧស្ម័ន STP។',
    'Moles, molar mass, reaction ratios and gas volumes at STP.',
    ['n = m/M', 'n = V/22.4 នៅ STP (L)', 'សមាមាត្រមេគុណក្នុងសមីការគីមី'],
    ['n = m/M', 'n = V/22.4 at STP (L)', 'Mole ratios come from balanced equation coefficients'],
    'ថ្លឹងសមីការគីមីជាមុនសិន មុនប្រើសមាមាត្រម៉ូល។',
    'Balance the chemical equation before using mole ratios.'),
  L('chem-solutions', 'chemistry', 'សូលុយស្យុង', 'Solutions', 'សូលុយស្យុង និងកំហាប់', 'Solutions and concentration', 40,
    'កំហាប់ម៉ូល ភាគរយម៉ាស និងការពន្លាតសូលុយស្យុង។',
    'Molar concentration, mass percentage and dilution.',
    ['C = n/V (mol/L)', 'C₁V₁ = C₂V₂', 'ភាគរយម៉ាស = m_solute/m_solution × 100'],
    ['C = n/V (mol/L)', 'C₁V₁ = C₂V₂', 'Mass percent = m_solute/m_solution × 100'],
    'បំប្លែង mL ទៅ L ជានិច្ចនៅពេលប្រើ C = n/V។',
    'Always convert mL to L when using C = n/V.'),
  L('chem-acids', 'chemistry', 'អាស៊ីត-បាស', 'Acids & bases', 'អាស៊ីត បាស និង pH', 'Acids, bases and pH', 45,
    'pH pOH និងការបន្សាបអាស៊ីត-បាស។',
    'pH, pOH and acid–base neutralisation.',
    ['pH = −log[H⁺]', 'pH + pOH = 14 នៅ 25°C', 'K_w = [H⁺][OH⁻] = 10⁻¹⁴'],
    ['pH = −log[H⁺]', 'pH + pOH = 14 at 25°C', 'K_w = [H⁺][OH⁻] = 10⁻¹⁴'],
    'អាស៊ីតខ្លាំងបំបែកទាំងស្រុង ដូច្នេះ [H⁺] = កំហាប់អាស៊ីត។',
    'Strong acids dissociate completely, so [H⁺] = acid concentration.'),
  L('chem-equilibrium', 'chemistry', 'លំនឹង', 'Equilibrium', 'លំនឹងគីមី', 'Chemical equilibrium', 40,
    'K_c និងគោលការណ៍លឺសាតេលីយេ។',
    'K_c expressions and Le Chatelier’s principle.',
    ['K_c = [ផល]ᵖ / [ប្រតិកម្ម]ʳ', 'K_c > 1 លំនឹងទំនោរទៅផល', 'បង្កើនសម្ពាធ លំនឹងទៅ جهة អ្នកមានម៉ូលតិច'],
    ['K_c = [products]ᵖ / [reactants]ʳ', 'K_c > 1 favours products', 'Increasing pressure shifts equilibrium to the side with fewer moles'],
    'សរសេរកន្សោម K_c ដោយដាក់ស្វ័យគុណសមាមាត្រមេគុណ ហើយមិនដាក់អង្គធាតុរឹង/រាវបរិសុទ្ធ។',
    'Write K_c with coefficient powers and omit pure solids/liquids.',
    'កែសម្រួល៖ ប្រើ “ទៅ جهة” គឺខុស — ត្រូវសរសេរ “ទៅខាង”។',
    'Erratum: the Khmer note used a stray word; read “to the side” as “ទៅខាង”.'),
  L('chem-organic', 'chemistry', 'គីមីសរីរាង្គ', 'Organic chemistry', 'គីមីសរីរាង្គ', 'Organic chemistry', 45,
    'អាល់កាន អាល់គីន អាល់គីន និងក្រុមមុខងារ។',
    'Alkanes, alkenes, alkynes and functional groups.',
    ['អាល់កាន CₙH₂ₙ₊₂ ចំណងតែមួយ', 'អាល់គីន CₙH₂ₙ ចំណងពីរ', 'ក្រុមមុខងារ៖ –OH អាល់កុល, –COOH អាស៊ីតកាបូស៊ីលិក'],
    ['Alkanes CₙH₂ₙ₊₂ have single bonds', 'Alkenes CₙH₂ₙ have a double bond', 'Functional groups: –OH alcohol, –COOH carboxylic acid'],
    'រាប់ចំនួនកាបូនឱ្យបានត្រឹមត្រូវ ដើម្បីដាក់ឈ្មោះតាម IUPAC។',
    'Count carbons accurately to apply IUPAC naming.'),

  // ---------------- Biology (3) ----------------
  L('bio-cell', 'biology', 'កោសិកា', 'Cells', 'ជីវវិទ្យាកោសិកា', 'Cell biology', 45,
    'រចនាសម្ព័ន្ធកោសិកា មីតូស មីយ៉ូស និងការដឹកនាំសារធាតុ។',
    'Cell structure, mitosis, meiosis and transport.',
    ['មីតូសបង្កើតកោសិកាកូន ២ ដូចគ្នា (2n)', 'មីយ៉ូសបង្កើតកោសិកាកូន ៤ មានក្រូម៉ូសូម n', 'ការសាយភាយពីកំហាប់ខ្ពស់ទៅទាប'],
    ['Mitosis makes 2 identical daughter cells (2n)', 'Meiosis makes 4 daughter cells with n chromosomes', 'Diffusion moves particles from high to low concentration'],
    'គូរដ្យាក្រាមមីតូស/មីយ៉ូស ដើម្បីចងចាំដំណាក់កាលនីមួយៗ។',
    'Sketch mitosis/meiosis stages to remember each phase.'),
  L('bio-genetics', 'biology', 'ហ្សែន', 'Genetics', 'ហ្សែនវិទ្យា និងមរតក', 'Genetics and inheritance', 55,
    'ច្បាប់ម៉េនដែល តារាង Punnett ក្រុមឈាម និង DNA។',
    'Mendel’s laws, Punnett squares, blood groups and DNA.',
    ['Aa × Aa → 1AA : 2Aa : 1aa', 'សមាមាត្របង្ហាញ 3:1 សម្រាប់លក្ខណៈលេចធ្លោ', 'A=T និង G≡C ក្នុង DNA'],
    ['Aa × Aa → 1AA : 2Aa : 1aa', 'Phenotypic ratio 3:1 for a dominant trait', 'A=T and G≡C in DNA'],
    'សរសេរហ្សែនបង្កើត (gametes) ជាមុន មុនបំពេញតារាង Punnett។',
    'List gametes first, then fill the Punnett square.'),
  L('bio-ecology', 'biology', 'អេកូឡូស៊ី', 'Ecology', 'អេកូឡូស៊ី និងការវិវត្តន៍', 'Ecology and evolution', 35,
    'ខ្សែអាហារ វដ្តថាមពល និងយន្តការវិវត្តន៍។',
    'Food chains, energy flow and mechanisms of evolution.',
    ['ថាមពលបញ្ជូនបានត្រឹម ~10% ក្នុងកម្រិតបន្ទាប់', 'អ្នកផលិតនៅដើមខ្សែអាហារ', 'ការជ្រើសរើសធម្មជាតិរក្សាលក្ខណៈសមស្រប'],
    ['About 10% of energy transfers to the next trophic level', 'Producers start every food chain', 'Natural selection favours advantageous traits'],
    'គូរពីរ៉ាមីតថាមពល ដើម្បីបង្ហាញការថយចុះថាមពល។',
    'Draw an energy pyramid to show energy loss.'),

  // ---------------- Khmer (2) ----------------
  L('khmer-essay', 'khmer', 'តែងសេចក្តី', 'Essay writing', 'វិធីសាស្ត្រតែងសេចក្តី', 'Essay writing methods', 50,
    'អត្ថបទពន្យល់ អត្ថបទពិភាក្សា និងអត្ថបទប្រៀបធៀប។',
    'Explanatory, discussion and comparative essays.',
    ['រចនាសម្ព័ន្ធ ៣ ផ្នែក៖ ការណែនាំ ខ្លឹមសារ សេចក្តីសន្និដ្ឋាន', 'អត្ថបទពន្យល់បង្ហាញមូលហេតុ-លទ្ធផល', 'អត្ថបទពិភាក្សាបង្ហាញគុណសម្បត្តិ និងគុណវិបត្តិ'],
    ['Three-part structure: introduction, body, conclusion', 'Explanatory essays show causes and effects', 'Discussion essays present advantages and disadvantages'],
    'ប្រើពាក្យភ្ជាប់ដូចជា “ទីមួយ” “បន្ទាប់មក” “សរុបមក” ដើម្បីភ្ជាប់គំនិត។',
    'Use linking words such as “firstly”, “next”, “in conclusion” to connect ideas.'),
  L('khmer-literature', 'khmer', 'អក្សរសាស្ត្រ', 'Literature', 'ចលនាអក្សរសាស្ត្រ និងប្រលោមលោក', 'Literary movements and novels', 45,
    'ចលនាអក្សរសាស្ត្រខ្មែរ និងប្រលោមលោកសំខាន់ៗ។',
    'Khmer literary movements and major novels.',
    ['ស្គាល់ឈ្មោះអ្នកនិពន្ធ និងស្នាដៃសំខាន់ៗ', 'វិភាគតួអង្គ និងខ្លឹមសារសង្គម', 'ប្រើឧទាហរណ៍ពីអត្ថបទដើម្បីបញ្ជាក់'],
    ['Know key authors and their works', 'Analyse characters and social themes', 'Quote the text to support your points'],
    'រៀបចំបញ្ជីអ្នកនិពន្ធ-ស្នាដៃខ្លីៗ ដើម្បីងាយស្រួលរំលឹក។',
    'Keep a short author–work list for quick revision.'),

  // ---------------- English (2) ----------------
  L('eng-grammar', 'english', 'Grammar', 'Grammar', 'វេយ្យាករណ៍ និងកាល', 'Grammar and tenses', 40,
    'កាលទាំង ១២ សំណួរ និងសំដីផ្ទាល់/ប្រយោល។',
    'The twelve tenses, questions and direct/indirect speech.',
    ['Present simple: She goes to school every day.', 'Past passive: The papers were corrected.', 'Reported speech shifts tense back one step'],
    ['Present simple: She goes to school every day.', 'Past passive: The papers were corrected.', 'Reported speech shifts tense back one step'],
    'អានប្រយោគទាំងមូល ដើម្បីរកពាក្យបញ្ជាក់ពេលវេលា (every day, yesterday, now)។',
    'Read the whole sentence to spot time markers (every day, yesterday, now).'),
  L('eng-reading', 'english', 'Reading & writing', 'Reading & writing', 'ការអាន និងការសរសេរ', 'Reading and writing', 35,
    'ការយល់អត្ថបទ វាក្យសព្ទ និងការសរសេរកថាខណ្ឌ។',
    'Reading comprehension, vocabulary and paragraph writing.',
    ['រកគំនិតមេក្នុងប្រយោគដំបូង/ចុងក្រោយ', 'ប្រើប្រយោគប្រធានបទ (topic sentence)', 'រៀនវាក្យសព្ទតាមបរិបទ'],
    ['Find the main idea in the first/last sentence', 'Use a clear topic sentence', 'Learn vocabulary in context'],
    'អានសំណួរជាមុន រួចអានអត្ថបទដើម្បីរកចម្លើយ។',
    'Read the questions first, then scan the passage for answers.')
];

export const LESSONS_BY_ID = Object.fromEntries(LESSONS.map((l) => [l.id, l]));
export const lessonsForSubject = (subject) => LESSONS.filter((l) => l.subject === subject);

/* -------------------------------- formulas -------------------------------- */

const V = (sym, km, en, unit = '') => ({ sym, km, en, unit });
const E = (tier, qKm, qEn, sKm, sEn, aKm, aEn, tex = '') => ({
  tier,
  q: { km: qKm, en: qEn },
  steps: (Array.isArray(sKm) ? sKm : [sKm]).map((k, i) => ({ km: k, en: (Array.isArray(sEn) ? sEn : [sEn])[i] || '' })),
  answer: { km: aKm, en: aEn, tex }
});
const F = (id, subject, lessonId, titleKm, titleEn, tex, noteKm, noteEn, vars, examples) => ({
  id, subject, lessonId, title: { km: titleKm, en: titleEn }, tex, note: { km: noteKm, en: noteEn }, vars, examples
});

export const FORMULAS = [
  // ---- Math (22) ----
  F('m-quadratic', 'math', 'math-functions', 'រូបមន្តដឺក្រេទី២', 'Quadratic formula', 'x = \\frac{-b \\pm \\sqrt{b^{2} - 4ac}}{2a}',
    'រកឫសនៃ ax² + bx + c = 0។', 'Solves ax² + bx + c = 0.',
    [V('a,b,c', 'មេគុណ', 'Coefficients'), V('x', 'ឫស', 'Roots')],
    [
      E(1, 'ដោះស្រាយ x² − 5x + 6 = 0', 'Solve x² − 5x + 6 = 0', 'Δ = 25 − 24 = 1; x = (5 ± 1)/2', 'Δ = 25 − 24 = 1; x = (5 ± 1)/2', 'x = 2 ឬ x = 3', 'x = 2 or x = 3', 'x = 2,\\ 3'),
      E(2, 'ដោះស្រាយ 2x² − 3x − 2 = 0', 'Solve 2x² − 3x − 2 = 0', 'Δ = 9 + 16 = 25; x = (3 ± 5)/4', 'Δ = 9 + 16 = 25; x = (3 ± 5)/4', 'x = 2 ឬ x = −0.5', 'x = 2 or x = −0.5', 'x = 2,\\ -\\tfrac{1}{2}'),
      E(3, 'ដោះស្រាយ x² − 2x + 5 = 0', 'Solve x² − 2x + 5 = 0', 'Δ = 4 − 20 = −16 → √Δ = 4i', 'Δ = 4 − 20 = −16 → √Δ = 4i', 'x = 1 ± 2i', 'x = 1 ± 2i', 'x = 1 \\pm 2i')
    ]),
  F('m-discriminant', 'math', 'math-functions', 'ឌីស្គ្រីមីណង់', 'Discriminant', '\\Delta = b^{2} - 4ac',
    'កំណត់ចំនួនឫសពិតនៃសមីការដឺក្រេទី២។', 'Determines the number of real roots.',
    [V('Δ', 'ឌីស្គ្រីមីណង់', 'Discriminant'), V('a,b,c', 'មេគុណ', 'Coefficients')],
    [
      E(1, 'គណនា Δ សម្រាប់ x² + 4x + 3 = 0', 'Find Δ for x² + 4x + 3 = 0', 'Δ = 4² − 4(1)(3) = 4', 'Δ = 4² − 4(1)(3) = 4', 'Δ = 4 > 0 → ឫសពិត ២', 'Δ = 4 > 0 → two real roots', '\\Delta = 4'),
      E(2, 'គណនា Δ សម្រាប់ 3x² − 2x + 1 = 0', 'Find Δ for 3x² − 2x + 1 = 0', 'Δ = 4 − 12 = −8', 'Δ = 4 − 12 = −8', 'Δ = −8 < 0 → គ្មានឫសពិត', 'Δ = −8 < 0 → no real roots', '\\Delta = -8'),
      E(3, 'គណនា Δ សម្រាប់ 2x² − 8x + 8 = 0', 'Find Δ for 2x² − 8x + 8 = 0', 'Δ = 64 − 64 = 0', 'Δ = 64 − 64 = 0', 'Δ = 0 → ឫសពិតមួយ x = 2', 'Δ = 0 → one real root x = 2', '\\Delta = 0')
    ]),
  F('m-vieta', 'math', 'math-functions', 'រូបមន្តវៀត', "Vieta's formulas", 'x_1 + x_2 = -\\frac{b}{a},\\quad x_1 x_2 = \\frac{c}{a}',
    'ទំនាក់ទំនងរវាងឫស និងមេគុណ។', 'Relates roots to coefficients.',
    [V('x₁,x₂', 'ឫស', 'Roots'), V('a,b,c', 'មេគុណ', 'Coefficients')],
    [
      E(1, 'រកផលបូក និងផលគុណឫស x² − 7x + 10 = 0', 'Find sum and product of roots of x² − 7x + 10 = 0', 'x₁+x₂ = 7; x₁x₂ = 10', 'x₁+x₂ = 7; x₁x₂ = 10', 'ផលបូក 7 ផលគុណ 10', 'Sum 7, product 10', '7,\\ 10'),
      E(2, 'រកផលបូក និងផលគុណឫស 2x² − 6x + 4 = 0', 'Find sum and product of roots of 2x² − 6x + 4 = 0', 'x₁+x₂ = 6/2 = 3; x₁x₂ = 4/2 = 2', 'x₁+x₂ = 6/2 = 3; x₁x₂ = 4/2 = 2', 'ផលបូក 3 ផលគុណ 2', 'Sum 3, product 2', '3,\\ 2'),
      E(3, 'រកផលបូក និងផលគុណឫស x² + 3x − 4 = 0', 'Find sum and product of roots of x² + 3x − 4 = 0', 'x₁+x₂ = −3; x₁x₂ = −4', 'x₁+x₂ = −3; x₁x₂ = −4', 'ផលបូក −3 ផលគុណ −4', 'Sum −3, product −4', '-3,\\ -4')
    ]),
  F('m-deriv-def', 'math', 'math-derivatives', 'និយមន័យដេរីវេ', 'Derivative definition', "f'(x) = \\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h}",
    'ដេរីវេជាលីមីតនៃអត្រាប្រែប្រួល។', 'The derivative as a limit of the rate of change.',
    [V('f′', 'ដេរីវេ', 'Derivative'), V('h', 'ការកើនតូច', 'Small increment')],
    [
      E(1, 'រកដេរីវេនៃ f(x) = x² តាមនិយមន័យ', 'Find the derivative of f(x) = x² from the definition', '[(x+h)² − x²]/h = 2x + h → 2x', '[(x+h)² − x²]/h = 2x + h → 2x', "f′(x) = 2x; f′(3) = 6", "f′(x) = 2x; f′(3) = 6", 'f\'(x) = 2x'),
      E(2, 'រកដេរីវេនៃ f(x) = 3x', 'Find the derivative of f(x) = 3x', '[3(x+h) − 3x]/h = 3', '[3(x+h) − 3x]/h = 3', "f′(x) = 3", "f′(x) = 3", "f'(x) = 3"),
      E(3, 'រកដេរីវេនៃ f(x) = x² + 2x', 'Find the derivative of f(x) = x² + 2x', '[(x+h)² + 2(x+h) − (x²+2x)]/h = 2x + 2 + h', '[(x+h)² + 2(x+h) − (x²+2x)]/h = 2x + 2 + h', "f′(x) = 2x + 2", "f′(x) = 2x + 2", "f'(x) = 2x + 2")
    ]),
  F('m-power-rule', 'math', 'math-derivatives', 'ច្បាប់ដេរីវេ xⁿ', 'Power rule', "\\frac{d}{dx}x^{n} = nx^{n-1}",
    'ដេរីវេនៃអនុគមន៍ថាមពល។', 'Derivative of a power function.',
    [V('n', 'ស្វ័យគុណ', 'Exponent'), V('x', 'អថេរ', 'Variable')],
    [
      E(1, 'គណនា d/dx (x⁵)', 'Find d/dx (x⁵)', 'n = 5 → 5x⁴', 'n = 5 → 5x⁴', '5x⁴', '5x⁴', '5x^{4}'),
      E(2, 'គណនា d/dx (3x⁴)', 'Find d/dx (3x⁴)', '3 · 4x³', '3 · 4x³', '12x³', '12x³', '12x^{3}'),
      E(3, 'គណនា d/dx (2x³ − 4x + 1)', 'Find d/dx (2x³ − 4x + 1)', '6x² − 4 + 0', '6x² − 4 + 0', '6x² − 4', '6x² − 4', '6x^{2} - 4')
    ]),
  F('m-product-rule', 'math', 'math-derivatives', 'ច្បាប់ផលគុណ', 'Product rule', "(uv)' = u'v + uv'",
    'ដេរីវេនៃផលគុណអនុគមន៍ពីរ។', 'Derivative of a product of two functions.',
    [V('u,v', 'អនុគមន៍', 'Functions')],
    [
      E(1, 'គណនា d/dx [x²(x+1)]', 'Find d/dx [x²(x+1)]', '2x(x+1) + x²·1', '2x(x+1) + x²·1', '3x² + 2x', '3x² + 2x', '3x^{2} + 2x'),
      E(2, 'គណនា d/dx (x sin x)', 'Find d/dx (x sin x)', '1·sin x + x·cos x', '1·sin x + x·cos x', 'sin x + x cos x', 'sin x + x cos x', '\\sin x + x\\cos x'),
      E(3, 'គណនា d/dx [(x+1)(x²+2)]', 'Find d/dx [(x+1)(x²+2)]', '1·(x²+2) + (x+1)(2x)', '1·(x²+2) + (x+1)(2x)', '3x² + 2x + 2', '3x² + 2x + 2', '3x^{2} + 2x + 2')
    ]),
  F('m-chain-rule', 'math', 'math-derivatives', 'ច្បាប់ច្រវាក់', 'Chain rule', '\\frac{dy}{dx} = \\frac{dy}{du} \\cdot \\frac{du}{dx}',
    'ដេរីវេនៃអនុគមន៍សមាស។', 'Derivative of a composite function.',
    [V('u', 'អនុគមន៍ខាងក្នុង', 'Inner function'), V('y', 'អនុគមន៍ខាងក្រៅ', 'Outer function')],
    [
      E(1, 'គណនា d/dx (2x+1)³', 'Find d/dx (2x+1)³', '3(2x+1)² · 2', '3(2x+1)² · 2', '6(2x+1)²', '6(2x+1)²', '6(2x+1)^{2}'),
      E(2, 'គណនា d/dx sin(3x)', 'Find d/dx sin(3x)', 'cos(3x) · 3', 'cos(3x) · 3', '3cos(3x)', '3cos(3x)', '3\\cos(3x)'),
      E(3, 'គណនា d/dx e^(x²)', 'Find d/dx e^(x²)', 'e^(x²) · 2x', 'e^(x²) · 2x', '2x e^(x²)', '2x e^(x²)', '2xe^{x^{2}}')
    ]),
  F('m-int-power', 'math', 'math-integrals', 'អាំងតេក្រាល xⁿ', 'Integral of a power', '\\int x^{n} dx = \\frac{x^{n+1}}{n+1} + C',
    'អាំងតេក្រាលមិនកំណត់នៃអនុគមន៍ថាមពល។', 'Indefinite integral of a power function.',
    [V('n', 'ស្វ័យគុណ', 'Exponent'), V('C', 'ថេរ', 'Constant')],
    [
      E(1, 'គណនា ∫x³ dx', 'Find ∫x³ dx', 'x⁴/4 + C', 'x⁴/4 + C', 'x⁴/4 + C', 'x⁴/4 + C', '\\frac{x^{4}}{4} + C'),
      E(2, 'គណនា ∫(2x + 1) dx', 'Find ∫(2x + 1) dx', '2·x²/2 + x + C', '2·x²/2 + x + C', 'x² + x + C', 'x² + x + C', 'x^{2} + x + C'),
      E(3, 'គណនា ∫(3x² − 2x) dx', 'Find ∫(3x² − 2x) dx', '3·x³/3 − 2·x²/2 + C', '3·x³/3 − 2·x²/2 + C', 'x³ − x² + C', 'x³ − x² + C', 'x^{3} - x^{2} + C')
    ]),
  F('m-def-integral', 'math', 'math-integrals', 'អាំងតេក្រាលកំណត់', 'Definite integral', '\\int_{a}^{b} f(x) dx = F(b) - F(a)',
    'គណនាផ្ទៃក្រឡា និងបម្រែបម្រួលសរុប។', 'Computes area and total change.',
    [V('F', 'អង្គបដិវត្តន៍', 'Antiderivative'), V('a,b', 'ដែនកំណត់', 'Limits')],
    [
      E(1, 'គណនា ∫₀¹ x² dx', 'Evaluate ∫₀¹ x² dx', 'x³/3 ពី 0 ដល់ 1', 'x³/3 from 0 to 1', '1/3', '1/3', '\\frac{1}{3}'),
      E(2, 'គណនា ∫₀² 2x dx', 'Evaluate ∫₀² 2x dx', 'x² ពី 0 ដល់ 2 = 4 − 0', 'x² from 0 to 2 = 4 − 0', '4', '4', '4'),
      E(3, 'គណនា ∫₁² (1/x) dx', 'Evaluate ∫₁² (1/x) dx', 'ln x ពី 1 ដល់ 2 = ln2 − ln1', 'ln x from 1 to 2 = ln2 − ln1', 'ln 2 ≈ 0.693', 'ln 2 ≈ 0.693', '\\ln 2 \\approx 0.693')
    ]),
  F('m-by-parts', 'math', 'math-integrals', 'អាំងតេក្រាលដោយផ្នែក', 'Integration by parts', '\\int u\\,dv = uv - \\int v\\,du',
    'សម្រាប់ផលគុណអនុគមន៍ពីរប្រភេទផ្សេងគ្នា។', 'For products of two different function types.',
    [V('u', 'ផ្នែកដេរីវេ', 'Part to differentiate'), V('dv', 'ផ្នែកអាំងតេក្រាល', 'Part to integrate')],
    [
      E(1, 'គណនា ∫x e^x dx', 'Find ∫x e^x dx', 'u = x, dv = e^x dx → x e^x − ∫e^x dx', 'u = x, dv = e^x dx → x e^x − ∫e^x dx', 'x e^x − e^x + C', 'x e^x − e^x + C', 'xe^{x} - e^{x} + C'),
      E(2, 'គណនា ∫x cos x dx', 'Find ∫x cos x dx', 'u = x, dv = cos x dx → x sin x − ∫sin x dx', 'u = x, dv = cos x dx → x sin x − ∫sin x dx', 'x sin x + cos x + C', 'x sin x + cos x + C', 'x\\sin x + \\cos x + C'),
      E(3, 'គណនា ∫ln x dx', 'Find ∫ln x dx', 'u = ln x, dv = dx → x ln x − ∫1 dx', 'u = ln x, dv = dx → x ln x − ∫1 dx', 'x ln x − x + C', 'x ln x − x + C', 'x\\ln x - x + C')
    ]),
  F('m-arith-nth', 'math', 'math-sequences', 'តួទី n នព្វន្ត', 'Arithmetic nth term', 'u_n = u_1 + (n-1)d',
    'រកតួទី n នៃសេក្វាន់នព្វន្ត។', 'Finds the nth term of an arithmetic sequence.',
    [V('u₁', 'តួដំបូង', 'First term'), V('d', 'ផលសងរួម', 'Common difference')],
    [
      E(1, 'u₁ = 3, d = 4 រក u₁₀', 'u₁ = 3, d = 4, find u₁₀', 'u₁₀ = 3 + 9·4', 'u₁₀ = 3 + 9·4', '39', '39', 'u_{10} = 39'),
      E(2, 'u₁ = 10, d = −2 រក u₈', 'u₁ = 10, d = −2, find u₈', 'u₈ = 10 + 7(−2)', 'u₈ = 10 + 7(−2)', '−4', '−4', 'u_{8} = -4'),
      E(3, 'u₅ = 20, u₈ = 32 រក u₁', 'u₅ = 20, u₈ = 32, find u₁', '3d = 12 → d = 4; u₁ = 20 − 4·4', '3d = 12 → d = 4; u₁ = 20 − 4·4', 'u₁ = 4', 'u₁ = 4', 'u_{1} = 4')
    ]),
  F('m-arith-sum', 'math', 'math-sequences', 'ផលបូកនព្វន្ត', 'Arithmetic sum', 'S_n = \\frac{n}{2}\\big(2u_1 + (n-1)d\\big)',
    'ផលបូក n តួដំបូងនៃសេក្វាន់នព្វន្ត។', 'Sum of the first n terms of an arithmetic sequence.',
    [V('Sₙ', 'ផលបូក', 'Sum'), V('n', 'ចំនួនតួ', 'Number of terms')],
    [
      E(1, 'u₁ = 3, d = 4, n = 10 រក S₁₀', 'u₁ = 3, d = 4, n = 10, find S₁₀', 'S₁₀ = 5(6 + 9·4)', 'S₁₀ = 5(6 + 9·4)', '210', '210', 'S_{10} = 210'),
      E(2, 'គណនា 1 + 2 + … + 100', 'Find 1 + 2 + … + 100', 'S = 100/2 (1 + 100)', 'S = 100/2 (1 + 100)', '5050', '5050', '5050'),
      E(3, 'u₁ = 5, d = 3, n = 12 រក S₁₂', 'u₁ = 5, d = 3, n = 12, find S₁₂', 'S₁₂ = 6(10 + 11·3)', 'S₁₂ = 6(10 + 11·3)', '258', '258', 'S_{12} = 258')
    ]),
  F('m-geo-nth', 'math', 'math-sequences', 'តួទី n ធរណីមាត្រ', 'Geometric nth term', 'u_n = u_1 r^{n-1}',
    'រកតួទី n នៃសេក្វាន់ធរណីមាត្រ។', 'Finds the nth term of a geometric sequence.',
    [V('r', 'ផលគុណរួម', 'Common ratio'), V('u₁', 'តួដំបូង', 'First term')],
    [
      E(1, 'u₁ = 2, r = 3 រក u₅', 'u₁ = 2, r = 3, find u₅', 'u₅ = 2·3⁴', 'u₅ = 2·3⁴', '162', '162', 'u_{5} = 162'),
      E(2, 'u₁ = 1, r = ½ រក u₆', 'u₁ = 1, r = ½, find u₆', 'u₆ = (½)⁵', 'u₆ = (½)⁵', '1/32', '1/32', '\\frac{1}{32}'),
      E(3, 'u₁ = 3, r = −2 រក u₄', 'u₁ = 3, r = −2, find u₄', 'u₄ = 3·(−2)³', 'u₄ = 3·(−2)³', '−24', '−24', 'u_{4} = -24')
    ]),
  F('m-geo-sum-inf', 'math', 'math-sequences', 'ផលបូកអនន្តធរណីមាត្រ', 'Infinite geometric sum', 'S = \\frac{u_1}{1-r},\\ |r| < 1',
    'ផលបូកអនន្តនៃសេក្វាន់ធរណីមាត្រមាន |r| < 1។', 'Sum to infinity of a geometric series with |r| < 1.',
    [V('S', 'ផលបូក', 'Sum'), V('r', 'ផលគុណរួម', 'Ratio')],
    [
      E(1, 'u₁ = 4, r = ½ រក S', 'u₁ = 4, r = ½, find S', 'S = 4/(1 − ½)', 'S = 4/(1 − ½)', '8', '8', 'S = 8'),
      E(2, 'u₁ = 9, r = ⅓ រក S', 'u₁ = 9, r = ⅓, find S', 'S = 9/(1 − ⅓)', 'S = 9/(1 − ⅓)', '13.5', '13.5', 'S = \\frac{27}{2}'),
      E(3, 'សរសេរ 0.777… ជាប្រភាគ', 'Write 0.777… as a fraction', 'u₁ = 0.7, r = 0.1 → S = 0.7/0.9', 'u₁ = 0.7, r = 0.1 → S = 0.7/0.9', '7/9', '7/9', '\\frac{7}{9}')
    ]),
  F('m-exp-deriv', 'math', 'math-exp-log', 'ដេរីវេនៃ eˣ', 'Derivative of eˣ', "(e^{x})' = e^{x}",
    'អនុគមន៍អិចស្ប៉ូណង់ស្យែលគឺជាដេរីវេខ្លួនឯង។', 'The exponential function is its own derivative.',
    [V('e', 'គោលធម្មជាតិ', 'Euler’s number')],
    [
      E(1, 'គណនា d/dx e^(3x)', 'Find d/dx e^(3x)', '3e^(3x)', '3e^(3x)', '3e^(3x)', '3e^(3x)', '3e^{3x}'),
      E(2, 'គណនា d/dx e^(−x)', 'Find d/dx e^(−x)', '−e^(−x)', '−e^(−x)', '−e^(−x)', '−e^(−x)', '-e^{-x}'),
      E(3, 'គណនា d/dx (eˣ + x)', 'Find d/dx (eˣ + x)', 'eˣ + 1', 'eˣ + 1', 'eˣ + 1', 'eˣ + 1', 'e^{x} + 1')
    ]),
  F('m-ln-deriv', 'math', 'math-exp-log', 'ដេរីវេនៃ ln x', 'Derivative of ln x', "(\\ln x)' = \\frac{1}{x}",
    'ដេរីវេនៃលោការីតធម្មជាតិ។', 'Derivative of the natural logarithm.',
    [V('x', 'អថេរ', 'Variable')],
    [
      E(1, 'គណនា d/dx ln(2x)', 'Find d/dx ln(2x)', 'u = 2x → u′/u = 2/(2x)', 'u = 2x → u′/u = 2/(2x)', '1/x', '1/x', '\\frac{1}{x}'),
      E(2, 'គណនា d/dx ln(x² + 1)', 'Find d/dx ln(x² + 1)', '2x/(x² + 1)', '2x/(x² + 1)', '2x/(x² + 1)', '2x/(x² + 1)', '\\frac{2x}{x^{2}+1}'),
      E(3, 'គណនា d/dx (x ln x)', 'Find d/dx (x ln x)', 'ln x + x·(1/x)', 'ln x + x·(1/x)', 'ln x + 1', 'ln x + 1', '\\ln x + 1')
    ]),
  F('m-log-laws', 'math', 'math-exp-log', 'ច្បាប់លោការីត', 'Logarithm laws', '\\log_a(xy) = \\log_a x + \\log_a y',
    'បំប្លែងផលគុណ ផលចែក និងស្វ័យគុណជាផលបូក/ផលសង។', 'Turns products, quotients and powers into sums and differences.',
    [V('a', 'គោល', 'Base'), V('x,y', 'អាគុយម៉ង់', 'Arguments')],
    [
      E(1, 'គណនា log 2 + log 5', 'Evaluate log 2 + log 5', 'log(2·5) = log 10', 'log(2·5) = log 10', '1', '1', '1'),
      E(2, 'គណនា log₂ 8 + log₂ 4', 'Evaluate log₂ 8 + log₂ 4', '3 + 2', '3 + 2', '5', '5', '5'),
      E(3, 'គណនា log 100', 'Evaluate log 100', 'log 10² = 2 log 10', 'log 10² = 2 log 10', '2', '2', '2')
    ]),
  F('m-sin-deriv', 'math', 'math-trig', 'ដេរីវេត្រីកោណមាត្រ', 'Derivatives of sine and cosine', "(\\sin x)' = \\cos x,\\quad (\\cos x)' = -\\sin x",
    'ដេរីវេនៃអនុគមន៍ស៊ីនុស និងកូស៊ីនុស។', 'Derivatives of sine and cosine.',
    [V('x', 'មុំគិតជារ៉ាដ្យង់', 'Angle in radians')],
    [
      E(1, 'គណនា d/dx sin(2x)', 'Find d/dx sin(2x)', 'cos(2x)·2', 'cos(2x)·2', '2cos(2x)', '2cos(2x)', '2\\cos(2x)'),
      E(2, 'គណនា d/dx cos x', 'Find d/dx cos x', '−sin x', '−sin x', '−sin x', '−sin x', '-\\sin x'),
      E(3, 'គណនា d/dx sin²x', 'Find d/dx sin²x', '2 sin x cos x', '2 sin x cos x', 'sin 2x', 'sin 2x', '\\sin 2x')
    ]),
  F('m-pythag', 'math', 'math-trig', 'សមាសភាពភីតាក័រ', 'Pythagorean identity', '\\sin^{2} x + \\cos^{2} x = 1',
    'សមាសភាពមូលដ្ឋាននៃត្រីកោណមាត្រ។', 'Fundamental trigonometric identity.',
    [V('sin x', 'ស៊ីនុស', 'Sine'), V('cos x', 'កូស៊ីនុស', 'Cosine')],
    [
      E(1, 'sin x = 3/5 មុំស្រួច រក cos x', 'sin x = 3/5, acute angle, find cos x', 'cos²x = 1 − 9/25 = 16/25', 'cos²x = 1 − 9/25 = 16/25', 'cos x = 4/5', 'cos x = 4/5', '\\cos x = \\frac{4}{5}'),
      E(2, 'sin x = 0.6 រក tan x', 'sin x = 0.6, find tan x', 'cos x = 0.8; tan = 0.6/0.8', 'cos x = 0.8; tan = 0.6/0.8', 'tan x = 0.75', 'tan x = 0.75', '\\tan x = \\frac{3}{4}'),
      E(3, 'សម្រួល (1 − cos²x)/sin x', 'Simplify (1 − cos²x)/sin x', 'sin²x/sin x', 'sin²x/sin x', 'sin x', 'sin x', '\\sin x')
    ]),
  F('m-sine-rule', 'math', 'math-trig', 'ច្បាប់ស៊ីនុស', 'Sine rule', '\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C} = 2R',
    'ទាក់ទងជ្រុង និងមុំផ្ទុយក្នុងត្រីកោណ។', 'Relates sides and opposite angles in a triangle.',
    [V('a,b,c', 'ជ្រុង', 'Sides'), V('A,B,C', 'មុំផ្ទុយ', 'Opposite angles'), V('R', 'កាំរង្វង់ចារឹក', 'Circumradius')],
    [
      E(1, 'A = 30°, B = 45°, a = 10 រក b', 'A = 30°, B = 45°, a = 10, find b', 'b = 10 sin45°/sin30°', 'b = 10 sin45°/sin30°', 'b ≈ 14.14', 'b ≈ 14.14', 'b \\approx 14.14'),
      E(2, 'B = 60°, b = 12, A = 30° រក a', 'B = 60°, b = 12, A = 30°, find a', 'a = 12 sin30°/sin60°', 'a = 12 sin30°/sin60°', 'a ≈ 6.93', 'a ≈ 6.93', 'a \\approx 6.93'),
      E(3, 'R = 5, A = 30° រក a', 'R = 5, A = 30°, find a', 'a = 2R sin A = 10·0.5', 'a = 2R sin A = 10·0.5', 'a = 5', 'a = 5', 'a = 5')
    ]),
  F('m-binomial', 'math', 'math-probability', 'ប្រូបាបទ្វេធា', 'Binomial probability', 'P(X=k) = \\binom{n}{k} p^{k}(1-p)^{n-k}',
    'ប្រូបាបជោគជ័យ k ដងក្នុងការសាកល្បង n ដងឯករាជ្យ។', 'Probability of k successes in n independent trials.',
    [V('n', 'ចំនួនសាកល្បង', 'Trials'), V('p', 'ប្រូបាបជោគជ័យ', 'Success probability')],
    [
      E(1, 'n = 5, k = 2, p = 0.5 រក P', 'n = 5, k = 2, p = 0.5, find P', 'C(5,2)(0.5)²(0.5)³ = 10/32', 'C(5,2)(0.5)²(0.5)³ = 10/32', '0.3125', '0.3125', '0.3125'),
      E(2, 'n = 4, k = 3, p = 0.8 រក P', 'n = 4, k = 3, p = 0.8, find P', '4(0.8)³(0.2)', '4(0.8)³(0.2)', '0.4096', '0.4096', '0.4096'),
      E(3, 'n = 10, k = 10, p = 0.9 រក P', 'n = 10, k = 10, p = 0.9, find P', '(0.9)¹⁰', '(0.9)¹⁰', '≈ 0.3487', '≈ 0.3487', '\\approx 0.3487')
    ]),
  F('m-complex-mod', 'math', 'math-complex', 'ម៉ូឌុលចំនួនកុំផ្លិច', 'Modulus of a complex number', '|a+bi| = \\sqrt{a^{2} + b^{2}}',
    'ចម្ងាយពីឫសដើមទៅចំណុច (a, b)។', 'Distance from the origin to the point (a, b).',
    [V('a', 'ផ្នែកពិត', 'Real part'), V('b', 'ផ្នែកស្រមៃ', 'Imaginary part')],
    [
      E(1, 'រក |3 + 4i|', 'Find |3 + 4i|', '√(9 + 16)', '√(9 + 16)', '5', '5', '5'),
      E(2, 'រក |1 − √3 i|', 'Find |1 − √3 i|', '√(1 + 3)', '√(1 + 3)', '2', '2', '2'),
      E(3, 'រក |2 + 3i|', 'Find |2 + 3i|', '√(4 + 9)', '√(4 + 9)', '√13 ≈ 3.606', '√13 ≈ 3.606', '\\sqrt{13}')
    ]),

  // ---- Physics (17) ----
  F('p-v-u-at', 'physics', 'phy-kinematics', 'ល្បឿន-ពេលវេលា', 'Velocity–time relation', 'v = u + at',
    'ល្បឿនចុងក្រោយក្រោមសន្ទុះថេរ។', 'Final velocity under constant acceleration.',
    [V('u', 'ល្បឿនដើម', 'Initial velocity', 'm/s'), V('a', 'សន្ទុះ', 'Acceleration', 'm/s²'), V('t', 'ពេលវេលា', 'Time', 's')],
    [
      E(1, 'u = 5 m/s, a = 2 m/s², t = 3 s រក v', 'u = 5 m/s, a = 2 m/s², t = 3 s, find v', 'v = 5 + 2·3', 'v = 5 + 2·3', 'v = 11 m/s', 'v = 11 m/s', 'v = 11\\ \\mathrm{m/s}'),
      E(2, 'u = 20 m/s, a = −4 m/s², t = 5 s រក v', 'u = 20 m/s, a = −4 m/s², t = 5 s, find v', 'v = 20 − 4·5', 'v = 20 − 4·5', 'v = 0 m/s', 'v = 0 m/s', 'v = 0'),
      E(3, 'u = 0, a = 3 m/s², t = 4 s រក v', 'u = 0, a = 3 m/s², t = 4 s, find v', 'v = 0 + 3·4', 'v = 0 + 3·4', 'v = 12 m/s', 'v = 12 m/s', 'v = 12\\ \\mathrm{m/s}')
    ]),
  F('p-s-ut', 'physics', 'phy-kinematics', 'ចម្ងាយ-ពេលវេលា', 'Displacement–time relation', 's = ut + \\frac{1}{2}at^{2}',
    'ចម្ងាយធ្វើដំណើរក្រោមសន្ទុះថេរ។', 'Displacement under constant acceleration.',
    [V('s', 'ចម្ងាយ', 'Displacement', 'm'), V('u', 'ល្បឿនដើម', 'Initial velocity', 'm/s')],
    [
      E(1, 'u = 0, a = 2 m/s², t = 4 s រក s', 'u = 0, a = 2 m/s², t = 4 s, find s', 's = 0 + ½·2·16', 's = 0 + ½·2·16', 's = 16 m', 's = 16 m', 's = 16\\ \\mathrm{m}'),
      E(2, 'u = 10 m/s, a = −2 m/s², t = 3 s រក s', 'u = 10 m/s, a = −2 m/s², t = 3 s, find s', 's = 30 − ½·2·9', 's = 30 − ½·2·9', 's = 21 m', 's = 21 m', 's = 21\\ \\mathrm{m}'),
      E(3, 'u = 5 m/s, a = 2 m/s², t = 4 s រក s', 'u = 5 m/s, a = 2 m/s², t = 4 s, find s', 's = 20 + ½·2·16', 's = 20 + ½·2·16', 's = 36 m', 's = 36 m', 's = 36\\ \\mathrm{m}')
    ]),
  F('p-v2-u2', 'physics', 'phy-kinematics', 'ល្បឿន-ចម្ងាយ', 'Velocity–displacement relation', 'v^{2} = u^{2} + 2as',
    'ទាក់ទងល្បឿន និងចម្ងាយដោយគ្មានពេលវេលា។', 'Relates speed and displacement without time.',
    [V('v', 'ល្បឿនចុងក្រោយ', 'Final velocity', 'm/s'), V('s', 'ចម្ងាយ', 'Displacement', 'm')],
    [
      E(1, 'u = 0, a = 2 m/s², s = 9 m រក v', 'u = 0, a = 2 m/s², s = 9 m, find v', 'v² = 0 + 2·2·9 = 36', 'v² = 0 + 2·2·9 = 36', 'v = 6 m/s', 'v = 6 m/s', 'v = 6\\ \\mathrm{m/s}'),
      E(2, 'u = 10, a = −5, s = 10 រក v', 'u = 10, a = −5, s = 10, find v', 'v² = 100 − 100 = 0', 'v² = 100 − 100 = 0', 'v = 0 (ឈប់)', 'v = 0 (stops)', 'v = 0'),
      E(3, 'u = 4, a = 2, s = 10 រក v', 'u = 4, a = 2, s = 10, find v', 'v² = 16 + 40 = 56', 'v² = 16 + 40 = 56', 'v ≈ 7.48 m/s', 'v ≈ 7.48 m/s', 'v \\approx 7.48\\ \\mathrm{m/s}')
    ]),
  F('p-f-ma', 'physics', 'phy-newton', 'ច្បាប់ទី២ ញូតុន', "Newton's second law", 'F = ma',
    'កម្លាំងសុទ្ធស្មើម៉ាសគុណសន្ទុះ។', 'Net force equals mass times acceleration.',
    [V('F', 'កម្លាំង', 'Force', 'N'), V('m', 'ម៉ាស', 'Mass', 'kg'), V('a', 'សន្ទុះ', 'Acceleration', 'm/s²')],
    [
      E(1, 'm = 5 kg, a = 3 m/s² រក F', 'm = 5 kg, a = 3 m/s², find F', 'F = 5·3', 'F = 5·3', 'F = 15 N', 'F = 15 N', 'F = 15\\ \\mathrm{N}'),
      E(2, 'm = 0.2 kg, a = 10 m/s² រក F', 'm = 0.2 kg, a = 10 m/s², find F', 'F = 0.2·10', 'F = 0.2·10', 'F = 2 N', 'F = 2 N', 'F = 2\\ \\mathrm{N}'),
      E(3, 'F = 60 N, m = 12 kg រក a', 'F = 60 N, m = 12 kg, find a', 'a = F/m = 60/12', 'a = F/m = 60/12', 'a = 5 m/s²', 'a = 5 m/s²', 'a = 5\\ \\mathrm{m/s^{2}}')
    ]),
  F('p-work', 'physics', 'phy-work-energy', 'ការងារ', 'Work done by a force', 'W = Fs\\cos\\theta',
    'ការងារអាស្រ័យលើកម្លាំង ចម្ងាយ និងមុំ។', 'Work depends on force, displacement and angle.',
    [V('W', 'ការងារ', 'Work', 'J'), V('F', 'កម្លាំង', 'Force', 'N'), V('s', 'ចម្ងាយ', 'Displacement', 'm')],
    [
      E(1, 'F = 20 N, s = 5 m, θ = 0° រក W', 'F = 20 N, s = 5 m, θ = 0°, find W', 'W = 20·5·1', 'W = 20·5·1', 'W = 100 J', 'W = 100 J', 'W = 100\\ \\mathrm{J}'),
      E(2, 'F = 10 N, s = 4 m, θ = 60° រក W', 'F = 10 N, s = 4 m, θ = 60°, find W', 'W = 10·4·0.5', 'W = 10·4·0.5', 'W = 20 J', 'W = 20 J', 'W = 20\\ \\mathrm{J}'),
      E(3, 'F = 20 N, s = 5 m, θ = 90° រក W', 'F = 20 N, s = 5 m, θ = 90°, find W', 'cos 90° = 0', 'cos 90° = 0', 'W = 0 J', 'W = 0 J', 'W = 0')
    ]),
  F('p-ek', 'physics', 'phy-work-energy', 'ថាមពលសន្ទុះ', 'Kinetic energy', 'E_k = \\frac{1}{2}mv^{2}',
    'ថាមពលចលនារបស់វត្ថុ។', 'Energy of a moving object.',
    [V('E_k', 'ថាមពលសន្ទុះ', 'Kinetic energy', 'J'), V('m', 'ម៉ាស', 'Mass', 'kg'), V('v', 'ល្បឿន', 'Speed', 'm/s')],
    [
      E(1, 'm = 2 kg, v = 10 m/s រក E_k', 'm = 2 kg, v = 10 m/s, find E_k', '½·2·100', '½·2·100', 'E_k = 100 J', 'E_k = 100 J', 'E_k = 100\\ \\mathrm{J}'),
      E(2, 'm = 0.5 kg, v = 4 m/s រក E_k', 'm = 0.5 kg, v = 4 m/s, find E_k', '½·0.5·16', '½·0.5·16', 'E_k = 4 J', 'E_k = 4 J', 'E_k = 4\\ \\mathrm{J}'),
      E(3, 'm = 4 kg, E_k = 200 J រក v', 'm = 4 kg, E_k = 200 J, find v', 'v = √(2E_k/m) = √100', 'v = √(2E_k/m) = √100', 'v = 10 m/s', 'v = 10 m/s', 'v = 10\\ \\mathrm{m/s}')
    ]),
  F('p-ep', 'physics', 'phy-work-energy', 'ថាមពលសក្តានុពល', 'Gravitational potential energy', 'E_p = mgh',
    'ថាមពលដោយសារកម្ពស់។', 'Energy due to height.',
    [V('E_p', 'ថាមពលសក្តានុពល', 'Potential energy', 'J'), V('h', 'កម្ពស់', 'Height', 'm'), V('g', 'ទំនាញ', 'Gravity', 'm/s²')],
    [
      E(1, 'm = 2 kg, h = 5 m, g = 10 រក E_p', 'm = 2 kg, h = 5 m, g = 10, find E_p', 'E_p = 2·10·5', 'E_p = 2·10·5', 'E_p = 100 J', 'E_p = 100 J', 'E_p = 100\\ \\mathrm{J}'),
      E(2, 'm = 0.5 kg, h = 4 m, g = 9.8 រក E_p', 'm = 0.5 kg, h = 4 m, g = 9.8, find E_p', 'E_p = 0.5·9.8·4', 'E_p = 0.5·9.8·4', 'E_p = 19.6 J', 'E_p = 19.6 J', 'E_p = 19.6\\ \\mathrm{J}'),
      E(3, 'm = 3 kg, E_p = 90 J រក h (g = 10)', 'm = 3 kg, E_p = 90 J, find h (g = 10)', 'h = 90/(3·10)', 'h = 90/(3·10)', 'h = 3 m', 'h = 3 m', 'h = 3\\ \\mathrm{m}')
    ]),
  F('p-momentum', 'physics', 'phy-momentum', 'សន្ទុះ', 'Linear momentum', 'p = mv',
    'សន្ទុះជាផលគុណម៉ាស និងល្បឿន។', 'Momentum is mass times velocity.',
    [V('p', 'សន្ទុះ', 'Momentum', 'kg·m/s'), V('m', 'ម៉ាស', 'Mass', 'kg'), V('v', 'ល្បឿន', 'Velocity', 'm/s')],
    [
      E(1, 'm = 2 kg, v = 5 m/s រក p', 'm = 2 kg, v = 5 m/s, find p', 'p = 2·5', 'p = 2·5', 'p = 10 kg·m/s', 'p = 10 kg·m/s', 'p = 10\\ \\mathrm{kg\\cdot m/s}'),
      E(2, 'm = 0.5 kg, v = 20 m/s រក p', 'm = 0.5 kg, v = 20 m/s, find p', 'p = 0.5·20', 'p = 0.5·20', 'p = 10 kg·m/s', 'p = 10 kg·m/s', 'p = 10\\ \\mathrm{kg\\cdot m/s}'),
      E(3, 'p = 30 kg·m/s, m = 6 kg រក v', 'p = 30 kg·m/s, m = 6 kg, find v', 'v = p/m = 30/6', 'v = p/m = 30/6', 'v = 5 m/s', 'v = 5 m/s', 'v = 5\\ \\mathrm{m/s}')
    ]),
  F('p-gravity', 'physics', 'phy-gravitation', 'ទំនាញសកល', 'Universal gravitation', 'F = G\\frac{m_1 m_2}{r^{2}}',
    'កម្លាំងទំនាញរវាងម៉ាសពីរ។', 'Gravitational force between two masses.',
    [V('G', 'ថេរទំនាញ', 'Gravitational constant', '6.67×10⁻¹¹'), V('r', 'ចម្ងាយ', 'Distance', 'm')],
    [
      E(1, 'm₁ = m₂ = 1 kg, r = 1 m រក F', 'm₁ = m₂ = 1 kg, r = 1 m, find F', 'F = 6.67×10⁻¹¹ · 1/1', 'F = 6.67×10⁻¹¹ · 1/1', '6.67×10⁻¹¹ N', '6.67×10⁻¹¹ N', '6.67\\times10^{-11}\\ \\mathrm{N}'),
      E(2, 'M = 6×10²⁴ kg, m = 1 kg, r = 6.4×10⁶ m រក F', 'M = 6×10²⁴ kg, m = 1 kg, r = 6.4×10⁶ m, find F', 'F = 6.67×10⁻¹¹·6×10²⁴/(6.4×10⁶)²', 'F = 6.67×10⁻¹¹·6×10²⁴/(6.4×10⁶)²', 'F ≈ 9.77 N', 'F ≈ 9.77 N', 'F \\approx 9.77\\ \\mathrm{N}'),
      E(3, 'm₁ = m₂ = 2 kg, r = 2 m រក F', 'm₁ = m₂ = 2 kg, r = 2 m, find F', 'F = 6.67×10⁻¹¹·4/4', 'F = 6.67×10⁻¹¹·4/4', '6.67×10⁻¹¹ N', '6.67×10⁻¹¹ N', '6.67\\times10^{-11}\\ \\mathrm{N}')
    ]),
  F('p-pendulum', 'physics', 'phy-waves', 'កាលវដ្តប៉េនឌូល', 'Period of a simple pendulum', 'T = 2\\pi\\sqrt{\\frac{L}{g}}',
    'កាលវដ្តអាស្រ័យលើប្រវែង និងទំនាញ។', 'Period depends on length and gravity.',
    [V('T', 'កាលវដ្ត', 'Period', 's'), V('L', 'ប្រវែង', 'Length', 'm'), V('g', 'ទំនាញ', 'Gravity', 'm/s²')],
    [
      E(1, 'L = 1 m, g = 9.8 m/s² រក T', 'L = 1 m, g = 9.8 m/s², find T', 'T = 2π√(1/9.8)', 'T = 2π√(1/9.8)', 'T ≈ 2.01 s', 'T ≈ 2.01 s', 'T \\approx 2.01\\ \\mathrm{s}'),
      E(2, 'L = 0.25 m, g = 10 m/s² រក T', 'L = 0.25 m, g = 10 m/s², find T', 'T = 2π√(0.025)', 'T = 2π√(0.025)', 'T ≈ 0.99 s', 'T ≈ 0.99 s', 'T \\approx 0.99\\ \\mathrm{s}'),
      E(3, 'L = 4 m, g = π² m/s² រក T', 'L = 4 m, g = π² m/s², find T', 'T = 2π√(4/π²)', 'T = 2π√(4/π²)', 'T ≈ 4 s', 'T ≈ 4 s', 'T \\approx 4\\ \\mathrm{s}')
    ]),
  F('p-wave', 'physics', 'phy-waves', 'សមីការរលក', 'Wave equation', 'v = f\\lambda',
    'ល្បឿនរលកស្មើប្រេកង់គុណប្រវែងរលក។', 'Wave speed equals frequency times wavelength.',
    [V('v', 'ល្បឿនរលក', 'Wave speed', 'm/s'), V('f', 'ប្រេកង់', 'Frequency', 'Hz'), V('λ', 'ប្រវែងរលក', 'Wavelength', 'm')],
    [
      E(1, 'f = 50 Hz, λ = 2 m រក v', 'f = 50 Hz, λ = 2 m, find v', 'v = 50·2', 'v = 50·2', 'v = 100 m/s', 'v = 100 m/s', 'v = 100\\ \\mathrm{m/s}'),
      E(2, 'v = 340 m/s, f = 170 Hz រក λ', 'v = 340 m/s, f = 170 Hz, find λ', 'λ = 340/170', 'λ = 340/170', 'λ = 2 m', 'λ = 2 m', '\\lambda = 2\\ \\mathrm{m}'),
      E(3, 'λ = 0.5 m, v = 300 m/s រក f', 'λ = 0.5 m, v = 300 m/s, find f', 'f = 300/0.5', 'f = 300/0.5', 'f = 600 Hz', 'f = 600 Hz', 'f = 600\\ \\mathrm{Hz}')
    ]),
  F('p-ohm', 'physics', 'phy-circuits', 'ច្បាប់អូម', "Ohm's law", 'U = RI',
    'វ៉ុលស្មើចរន្តគុណនឹងរេស៊ីស្តង់។', 'Voltage equals current times resistance.',
    [V('U', 'វ៉ុល', 'Voltage', 'V'), V('R', 'រេស៊ីស្តង់', 'Resistance', 'Ω'), V('I', 'ចរន្ត', 'Current', 'A')],
    [
      E(1, 'I = 2 A, R = 5 Ω រក U', 'I = 2 A, R = 5 Ω, find U', 'U = 2·5', 'U = 2·5', 'U = 10 V', 'U = 10 V', 'U = 10\\ \\mathrm{V}'),
      E(2, 'U = 12 V, R = 4 Ω រក I', 'U = 12 V, R = 4 Ω, find I', 'I = 12/4', 'I = 12/4', 'I = 3 A', 'I = 3 A', 'I = 3\\ \\mathrm{A}'),
      E(3, 'U = 9 V, I = 0.3 A រក R', 'U = 9 V, I = 0.3 A, find R', 'R = 9/0.3', 'R = 9/0.3', 'R = 30 Ω', 'R = 30 Ω', 'R = 30\\ \\Omega')
    ]),
  F('p-power', 'physics', 'phy-circuits', 'ថាមពលអគ្គិសនី', 'Electric power', 'P = UI',
    'ថាមពលអគ្គិសនីស្មើវ៉ុលគុណនឹងចរន្ត។', 'Electric power equals voltage times current.',
    [V('P', 'ថាមពល', 'Power', 'W'), V('U', 'វ៉ុល', 'Voltage', 'V'), V('I', 'ចរន្ត', 'Current', 'A')],
    [
      E(1, 'U = 220 V, I = 0.5 A រក P', 'U = 220 V, I = 0.5 A, find P', 'P = 220·0.5', 'P = 220·0.5', 'P = 110 W', 'P = 110 W', 'P = 110\\ \\mathrm{W}'),
      E(2, 'P = 60 W, U = 12 V រក I', 'P = 60 W, U = 12 V, find I', 'I = 60/12', 'I = 60/12', 'I = 5 A', 'I = 5 A', 'I = 5\\ \\mathrm{A}'),
      E(3, 'P = 1000 W, U = 220 V រក I', 'P = 1000 W, U = 220 V, find I', 'I = 1000/220', 'I = 1000/220', 'I ≈ 4.55 A', 'I ≈ 4.55 A', 'I \\approx 4.55\\ \\mathrm{A}')
    ]),
  F('p-parallel', 'physics', 'phy-circuits', 'រេស៊ីស្តង់ប៉ារ៉ាឡែល', 'Parallel resistance', '\\frac{1}{R} = \\frac{1}{R_1} + \\frac{1}{R_2}',
    'រេស៊ីស្តង់សរុបក្នុងការភ្ជាប់ប៉ារ៉ាឡែល។', 'Total resistance in parallel.',
    [V('R', 'រេស៊ីស្តង់សរុប', 'Total resistance', 'Ω'), V('R₁,R₂', 'រេស៊ីស្តង់', 'Resistors', 'Ω')],
    [
      E(1, 'R₁ = R₂ = 6 Ω រក R', 'R₁ = R₂ = 6 Ω, find R', '1/R = 1/6 + 1/6 = 1/3', '1/R = 1/6 + 1/6 = 1/3', 'R = 3 Ω', 'R = 3 Ω', 'R = 3\\ \\Omega'),
      E(2, 'R₁ = 3 Ω, R₂ = 6 Ω រក R', 'R₁ = 3 Ω, R₂ = 6 Ω, find R', '1/R = 1/3 + 1/6 = 1/2', '1/R = 1/3 + 1/6 = 1/2', 'R = 2 Ω', 'R = 2 Ω', 'R = 2\\ \\Omega'),
      E(3, 'R₁ = 2, R₂ = 4, R₃ = 4 Ω រក R', 'R₁ = 2, R₂ = 4, R₃ = 4 Ω, find R', '1/R = 0.5 + 0.25 + 0.25 = 1', '1/R = 0.5 + 0.25 + 0.25 = 1', 'R = 1 Ω', 'R = 1 Ω', 'R = 1\\ \\Omega')
    ]),
  F('p-coulomb', 'physics', 'phy-electrostatics', 'ច្បាប់គូឡុង', "Coulomb's law", 'F = k\\frac{q_1 q_2}{r^{2}}',
    'កម្លាំងអគ្គិសនីរវាងបន្ទុកពីរ។', 'Electric force between two charges.',
    [V('k', 'ថេរគូឡុង', 'Coulomb constant', '9×10⁹'), V('q', 'បន្ទុក', 'Charge', 'C'), V('r', 'ចម្ងាយ', 'Distance', 'm')],
    [
      E(1, 'q₁ = q₂ = 1×10⁻⁶ C, r = 0.1 m រក F', 'q₁ = q₂ = 1×10⁻⁶ C, r = 0.1 m, find F', 'F = 9×10⁹·10⁻¹²/0.01', 'F = 9×10⁹·10⁻¹²/0.01', 'F = 0.9 N', 'F = 0.9 N', 'F = 0.9\\ \\mathrm{N}'),
      E(2, 'q₁ = 2×10⁻⁶, q₂ = 3×10⁻⁶ C, r = 0.3 m រក F', 'q₁ = 2×10⁻⁶, q₂ = 3×10⁻⁶ C, r = 0.3 m, find F', 'F = 9×10⁹·6×10⁻¹²/0.09', 'F = 9×10⁹·6×10⁻¹²/0.09', 'F = 0.6 N', 'F = 0.6 N', 'F = 0.6\\ \\mathrm{N}'),
      E(3, 'q₁ = q₂ = 1×10⁻⁵ C, r = 2 m រក F', 'q₁ = q₂ = 1×10⁻⁵ C, r = 2 m, find F', 'F = 9×10⁹·10⁻¹⁰/4', 'F = 9×10⁹·10⁻¹⁰/4', 'F = 0.225 N', 'F = 0.225 N', 'F = 0.225\\ \\mathrm{N}')
    ]),
  F('p-faraday', 'physics', 'phy-magnetism', 'ច្បាប់ហ្វារ៉ាដេ', "Faraday's law", '\\varepsilon = -N\\frac{\\Delta \\Phi}{\\Delta t}',
    'កម្លាំងអេឡិចត្រូម៉ូទ័រអាំងឌុចក្នុងរង្វង់ខ្សែ។', 'Induced emf in a coil.',
    [V('ε', 'កម្លាំងអាំងឌុច', 'Induced emf', 'V'), V('N', 'ចំនួនរង្វង់', 'Turns'), V('Φ', 'ហ្វ្លាក់ម៉ាញេទិច', 'Magnetic flux', 'Wb')],
    [
      E(1, 'N = 100, ΔΦ = 0.02 Wb, Δt = 0.1 s រក ε', 'N = 100, ΔΦ = 0.02 Wb, Δt = 0.1 s, find ε', 'ε = 100·0.02/0.1', 'ε = 100·0.02/0.1', 'ε = 20 V', 'ε = 20 V', '\\varepsilon = 20\\ \\mathrm{V}'),
      E(2, 'N = 50, ΔΦ = 0.5 Wb, Δt = 0.5 s រក ε', 'N = 50, ΔΦ = 0.5 Wb, Δt = 0.5 s, find ε', 'ε = 50·0.5/0.5', 'ε = 50·0.5/0.5', 'ε = 50 V', 'ε = 50 V', '\\varepsilon = 50\\ \\mathrm{V}'),
      E(3, 'N = 200, ΔΦ = 0.01 Wb, Δt = 0.4 s រក ε', 'N = 200, ΔΦ = 0.01 Wb, Δt = 0.4 s, find ε', 'ε = 200·0.01/0.4', 'ε = 200·0.01/0.4', 'ε = 5 V', 'ε = 5 V', '\\varepsilon = 5\\ \\mathrm{V}')
    ]),
  F('p-einstein', 'physics', 'phy-modern', 'សមីការអ៊ីនស្តែន', 'Mass–energy equivalence', 'E = mc^{2}',
    'ម៉ាស និងថាមពលសមមូលគ្នា។', 'Mass and energy are equivalent.',
    [V('E', 'ថាមពល', 'Energy', 'J'), V('m', 'ម៉ាស', 'Mass', 'kg'), V('c', 'ល្បឿនពន្លឺ', 'Speed of light', '3×10⁸ m/s')],
    [
      E(1, 'm = 1×10⁻³ kg រក E', 'm = 1×10⁻³ kg, find E', 'E = 10⁻³·(3×10⁸)²', 'E = 10⁻³·(3×10⁸)²', 'E = 9×10¹³ J', 'E = 9×10¹³ J', 'E = 9\\times10^{13}\\ \\mathrm{J}'),
      E(2, 'm = 1 kg រក E', 'm = 1 kg, find E', 'E = 1·9×10¹⁶', 'E = 1·9×10¹⁶', 'E = 9×10¹⁶ J', 'E = 9×10¹⁶ J', 'E = 9\\times10^{16}\\ \\mathrm{J}'),
      E(3, 'm = 2 kg រក E', 'm = 2 kg, find E', 'E = 2·9×10¹⁶', 'E = 2·9×10¹⁶', 'E = 1.8×10¹⁷ J', 'E = 1.8×10¹⁷ J', 'E = 1.8\\times10^{17}\\ \\mathrm{J}')
    ]),

  // ---- Chemistry (12) ----
  F('c-moles', 'chemistry', 'chem-stoichiometry', 'ចំនួនម៉ូល', 'Number of moles', 'n = \\frac{m}{M}',
    'ម៉ូលស្មើម៉ាសចែកម៉ាសម៉ូល។', 'Moles equal mass divided by molar mass.',
    [V('n', 'ម៉ូល', 'Moles', 'mol'), V('m', 'ម៉ាស', 'Mass', 'g'), V('M', 'ម៉ាសម៉ូល', 'Molar mass', 'g/mol')],
    [
      E(1, 'm = 36 g, M = 18 g/mol រក n', 'm = 36 g, M = 18 g/mol, find n', 'n = 36/18', 'n = 36/18', 'n = 2 mol', 'n = 2 mol', 'n = 2\\ \\mathrm{mol}'),
      E(2, 'm = 8 g, M = 40 g/mol រក n', 'm = 8 g, M = 40 g/mol, find n', 'n = 8/40', 'n = 8/40', 'n = 0.2 mol', 'n = 0.2 mol', 'n = 0.2\\ \\mathrm{mol}'),
      E(3, 'n = 0.5 mol, M = 44 g/mol រក m', 'n = 0.5 mol, M = 44 g/mol, find m', 'm = 0.5·44', 'm = 0.5·44', 'm = 22 g', 'm = 22 g', 'm = 22\\ \\mathrm{g}')
    ]),
  F('c-particles', 'chemistry', 'chem-stoichiometry', 'ចំនួនភាគល្អិត', 'Number of particles', 'N = n \\cdot N_A',
    'ចំនួនភាគល្អិតស្មើម៉ូលគុណនឹងលេខអាវ៉ូហ្គាដ្រូ។', 'Particles equal moles times Avogadro’s number.',
    [V('N', 'ចំនួនភាគល្អិត', 'Particles'), V('N_A', 'លេខអាវ៉ូហ្គាដ្រូ', 'Avogadro constant', '6.022×10²³')],
    [
      E(1, 'n = 1 mol រក N', 'n = 1 mol, find N', 'N = 1·6.022×10²³', 'N = 1·6.022×10²³', '6.022×10²³', '6.022×10²³', '6.022\\times10^{23}'),
      E(2, 'n = 0.5 mol រក N', 'n = 0.5 mol, find N', 'N = 0.5·6.022×10²³', 'N = 0.5·6.022×10²³', '3.011×10²³', '3.011×10²³', '3.011\\times10^{23}'),
      E(3, 'N = 1.2044×10²⁴ រក n', 'N = 1.2044×10²⁴, find n', 'n = N/N_A', 'n = N/N_A', 'n = 2 mol', 'n = 2 mol', 'n = 2\\ \\mathrm{mol}')
    ]),
  F('c-concentration', 'chemistry', 'chem-solutions', 'កំហាប់ម៉ូល', 'Molar concentration', 'C = \\frac{n}{V}',
    'កំហាប់ស្មើម៉ូលចែកមាឌជាលីត្រ។', 'Concentration equals moles per litre.',
    [V('C', 'កំហាប់', 'Concentration', 'mol/L'), V('n', 'ម៉ូល', 'Moles', 'mol'), V('V', 'មាឌ', 'Volume', 'L')],
    [
      E(1, 'n = 2 mol, V = 4 L រក C', 'n = 2 mol, V = 4 L, find C', 'C = 2/4', 'C = 2/4', 'C = 0.5 M', 'C = 0.5 M', 'C = 0.5\\ \\mathrm{M}'),
      E(2, 'n = 0.1 mol, V = 0.25 L រក C', 'n = 0.1 mol, V = 0.25 L, find C', 'C = 0.1/0.25', 'C = 0.1/0.25', 'C = 0.4 M', 'C = 0.4 M', 'C = 0.4\\ \\mathrm{M}'),
      E(3, 'C = 2 M, V = 0.5 L រក n', 'C = 2 M, V = 0.5 L, find n', 'n = C·V = 2·0.5', 'n = C·V = 2·0.5', 'n = 1 mol', 'n = 1 mol', 'n = 1\\ \\mathrm{mol}')
    ]),
  F('c-dilution', 'chemistry', 'chem-solutions', 'ការពន្លាត', 'Dilution equation', 'C_1 V_1 = C_2 V_2',
    'ម៉ូលរក្សាថេរពេលពន្លាតសូលុយស្យុង។', 'Moles stay constant when a solution is diluted.',
    [V('C₁,V₁', 'ដើម', 'Initial'), V('C₂,V₂', 'ចុងក្រោយ', 'Final')],
    [
      E(1, 'C₁ = 2 M, V₁ = 50 mL, V₂ = 100 mL រក C₂', 'C₁ = 2 M, V₁ = 50 mL, V₂ = 100 mL, find C₂', 'C₂ = 2·50/100', 'C₂ = 2·50/100', 'C₂ = 1 M', 'C₂ = 1 M', 'C_2 = 1\\ \\mathrm{M}'),
      E(2, 'C₁ = 1 M, V₁ = 20 mL, V₂ = 200 mL រក C₂', 'C₁ = 1 M, V₁ = 20 mL, V₂ = 200 mL, find C₂', 'C₂ = 1·20/200', 'C₂ = 1·20/200', 'C₂ = 0.1 M', 'C₂ = 0.1 M', 'C_2 = 0.1\\ \\mathrm{M}'),
      E(3, 'C₂ = 0.5 M, V₂ = 100 mL, C₁ = 2 M រក V₁', 'C₂ = 0.5 M, V₂ = 100 mL, C₁ = 2 M, find V₁', 'V₁ = 0.5·100/2', 'V₁ = 0.5·100/2', 'V₁ = 25 mL', 'V₁ = 25 mL', 'V_1 = 25\\ \\mathrm{mL}')
    ]),
  F('c-ph', 'chemistry', 'chem-acids', 'កម្រិត pH', 'pH definition', '\\mathrm{pH} = -\\log[\\mathrm{H^{+}}]',
    'pH ជាលោការីតអវិជ្ជមាននៃ [H⁺]។', 'pH is minus the log of [H⁺].',
    [V('[H⁺]', 'កំហាប់ H⁺', 'H⁺ concentration', 'mol/L'), V('pH', 'កម្រិត pH', 'pH')],
    [
      E(1, '[H⁺] = 0.01 M រក pH', '[H⁺] = 0.01 M, find pH', 'pH = −log(10⁻²)', 'pH = −log(10⁻²)', 'pH = 2', 'pH = 2', '\\mathrm{pH} = 2'),
      E(2, '[H⁺] = 1×10⁻⁴ M រក pH', '[H⁺] = 1×10⁻⁴ M, find pH', 'pH = −log(10⁻⁴)', 'pH = −log(10⁻⁴)', 'pH = 4', 'pH = 4', '\\mathrm{pH} = 4'),
      E(3, '[H⁺] = 0.05 M រក pH', '[H⁺] = 0.05 M, find pH', 'pH = −log(0.05)', 'pH = −log(0.05)', 'pH ≈ 1.30', 'pH ≈ 1.30', '\\mathrm{pH} \\approx 1.30')
    ]),
  F('c-poh', 'chemistry', 'chem-acids', 'ទំនាក់ទំនង pH និង pOH', 'pH and pOH', '\\mathrm{pH} + \\mathrm{pOH} = 14',
    'នៅ 25°C ផលបូក pH និង pOH ស្មើ 14។', 'At 25°C, pH + pOH = 14.',
    [V('pH', 'កម្រិត pH', 'pH'), V('pOH', 'កម្រិត pOH', 'pOH')],
    [
      E(1, 'pH = 3 រក pOH', 'pH = 3, find pOH', 'pOH = 14 − 3', 'pOH = 14 − 3', 'pOH = 11', 'pOH = 11', '\\mathrm{pOH} = 11'),
      E(2, 'pOH = 4.5 រក pH', 'pOH = 4.5, find pH', 'pH = 14 − 4.5', 'pH = 14 − 4.5', 'pH = 9.5', 'pH = 9.5', '\\mathrm{pH} = 9.5'),
      E(3, 'pH = 12 រក pOH', 'pH = 12, find pOH', 'pOH = 14 − 12', 'pOH = 14 − 12', 'pOH = 2', 'pOH = 2', '\\mathrm{pOH} = 2')
    ]),
  F('c-kw', 'chemistry', 'chem-acids', 'ផលគុណអ៊ីយ៉ុងទឹក', 'Ion product of water', 'K_w = [\\mathrm{H^{+}}][\\mathrm{OH^{-}}] = 10^{-14}',
    'នៅ 25°C K_w = 10⁻¹⁴។', 'At 25°C, K_w = 10⁻¹⁴.',
    [V('K_w', 'ផលគុណអ៊ីយ៉ុងទឹក', 'Water ion product'), V('[OH⁻]', 'កំហាប់ OH⁻', 'OH⁻ concentration', 'mol/L')],
    [
      E(1, '[H⁺] = 1×10⁻³ M រក [OH⁻]', '[H⁺] = 1×10⁻³ M, find [OH⁻]', '[OH⁻] = 10⁻¹⁴/10⁻³', '[OH⁻] = 10⁻¹⁴/10⁻³', '[OH⁻] = 1×10⁻¹¹ M', '[OH⁻] = 1×10⁻¹¹ M', '1\\times10^{-11}\\ \\mathrm{M}'),
      E(2, '[OH⁻] = 0.01 M រក [H⁺]', '[OH⁻] = 0.01 M, find [H⁺]', '[H⁺] = 10⁻¹⁴/10⁻²', '[H⁺] = 10⁻¹⁴/10⁻²', '[H⁺] = 1×10⁻¹² M', '[H⁺] = 1×10⁻¹² M', '1\\times10^{-12}\\ \\mathrm{M}'),
      E(3, 'សូលុយស្យង់ណឺត រក [H⁺]', 'A neutral solution: find [H⁺]', '[H⁺]² = 10⁻¹⁴', '[H⁺]² = 10⁻¹⁴', '[H⁺] = 1×10⁻⁷ M', '[H⁺] = 1×10⁻⁷ M', '1\\times10^{-7}\\ \\mathrm{M}')
    ]),
  F('c-gas', 'chemistry', 'chem-stoichiometry', 'ច្បាប់ឧស្ម័នដ៏ល្អ', 'Ideal gas law', 'PV = nRT',
    'សម្ពាធ មាឌ ម៉ូល និងសីតុណ្ហភាពឧស្ម័ន។', 'Pressure, volume, moles and temperature of a gas.',
    [V('P', 'សម្ពាធ', 'Pressure', 'atm'), V('V', 'មាឌ', 'Volume', 'L'), V('R', 'ថេរឧស្ម័ន', 'Gas constant', '0.0821 L·atm/(mol·K)'), V('T', 'សីតុណ្ហភាព', 'Temperature', 'K')],
    [
      E(1, 'n = 1, T = 273 K, V = 22.4 L រក P', 'n = 1, T = 273 K, V = 22.4 L, find P', 'P = 1·0.0821·273/22.4', 'P = 1·0.0821·273/22.4', 'P ≈ 1.00 atm', 'P ≈ 1.00 atm', 'P \\approx 1.00\\ \\mathrm{atm}'),
      E(2, 'P = 2 atm, V = 11.2 L, T = 273 K រក n', 'P = 2 atm, V = 11.2 L, T = 273 K, find n', 'n = 2·11.2/(0.0821·273)', 'n = 2·11.2/(0.0821·273)', 'n ≈ 1 mol', 'n ≈ 1 mol', 'n \\approx 1\\ \\mathrm{mol}'),
      E(3, 'n = 0.5, V = 10 L, T = 300 K រក P', 'n = 0.5, V = 10 L, T = 300 K, find P', 'P = 0.5·0.0821·300/10', 'P = 0.5·0.0821·300/10', 'P ≈ 1.23 atm', 'P ≈ 1.23 atm', 'P \\approx 1.23\\ \\mathrm{atm}')
    ]),
  F('c-yield', 'chemistry', 'chem-stoichiometry', 'ប្រសិទ្ធភាពប្រតិកម្ម', 'Percentage yield', '\\%\\text{yield} = \\frac{\\text{actual}}{\\text{theoretical}} \\times 100',
    'ប្រៀបធៀបផលពិត និងផលទ្រឹស្តី។', 'Compares actual yield with theoretical yield.',
    [V('actual', 'ផលពិត', 'Actual yield', 'g'), V('theoretical', 'ផលទ្រឹស្តី', 'Theoretical yield', 'g')],
    [
      E(1, 'actual 18 g, theoretical 20 g រក %', 'actual 18 g, theoretical 20 g, find %', '18/20 × 100', '18/20 × 100', '90%', '90%', '90\\%'),
      E(2, 'actual 15 g, theoretical 25 g រក %', 'actual 15 g, theoretical 25 g, find %', '15/25 × 100', '15/25 × 100', '60%', '60%', '60\\%'),
      E(3, 'ប្រសិទ្ធភាព 80%, theoretical 40 g រក actual', '80% yield, theoretical 40 g, find actual', 'actual = 0.8·40', 'actual = 0.8·40', 'actual = 32 g', 'actual = 32 g', 'm = 32\\ \\mathrm{g}')
    ]),
  F('c-kc', 'chemistry', 'chem-equilibrium', 'ថេរលំនឹង', 'Equilibrium constant', 'K_c = \\frac{[C]^{c}[D]^{d}}{[A]^{a}[B]^{b}}',
    'សមាមាត្រកំហាប់ផល និងប្រតិកម្មនៅលំនឹង។', 'Ratio of product to reactant concentrations at equilibrium.',
    [V('K_c', 'ថេរលំនឹង', 'Equilibrium constant'), V('[A]', 'កំហាប់', 'Concentration', 'mol/L')],
    [
      E(1, 'H₂ + I₂ ⇌ 2HI: [H₂]=[I₂]=0.2, [HI]=0.8 រក K_c', 'H₂ + I₂ ⇌ 2HI: [H₂]=[I₂]=0.2, [HI]=0.8, find K_c', 'K_c = 0.8²/(0.2·0.2)', 'K_c = 0.8²/(0.2·0.2)', 'K_c = 16', 'K_c = 16', 'K_c = 16'),
      E(2, 'N₂ + 3H₂ ⇌ 2NH₃: [N₂]=0.1, [H₂]=0.3, [NH₃]=0.2 រក K_c', 'N₂ + 3H₂ ⇌ 2NH₃: [N₂]=0.1, [H₂]=0.3, [NH₃]=0.2, find K_c', 'K_c = 0.2²/(0.1·0.3³)', 'K_c = 0.2²/(0.1·0.3³)', 'K_c ≈ 14.8', 'K_c ≈ 14.8', 'K_c \\approx 14.8'),
      E(3, 'A ⇌ B, K_c = 4, [A] = 0.5 M រក [B]', 'A ⇌ B, K_c = 4, [A] = 0.5 M, find [B]', '[B] = K_c[A]', '[B] = K_c[A]', '[B] = 2 M', '[B] = 2 M', '[B] = 2\\ \\mathrm{M}')
    ]),
  F('c-mass-percent', 'chemistry', 'chem-solutions', 'ភាគរយម៉ាស', 'Mass percent concentration', 'C\\% = \\frac{m_{solute}}{m_{solution}} \\times 100',
    'ម៉ាសសារធាតុរលាយក្នុង 100 ក្រាមសូលុយស្យុង។', 'Grams of solute per 100 g of solution.',
    [V('C%', 'ភាគរយម៉ាស', 'Mass percent'), V('m_solute', 'ម៉ាសរលាយ', 'Solute mass', 'g'), V('m_solution', 'ម៉ាសសូលុយស្យុង', 'Solution mass', 'g')],
    [
      E(1, 'm_solute = 10 g, m_solution = 100 g រក C%', 'm_solute = 10 g, m_solution = 100 g, find C%', '10/100 × 100', '10/100 × 100', '10%', '10%', '10\\%'),
      E(2, 'm_solute = 25 g, m_solution = 250 g រក C%', 'm_solute = 25 g, m_solution = 250 g, find C%', '25/250 × 100', '25/250 × 100', '10%', '10%', '10\\%'),
      E(3, 'C% = 20%, m_solution = 150 g រក m_solute', 'C% = 20%, m_solution = 150 g, find m_solute', 'm = 0.2·150', 'm = 0.2·150', 'm = 30 g', 'm = 30 g', 'm = 30\\ \\mathrm{g}')
    ]),
  F('c-stp', 'chemistry', 'chem-stoichiometry', 'មាឌឧស្ម័ននៅ STP', 'Gas volume at STP', 'n = \\frac{V}{22.4}',
    'មួយម៉ូលឧស្ម័នមានមាឌ 22.4 L នៅ STP។', 'One mole of gas occupies 22.4 L at STP.',
    [V('V', 'មាឌ', 'Volume', 'L'), V('n', 'ម៉ូល', 'Moles', 'mol')],
    [
      E(1, 'V = 44.8 L រក n', 'V = 44.8 L, find n', 'n = 44.8/22.4', 'n = 44.8/22.4', 'n = 2 mol', 'n = 2 mol', 'n = 2\\ \\mathrm{mol}'),
      E(2, 'V = 11.2 L រក n', 'V = 11.2 L, find n', 'n = 11.2/22.4', 'n = 11.2/22.4', 'n = 0.5 mol', 'n = 0.5 mol', 'n = 0.5\\ \\mathrm{mol}'),
      E(3, 'n = 3 mol រក V', 'n = 3 mol, find V', 'V = 3·22.4', 'V = 3·22.4', 'V = 67.2 L', 'V = 67.2 L', 'V = 67.2\\ \\mathrm{L}')
    ]),

  // ---- Biology (5) ----
  F('b-monohybrid', 'biology', 'bio-genetics', 'សមាមាត្រហ្សែន Aa × Aa', 'Monohybrid genotypic ratio', 'Aa \\times Aa \\rightarrow 1AA : 2Aa : 1aa',
    'ការបែងចែកហ្សែនកូនក្នុងការឆ្លងមួយលក្ខណៈ។', 'Offspring genotype ratio in a monohybrid cross.',
    [V('A', 'អាល់លេលលេចធ្លោ', 'Dominant allele'), V('a', 'អាល់លេលអន់', 'Recessive allele')],
    [
      E(1, 'Aa × Aa រកប្រូបាប AA', 'Aa × Aa, find P(AA)', 'តារាង Punnett: AA, Aa, Aa, aa', 'Punnett: AA, Aa, Aa, aa', '25%', '25%', '\\frac{1}{4}'),
      E(2, 'Aa × aa រកសមាមាត្រហ្សែន', 'Aa × aa, find genotype ratio', 'Aa, aa', 'Aa, aa', '1 Aa : 1 aa', '1 Aa : 1 aa', '1:1'),
      E(3, 'AA × aa រកហ្សែនកូន', 'AA × aa, find offspring genotypes', 'កូនទាំងអស់ទទួល A ពីឪពុក និង a ពីម្តាយ', 'Every child gets A and a', '100% Aa', '100% Aa', 'Aa')
    ]),
  F('b-pheno', 'biology', 'bio-genetics', 'សមាមាត្របង្ហាញ 3:1', 'Monohybrid phenotypic ratio', 'Aa \\times Aa \\rightarrow 3 : 1',
    'លក្ខណៈលេចធ្លោ : លក្ខណៈអន់ = 3 : 1។', 'Dominant : recessive phenotype = 3 : 1.',
    [V('A_', 'បង្ហាញលេចធ្លោ', 'Dominant phenotype'), V('aa', 'បង្ហាញអន់', 'Recessive phenotype')],
    [
      E(1, 'Aa × Aa រក % បង្ហាញលេចធ្លោ', 'Aa × Aa, find % dominant phenotype', '3 ក្នុង 4', '3 out of 4', '75%', '75%', '75\\%'),
      E(2, 'Aa × aa រក % បង្ហាញលេចធ្លោ', 'Aa × aa, find % dominant phenotype', 'Aa, aa', 'Aa, aa', '50%', '50%', '50\\%'),
      E(3, 'AA × aa រក % បង្ហាញលេចធ្លោ', 'AA × aa, find % dominant phenotype', 'កូនទាំងអស់ Aa', 'All offspring Aa', '100%', '100%', '100\\%')
    ]),
  F('b-dihybrid', 'biology', 'bio-genetics', 'សមាមាត្រឌ្វេហ្សែន 9:3:3:1', 'Dihybrid cross ratio', 'AaBb \\times AaBb \\rightarrow 9:3:3:1',
    'ការឆ្លងពីរលក្ខណៈឯករាជ្យ។', 'Two independently assorting traits.',
    [V('A_B_', 'លេចធ្លោទាំងពីរ', 'Both dominant'), V('aabb', 'អន់ទាំងពីរ', 'Both recessive')],
    [
      E(1, 'AaBb × AaBb រកប្រូបាប A_B_', 'AaBb × AaBb, find P(A_B_)', '3/4 · 3/4', '3/4 · 3/4', '9/16', '9/16', '\\frac{9}{16}'),
      E(2, 'AaBb × AaBb រកប្រូបាប aabb', 'AaBb × AaBb, find P(aabb)', '1/4 · 1/4', '1/4 · 1/4', '1/16', '1/16', '\\frac{1}{16}'),
      E(3, 'AaBb × AaBb រកប្រូបាប A_bb', 'AaBb × AaBb, find P(A_bb)', '3/4 · 1/4', '3/4 · 1/4', '3/16', '3/16', '\\frac{3}{16}')
    ]),
  F('b-blood', 'biology', 'bio-genetics', 'មរតកក្រុមឈាម', 'ABO blood group inheritance', 'I^{A},\\ I^{B},\\ i',
    'ក្រុមឈាម A, B, AB, O គ្រប់គ្រងដោយអាល់លេល ៣។', 'Blood groups A, B, AB and O are controlled by three alleles.',
    [V('I^A', 'អាល់លេល A', 'Allele A'), V('I^B', 'អាល់លេល B', 'Allele B'), V('i', 'អាល់លេល O', 'Allele O')],
    [
      E(1, 'I^A i × I^B i រកប្រូបាប AB', 'I^A i × I^B i, find P(AB)', 'កូន I^A I^B មួយក្នុង ៤', 'One I^A I^B out of four', '25%', '25%', '\\frac{1}{4}'),
      E(2, 'ii × I^A I^A រកក្រុមឈាមកូន', 'ii × I^A I^A, find child blood group', 'កូនទាំងអស់ I^A i', 'All children I^A i', 'A 100%', 'A 100%', '\\mathrm{A}'),
      E(3, 'I^A I^B × ii រកប្រូបាប A និង B', 'I^A I^B × ii, find P(A) and P(B)', 'I^A i ឬ I^B i', 'I^A i or I^B i', 'A 50%, B 50%', 'A 50%, B 50%', '50\\%,\\ 50\\%')
    ]),
  F('b-hardy', 'biology', 'bio-genetics', 'ច្បាប់ហារឌី-វ៉ាយនប៊ឺក', 'Hardy–Weinberg equilibrium', 'p^{2} + 2pq + q^{2} = 1',
    'ប្រេកង់អាល់លេលថេរក្នុងប្រជាជនគ្មានការវិវត្តន៍។', 'Allele frequencies stay constant in an ideal population.',
    [V('p', 'ប្រេកង់ A', 'Frequency of A'), V('q', 'ប្រេកង់ a', 'Frequency of a')],
    [
      E(1, 'q = 0.2 រកប្រេកង់អ្នកដឹកនាំ 2pq', 'q = 0.2, find carrier frequency 2pq', 'p = 0.8; 2pq = 2·0.8·0.2', 'p = 0.8; 2pq = 2·0.8·0.2', '2pq = 0.32', '2pq = 0.32', '0.32'),
      E(2, 'p = 0.7 រកប្រេកង់ aa', 'p = 0.7, find frequency of aa', 'q = 0.3; q² = 0.09', 'q = 0.3; q² = 0.09', 'q² = 0.09', 'q² = 0.09', '0.09'),
      E(3, 'aa = 0.04 រក q និង p', 'aa = 0.04, find q and p', 'q = √0.04 = 0.2; p = 0.8', 'q = √0.04 = 0.2; p = 0.8', 'q = 0.2, p = 0.8', 'q = 0.2, p = 0.8', 'q = 0.2,\\ p = 0.8')
    ])
];

export const FORMULAS_BY_ID = Object.fromEntries(FORMULAS.map((f) => [f.id, f]));
export const formulasForSubject = (subject) => FORMULAS.filter((f) => f.subject === subject);
export const examplesCount = FORMULAS.reduce((sum, f) => sum + f.examples.length, 0);

/* ------------------------------ essay prompts ------------------------------ */

export const ESSAY_PROMPTS = [
  { id: 'e1', genre: 'discussion', km: 'ចូរសរសេរអត្ថបទពិភាក្សាអំពី «គុណសម្បត្តិ និងគុណវិបត្តិនៃបច្ចេកវិទ្យាសម្រាប់សិស្សថ្នាក់ទី១២»។', en: 'Write a discussion essay on “The advantages and disadvantages of technology for Grade 12 students”.' },
  { id: 'e2', genre: 'explanatory', km: 'ចូរសរសេរអត្ថបទពន្យល់អំពី «មូលហេតុនៃការធ្លាក់ចុះលទ្ធផលសិក្សា និងវិធីកែលម្អ»។', en: 'Write an explanatory essay on “Causes of declining academic results and how to improve them”.' },
  { id: 'e3', genre: 'discussion', km: 'ចូរសរសេរអត្ថបទពិភាក្សាអំពី «តួនាទីរបស់យុវជនក្នុងការអភិរក្សបរិស្ថាន»។', en: 'Write a discussion essay on “The role of youth in environmental conservation”.' },
  { id: 'e4', genre: 'explanatory', km: 'ចូរសរសេរអត្ថបទពន្យល់អំពី «គុណប្រយោជន៍នៃការអានសៀវភៅ»។', en: 'Write an explanatory essay on “The benefits of reading books”.' },
  { id: 'e5', genre: 'discussion', km: 'ចូរសរសេរអត្ថបទពិភាក្សាអំពី «តើបណ្តាញសង្គមជួយ ឬបំផ្លាញការសិក្សារបស់សិស្ស?»', en: 'Write a discussion essay on “Do social networks help or harm students’ learning?”' },
  { id: 'e6', genre: 'explanatory', km: 'ចូរសរសេរអត្ថបទពន្យល់អំពី «វិធីសាស្ត្ររៀនប្រកបដោយប្រសិទ្ធភាពសម្រាប់ការប្រឡងបាក់ឌុប»។', en: 'Write an explanatory essay on “Effective study methods for the national baccalaureate exam”.' }
];

/* ------------------------------- scholarships ------------------------------ */

export const SCHOLARSHIPS = [
  { id: 's1', name: { km: 'អាហារូបករណ៍រាជរដ្ឋាភិបាលកម្ពុជា', en: 'Cambodian Government Scholarship' }, provider: 'MoEYS', deadline: '2027-09-30', note: { km: 'ផ្អែកលើពិន្ទុបាក់ឌុប និងលក្ខខណ្ឌគ្រឹះស្ថាន។', en: 'Based on baccalaureate results and institution criteria.' } },
  { id: 's2', name: { km: 'អាហារូបករណ៍គ្រឹះស្ថានឧត្តមសិក្សា', en: 'University merit scholarships' }, provider: 'RUPP / ITC / NUM', deadline: '2027-10-15', note: { km: 'ពិនិត្យគេហទំព័រផ្លូវការនៃសាកលវិទ្យាល័យនីមួយៗ។', en: 'Check each university’s official website.' } },
  { id: 's3', name: { km: 'អាហារូបករណ៍អង្គការ និងវិស័យឯកជន', en: 'NGO and private-sector scholarships' }, provider: 'Various', deadline: '2027-08-31', note: { km: 'ត្រូវរៀបចំលិខិតគម្រោងសិក្សា និងលិខិតណែនាំ។', en: 'Prepare a study plan and recommendation letters.' } },
  { id: 's4', name: { km: 'អាហារូបករណ៍បន្តសិក្សាបរទេស', en: 'Overseas study scholarships' }, provider: 'Bilateral / partner programmes', deadline: '2027-12-01', note: { km: 'ពិនិត្យតម្រូវការភាសា និងពេលវេលាដាក់ពាក្យជារៀងរាល់ឆ្នាំ។', en: 'Check language requirements and annual application windows.' } }
];

export const MOTTOS = [
  { km: 'មួយជំហានតូចជារៀងរាល់ថ្ងៃ នាំទៅរកជោគជ័យធំ។', en: 'Small steps every day lead to big success.' },
  { km: 'រៀនដើម្បីយល់ មិនមែនរៀនដើម្បីតែប្រឡង។', en: 'Study to understand, not only to pass an exam.' },
  { km: 'ការខិតខំនៅថ្ងៃនេះ ជាផ្លែផ្កានៅថ្ងៃស្អែក។', en: 'Today’s effort is tomorrow’s harvest.' },
  { km: 'ស្ងប់ស្ងាត់ ផ្តោតអារម្មណ៍ ហើយបន្តទៅមុខ។', en: 'Stay calm, stay focused, keep going.' }
];

export const CONTENT_STATS = {
  lessons: LESSONS.length,
  formulas: FORMULAS.length,
  examples: examplesCount,
  bySubject: SUBJECTS.map((s) => ({
    id: s.id,
    lessons: LESSONS.filter((l) => l.subject === s.id).length,
    formulas: FORMULAS.filter((f) => f.subject === s.id).length
  }))
};
