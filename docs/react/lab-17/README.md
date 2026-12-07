# Lab 17 — component tests and TypeScript

| Route | Source | What it is |
| --- | --- | --- |
| `/react/labs/lab-17/` | `src/content/labs/react/uk/lab-17.md` | the handout: a worked example of Vitest, React Testing Library, `user-event`, `vi.fn` and an axe check on `StarRating` (§4.3), Task 1 — the student's own tests in four files, checked by eight broken copies (§4.4), Task 2 — the app migrated to strict TypeScript under those tests in seven numbered steps (§4.5), checks and Vercel (§4.6); +1 point: CI/CD in GitHub Actions with a Vercel CLI deploy (§4.7); report, defence |
| `/uk/react/starters/lab-17.zip` | `starters/react/lab-17/` | the starter: «Бібліотека» in JavaScript, the Mock Service Worker server, the axe helper, the worked example and its tests, the given runtime and type tests for Task 2, the broken copies and their runner, unpacked by students into `react-labs/lab-17/` |
| `/uk/react/labs/lab-17/result.webp` | the reference solution | the page at 1280 px with two favourites in view («Місто», «Чарівник Земномор'я») and the form's three errors, in the handout's §1 |
| `/uk/react/labs/lab-17.pdf` | the handout, built by `python docs/web/build-handout.py lab-17 react` | the PDF the handout's `handout:` field links to (33 pages) |

Code lines in the PDF fit in about 75 characters, fewer inside a list item;
a longer line wraps to column 0. The handout's copy of
`tests/example/StarRating.test.jsx` is therefore Prettier's output at
`--print-width 75`: the same code as the file (width 80), with other line
breaks. Two lines still wrap: the badge URL in §4.7 and the runner's
«НЕ спіймана» sample line in §4.4. Rebuild the PDF after every handout
edit.

The plan the lab was built from is
[testing-typescript-and-ci-plan.md](testing-typescript-and-ci-plan.md).
Proposals 6–24 were taken as written when the instructor asked to start the
build (2026-12-07).

`solution/` (gitignored) holds: `reference/tests-js/` (the four test files
of Task 1, 17 tests), `reference/ts/` (the migrated `src/`, the tests in
TypeScript, the three tsconfig files and the ESLint config of step 3),
`lab-17.yml` (the §4.7 workflow, not yet run, see **Open**), `verify.sh`
(the whole chain from the published zip: starter → reference tests →
migration, every command), `shots.mjs` (headless Edge: loads, filters,
favourites, form, POST, overflow at 1280 and 390 px, screenshots) and
`README.md` with the defence answers.

## The app

Ten files in `src/`: `main`, `App`, `api/books`, `hooks/useBooks`,
`filterBooks`, `genres` (genre labels), and `components/` `BookFilters`,
`BookList`, `BookCard`, `SuggestionForm`. Imports have no extensions, so
the migration renames files without touching imports. A card is an
`<article aria-labelledby>` of its `<h3>`, so tests find one card by
`getByRole('article', { name })`; the `<li>` lives in `BookList`. «В обране»
keeps its accessible name (the star is `aria-hidden`) and carries
`aria-pressed`. The form validates by hand (no Zod or React Hook Form, unlike
ЛР-6) and links each error with `aria-describedby` and `aria-invalid` on a
local `Field`. Zod is a starter dependency used only from step 5 of Task 2.

`server/`, `tests/setup.ts`, `tests/server.ts`, `tests/axe.ts` and
`vite.config.ts` are given in TypeScript (the plan's reasons); before step 1
Vite and Vitest strip their types. Twelve books, three per genre (`novel`,
`fantasy`, `history`, `science`).

## How the checks work

- **Vitest projects** in `vite.config.ts`: `student` (`src/**/*.test.*`),
  `example`, `given` (`tests/api.test.ts`) and `types` (typecheck only,
  through `tsconfig.test.json`). `npm test` = student + example.
- **The broken copies.** `checks/broken/N/` holds one file and
  `meta.json` (`replaces` without extension, `title`). The
  `brokenVersion()` plugin swaps the module whose resolved path matches,
  case-insensitively (drive letters). Copies import through `@/…`.
  - **Vitest 5's `fsModuleCache`** (on by default, in
    `node_modules/.vitest-cache`) cached a test file's transform with the
    swapped import and served it to the next broken run: every run then saw
    broken copy 3. The config sets `fsModuleCache: !process.env.BROKEN`, so
    broken runs neither read nor write the cache.
  - `checks/run.mjs` checks the four file names under any of `.js/.jsx/.ts/
    .tsx`, runs the real code, then the eight copies up to four at a time,
    each `vitest run --project student --reporter=json --outputFile=…`,
    and prints Ukrainian lines only. 16–22 s on this machine.
- **`VITEST_DISABLE_EXPERIMENTAL_LOG`** is set in `vite.config.ts`:
  otherwise every `npm test` printed Vitest's «Testing types … is an
  experimental feature» warning because the `types` project exists.

## Where the build differs from the plan

- **Counts.** Reference tests 17 (filterBooks 4, BookCard 3, SuggestionForm
  4, App 6), not about 14: App has a separate search and genre test. The
  example has 5 tests (axe in its own test). `api.test.ts` has 3 (a string
  year and an unknown genre each rejected). The type tests are 11.
- **`src/genres.js`**, a tenth app file: the labels are needed by both
  `BookFilters` and `BookCard`, and a constant exported from a component
  file trips `react-refresh/only-export-components`.
- **Type tests are type-level only.** The plan's JSX lines with
  `@ts-expect-error` ran into `no-unused-expressions` and `noUnusedLocals`,
  and Prettier could wrap a long JSX line away from its comment. The tests
  use `ComponentProps`, `Pick<Props, 'book'>` (required), `Extract` on the
  `useBooks` result, `.not.toHaveProperty('books')` and
  `.parameter(2).toEqualTypeOf<Genre | 'all'>()`. The given files have no
  `@ts-expect-error`, so the plan's note on it outside `src/` is moot.
- **`fetchBooks(signal)`** keeps `signal` required; `api.test.ts` passes
  `new AbortController().signal`.
- **§4.7: `vercel link` and the Vercel commands from the repository root**,
  not inside `lab-17/`. Vercel's monorepo docs say «Vercel CLI should not be
  invoked from the subdirectory» (for `link --repo`); nothing settles it
  for Root Directory projects (see **Open**). The starter's `.gitignore`
  still lists `.vercel`. Actions are `actions/checkout@v7` and
  `actions/setup-node@v7` (latest majors on 2026-12-07), Node `lts/*` in
  both jobs, so `vercel build` runs on the Node the checks passed on. The
  `check` job also runs `format:check`, which §4.6 and the criteria grade
  (not in the plan's list).
- **Commits** (§4.6): one per test file, an optional
  `test: catch every broken version`, then `build:` (steps 1–4), `feat:`
  (step 5), `refactor:` (step 6), `test:` (step 7), and an optional
  `style: format lab 17 files` from §4.6 step 1 (`npx prettier --write
  <file>`, not `npm run format`: the starter has no `.prettierignore`, so
  that script would touch `tests/`, `server/` and `checks/`).
- **§4.7 badge in the PR branch** (step 4, before the red/green pull
  request of step 5): a break + fix pull request has a net-zero diff, and
  `paths` on `push` uses a two-dot diff of `main`'s old and new head, so
  without a real change in `lab-17/` the workflow wouldn't run after the
  merge. The `ci:` commit is pushed to `main` at the end of step 3, before
  the branch: the workflow's first run (`check` + `deploy`) happens there,
  and the pull request holds only the badge, the break and the fix.

## Verified (2026-12-07)

- From the published zip (`solution/verify.sh`): starter `npm test`, lint,
  format and build pass; `test:given` and `check:tests` fail. With the
  reference tests: 17 pass, «Спіймано 8 з 8». After the migration:
  `typecheck`, lint, format, tests, `test:given` 3/3, `test:types` 11/11,
  «Спіймано 8 з 8», build with `dist/mockServiceWorker.js`.
- **Each copy is caught by the intended test**, before and after the
  migration (which test catches which copy is in `solution/README.md`).
- **Intermediate states of Task 2:** after step 4 (TS configs, JS `src/`)
  `tsc -b` has 0 errors, lint is clean, tests pass; after step 5 also
  `test:given` 3/3.
- **Type tests fail** on an `any` BookCard props (2 tests, plus ESLint
  `no-explicit-any`), on `Genre = string` (3), on a non-union `useBooks`
  state (1, plus a `tsc` error in `App`); an unchecked `res.json()` passes
  `tsc` and the type tests and fails `api.test.ts` (2), as planned.
- **Vitest typecheck and unresolved imports.** When a type test imports a
  `.jsx` file or a missing module, TypeScript gives it its error type and
  the `expectTypeOf` checks on it pass silently; the run still exits 1,
  with the TS7016/TS2307 in «Unhandled Errors» and an `Errors` line. A
  top-level error in the test file also exits 1. The handout's «Як читати
  `npm run test:types`» says so.
- **ESLint (step 3):** `as const` passes `consistent-type-assertions:
  never`; `as`, `!` and `@ts-expect-error` with a description are errors;
  an `eslint-disable-next-line` in `src/` is a warning («has no effect …
  noInlineConfig») and the rule still reports. The given `.ts` files lint
  clean.
- **jest-dom 8.0.0** with Vitest 5: `toBeInvalid`,
  `toHaveAccessibleDescription` work; the matcher types reach `src/` tests
  through `tests/setup.ts` in `tsconfig.app.json`.
- **axe-core 4.14.1 in jsdom 31:** runs on `container`, no `region`
  violation; `color-contrast` is disabled in the helper.
- **TypeScript 6.0.3** + typescript-eslint 8.75 (peer `<6.1.0`); `tsc -b`
  with three tsconfigs and the given `vite.config.ts`, no TS18003;
  `main.tsx` imports `server/browser.ts` with no TS7016.
- **Headless Edge** (`shots.mjs`) on the starter's and the reference's dev
  servers and on the reference's `vite preview`: twelve books, search
  «жадан» → «Інтернат», genre science → three, two favourites → «Обране:
  2», empty form → three errors and three `aria-invalid`, valid form →
  `POST /api/suggestions` and «Дякуємо!», no console warnings, no
  horizontal overflow at 1280 and 390 px. MSW serves the books in the
  production build.
- Build size: the migrated app's main chunk is 310 kB (95 kB gzip), most of
  it Zod; the MSW worker module is a separate chunk.

## Open

- **§4.7 is not run against a real Vercel project.** To prototype on a
  throwaway `react-labs`-shaped repository with a Hobby account before
  students see it: `vercel link` from the root and what it writes
  (`.vercel/project.json` or `.vercel/repo.json`); `vercel pull/build/deploy`
  from the root applying Root Directory `lab-17` with npm workspaces; that
  `lab-17/vercel.json` (`git.deploymentEnabled: false`) is read from the
  Root Directory and stops only `lab-17`'s Git deploys; the global-change
  builds of the other projects. If the root-directory combination fails,
  fall back to decision 4's alternative and tell the instructor.
- Timed dry run (Timing in the plan): the cuts or given tsconfig files.
- ЛР-19's content and ЛР-1's «TypeScript з'явиться в ЛР 19» (decision 3).
- English translation, after the Ukrainian lab is merged.
