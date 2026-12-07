# Web Development 2026

One Astro + Tailwind CSS v4 project for the whole course:

| Path | What |
| --- | --- |
| `/` | Course hub |
| `/en/…` | English versions of the same routes; untranslated pages fall back to Ukrainian (see [Languages](#languages-and-translations)) |
| `/<course>/` | Course landing page |
| `/<course>/lectures/`, `/<course>/lectures/<lecture>` | Lecture index and slide decks (keyboard-driven, print to PDF) |
| `/<course>/labs/`, `/<course>/labs/<lab>` | Lab index and assignments |
| `/<course>/labs/<lab>/task` | Practical-task brief (ТЗ), when the lab has one |
| `/lectures/*`, `/labs/*` | Legacy Web Development addresses redirect to the course-prefixed routes; PDFs and ZIPs remain under `/labs/` |

## Quick start

Requires Node `>=22.12.0` (see `package.json` `engines`; the project targets Node 24 via `volta`).

```bash
npm install
npm run dev      # http://localhost:4321/web-development-2026/
```

| Command           | Action                                                              |
| ----------------- | ------------------------------------------------------------------- |
| `npm run dev`     | dev server                                                          |
| `npm run start`   | dev server (alias)                                                  |
| `npm run build`   | static build → `./dist`                                             |
| `npm run preview` | serve the production build                                          |
| `npm run check`   | `astro check` (types)                                               |
| `npm run mockup`  | local Courtly preview (requires the ignored reference mockup files) |

## Deck hotkeys (`/<course>/lectures/*`)

`→` `Space` next · `←` previous · `Home`/`End` first/last · `N` speaker notes ·
`F` fullscreen · `T` light/dark · `Ctrl+P` export to PDF

## Layout

```
src/
├─ pages/
│  ├─ [...locale]/                shared pages for both languages (optional `en` segment)
│  │  ├─ index.astro              course hub
│  │  └─ [course]/                course landing, lectures and labs
│  ├─ labs/                       legacy redirects + ЛР-7 check/report routes
│  └─ lectures/                   legacy redirects
├─ content/
│  ├─ labs/<course>/<locale>/     one .md per lab assignment (`uk/` or `en/`; the `labs` collection)
│  └─ tasks/<course>/<locale>/    one .md per practical-task brief, id-linked 1:1 to its lab
├─ i18n/       index.ts (locales, link helpers) · ui.ts (interface strings)
├─ content.config.ts              schemas for `labs` and `tasks`
├─ layouts/   BaseLayout (shared <html>/<head>) · DeckLayout (fullscreen deck) ·
│             LabLayout (lab reading shell: article + "on this page" rail)
├─ components/ SiteHeader/Footer · ThemeToggle · deck (Slide, DeckChrome, RichText) ·
│               lab (LabHeader, AcceptanceChecklist, PricingMockup, MockupLightbox,
│                    CourtlyMockup, CourtlyCompare, InstructorAnswers) · OnThisPage, PrevNext, Breadcrumbs
├─ data/
│  ├─ site.ts                     contact destination + course-relative section definitions
│  ├─ courses.ts                  course registry
│  ├─ courtly-mockup.json         lab-7 mockup captures' section offsets (generated)
│  └─ lectures/<course>/<locale>/ shared schema + lecture decks, found by glob (no hand-written list)
├─ lib/        paths.ts (withBase) · labs.ts (course-aware lab/task lookups) · utils.ts (cn)
├─ scripts/    deck.ts (deck navigation + theme) · docs.ts (lab scrollspy, ToC, theme, copy buttons) ·
│              courtly-check.ts (client-side grader behind the lab-7 auto-check route) ·
│              courtly-report.ts (the lab-7 student report, carried in its link) ·
│              courtly-spec.ts + courtly-compare.ts (the report's mockup comparison)
└─ styles/     global.css (design tokens, single Tailwind entry, hub styles) ·
               deck.css (deck-only, scoped to .deck-page) ·
               lab.css (lab-only, scoped to .lab-page, deliberately unlayered)

plugins/
└─ base-links.mjs   rewrites root-relative URLs in Markdown bodies for the GitHub Pages base path

public/             served at the site root, so a file's URL is its path below public/
├─ uk/<course>/     downloads for the Ukrainian pages; <course> is `web` (Web Development) or `react`
│  ├─ labs/         handout PDFs, plus a lab-N/ folder for the images a lab page shows
│  └─ starters/     starter zips and asset packs, built from starters/ below
└─ en/<course>/     the same for the English pages

starters/           the source of each zip: <course>/<name>/ becomes public/uk/<course>/starters/<name>.zip
├─ web/
│  ├─ courtly-assets/           design asset pack (tokens, images, spec)
│  ├─ courtly-booking-starter/  a catalogue app with seeded JS defects to debug
│  ├─ en/                       English versions, same names; <course>/en/<name>/ becomes public/en/<course>/starters/<name>.zip
│  ├─ flowtask-starter/         a landing page to audit and fix
│  ├─ js-basics-starter/        pure data functions with provided node --test tests
│  ├─ layout-lab-starter/       responsive-layout code challenges
│  ├─ showfinder-starter/       a TVmaze API app to build from AI drafts, with a stubbed-fetch self-check
│  ├─ showfinder-ts-starter/    a TVmaze app to migrate from JavaScript to TypeScript, with type checks and node --test tests
│  └─ watchlist-starter/        a DOM app to build from AI drafts, with an in-browser self-check
└─ react/                       named after the lab, since the zip unpacks into the student's lab-N/ folder
   ├─ lab-2/                    configuration, styles and data for writing ЛР-2's components by hand
   ├─ lab-3/                    a working app in one component, for ЛР-3 to split by its component tree
   ├─ lab-4/                    ЛР-3's components plus a filter function, for ЛР-4 to add state and an effect
   ├─ lab-5/                    a booking form with no event handlers, for ЛР-5 to wire up one event at a time
   ├─ lab-6/                    ЛР-5's booking form plus a phone field, a fake server and date helpers, for ЛР-6's schema, form library and Action
   ├─ lab-7/                    a coffee-bean product page with duplicated and seeded-buggy code, stubs and given Vitest tests, for ЛР-7's code challenges
   ├─ lab-8/                    ЛР-7's reference solution plus first-attempt tabs, a cart button, analytics and stubs with given Vitest tests, for ЛР-8's code challenges
   ├─ lab-10/                   ЛР-8's reference solution grown into a three-page shop organised by file type, with app-level tests and structure rules, for ЛР-10 to move into a hybrid structure
   ├─ lab-11/                   a barista's order queue with a form on several useState, a given queue reducer with seeded defects, stubs and given Vitest tests, for ЛР-11's code challenges
   ├─ lab-12/                   ЛР-11's reference solution with the queue passed down as props, a stop-list panel, context and provider stubs and given Vitest tests, for ЛР-12's code challenges
   ├─ lab-13/                   a cinema site with given pages, middleware stubs, a routing walkthrough blog and given Vitest tests, for ЛР-13's step-by-step tasks
   ├─ lab-14/                   ЛР-13's reference solution with its data on a Mock Service Worker server, a fetch / Axios / TanStack Query / React Router tab panel, naive and stub data hooks, client stubs, a three-tab walkthrough blog and given Vitest tests, for ЛР-14's step-by-step tasks and its +1 loader tab
   └─ lab-17/                   a small JavaScript library app on a Mock Service Worker server, eight seeded broken copies with a runner, an axe helper, a worked-example test and given runtime and type tests, for ЛР-17's own tests and its TypeScript migration
```

See `docs/agents/design-system.md` for which stylesheet owns what and how
theming differs between the hub, decks, and labs.

## Languages and translations

Ukrainian is the primary language and keeps its unprefixed URLs. English lives
under `/en/…`, in development and on the deployed site alike.

**Add an interface string.** Add the key to both the `uk` and `en` objects in
`src/i18n/ui.ts`, then read it in a component through
`useTranslations(locale)`. Never hard-code visible text, `aria-label`s or
copy-button labels in a component.

**Add a lab (or task, or lecture) translation.** Only new files, no code. One
PR translates one lab, together with its task, its English PDF and its
starter, if it has one:

1. Copy the Ukrainian file into the sibling `en/` folder with the same file
   name: `src/content/labs/<course>/en/<lab>.md`, likewise
   `src/content/tasks/<course>/en/` and `src/data/lectures/<course>/en/`.
2. Do not add a `lang:` field — the folder is the language.
3. A lecture deck exports `summary`, `deckTitle` and `slides`.
4. Check with `npm run dev` or `npm run build`.
   Restart the dev server after adding the first English file for a page:
   Markdown links to it are resolved once, at startup.
5. For a lab's PDF handout, run `docs/web/build-handout.py` with `--lang en`.
   The usage at the top of the script says what to put in `handout:` and how
   to mark the deadline.
6. For a lab's starter, copy `starters/<course>/<name>/` into the sibling
   `en/` folder, `starters/<course>/en/<name>/`, and translate everything in
   it a student reads: task text on its pages, comments, its README. `git add`
   it, pack it with `docs/web/build-pack.py`, and link the English lab to the
   English zip, `/en/<course>/starters/<name>.zip`.

**Write the English text** to the same rules in every translation:

- Sentence case for the title and headings, as in the English interface:
  “Setting up a development environment”, not “Setting Up a Development
  Environment”. Names keep their capitals.
- Address the reader as “you” throughout: “you must be able to explain…”,
  not “students must…”.
- Translate everything a student reads or sends, the email subject included:
  `[Web] Lab 1: …`, not `[Веб] ЛР-1`.
- Name things as the English interface does in `src/i18n/ui.ts`: «ЛР-2» is
  “Lab 2”, «ТЗ» is “assignment”, «ІЗ» is “individual assignment”.
- Keep the Ukrainian file's sections and their numbers, so a section number
  means the same in both languages. If the Ukrainian file skips a number, fix
  both files in the same PR.

A lab and its task are checked independently: while one is missing, the
English list links to the Ukrainian page marked “In Ukrainian”. Content that
exists only in `en/` is not shown in the Ukrainian list.

## Per-lab starter kits and asset packs

Some labs need a standalone starter project or a downloadable asset pack —
e.g. a deliberately imperfect landing page to audit, or a design spec with
images. These live in `starters/<course>/` (listed in the tree above), each
with its own `README.md` explaining what it's for and which lab it belongs
to. A new one follows the same pattern: its own directory, named like the zip
it becomes, its own README, and a line in the tree. `docs/web/build-pack.py`
packs it; the Courtly asset pack has its own script,
`docs/web/lab-7/build-pack.py`, which adds the spec and the mockup captures.
Its English version is part of the lab's translation (see
**Languages and translations**). Once a starter has one, make every later
change to its code or assets in both folders and pack both zips: nothing
copies one into the other.

## Deploy

GitHub Pages project site at `https://denysmatsevych.github.io/web-development-2026/`,
via `.github/workflows/deploy.yml` on push to `main` (`withastro/action`
installs, builds, and uploads the site; a second job deploys it). `base` in
`astro.config.mjs` must stay equal to the repository name.

This workflow only runs on push to `main`, after merge — it does not gate
pull requests. PR checks run separately via `.github/workflows/pr-check.yml`
and run `astro check` and a build on every pull request; the build includes
the English routes, so a broken translation fails there.

A lab's client-side tooling may need a build-time environment variable to
work fully (e.g. an API key for a feature that degrades gracefully without
one). `deploy.yml` threads these through as repository variables — check its
own comments for what's currently wired up and why, rather than expecting an
exhaustive list here.

## Docs

Each course has its own folder under `docs/`: `docs/web/` for the
`web-development` course and `docs/react/` for `react`. A course folder holds
the course plan, the course's guides and build scripts, and one `lab-N/`
folder per lab that needs instructor notes or tooling. Instructor-only
material goes in the lab's gitignored `solution/`; its `answers.json` is the key of the lab's
answer-choice tasks, which the dev server shows on the lab page (format in
`src/components/InstructorAnswers.astro`). Docs that serve every
course (`docs/agents/`, the deck guide, site-wide plans) stay at the top of
`docs/`.

- [docs/web/course-plan.md](docs/web/course-plan.md) — Web Development: the programme's tables and how the site maps to them
- [docs/react/course-plan.md](docs/react/course-plan.md) — React: the programme's tables, presentation topics and how the site maps to them
- [docs/presentation-app-guide.md](docs/presentation-app-guide.md) — how the slide deck is built
- [docs/web/lab-1-implementation-guide.md](docs/web/lab-1-implementation-guide.md) — lab implementation notes and project conventions
- [docs/web/individual-assignment-implementation-guide.md](docs/web/individual-assignment-implementation-guide.md) — individual assignment (ІЗ) implementation notes

## For AI agents

See `AGENTS.md` — tech stack, commands, architecture, and which
`docs/agents/*.md` file to read before reviewing a PR, writing a commit, or
touching styles/components.
