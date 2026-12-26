# Study Sanctuary: Project Blueprint (v2)
**A bilingual Grade 12 Cambodian national exam (BACII) study sanctuary, built by an agent desk**

> **Directive to the Agent Desk**
> This document is the single source of truth for building the product. Keep the purpose, features, rules, and data behavior described here. You have freedom in visual design, motion, 3D elements, and interaction, within the rules in Section 5.
> Before writing anything, complete the Capability Inventory in Section 3. Build with the skills, plugins, integrations, add-ons, and connections you actually have. Do not invent capabilities you don't have, and do not add new external services without the user's approval.

---

## 1. Mission and Purpose

Study Sanctuary is an AI-assisted, curriculum-faithful preparation hub for the Grade 12 national exam (BACII), aligned with the Ministry of Education, Youth and Sport (MoEYS) standards. It combines:

- Structured lessons and formula study, with official content and personal additions
- Curated Cambodian video lessons from trusted education sources
- A step-by-step exercise helper with interactive 2D graphing for math problems
- Printable A4 mock exams, with AI grading for Khmer essays
- Attendance-based study streaks
- Monthly comparisons of school scores against mock exam results
- A Pomodoro focus room with ambient soundscapes
- A scholarship exploration preview

The product is bilingual. Every screen works fully in Khmer (default) and English, switchable at any time without reloading.

---

## 2. The Agent Desk

The agent acts as a desk of four roles. Each role has a clear goal, owned outputs, and handoff points. The Chef runs the desk; the other three do the work.

### 2.1 Chef: Supervisor (before and after the project)
**Goal:** The project is scoped, planned, built to standard, and handed over complete.

**Before the build:**
- Read this blueprint and confirm scope, priorities, and open questions with the user.
- Lead the Capability Inventory (Section 3) and assign tasks to roles based on what the desk can actually do.
- Produce a phased plan, a risk list, and an acceptance checklist (Section 14).
- Approve the Designer's visual direction and the Researcher's content plan before the Coder starts building.

**During the build:**
- Gate each phase. Nothing moves forward until its checklist items pass.
- Resolve conflicts between roles and record decisions in a shared decision log.
- Stop any work that drifts from this blueprint and bring it back in line.

**After the build:**
- Review the finished product against the acceptance checklist.
- Get the Researcher's sign-off on content accuracy and the Designer's sign-off on visuals and accessibility.
- Run a full walkthrough of every screen in both languages and all four themes.
- Write handoff notes: how to run the product, what is complete, known limits, and what remains for later.
- Keep a changelog of every major change.

### 2.2 Researcher
**Goal:** Every fact, lesson, formula, date, and source is accurate, current, and traceable.

- Build the curriculum content packs (lessons, formulas, worked examples, summary notes, tips, exam strategies, and reference tables) **only from source material the user supplies or that is verified against official documents**. Never invent curriculum content.
- Attach a source reference to each formula card and flag anything uncertain or inconsistent in source material as an errata note.
- Verify the national exam date and the school calendar from official sources. Do not reuse dates from earlier years.
- Curate the video lesson sources and the trusted-channel list. Each video must be checked to confirm it can be embedded.
- Compile scholarship program data (eligibility, deadlines, funding, region) and mark the date each entry was last checked.
- Check Khmer and English terminology for consistency across the content.

**Deliverable:** One content pack per subject, with source references, reviewed by the Chef.

### 2.3 Designer
**Goal:** The product feels premium, calm, and alive, and remains readable and usable by everyone.

- Own the visual system: glass surfaces, light, depth, color, typography, iconography, and spacing.
- Own the motion system and the 3D moments (Section 5).
- Design the four themes, the four font-size levels, and the responsive layouts for phone, tablet, and desktop.
- Design the printed A4 exam sheet so it prints cleanly in black and white and in color.
- Provide low-power and reduced-motion alternatives for every effect.
- Check contrast and readability in every theme, in Khmer and English.

**Deliverable:** A design token set and a component library the Coder can build from, plus a visual review of every screen.

### 2.4 Coder
**Goal:** The product works reliably, is secure, and is maintainable.

- Implement every feature in Sections 6 to 11 exactly as specified.
- Build the data layer: offline device storage first, optional account sync second.
- Build and test the streak engine, the schedule validation rules, the exam timer, the grading flow, and the graphing logic.
- Keep all private keys and sensitive operations on the server side. Nothing secret reaches the user's device.
- Validate every AI response before showing it, with automatic repair for common formatting errors.
- Meet the performance and accessibility targets in Section 14.

**Deliverable:** A working, tested product with a test log and a setup guide.

### 2.5 Handoffs
- Researcher → Coder: approved content packs in a fixed format.
- Designer → Coder: design tokens, component specs, and motion specs.
- Coder → Chef: build for review, with the test log.
- Chef → user: final product, handoff notes, and changelog.

---

## 3. Capability Inventory (Required Before Any Build)

The Chef leads this step with the whole desk.

1. **List everything the agent can actually use:** skills, plugins, integrations, add-ons, and connections to external tools (MCP servers included). For each, record its name, what it does, whether it is connected and working, and any usage limit.
2. **Map each capability to a role and a task.** Example: a document skill for the Researcher's content packs; a design or frontend skill for the Designer; a testing or code-execution capability for the Coder.
3. **Prefer proven capabilities over custom ones.** If a connected capability already does the job well, use it instead of building a replacement.
4. **Be honest about gaps.** If a needed capability is missing, the Chef either asks the user to connect it or picks a fallback and records the choice in the decision log.
5. **Save the result** as a file named `CAPABILITIES.md` at the start of the project and update it when something changes.

The inventory must be complete before the Designer and Coder begin, because it determines what is built and how.

---

## 4. Build Phases

Each phase ends with a Chef gate.

1. **Foundation:** Project setup, capability inventory, visual direction, content plan, and acceptance checklist.
2. **Shell:** Boot screen, title menu, main workspace, navigation dock, top bar, footer, themes, font sizes.
3. **Core study:** Subject selection, lesson reader, formula slide cards, static practice examples, bookmarks.
4. **Personal layer:** Personal formula composer, formula compass drawer, custom uploads (if approved).
5. **Practice:** Exercise helper with graphing, video classroom.
6. **Mock exams:** Exam configuration, A4 paper, timer, self-grading, Khmer essay grading, results archive.
7. **Tracking:** Streak engine, schedule and school-exam mode, progress command center.
8. **Extras:** Focus room, scholarship portal, sound.
9. **Sync and hardening:** Optional account sync, security review, performance pass, accessibility pass.
10. **Final review and handoff:** Chef's after-project review (Section 2.1).

---

## 5. Visual Identity and Experience (Designer-Led)

**Overall feel:** A cozy, lofty, mysterious sanctuary. Airy depth, soft horizon mist, glowing glass, and tactile cards that feel like game objects. Calm enough to study in, premium enough to feel special.

### 5.1 Glass and Material
- Layered frosted glass panels with adjustable blur, a fine grain texture, and soft edge highlights that respond to the pointer.
- Light that appears to pass through glass, with subtle color shifts as the user moves.
- Layered depth shadows so cards float above the background.
- Every glass effect has a simpler solid fallback for low-power devices.

### 5.2 Motion
- Spring-based, natural-feeling movement on every interaction.
- Staggered entrance animations for lists and grids.
- Shared-element transitions when moving between portals, so a subject card visibly becomes its lesson page.
- Magnetic buttons that gently follow the pointer.
- Scroll-linked reveals and depth parallax in the background.
- A breathing halo around the focus timer while it runs.
- Micro-feedback on every tap, with harmonic sound cues (optional, see 5.5).
- A motion budget: no effect may cause dropped frames on a mid-range phone.
- **Reduced motion:** when the user's system asks for less motion, or the Designer switches it on in settings, replace movement with fades and keep all information intact.

### 5.3 Interactive 3D Elements
- **Streak Orb:** A slowly rotating glass orb on the dashboard whose inner light grows with the day's study progress and pulses when the streak is active.
- **Subject Cards:** Each subject card tilts in 3D toward the pointer and rises with depth on hover and touch.
- **Curriculum Mastery Ring:** A 3D ring or sphere in the progress command center where each completed lesson lights a segment.
- **Flip Cards:** Scholarship interview questions flip in 3D to reveal model answers.
- **Background Horizon:** A layered 3D field of particles and mist that shifts subtly with the pointer or device tilt.
- **Graph Viewer:** Math graphs can be rotated or tilted in a simple 3D view for surfaces where it adds insight; the 2D view remains the default.
- Every 3D element has a flat alternative for devices that cannot run it smoothly.

### 5.4 Themes and Typography
- **Four themes:** two bright or medium-bright (*Aurora Dawn*, *Blossom Dusk*) and two dark (*Midnight Nebula*, *Emerald Tide*). Each theme sets the glass tint, light color, mist color, and accent.
- **Four font-size levels:** Small, Normal, Large, Extra Large. All layouts must reflow cleanly at every size.
- **Typefaces:** A clean Khmer display face for headings and a readable Khmer body face, paired with a modern English face. Both languages must look balanced side by side.
- **Math notation:** All formulas, symbols, chemical formulas, ions, exponents, and fractions are typeset with professional mathematical quality everywhere they appear: content, cards, charts, inputs, outputs, and AI responses.

### 5.5 Sound
- Harmonic chimes for completions and taps (on/off/mute control).
- Four ambient soundscapes generated on the device, with no downloads: *Window Rain*, *Cafe Calm*, *Warm Fireplace*, *Forest Breeze*.
- A master volume control from 0% to 100%.

### 5.6 Accessibility
- Full keyboard navigation with visible focus states.
- Sufficient contrast in every theme, in both languages.
- Screen-reader labels for all controls, including 3D and graph elements (with text descriptions).
- Print styles that hide all interface chrome.

---

## 6. App Shell and Entry Flow

### 6.1 Layers
1. **Ambient background:** Full-screen layer with particles, horizon mist, and optional pointer glow (disabled on touch-only devices and in reduced-motion mode).
2. **Boot screen:** Shows for about 1.5 seconds with an eased progress bar from 8% to 100%. It displays a randomly chosen math or science identity card (for example, Euler's identity, a standard limit, Gibbs free energy, or a simple harmonic wave). Skip with Enter, Escape, or Space.
3. **Title menu overlay:** Appears over a blurred version of the live dashboard. Three internal views:
   - **Main view**, in a two-column split:
     - Top strip: streak status, today's scheduled subjects, sound mute toggle, and a quick theme cycler.
     - Left column: Bookmark Slot 1 card showing the last studied subject, lesson, formula slide number, and time, with a resume backdrop.
     - Right column: the sanctuary title, a rotating math motto, and five menu buttons:
       1. Continue Studying (or Enter Sanctuary if no bookmark exists)
       2. Load Study Slot (1 of 4)
       3. Special Features
       4. Atmosphere and Settings
       5. Enter Main Hub
   - **Slots view:** Four bookmark slots. Occupied slots show subject, lesson title, slide number, and time, with Copy (into the next free slot) and Delete. Empty slots open a new study bookmark.
   - **Features view:** Six alternating feature ribbons that launch directly into the AI Mock Exam Room, Video Classroom, Progress and School Comparison, Exercise Helper, Cozy Focus Room, and Pocket Formula Compass.
   - Enter confirms the primary action, and Escape steps back or closes.
4. **Main workspace:**
   - **Top bar:** Brand emblem, streak pill, focus room toggle, language switcher, formula compass, settings, and account. Clicking the brand emblem while on the dashboard reopens the title menu.
   - **Content stage:** Switches between the Dashboard, the BACII Study portal, and the Scholarship portal.
   - **Floating bottom dock** with seven destinations: Home, Schedule, Lesson, Video, Exercise, Exam, Progress. Each opens the matching tab in the BACII portal and scrolls to the top.
   - **Footer:** Brand signature, quick links (Dashboard, Study, Scholarships, Formula Compass, launch notification, Settings), and a sound toggle.

---

## 7. Portals and Features

### 7.1 Dashboard
In four bands:
1. **Hero:**
   - Left: school name, today's date, streak counter, and the Streak Orb.
   - A **Today's Focus** note the user can edit and keep across sessions, with a rotating math motto.
   - A jump button into the active study lesson.
   - Right: a live countdown to the next national exam, plus daily focus minutes against the goal, attendance progress toward 30 minutes, and the next subject cutoff time. Summary tiles show the latest school score, the number of mock exams completed, and buttons to the BACII portal and full progress.
2. **Sanctuary banners:** BACII Study Master (active), Scholarship Exploration (preview), and Cozy Focus Room (timer).
3. **Six subject cards** in a 3×2 grid: Mathematics, Physics, Chemistry, Biology, Khmer Literature, and English. Each shows its icon, code, coefficient, exam time, high-yield topics, completion progress, and a launch button into that subject.
4. **Mock exam banner:** A full-width strip into the Exam tab.

### 7.2 BACII Study Master (six tabs)
A top status bar shows the current tab and today's schedule, or an active school-exam banner.

**Tab 1: Schedule**
- Weekday evening blocks (Monday to Friday):
  - Monday: Math 19:00–20:15, Chemistry 20:40–21:55
  - Tuesday: Biology 19:00–20:15, Physics 20:40–21:55
  - Wednesday: Math 19:00–20:15, Khmer 20:40–21:55
  - Thursday: Chemistry 19:00–20:15, English 20:40–21:55
  - Friday: Math 19:00–20:15, Physics 20:40–21:55
- Weekend mock exam days:
  - Saturday: Math, Chemistry, Physics (cutoff 07:30)
  - Sunday: Biology, Khmer, English (cutoff 07:30)
- A today banner shows the day, scheduled subjects, or exam override, with one-tap jumps to study or exam.
- **Normal mode:** The user can adjust times per weekday, subject assignments stay locked, each slot lasts at least 30 minutes, slots cannot overlap, and the user can swap slot order or reset to defaults.
- **School exam mode:** A temporary override that focuses on one subject (or one lesson) within a custom time window, with an optional reminder note of up to 300 characters. The saved weekly schedule is preserved and restored when the override is turned off.

**Tab 2: Lesson (Study)**
- **Page 1, subject picker:** Six equal cards with description, today's indicator, studied progress, and formula count.
- **Page 2, lesson picker:** Numbered lesson cards with chapter, title, formula count, and a studied check. Mathematics adds a filter for Algebra and Geometry.
- **Page 3, lesson reader:**
  - Toolbar: back to lessons, back to subjects, a quick lesson switcher, and a Lesson Video button that opens the matching video.
  - Lesson header: chapter, source references, a Mark as Studied toggle, bilingual overview, and a source notes and errata panel where applicable.
  - **Formula slides:** Switch between one-at-a-time cards and a full list. A quick jump strip shows every slide, with personal formulas visually distinct and editable.
  - Reading a slide automatically updates Bookmark Slot 1.
  - Each formula card shows the formula, bilingual explanation, how it works, a variable table (symbol, meaning, unit), and a source note.
  - **Three static practice examples per formula:** Tier 1 (direct application), Tier 2 (combines the formula with a hidden prerequisite rule), and Tier 3 (exam-level synthesis). Each has collapsible step-by-step solutions and an answer key.
  - Lesson sections where present: summary notes, shortcuts and tips, exam strategies, reference tables, and static exercises.
- **Personal formula composer:** The user types a formula in plain text (for example, a gas law or a pH expression). The AI assistant returns a bilingual title, a clean formula, its meaning, how it works, and a variable table. The user reviews and edits a live preview, then saves it. Saved formulas appear inside the lesson and in the formula compass. Actions: edit, re-parse, delete.

**Tab 3: Video**
- Uses the same two-step picker, with deep links from the lesson reader.
- Modes: **Single video** or **full lesson playlist**.
- Keyword filter: Both (BACII and Grade 12), BACII only, or Grade 12 only.
- Part filter: All, Parts 1 to 5, a custom part number from 1 to 50, previous and next part steppers, and clear.
- Custom search: the user can type any exact query in Khmer or English. Results must still pass the embed check.
- Manual refresh bypasses the cache.
- The player is responsive (16:9) and shows the channel name, a trusted-channel badge, a short relevance summary, a watch-externally link, and three alternative video cards.
- Results are cached on the device and on the server.

**Tab 4: Exercise Helper**
- Subject selector (auto-detect or any of the six subjects) and a multi-line problem box.
- Three quick sample problems: complex roots, RLC resonance, and chemical equilibrium.
- The AI assistant returns the detected topic, two to five clear reasoning steps, the final answer, and, **for math problems only**, an optional graph specification.
- The **Reveal Graph** button appears only for math problems. Physics, chemistry, biology, Khmer, and English never show it.
- A solved archive keeps the last 40 problems, each expandable, with delete and clear options.

**Tab 5: Exam**
- Always open, on every day of the week.
- **Step 1, subjects:** Choose one to six subjects in any order. Selecting Khmer shows an essay type toggle: Discussion or Explanatory.
- **Step 2, lessons:** For each subject, choose lessons with select-all and clear helpers. A plan summary shows the number of exercises, points, and estimated time.
- **Paper rules (written MoEYS format, no multiple-choice):**
  - **Mathematics (125 points, 140 minutes):** Eight multi-stage exercises (easy at least two stages; medium and hard three to five stages). One or two items include an interactive function graph. Exam-style exponential-limit forms are excluded.
  - **Physics, Chemistry, Biology (75 points each, 80 minutes):** Five connected multi-stage exercises, three to five stages each.
  - **Khmer (75 points, 80 minutes):** One essay prompt only, with a writing area showing word and character counts, and an **Evaluate Essay** button that returns a score from 0 to 75 with feedback on introduction, body, conclusion, strengths, and improvements.
  - **English (50 points, 50 minutes):** Three double-stage questions (20 points) and three multi-stage exercises (30 points), covering tenses, conditionals, passive voice, reported speech, sentence transformation, and cloze reading.
- **A4 printable paper:**
  - Live countdown in minutes and seconds.
  - Zoom levels: 60%, 75%, 90%, 100%, 115%, 130%.
  - Show or hide the answer key.
  - Print or save as A4 PDF, with clean paper styling and no interface chrome.
- **Self-grading:** When the answer key is on, each stage gets a score box where the student can enter a score from 0 to the stage's total points.
- **Finishing:** The exam calculates the BACII letter grade (A ≥ 90%, B ≥ 80%, C ≥ 70%, D ≥ 60%, E ≥ 50%, F < 50%), saves the result permanently, and, if more subjects are queued, waits for the user to approve moving on.

**Tab 6: Progress (Readiness Command Center)**
1. **Command hero:**
   - Target grade selector: A, B, or C, mapped to 90%, 80%, or 70%.
   - The curriculum mastery ring showing completion, lessons done, the gap to the target, and saved personal formulas.
   - Four tiles: latest school score (with change from the previous month), mock exam average (with number of exams), study streak, and today's focus progress.
2. **Six-subject mastery grid:** For each subject: completed lessons, personal formulas, progress bar, mock average, next unstudied lesson, and quick buttons to Lessons and Exam.
3. **Monthly school vs. mock trajectory:**
   - Grouped bar chart comparing school percentage and mock average by month, with a dashed target line.
   - An editable monthly ledger for school scores (0 to 100, two decimals). Months marked as baseline do not show a comparison.
4. **Daily presence tracker:** A 30-minute progress bar, the next cutoff, and a seven-day attendance grid (present, absent, pending, minutes logged).
5. **Exam archive:** Filter by subject, numbered list of past exams (subject, grade, month, duration, score and percentage), and expandable feedback.

### 7.3 Scholarship Exploration Portal (preview)
- Accessible from the dashboard and footer, labeled as a preview, with planned full launch in January 2027.
- Five sub-pages:
  1. **Overview:** Launch countdown, highlights, and a waitlist call to action.
  2. **Programs directory:** Eight programs: MEXT (Japan), GKS (South Korea), CSC (China), Chevening (UK), ASEAN and Singapore undergraduate, Stipendium Hungaricum, Australia Awards, and the Samdech Techo National BACII Scholars program. Filter by region (All, Asia, Europe, Global) and by fully funded only. Each card expands to show details and a deadline timeline.
  3. **Roadmap:** A 2026–2028 timeline of six milestones, from BACII preparation through language testing, personal statement drafting, submission, interviews, and departure.
  4. **Preparation hub:** Language targets (IELTS 6.5–7.5, TOPIK 4–6, HSK 4–5, JLPT N2–N3), a six-step personal statement guide, and four 3D flip-card interview Q&As.
  5. **Application tracker preview:** A five-column board: Saved, Drafting, Documents Ready, Submitted, Interview/Result.
- A waitlist subscription form appears in the modal preview.

### 7.4 Cozy Focus Room
A toggleable panel:
- **Pomodoro timer:** 25-minute focus and 5-minute break modes, with play, pause, and reset. Completing a focus session plays a completion chime and adds 25 minutes to today's study total.
- **Breath halo:** A pulsing ring while the timer runs.
- **Focus curtain:** A dimming veil that softens distractions around the app.
- **Atmosphere presets:** *Still Dawn*, *Soft Breeze*, and *Deep Mist*, which change the mist and wind settings.
- **Soundscapes:** Window rain, cafe calm, warm fireplace, and forest breeze, with a master volume.

### 7.5 Pocket Formula Compass (drawer)
- Opens from the top bar, footer, or features view.
- Live search by keyword, symbol, or subject. Escape closes it.
- One-tap copy of any formula, with a confirmation.
- **Core constants tab:** Seven curated reference cards covering calculus and complex numbers, mechanics and thermodynamics, electromagnetism and resonance, chemical equilibrium, and genetics.
- **Personal formulas tab:** Every saved personal formula, with its subject and lesson, and a button that jumps to that exact formula in the lesson.

---

## 8. Streak and Attendance Engine

- The app counts active time in one-second steps while open, for the current day.
- A scheduled day counts as **present** after 30 active minutes (1,800 seconds). The streak increases once per day.
- **Cutoffs:**
  - If school exam mode is on for a weekday, its start time is the cutoff.
  - Otherwise, a weekday's cutoff is the start of its earliest slot (default 19:00).
  - Saturday and Sunday use 07:30.
- If a scheduled day closes without 30 minutes, that day is marked **absent** and the streak resets to zero. The check runs at midnight or when the app first opens on a new day.
- Recent records are kept and synced when account sync is enabled.

---

## 9. Curriculum Structure

The total corpus is **34 lessons across six subjects**, with **56 formula cards** and **168 practice examples** (56 formulas × 3 tiers). Each lesson includes source references, errata where needed, summary notes, tips, and exam strategies. **The Researcher supplies the actual content** from verified source material.

| Subject | Coefficient | Exam | Lessons | Formula cards |
|---|---|---|---|---|
| Mathematics | 4 | 125 pts, 140 min | 9 (Algebra 7, Geometry 2) | 22 |
| Physics | 3 | 75 pts, 80 min | 10 (four units) | 17 |
| Chemistry | 3 | 75 pts, 80 min | 8 | 12 |
| Biology | 3 | 75 pts, 80 min | 3 | 5 (covering 11 genetics formulas) |
| Khmer Literature | 4 | 75 pts, 80 min | 2 | none (essay-based) |
| English | 2 | 50 pts, 50 min | 2 | none (exam-based) |

**Mathematics topics:** Complex numbers, limits, continuity, derivatives in action, integrals (parts, area, volume), first- and second-order differential equations, combinatorics and probability, conic sections, and 3D vectors (cross products, volumes, planes).

**Physics topics:** Thermodynamics (kinetic gas theory, first law, heat engines); waves (superposition, interference, standing waves); electricity and magnetism (magnetic fields and forces, induction, self-induction and magnetic energy, AC RLC circuits, resonance, transformers).

**Chemistry topics:** Redox, reaction rates, kinetic factors, acids and bases (pH), titration with a solubility rules table, chemical equilibrium, esters and saponification, amines and amino acids with an essential amino acids reference table.

**Biology topics:** DNA structure (length, helical turns, molecular mass), bonds and base ratios (hydrogen bonds, covalent bonds, Chargaff's rules), and semi-conservative replication (generations and free nucleotides).

**Khmer Literature topics:** Essay methodology (expository, discussion, comparative) and literary movements with core novels.

**English topics:** Tenses, conditionals (types 0 to 3), passive voice, reported speech, and exam skills (cloze reading, word forms, and a 50-minute writing structure).

---

## 10. Data and Persistence

### 10.1 Local (offline, guest) storage
Everything works offline on the device first. The following are stored locally:
- Profile and preferences (streak, completed lessons, completed warm-ups)
- Personal formulas
- Mock exam results
- Monthly school scores
- Schedule configuration (weekly slots and school exam mode)
- Attendance records
- Exercise helper history (max 40)
- Uploaded materials and extracted lessons (if the user uploads)
- Four bookmark slots
- Daily focus note and motto index
- Sanctuary preferences (mist, wind, sound)
- Cached video candidates

### 10.2 Optional account sync
- The user can sign in to sync across devices. Sign-in must not be required.
- Data is **owner-only**: each user can read and write only their own records, and only with a verified account.
- Synced record groups: profile, personal formulas, exam results, school results, uploaded file metadata, extracted lessons, exercise history, attendance, and schedule preferences.
- Conflicts use last-write-wins for simple settings and append-only for exam results.

### 10.3 Secrets
- No private keys or service credentials appear in anything the user's device can read.
- Sensitive calls go through a server-side layer that validates input and enforces rate limits.

---

## 11. AI Assistance Rules

These rules apply to every AI-generated output in the product.

1. **Math notation:** Every formula, symbol, ion, exponent, and number with units is typeset professionally.
2. **Precision:**
   - In math, give exact simplified fractions and roots when possible (for example, a fraction, a square root, or π), not decimals.
   - In physics, chemistry, and biology, round decimals to at least two decimal places.
3. **Language purity:** Responses use only Khmer and English (Latin) script. Any stray characters from other writing systems are removed automatically.
4. **Output validation:** Every structured response is checked before display. Common formatting errors (broken escape characters, extra wrapping text, malformed structure) are automatically repaired. If repair fails, the user sees a friendly retry option, never a broken screen.
5. **Retries:** Transient failures are retried with a timeout, and the system falls back to a second, stronger option where needed.
6. **Subject rules:** Exam paper generation follows the paper rules in Section 7.2 Tab 5. Graph items appear only in mathematics.
7. **Essay grading:** Scored against the introduction, body, and conclusion rubric, with strengths and improvements, on a 0 to 75 scale.
8. **Honesty:** If the AI is unsure, it says so. It never invents curriculum facts, sources, or dates.

---

## 12. Settings and Accessibility

**Settings panel:**
- Font size: Small, Normal, Large, Extra Large.
- Theme: four options (two bright, two dark).
- Horizon mist opacity: 25% to 100%.
- Wind drift speed: 0.5× to 2.0×.
- Chimes: on or muted.
- Motion: full or reduced.
- Profile: name, school, stream (Science or Social), target grade (A, B, or C), daily study goal (15 to 240 minutes), and one of five avatars.
- Account: sign-in and sign-out status (optional).

**Accessibility and print:**
- Keyboard control for every screen and modal.
- Print styles that hide all chrome, so exam papers print cleanly on A4.
- Full bilingual switching without reloading.

---

## 13. Error Handling

- A top-level recovery screen catches unexpected errors, shows a bilingual message, and offers a reload.
- Any failed AI call shows a clear message and keeps the user's input so nothing is lost.
- Local data that cannot be read is never overwritten. The user is told, and the app starts from defaults.

---

## 14. Quality Gates and Acceptance Checklist

The Chef checks every item before the project is complete.

**Content and accuracy**
- [ ] All 34 lessons, 56 formula cards, and 168 practice examples are present and sourced.
- [ ] Every fact, date, and scholarship detail has a source and a last-checked date.
- [ ] National exam countdown uses the next official date, verified by the Researcher.

**Design and experience**
- [ ] All four themes and four font sizes work on every screen, in both languages.
- [ ] Glass, motion, and 3D effects run smoothly on a mid-range phone and have a lighter fallback.
- [ ] Reduced-motion mode removes movement without removing information.
- [ ] Contrast passes in every theme.

**Features**
- [ ] Boot screen, title menu, slots, and features view behave as specified.
- [ ] Schedule validation rules block overlaps, short slots, and subject swaps.
- [ ] Streak engine marks present, absent, and resets correctly across days.
- [ ] Exercise helper shows graphs for math only.
- [ ] Exam timer, zoom, answer key, self-grading, and grade thresholds work.
- [ ] Khmer essay grading returns a 0 to 75 score with feedback.
- [ ] A4 printing is clean.
- [ ] Focus room timer, presets, and soundscapes work.
- [ ] Scholarship portal shows all five sub-pages and eight programs.

**Quality and security**
- [ ] No private keys reach the user's device.
- [ ] Owner-only data rules hold for any synced data.
- [ ] Every AI output is validated before display.
- [ ] Every control works with a keyboard.
- [ ] Setup guide and test log are complete.

---

## 15. Known Corrections and Open Items

- **Exam countdown:** The original specification targeted August 2026, which has already passed. The Researcher must set the next official date.
- **Model and service choices:** Removed from this blueprint on purpose. The Chef and Coder choose them from the Capability Inventory and record the decision.
- **Curriculum content:** Not included in this document. The Researcher builds it from user-supplied or verified source material.
- **Scholarship launch:** The planned January 2027 launch must be confirmed by the user before it is shown as a date.
- **Open decisions for the user:** Whether to enable account sync in the first release; whether to allow uploaded study files; which trusted video channels to include.
