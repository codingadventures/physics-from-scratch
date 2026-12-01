# Repository map

Short tour of the folders, then what Astro is. Getting started is in the [root README](../README.md); statuses and decisions are in [docs/plan/INDEX.md](plan/INDEX.md).

## Folders

```
physics-from-scratch/
  README.md  AGENTS.md  CLAUDE.md   entry points (README for learners, the others for agents)
  LICENSE  LICENSE-CONTENT          MIT for code, CC BY 4.0 for written content
  course/        the lessons (Markdown)
  starter/       the TypeScript project the learner works in
  site/          the website (Astro)
  docs/          plan, decisions, study guides, this file
  .github/       CI and the GitHub Pages deploy
  .devcontainer/ dev container (untested, see starter/README.md)
```

| Folder | What is in it | Who edits it |
|---|---|---|
| `course/m0..m2/` | One `.md` per pill (`pill-1.4-integration.md`) and per exercise page (`exercise-1.md`). `course/diagrams/` holds Excalidraw `.excalidraw.svg` files ([how to edit](../course/diagrams/README.md)) | Gio (agents drafted the first versions) |
| `starter/src/` | The engine: `math/`, `dynamics/`, `world/`, `broadphase/`, `narrowphase/`, `solver/`. Exercise files are **stubs** that throw `TODO`; the learner fills them in. Commands: [starter/README.md](../starter/README.md) | The learner. Agents never write solutions |
| `package.json`, `scripts/setup.mjs` | Root entry point: `npm run setup` (learners) and `setup:author` (installs the site too, generates IDE run configs). Other root scripts forward to `starter/` and `site/` | Agents |
| `starter/src/trace/`, `render/`, `visuals/`, `demos/` | Given code: the step recorder, debug drawing, the interactive visuals and the `npm run demo:N` pages | Agents |
| `starter/tests/` | One test file per exercise (`ex0`, `ex1`, `ex2` so far). They fail until solved | Agents |
| `starter/test-helpers/` | Shared test tools: `expectClose`, seeded random numbers, scene builders | Agents |
| `starter/oracle/` | Box2D Lite and Box2D 2.4 as compiled yardsticks, plus the scoring harness. See [starter/oracle/README.md](../starter/oracle/README.md) | Agents |
| `site/` | The website. Details below | Agents |
| `docs/plan/` | The plan: one numbered folder per section, each with a `README.md` and a status. `11-decisions` and `12-open-questions` are the log | Agents, with Gio's agreement |
| `docs/study/` | Study guides for Gio, one per topic. Not lessons ([index](study/README.md)) | Claude writes, Gio reads |
| `.github/workflows/` | `ci.yml` runs checks on every PR. `pages.yml` deploys the site on every push to `main` | Agents |

Not created yet: `journal/` (Gio's own posts).

### How the pieces connect

```
course/*.md ──────────────┐
starter/src/visuals/* ────┼──> site/ (Astro build) ──> GitHub Pages
starter/src/dynamics/*.ts ┘
starter/ ──> npm test / npm run oracle   (what the learner runs locally)
```

The site does not copy `course/` or `starter/`. It reads them in place at build time, so `site/` cannot build without them.

## What is Astro?

Astro is a **static site generator**. You write pages, it turns them into plain HTML files at build time, and those files are all that GitHub Pages serves. No server runs. Think of it as a compiler from pages to HTML.

Two ideas matter here:

- **Content collections.** Astro can treat a folder of Markdown files as data, check each file's header (title, id, minutes) against a schema, and let pages loop over them.
- **Islands.** Pages ship almost no JavaScript by default. Anything interactive is a small piece of code that loads only where it is used.

### How this site uses it

| Need | Where | How |
|---|---|---|
| Read the lessons | `site/src/content.config.ts` | A collection that loads `../course/m*/*.md` in place. A lesson's URL comes from its `id` header (`/course/1.4/`) |
| One page per lesson, with previous and next links | `site/src/pages/course/[...slug].astro` | One template, run once per lesson at build time |
| Page frame and styling | `site/src/layouts/Base.astro` | Shared layout |
| Formulas | `site/astro.config.mjs` | KaTeX renders `$...$` at build time |
| Interactive visuals | `site/src/lib/visuals.ts` | A lesson holds `<!-- visual: id -->`, which GitHub hides. The site swaps it for the real widget from `starter/src/visuals/`, loaded on demand |
| In-browser exercise editor | `site/src/lib/exercise/` and `site/src/pages/try/` | Plain TypeScript in the browser: CodeMirror, Sucrase, a Web Worker |
| Deploy | `.github/workflows/pages.yml` | Builds `site/` and publishes it on every push to `main` |

### Commands (run in `site/`)

| Command | Does |
|---|---|
| `npm run dev` | Dev server with live reload (port 4321, or the next free one) |
| `npm run build` | Writes the finished site to `site/dist/` (what CI checks) |
| `npm run preview` | Serves `dist/` so you can see the real build |

Docs: https://docs.astro.build. Decisions behind this: D-038 (Astro and Pages), D-040 (KaTeX), D-041 (navigation).
