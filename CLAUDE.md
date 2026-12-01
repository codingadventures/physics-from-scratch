`AGENTS.md` (imported below) holds the hard rules for every agent in this repository and wins if the two ever differ.

@AGENTS.md

# Working with Gio (the author)

- **Keep it short.** Gio dislikes walls of text. Replies, docs and PR descriptions must be short and scannable: tables, bullets, one idea per line.
- **Gio knows C++, not TypeScript.** Explain TypeScript as it comes up, with a C++ comparison.
- **Design decisions are agreed with Gio first.** Propose, wait, then build. Log the result in `docs/plan/11-decisions`.
- **IDE:** Gio uses WebStorm and dislikes VS Code. Keep setup IDE-neutral (D-047).

# What this is

A public course: build a 2D rigid body physics engine in TypeScript, test-first. It is **not** "port Box2D to TypeScript". The learner comes up with their own solution and benchmarks it against an established engine. Box2D is a yardstick, never a template.

Stack: TypeScript, Vite, Vitest, Canvas 2D. Site: Astro on GitHub Pages. Live at https://codingadventures.github.io/physics-from-scratch/

# Vision (D-037, 2026-11-17)

- Vertical slice first. The bar is "explain 2D physics to your grandma", and it should be fun.
- **Gio writes the lessons himself**, because he is learning too. Do not write lessons for later modules. The agent-drafted M0 to M2 pills are first drafts for Gio to rewrite (OQ-21).
- Claude writes **study guides** instead: short, one per topic, with an index, in `docs/study/` (start from `integration.md`). Not lessons: no course voice, no exercises. Gio picks the next topic.

# Rules that are easy to forget

- **No solutions in this repo** (AGENTS.md rule 4). Stubs and tests only. Gio's solutions may go in a separate repo later (OQ-25).
- **The contract is frozen** (`docs/plan/02-contract`). Do not edit it.
- **PRs:** open a PR, never push to `main`. Merge only when **every** check on the head commit has completed green. No early auto-merge.
- **Subagents:** Sonnet drafts, Opus writes tests and reviews. Work inline by default (see `docs/plan/13-agent-plan`).

# Testing strategy (D-048)

Box2D is the oracle, used by kind of behaviour:

| Where | How |
|---|---|
| Physics fixes the answer (vector maths, integration, inertia, collision normal and depth) | Compare function by function against Box2D |
| Box2D made a design choice (contact points, solver, slop) | Score behaviour: penetration, energy, settle time, rest position |
| Edge cases Box2D does not define (zero-length `normalize`, zero mass) | Hand-written unit tests, each with its derivation |

Semi-implicit Euler (D-018) and the frozen step order integrate, collide, solve (D-033) stay as they are.

# Oracles

`starter/oracle/`, run with `npm run oracle` in `starter/`. Engines, scores and provenance: [`starter/oracle/README.md`](starter/oracle/README.md).

- **The TypeScript source of the Lite port (`lite.ts`, build scripts) is deliberately not in this repo.** Gio keeps it elsewhere, so learners only see compiled code. If it is missing, ask Gio. Never commit it.

# Site and visuals

- No M0 to M6 labels shown to readers. One course index, plus previous and next links on every lesson (D-041).
- Formulas are KaTeX: `$...$` inline, `$$...$$` displayed (D-040).
- Static diagrams are Excalidraw `.excalidraw.svg` files in `course/diagrams/` (D-043, [how to edit](course/diagrams/README.md)).
- Live canvas visuals stay **sharp, not hand-drawn**. Rough.js was tried and rejected (D-042).
- The in-browser editor at `/try/integrate/` is also embedded in the exercise page (D-045): CodeMirror 6, Sucrase, a TypeScript language service, a Web Worker runner, and a Box2D outline per body (blue = differs, green = matches). Code is in `site/src/lib/exercise/`. Progress is saved in the browser, with a zip download and upload.
- The Astro build reads visuals from `../starter/src`, so `site/` cannot build without `starter/` (OQ-24).

# Commands

| Task | Command |
|---|---|
| Set up everything, with IDE run configs (root) | `npm run setup:author` (learners: `npm run setup`) |
| Site dev server | `cd site && npm run dev` (port 4321, or the next free one such as 4322) |
| Site build | `cd site && npm run build` |
| Starter: all checks | `cd starter && npm run check` |
| Starter: CI's checks | `cd starter && npm run check:course` |
| One exercise | `cd starter && npm test -- ex1` |
| Demos | `cd starter && npm run demo:0` (port 5173) |
| Oracle scores | `cd starter && npm run oracle` |

Exercise tests fail until solved, so `npm run check` fails on a fresh checkout. CI uses `check:course` instead (D-035). Learner commands: [`starter/README.md`](starter/README.md). Site commands: [`docs/repo-structure.md`](docs/repo-structure.md).

# Open items

- **OQ-26:** who hosts the GitHub sign-in token service (a pass-through for the token exchange)? Not built until Gio answers. Local save and zip download stay (D-046).
- **Learner progress (D-046):** the learner's repo is a fork of a template. GitHub sign-in comes after OQ-26.
- **Backlog:** a side-by-side viewer page in the starter dev server, for local and Codespaces use. Details in `docs/plan/10-backlog`.
- **Untested:** the dev container, Codespaces and WebStorm's dev container support (D-047, OQ-28). Gio has not tried them yet. The plain local path is the safe one.
- **Rewrites:** the M0 to M2 pills, at Gio's pace. Batch B (M3, M4) stays paused.
- **Study guides:** only integration is written. Topics and statuses: [`docs/study/README.md`](docs/study/README.md).

# Where things are

[`docs/repo-structure.md`](docs/repo-structure.md) is the folder map, with a short explanation of Astro and how the site uses it. The root [`README.md`](README.md) lists every doc.

[`docs/plan/INDEX.md`](docs/plan/INDEX.md) is the plan's map and holds statuses. `docs/plan/11-decisions` and `12-open-questions` hold every decision and question by id (D-xxx, OQ-xx). Update them when you decide something.
