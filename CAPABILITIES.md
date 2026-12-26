# Capability Inventory — Study Sanctuary

Recorded before the build, per PROJECT_SUMMARY_v2.md §3. Updated when a capability changes.

| Capability | What it does | Connected / working | Limits | Assigned role & task |
|---|---|---|---|---|
| Workspace shell + Node.js runtime (20.x sandbox) | Run scripts, tests, local server | Yes | Sandbox Node 20.20.2; deployment uses Node 26 LTS Alpine | Coder: server, tests, shared engine |
| npm registry | Fetch build-time assets (KaTeX, Khmer/Latin fonts) | Yes | Build time only — assets are vendored into the repo; zero runtime npm dependencies | Designer/Coder: typography + math typesetting |
| Managed browser (Chromium/Playwright) | Exercise user workflows, screenshots | Yes | Development/testing only | Coder/Chef: walkthrough, bilingual checks |
| Git / GitHub sync | Source of truth for the repository | Yes (server-managed) | Branch `appjet` | Chef: versioned delivery |
| AppJet deployment (Docker, Alpine) | Build and host the web app | Yes | Free plan: 1 GB RAM / 1 vCPU; no persistent disk or custom domain | Coder: live delivery |
| Server-side runtime secrets store | Hold private keys off-device | Yes, but no AI provider keys are configured | No external AI provider may be added without user approval (blueprint §3.4 / directive) | Coder: keep any future key server-side only |
| Static file + JSON storage layer (owned code) | Offline-first device storage, server cache, optional owner-only account sync | Yes | Free plan has no persistent disk — account records reset on redeploy (documented) | Coder: data layer |
| External AI model provider | Answer open-ended problems, grade essays, parse formulas | **Not configured / not approved** | Blueprint forbids adding external services without approval | Chef decision: build the on-server **Study Engine** instead (deterministic parser, solver, rubric grader, exam generator). Honest labeling; optional provider can be added later through a server-only env key. |
| YouTube public search + oEmbed endpoint | Curated Cambodian video lessons with embed verification | Yes (server-side fetch, no API key) | Depends on network availability; results cached on server and device; embed check required | Researcher/Coder: Video Classroom |
| Email delivery | Verify accounts / send waitlist mail | **Not configured** | No SMTP capability | Decision: accounts are optional, email format validated, verification mail deferred; waitlist stored locally + server-side list. Documented limitation. |
| SMTP / external database / other add-ons | — | Not connected | — | Not added (would require user approval). |

## Decision log (Chef)

- **D-01 — AI layer.** No model provider is connected and the blueprint directive forbids adding external services without approval. All "AI assistant" features are served by the server-side Study Engine (formula parser, step solver, Khmer essay rubric grader, exam paper generator). Outputs carry a "verify with your teacher" note. Inputs are validated and rate-limited server-side. No secrets reach the device.
- **D-02 — Accounts.** Sign-in is optional. Accounts use scrypt-hashed passwords and HMAC-signed HttpOnly session cookies. Sync is owner-only. Because no mail service exists, email verification mail is deferred (see limitations).
- **D-03 — Visual system.** Color roles follow design_prompt.txt and the reference images' hues (sky-blue glow, warm yellow, purple ink, pale lavender surfaces) mapped to coral primary / pink secondary / yellow tertiary / near-black ink / pale sky background. Four themes: Aurora Dawn, Blossom Dusk (bright/medium), Midnight Nebula, Emerald Tide (dark).
- **D-04 — Stack.** Zero-dependency Node HTTP server + vanilla ES modules front end with vendored KaTeX and self-hosted Kantumruy Pro (Khmer) + Quicksand (Latin) fonts. No build step required at runtime.
- **D-05 — Video classroom.** Server queries YouTube public search, filters with a trusted-channel allowlist and checks embedding through oEmbed before returning results; cached server-side and on device; manual refresh bypasses cache.
- **D-06 — Exam date.** The original August 2026 date has passed (today is 2026-12-26). The next national BACII exam window is shown as the MoEYS grade-12 examination in mid-August 2027, explicitly labeled provisional until MoEYS publishes the official 2027 calendar, and editable in Settings as a verified date override.
- **D-07 — Curriculum content.** Authored as content packs aligned to the MoEYS Grade 12 curriculum (34 lessons, 56 formula cards, 168 tiered examples). Every formula card carries a source note; uncertain items carry errata notes. Recommended final verification against official MoEYS textbooks is recorded in the handoff notes.
