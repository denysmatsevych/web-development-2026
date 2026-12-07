# Plan: React ЛР-17 «Тестування React-компонентів (Vitest, React Testing Library, axe) та інтеграція TypeScript»

Status: built on 2026-12-07 on `feat/react-lab-17`, with proposals 6–24
taken as written when the instructor asked to start the build.
[README.md](README.md) describes the lab as built and lists every change
from this plan; where they differ, the README is right. Proposed on
2026-12-07 on `docs/react-lab-17-plan`; decisions 1–5 were settled with the
instructor before the plan was written. Reference tests, the reference migration,
the CI workflow that passes and any answers to the defence go only in the
gitignored `solution/` folder next to this file, never in this plan, the lab
README or a PR body. Once the lab is built, the lasting facts move to
`docs/react/lab-17/README.md`.

## Context

From [../course-plan.md](../course-plan.md), row 3.7:

- **Тема:** «Тестування React-компонентів (Vitest, React Testing Library,
  axe)», Лабораторна 17 (2 год.)
- **Самостійна робота:** «Написання юніт- та інтеграційних тестів» (2 год.)
- **Читання:** Допоміжна 6, 7, 12
- **Position:** the last lab of Part 3, before ПМК 2 (ЛР 18). ЛР 16 (code
  splitting, Suspense) is not built yet. ЛР-17 doesn't depend on it.

The instructor asked to add two topics that the programme places elsewhere:

- **«Інтеграція TypeScript у React-застосунки (типізація props, state,
  API)»** is row 4.3 (ЛР 19), and Лекція 8 (row 4.2) is «TypeScript у React
  та розгортання в CI/CD (Vercel)». So ЛР-17 practises TypeScript before the
  lecture, and the readings carry the topic, as in ЛР-11.
- **«Розгортання CI/CD в GitHub»** comes from Лекція 8 and the final project's
  stage 4. In ЛР-17 it is an extra task worth +1 point.

The instructor wants **low-to-medium complexity**: a small app and short
tasks, unlike ЛР-13/14.

What earlier labs left for this one:

- **Given tests since ЛР-7.** Students have read and run Vitest + React
  Testing Library tests (`render`, `screen`, `getByRole`, `user-event`,
  `findBy…`, MSW's `server.use` in ЛР-14) but have never written one. ЛР-17 is
  the first lab where students write the tests themselves.
- **ARIA without automated checks.** ЛР-6 added `aria-invalid` and
  `aria-describedby`, and ЛР-8 built tabs by the ARIA APG pattern. Nothing has
  checked accessibility automatically until now, and axe is new.
- **JavaScript only.** ЛР-1 chose create-vite's JavaScript template, and its
  handout says «TypeScript з'явиться в ЛР 19» (§4.2, «Чому так»). Moving
  TypeScript to ЛР-17 makes that sentence wrong. What ЛР-19 becomes is
  decided later (decision 3). Until then, the sentence and
  `docs/react/lab-1/README.md` («TypeScript is ЛР 19») stay as they are and
  are listed under **Open** below.
- **Vercel through its Git integration.** Every lab is its own Vercel project
  with Root Directory `lab-N`, deployed on every push. ЛР-1's README explains
  the cost: a change outside the `lab-*` folders counts as a global change
  and deploys every project. That matters for the CI task (see §4.7).

### What the lab is for

Students write their own tests for a small React app: unit tests for a pure
function and a component, a component test for a form, an integration test of
the whole app against a mock server, and accessibility checks with axe. Then
they migrate the same app from JavaScript to TypeScript, with those tests as
the safety net: the migration adds types and must not change behaviour, so
the tests have to stay green.

**Why tests first, then TypeScript** (decision 6): the tests are the lab's
main topic (row 3.7). They also give the migration a real-world purpose:
"refactor under tests". The alternative order (TypeScript first, tests in
TypeScript from the start) is listed under **Considered, not used**.

**How the student's tests are checked** (decision 2): the starter ships
**broken versions** of the app's files, each with one defect. A given script
runs the student's tests once on the real code and once per broken version. A
task is done when the tests pass on the real code and fail on every broken
version. This is mutation testing in miniature, with hand-made mutants. The
script reports only "caught / not caught" per broken version.

### The readings

To be checked again when the lab is built (dates, anchors, versions).

| Page                                                                                                                                                                                                                                                                                                                                                                           | Use                                                                                                                                                           |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Testing Library: [Guiding Principles](https://testing-library.com/docs/guiding-principles), [About Queries → Priority](https://testing-library.com/docs/queries/about#priority), [user-event: Introduction](https://testing-library.com/docs/user-event/intro)                                                                                                                 | test what the user sees; `getByRole` first; `userEvent.setup()` before `render` (Task 1)                                                                      |
| Kent C. Dodds: [Common mistakes with React Testing Library](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)                                                                                                                                                                                                                                            | `screen`, `findBy` instead of `waitFor` + `getBy`, `queryBy` only for absence (Task 1)                                                                        |
| Kent C. Dodds: [The Testing Trophy and Testing Classifications](https://kentcdodds.com/blog/the-testing-trophy-and-testing-classifications)                                                                                                                                                                                                                                    | unit, integration, end-to-end; why integration tests get most of the effort (Task 1, defence)                                                                 |
| Vitest: [Mocking → Functions](https://vitest.dev/guide/mocking/functions), [`vi.fn`](https://vitest.dev/api/vi#vi-fn), [Testing Types](https://vitest.dev/guide/testing-types)                                                                                                                                                                                                 | `vi.fn()` for callback props; `expectTypeOf` and `--typecheck` for the given type tests (Tasks 1, 2)                                                          |
| MSW: [Network behavior overrides](https://mswjs.io/docs/best-practices/network-behavior-overrides)                                                                                                                                                                                                                                                                             | `server.use()` for one test's server error (Task 1); students met it in ЛР-14's tests                                                                         |
| Deque: [axe-core API](https://github.com/dequelabs/axe-core/blob/develop/doc/API.md), [rule descriptions](https://github.com/dequelabs/axe-core/blob/develop/doc/rule-descriptions.md)                                                                                                                                                                                         | what `axe.run` returns; which rules exist; which need layout (colour contrast) and so cannot run in jsdom (Task 1)                                            |
| react.dev: [Using TypeScript](https://react.dev/learn/typescript)                                                                                                                                                                                                                                                                                                              | props, `useState`, `useReducer`, events, `children` (Task 2)                                                                                                  |
| TypeScript Handbook: [Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html), [Narrowing → Discriminated unions](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#discriminated-unions)                                                                                                                                              | type aliases, literal unions, narrowing on `status` (Task 2)                                                                                                  |
| [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/docs/basic/getting-started/basic_type_example)                                                                                                                                                                                                                                                   | typing props, events and forms (Task 2)                                                                                                                       |
| Vite: [Features → TypeScript](https://vite.dev/guide/features#typescript)                                                                                                                                                                                                                                                                                                      | «Vite only performs transpilation on `.ts` files and does NOT perform type checking», so the build script runs `tsc -b` first (Task 2)                        |
| typescript-eslint: [Getting Started](https://typescript-eslint.io/getting-started/), rules [`no-explicit-any`](https://typescript-eslint.io/rules/no-explicit-any/), [`consistent-type-assertions`](https://typescript-eslint.io/rules/consistent-type-assertions/), [`no-non-null-assertion`](https://typescript-eslint.io/rules/no-non-null-assertion/)                      | the ESLint config for `.ts`/`.tsx` and the lab's three extra rules (Task 2)                                                                                   |
| Zod: [Basic usage](https://zod.dev/basics), [Type inference](https://zod.dev/basics#inferring-types)                                                                                                                                                                                                                                                                           | the API response checked at runtime, with the `Book` type taken from the schema (`z.infer`) (Task 2); students used Zod in ЛР-6                               |
| GitHub Docs: [Quickstart for GitHub Actions](https://docs.github.com/en/actions/get-started/quickstart), [Workflow syntax](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax) (`on.<event>.paths`, `jobs.<id>.needs`, `if`), [Using secrets](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets) | the workflow, its two jobs, the secrets (§4.7)                                                                                                                |
| Vercel: [How can I use GitHub Actions with Vercel?](https://vercel.com/kb/guide/how-can-i-use-github-actions-with-vercel) (published 2026-07-23, updated 2026-12-07), [Git configuration → `git.deploymentEnabled`](https://vercel.com/docs/project-configuration/git-configuration)                                                                                           | `vercel pull` / `vercel build` / `vercel deploy --prebuilt`; `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`; Git deployments off for one project (§4.7) |

Допоміжна 6, 7 and 12 in the course plan are to be matched to these at
build time. The readings table in the handout lists them first.

**Considered, not used:**

- **TypeScript first, then tests in TypeScript:** the tests would lose their
  role as the safety net of the migration, and the migration would come
  before the lab's main topic. The time would be about the same.
- **Coverage thresholds** (`@vitest/coverage-v8`): a percentage says which
  lines ran, not whether a test would notice a bug. The broken versions check
  the second. Coverage is a defence question.
- **`vitest-axe`:** last release 0.1.0 (January 2025). **`jest-axe` 11**
  bundles its own `axe-core` 4.12 and types its matcher for Jest, so a typed
  Vitest setup would need a module augmentation. The lab uses `axe-core`
  4.14 directly through a small given helper (decision 12).
- **`eslint-plugin-jsx-a11y`:** a static check, a different layer from the
  rendered DOM that axe checks. Defence question only.
- **Type-aware linting** (`recommendedTypeChecked`, `no-unsafe-return`): it
  would catch `return res.json()` typed as `Promise<Book[]>`, but it needs
  `parserOptions.projectService` and slows `npm run lint`. The given
  `tests/api.test.ts` catches the same mistake at runtime instead
  (decision 15).
- **TypeScript 7** (the native compiler, create-vite 9.4's default for the
  React TS template with Oxlint): `typescript-eslint` 8.74 supports only
  `>=4.8.4 <6.1.0`. create-vite itself pins `typescript ~6.0.3` when ESLint is
  chosen, so the lab does the same (decision 13).
- **Playwright / end-to-end tests:** outside row 3.7's scope and too heavy
  for 80 minutes. Defence question (the testing trophy).
- **CI through Vercel's Git integration only** (a required GitHub check plus
  Vercel's own deploy): the instructor chose the full chain, where Actions
  checks first and deploys only after the checks pass (decision 4).

## The app: «Бібліотека»

A new Vite app (React 19, Vite 8, Vitest 5, the usual ESLint and Prettier
config, MSW 3 as in ЛР-14), unpacked into `react-labs/lab-17/`. It reuses no
earlier lab's solution, so the branch can be pushed whenever the lab is
ready.

One page, about 250 lines of app code in nine files. A catalogue of twelve
books loaded from `/api/books`, a search field and a genre filter, an «В
обране» button on each card with a count in the header, and a form «Запропонувати
книжку» that posts to `/api/suggestions`.

```
lab-17/
  index.html
  package.json          scripts: dev, build, lint, test, test:given, check:tests, format
  vite.config.ts        React plugin, msw/vite ('worker-only', as in ЛР-14), `@/` → `src/`, the broken-version swap, Vitest config (four projects, see below); given in TypeScript
  eslint.config.js      the JS config from earlier labs
  jsconfig.json         `@/*` paths for the editor, as in ЛР-10/14; deleted in step 2 of Task 2
  tsconfig.test.json    given: extends tsconfig.app.json, adds `tests/` minus `tests/example/`; used only by `test:types` (unused until Task 2)
  .gitignore            create-vite's, plus `.vercel` (for §4.7's `vercel link`)
  src/
    main.jsx            starts the MSW worker (in production too, as in ЛР-14), then renders <App />
    App.jsx             query, genre and favourites state; renders the parts below
    api/books.js        fetchBooks(signal), sendSuggestion(data)
    hooks/useBooks.js   { status: 'loading' } | { status: 'error', message } | { status: 'success', books }, plus reload()
    filterBooks.js      filterBooks(books, query, genre): pure, case-insensitive, title and author
    components/
      BookFilters.jsx   search input + genre <select>, both labelled
      BookList.jsx      <ul> of BookCard, or «Нічого не знайдено»
      BookCard.jsx      title (h3), author, year, genre, «В обране» button with aria-pressed
      SuggestionForm.jsx title, author, email; errors with aria-invalid + aria-describedby; pending state; «Дякуємо…» after success
  server/               MSW handlers, given in TypeScript (browser.ts, handlers.ts, books.ts with the twelve books), as ЛР-14's root server/
  example/
    StarRating.jsx      the worked example's component (not part of the app)
  tests/
    setup.ts            jest-dom, MSW server (listen / resetHandlers / close)
    server.ts           the MSW server for tests, exported for `server.use()`
    axe.ts              given helper: expectNoAxeViolations(container)
    example/StarRating.test.jsx   the worked example's tests
    api.test.ts         given runtime tests for Task 2 (fail on the starter)
    types.test-d.tsx    given type tests for Task 2 (fail on the starter)
  checks/
    run.mjs             the broken-version runner behind `npm run check:tests`
    broken/1 … broken/8 one broken copy of one file each, plus meta.json
```

The runtime shapes (the `status` union in `useBooks`, prop names, named
exports) are already what the TypeScript version will need, so the migration
adds types and changes no behaviour (decision 8).

**Why the MSW worker also runs in production:** the deployed page has no
other server for `/api/books`. Without the worker, Vercel would show only
the error state, and §4.7's check of the production address would prove
nothing. `main.jsx` starts it unconditionally, as ЛР-14's does, and the
`msw/vite` plugin in `'worker-only'` mode serves `mockServiceWorker.js` in
development and copies it into `dist/` on build. The books are a `.ts`
module, not JSON, so the handlers need no `resolveJsonModule`.

**Why `server/` is outside `src/` and given in TypeScript:** `src/` is what
students migrate in Task 2, and the handlers aren't their work. Shipping
them as `.ts` means `main.tsx` imports a typed module, so `tsc -b` needs no
`allowJs` and doesn't report a TS7016 implicit-`any` import under `strict`.
Before the migration, Vite and Vitest load the `.ts` files as they are, and
the JavaScript `main.jsx` imports them without type checking. The same
holds for the other given infrastructure: `vite.config.ts` (so the
template's `tsconfig.node.json` has its input), `tests/setup.ts`,
`tests/server.ts` and `tests/axe.ts` (so the TypeScript tests import typed
modules). Only the worked example stays JavaScript and is excluded from
`tsc`. The starter's ESLint config covers `.js`/`.jsx` only, so these
files aren't linted until step 3 of Task 2.

**Students write their tests next to the code** (`src/**/*.test.jsx`, later
`.tsx`). The given tests stay in `tests/` and are never changed (ЛР-7's rule).
Vitest has four projects. With `test.projects` set, Vitest runs only these
projects, not the root config, so each kind of test needs its own:

- `student`: `src/**`;
- `example`: `tests/example/**`;
- `given`: `tests/api.test.ts`, the runtime test for Task 2;
- `types`: the type tests. Its `typecheck` options are `enabled: true`,
  `only: true`, `tsconfig: './tsconfig.test.json'` and
  `include: ['tests/**/*.test-d.tsx']`.

`npm test` runs `student` and `example`, so it can be green during Task 1.
`npm run test:given` runs `given`, which fails until step 5 of Task 2, and
`check:tests` runs only `student`. `npm run test:types` runs `types` and is
added in step 4 of Task 2 (see **How the checks work**).

### The broken versions

Each `checks/broken/N/` holds one file that replaces one app file, and a
`meta.json` with `{ "replaces": "src/components/BookCard", "title": "BookCard" }`.
A small Vite plugin in `vite.config.ts` reads `process.env.BROKEN`. When it is
set, the plugin swaps the module whose resolved path, without its extension,
matches `replaces`, so the swap works for `.jsx` before the migration and
`.tsx` after it. Broken copies import the rest of the app through `@/…`, not
relative paths, so they load the student's own files. They are JavaScript
and are excluded from `tsc` and ESLint.

Proposed set (decision 9). The copies ship in the starter and students may
read them:

| N   | File             | Defect                                                                              |
| --- | ---------------- | ----------------------------------------------------------------------------------- |
| 1   | `filterBooks`    | search is case-sensitive                                                            |
| 2   | `filterBooks`    | when a genre is chosen, the search text is ignored                                  |
| 3   | `BookCard`       | «В обране» changes colour but has no `aria-pressed`                                 |
| 4   | `BookCard`       | `onToggleFavorite` gets the title instead of the id                                 |
| 5   | `BookList`       | cards are `<li>` without a `<ul>` (axe's `listitem`; a role query still finds them) |
| 6   | `useBooks`       | a server error shows «Нічого не знайдено» instead of the error and «Спробувати ще»  |
| 7   | `SuggestionForm` | an empty author passes validation and is sent                                       |
| 8   | `SuggestionForm` | the error text is shown but not linked (no `aria-describedby`, no `aria-invalid`)   |

At least one broken version is meant to be caught only by axe (5). The
prototype confirms that each copy fails at least one reference test and that
5 passes the reference tests that don't call axe.

`npm run check:tests` output, one line per run:

```
Справжній код: тести проходять (14)
Зламана версія 1 (filterBooks): спіймана
…
Зламана версія 5 (BookList): НЕ спіймана — допишіть тест, який її помітить
Спіймано 7 з 8.
```

The runner stops after the first line if the student's tests fail on the
real code («Тести мають проходити на справжньому коді»). It also stops with
a message when the four required test files are missing (decision 10). It
looks for each file under either extension (`.js`/`.jsx` before Task 2,
`.ts`/`.tsx` after step 7), so the check keeps working after the rename.

## The tasks

### §4.3. Worked example: tests for `StarRating`

`example/StarRating.jsx` is a five-star rating as a radio group
(`<fieldset>`, `<legend>`, five labelled radios, `value`, `onChange`). Its
test file, given in full in the starter and printed in the handout, shows:
`render`, `screen.getByRole('radio', { name: … })`, `userEvent.setup()` and
`await user.click`, `vi.fn()` and `toHaveBeenCalledWith`, `toBeChecked`,
the keyboard (`{ArrowRight}`), and `await expectNoAxeViolations(container)`.
The student runs `npm test -- tests/example` and reads it in 4 minutes.

**Rename check** (the rule for examples since ЛР-12's review): renaming `StarRating`'s
parts gives no test from Task 1. A radio group has no list, no filter, no
server, no form validation and no pressed button. The example shows the API
of the library, not the shape of a task. The plan PR review should apply the
rename test again.

### §4.4. Завдання 1: тести для бібліотеки

«У цьому завданні потрібно написати тести для чотирьох частин застосунку…».
For each file the handout lists **what the tests must check**, in terms of
what the user sees, not of a test's code. It doesn't map broken versions to
tests.

| Test file (student writes)               | Kind             | What it must check                                                                                                                                                                                                                               |
| ---------------------------------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `src/filterBooks.test.js`                | unit, no React   | search in title and author, any case; genre only; genre and search together; empty search returns all                                                                                                                                            |
| `src/components/BookCard.test.jsx`       | unit, component  | the title as a heading, author and year shown; the button's pressed state follows `isFavorite`; a click calls `onToggleFavorite` with the book's id                                                                                              |
| `src/components/SuggestionForm.test.jsx` | component        | each empty field shows its error, marked invalid and linked to its field; a valid form calls `onSubmit` with the three values; the success message; no axe violations with errors shown                                                          |
| `src/App.test.jsx`                       | integration, MSW | loading text, then the books; typing in the search narrows the list; a genre narrows it; «В обране» updates the header count; a server error (`server.use`) shows the error and «Спробувати ще» loads the books; no axe violations after loading |

Order of work: `filterBooks` (no React, warm-up), `BookCard`,
`SuggestionForm`, `App`, then `npm run check:tests` and one more test for
each broken version that was not caught. Each file ends with
«**Коміт:**».

«Крок завершено, коли…» for the task: `npm test` is green and `npm run
check:tests` prints «Спіймано 8 з 8». `npm test` doesn't include
`tests/api.test.ts`, which belongs to Task 2 and fails until then.

**Rules for the tests** (decision 11): query by role, label or text, not by
class or `data-testid`. `userEvent`, not `fireEvent`. No snapshots. Don't
mock `fetch` or `useBooks`: the integration test talks to MSW. Each `it`
checks one behaviour, named in Ukrainian as the user sees it.

### §4.5. Завдання 2: TypeScript у застосунку

«У цьому завданні потрібно перевести застосунок з JavaScript на TypeScript
так, щоб тести із Завдання 1 залишилися зеленими.» Numbered steps, each
ending «Крок завершено, коли…», because the student's tests are green
before and after each step and can't tell an unfinished step (ЛР-10's
lesson):

1. **Packages.** `npm i -D typescript@~6.0.3 typescript-eslint` (the
   handout explains in one sentence why not TypeScript 7). `@types/react`,
   `@types/react-dom` and `@types/node` (for `vite.config.ts` in
   `tsconfig.node.json`) are already in the starter.
2. **`tsconfig`.** The handout prints `tsconfig.json`,
   `tsconfig.app.json` and `tsconfig.node.json` taken from create-vite
   9.4's React TS template, with `strict: true` and `paths` for `@/*`. Each
   new option gets one plain sentence. Changes from the template:
   - `tsconfig.app.json` includes `src`, `server` and `tests/setup.ts`.
     `server` holds the given handlers that `main.tsx` imports. `setup.ts`
     imports `@testing-library/jest-dom/vitest`, which brings the matcher
     types (`toBeInTheDocument`, `toHaveAccessibleDescription`) to the
     student's test files in `src/`. Without it, step 7 fails on every
     matcher.
   - `tsconfig.node.json` is the template's unchanged: its input is the
     given `vite.config.ts`. With a `vite.config.js` it would have none,
     and `tsc -b` would stop with TS18003 («No inputs were found»).
   - The rest of `tests/` stays out of `tsc -b`, so that
     `npm run typecheck` after each file in step 6 reports only the
     student's files. The given type tests and `api.test.ts` are type-checked by
     `test:types` through the given `tsconfig.test.json` (see below).

   The step also deletes `jsconfig.json`: from now on `tsconfig.app.json`
   holds the `@/*` paths.

3. **ESLint.** The handout shows the change to `eslint.config.js`: a block
   for `**/*.{ts,tsx}` with `tseslint.configs.recommended`, and a second
   block for `src/**/*.{ts,tsx}` only, with the lab's rules (decision 14):
   - `@typescript-eslint/no-explicit-any` (already in recommended);
   - `@typescript-eslint/consistent-type-assertions` with
     `assertionStyle: 'never'`;
   - `@typescript-eslint/no-non-null-assertion`;
   - `@typescript-eslint/ban-ts-comment` with `'ts-expect-error': true`,
     because recommended allows `@ts-expect-error` with a description;
   - `linterOptions: { noInlineConfig: true }`, because an
     `// eslint-disable-next-line` comment would otherwise turn off all
     of the above.

   The second block covers `src/` only, so the given files in `tests/`
   keep their `@ts-expect-error` lines and may use `as`.

4. **Scripts.** `"typecheck": "tsc -b"`, `"build": "tsc -b && vite build"`,
   `"test:types": "vitest --project types --run"`. The starter doesn't
   have them: TypeScript isn't installed before step 1. Step done when
   `npm run typecheck` runs and reports the `.ts` files' errors.
5. **Types of the data.** `src/api/books.ts` holds `GenreSchema`
   (`z.enum` with the four genres) and `BookSchema`. `src/types.ts`
   exports `Genre` and `Book` as `z.infer` of the two schemas, so each type
   has one source and the union can't drift from the schema. `fetchBooks`
   parses the response with `BookSchema`, because `Response.json()` returns
   `any` and a return type alone would be an unchecked promise. The given
   `tests/api.test.ts` (`npm run test:given`) passes once a malformed book
   is rejected.
6. **Files, from the leaves up.** `filterBooks` → `BookCard` → `BookList` →
   `BookFilters` → `SuggestionForm` → `useBooks` → `App` → `main`. After each
   file: `npm run typecheck`, `npm test`. The handout says what each file
   teaches: props as a `type`, callback props, `ReactNode` only where
   `children` exist, event types (`ChangeEvent<HTMLInputElement>`,
   `FormEvent<HTMLFormElement>`), `useState<Set<string>>`, the `useBooks`
   state as a discriminated union narrowed on `status`, `main.tsx` without
   `!` (narrowing on `null` instead).
7. **The tests.** Rename the four test files to `.ts`/`.tsx` and fix what
   `tsc` reports.

Done when: `npm run typecheck` 0 errors, `npm run lint` clean, `npm test`
green (the student's tests and the example), `npm run test:given` green
(`api.test.ts`), `npm run test:types` green, `npm run check:tests` still
«Спіймано 8 з 8», and the page works in the browser.

**The given type tests** (`tests/types.test-d.tsx`, decision 16) check that
the types exist and are not `any`, not how they are spelled:

- `fetchBooks` resolves to `Book[]`; `Book['year']` is `number`;
  `Book['genre']` is `Genre`, not `string`;
- `<BookCard />` without `book` is an error (`@ts-expect-error`); a
  `book` with `year: '1999'` is an error;
- `filterBooks(books, '', 'poetry')` is an error when `'poetry'` is not a
  genre; `'all'` is accepted;
- the result of `useBooks()` has no `books` before narrowing on `status`
  (`@ts-expect-error`);
- `SuggestionForm`'s `onSubmit` receives `{ title: string; author: string;
email: string }`.

The prototype checks that each fails on the starter and on an `any`-typed
variant (the `any` variant is also an ESLint error).

**Contract** (decision 8): file names, named exports and prop names don't
change. The handout says so before step 1, since the broken versions and the
given tests depend on them.

### §4.6. Перевірка, GitHub, Vercel

`npm run lint`, `npm run format:check`, `npm run build` (now with `tsc -b`),
push, a new Vercel project with Root Directory `lab-17`, as in earlier labs.

### §4.7. Додаткове завдання (+1): CI/CD у GitHub Actions

Started in class once the main part is pushed, finished by the defence
(ЛР-12/14's rule, decision 18). «У цьому завданні потрібно налаштувати
перевірку і розгортання `lab-17` через GitHub Actions: кожен push і pull
request запускає перевірки, а production-розгортання на Vercel відбувається
лише з `main` і лише після успішних перевірок.»

Steps (decision 4, details verified in the prototype):

1. **Turn off Git deployments for this project.** `lab-17/vercel.json` with
   `{ "git": { "deploymentEnabled": false } }`. The other labs' projects
   keep their Git integration.
2. **Secrets.** A Vercel token (account settings → Tokens, with an expiry
   date), `vercel link` inside `lab-17/` to get `.vercel/project.json`
   (`orgId`, `projectId`; the starter's `.gitignore` already lists `.vercel`), three
   repository secrets: `VERCEL_TOKEN`, `VERCEL_ORG_ID`,
   `VERCEL_PROJECT_ID_LAB_17` (the suffix because the repository has one
   project per lab; the FAQ of Vercel's guide names per-project secrets
   this way, e.g. `VERCEL_PROJECT_ID_APP`, for several projects in one
   repository).
3. **The workflow** `.github/workflows/lab-17.yml` in the repository root:
   - `on: push` (branch `main`) and `pull_request`, both with
     `paths: ['lab-17/**', 'package-lock.json', '.github/workflows/lab-17.yml']`.
     `package-lock.json` is the root lockfile of the workspaces: step 1 of
     Task 2 writes to it, and `npm ci` installs from it. The cost is a run
     when another lab installs a package, which the handout states;
   - job `check`: checkout, `actions/setup-node` with npm cache, `npm ci`
     in the root (workspaces, one lockfile), then `-w lab-17`: `lint`,
     `typecheck`, `test -- --run`, `test:given -- --run`, `test:types`,
     `check:tests`, `build`;
   - job `deploy`: `needs: check`, `if: github.event_name == 'push'`,
     `vercel pull --yes --environment=production`, `vercel build --prod`,
     `vercel deploy --prebuilt --prod`, with `env: VERCEL_ORG_ID,
VERCEL_PROJECT_ID` from the secrets and `--token` from the secret.
     The handout shows the job layout and the Vercel commands, with links to
     the two docs pages. Writing the YAML is the student's work.
4. **Branch and badge.** A branch `ci-red`, then the workflow's status
   badge in `lab-17/README.md`, committed in that branch. Changed in the
   handout on 2026-12-07: a pull request with only a break and its fix has
   a net-zero diff; for `push` GitHub builds the changed-file list from a
   two-dot diff of the old and new head of `main`, so `paths` matches
   nothing and the workflow doesn't run after the merge. The badge makes
   `lab-17/README.md` a real change.
5. **Show that CI stops a broken change.** In the same branch, break one
   tested behaviour → a pull request → the `check` job is red and `deploy`
   doesn't run. Fix it, check is green, merge. On `main` both jobs run, and
   Vercel gets a new production deployment.

Done when: the Actions tab has a red `check` on the pull request and a green
`check` + `deploy` on `main`, the Vercel project's latest production
deployment came from the CLI, and the badge is green.

**Cost to state in the handout** (from ЛР-1): `.github/workflows/lab-17.yml`
is outside `lab-*`, so its first commit is a global change and starts a
Vercel build for every other lab's project. The handout says to commit the
workflow once, together with `vercel.json`, and not to iterate on it with
many small pushes (each workflow-only push rebuilds the other labs). This is
also a defence question.

**Report items for +1:** links to the red and the green run and to the
merged pull request.

## How the checks work

- **`npm test`**: Vitest projects `student` (`src/**`) and `example`
  (`tests/example/**`). On the starter the example passes and there are no
  student tests yet, so it is green.
- **`npm run test:given`**: Vitest project `given` (`tests/api.test.ts`).
  It fails on the starter (no schema) and passes after step 5 of Task 2.
  §4.1 says so.
- **`npm run check:tests`** (`checks/run.mjs`): runs `vitest run --project
student` with no `BROKEN`, then with `BROKEN=1…8`. Each run is a separate
  process (about 2–3 s each, about 25 s in total; measured in the prototype).
  It prints Ukrainian lines only, no test names and no diffs.
- **`npm run test:types`**: added in step 4 of Task 2, not in the starter.
  `vitest --project types --run`: the `types` project type-checks
  `tests/types.test-d.tsx` through `tsconfig.test.json`, not Vitest's
  default `tsconfig.json`, which in the template lists no files of its own,
  only references. The project is in the starter's `vite.config.ts` but
  runs only when named, so `npm test` never starts it before TypeScript is
  installed. It passes only after step 6.
- **`npm run typecheck`** (also added in step 4) and **`npm run lint`**
  after Task 2.
- `tests/`, `checks/`, `server/`, `vite.config.ts` and `tsconfig.test.json`
  never change; the handout says so.

Approximate counts, fixed by the prototype: the example has 4 tests,
`api.test.ts` 2, the type tests about 9 assertions, and the reference
student tests about 14 (filterBooks 4, BookCard 3, SuggestionForm 4, App 5,
with one axe check in SuggestionForm and App each). Reference tests go to
`solution/` only.

## Rules for students

- **AI:** may explain a test failure, a TypeScript error or an Actions log
  but doesn't write tests, types or YAML. Editor completions off (ЛР-7's
  rule). The point is to choose what to test and how to type it.
- **All in class** except §4.7. An unfinished main part is made up like a
  missed class (ЛР-7 decision 10).
- **No `any`, no `as` except `as const`, no `!`, no `@ts-` comments in
  `src/`**, enforced by ESLint (no regex checker, unlike Web ЛР-12-13):
  `ban-ts-comment` with `'ts-expect-error': true` and `noInlineConfig`, so
  a description or an `eslint-disable` comment doesn't get around them
  (step 3 of Task 2).

## ESLint in this lab

- Starter: the JavaScript config from earlier labs, plus `checks/` in
  `globalIgnores`.
- After step 3 of Task 2: a config block for `**/*.{ts,tsx}` with
  `tseslint.configs.recommended`, `eslint-plugin-react-hooks` and
  `react-refresh` as before; then a block for `src/**/*.{ts,tsx}` only
  with the lab's rules and `noInlineConfig` (step 3's list). Verify that
  `consistent-type-assertions` with `'never'` still allows `as const`, as its
  docs say. If it doesn't, drop `as const` from the reference and say so.
- `tests/types.test-d.tsx` uses `@ts-expect-error` by design. Outside
  `src/`, recommended's `ban-ts-comment` allows `@ts-expect-error` with a
  description, and the given file has descriptions.

## Design principles

- **Small app, short tasks.** Nine app files, four test files, eight broken
  versions. The instructor's "low-to-medium" means less than ЛР-13/14.
- **Tests check behaviour the user sees.** Testing Library's principle is
  the handout's first sentence on tests. Broken versions are defects a user
  or a screen-reader user would notice.
- **The broken versions are the feedback**, not given tests. They tell the
  student a test is missing without saying what it should look like.
- **TypeScript adds types, not behaviour.** Fixed contract, tests stay
  green, so the migration is safe and measurable.
- **The API is typed at its edge.** One schema, one inferred type, a runtime
  check where `any` enters (`res.json()`).
- **Answers stay in `solution/`**: the repository is public.

## Timing (80 minutes in class)

| Part                                                                                                            | Minutes |
| --------------------------------------------------------------------------------------------------------------- | ------- |
| §4.1 starter into `react-labs/lab-17/`, `npm install`, app, `npm test`                                          | 5       |
| §4.3 worked example                                                                                             | 4       |
| §4.4 Task 1: `filterBooks` 4, `BookCard` 5, `SuggestionForm` 9, `App` 10, `check:tests` and the missing tests 5 | 33      |
| §4.5 Task 2: steps 1–4 7, step 5 5, step 6 12, step 7 3                                                         | 27      |
| §4.6 lint, build, push, Vercel                                                                                  | 5       |
| Slack                                                                                                           | 6       |
| **Total**                                                                                                       | **80**  |

§4.7 (+1) starts in class only after §4.6.

Cuts if the dry run goes over, in this order: App's error-and-retry test
(the broken version 6 then becomes optional, and the runner still reports
it); step 7 of Task 2 (the test files stay `.jsx`; without `allowJs`, `tsc`
skips them, and Vitest runs them as before);
`SuggestionForm`'s axe check (App's remains).

**Risk to the "low-to-medium" request:** students write their first tests
(about 14 in 33 minutes) and then migrate nine files with three tsconfig
files (27 minutes), with 6 minutes of slack. That may be as heavy as
ЛР-13/14. If the dry run confirms it, the instructor decides between taking
the cuts above as the default and shipping the tsconfig files as given
files instead of printing them in step 2 (see **Open**).

## Handout: `src/content/labs/react/uk/lab-17.md`

ЛР-14/15's structure and wording rules: the task first («У цьому завданні
потрібно …»), «**Довідка:**» right under each task heading, literal names,
plain definitions, no story frames, «Крок завершено, коли…».

1. **Мета роботи**: the two tasks and the extra one, one sentence each;
   then the skills.
2. **Корисні посилання**: the readings above.
3. **Завдання**: Завдання 1 «Тести для бібліотеки», Завдання 2 «TypeScript у
   застосунку», Додаткове завдання «CI/CD у GitHub Actions» (+1).
4. **Хід виконання**: 4.1 starter; 4.2 rules (AI, tests, TypeScript); 4.3
   worked example; 4.4 Task 1; 4.5 Task 2; 4.6 checks, GitHub, Vercel; 4.7
   extra task.
   Plain definitions where terms first appear: юніт-тест, інтеграційний
   тест, мок-сервер, зламана версія (і навіщо вона), строгий режим
   TypeScript, розмічене об'єднання (discriminated union), CI, CD,
   секрет репозиторію.
5. **Вимоги до звіту**: a short summary: which broken versions the first
   round of tests missed and which test caught each; the three hardest
   TypeScript errors and how they were fixed; for +1, the links.
6. **Усний захист**: interview-style questions grouped by topic, answerable
   from the lab (ЛР-11's format). Testing: unit, integration and end-to-end,
   the testing trophy, Testing Library's principles, query priority,
   `getBy` / `queryBy` / `findBy`, `userEvent` against `fireEvent`, `vi.fn`,
   MSW against mocking `fetch`, coverage against the broken versions, what
   axe can't check in jsdom and why automated checks don't replace manual
   ones. TypeScript: `type` and `interface` for props, `ReactNode`, event
   types, `useState` inference and generics, discriminated unions, why
   `res.json()` is `any`, `z.infer`, why `as` and `!` are banned here, why
   Vite doesn't type-check, `tsc -b`, TypeScript 7 and typescript-eslint.
   CI/CD: CI, continuous delivery and continuous deployment, workflow, job and
   step, `needs`, secrets, why `--prebuilt`, why Git deployments are off
   here, why a workflow commit rebuilds every lab's project.
7. **Критерії готовності**: `npm test` green, «Спіймано 8 з 8»,
   `test:given` / `typecheck` / `lint` / `test:types` clean, deployed, defended. 1 point,
   +1 for §4.7.

## Files to create or change

Plan PR (`docs/react-lab-17-plan`): `.gitignore`
(`docs/react/lab-17/solution/`) and this plan.

Build (`feat/react-lab-17`, after the decisions are confirmed):

- `starters/react/lab-17/` and `public/uk/react/starters/lab-17.zip`
  (`docs/web/build-pack.py`, from the committed starter)
- `src/content/labs/react/uk/lab-17.md`;
  `public/uk/react/labs/lab-17/result.webp` (the page with the form's errors,
  1280 px)
- `docs/react/lab-17/README.md` (as built, changes from this plan, Verified)
- `docs/react/course-plan.md`: the ЛР 17 row; the extra-points paragraph
  (ЛР 17's §4.7 gives 1, so current work can reach 74); a note under
  «Notes for building the course» that TypeScript and CI/CD come in ЛР 17,
  before Лекція 8 and row 4.3
- root `README.md`: the starter's tree line
- the PDF (`docs/web/build-handout.py`) and the `handout:` field after the
  instructor's review on localhost
- gitignored `docs/react/lab-17/solution/`: `reference/` (the migrated app
  and the reference tests), `lab-17.yml` (a workflow that passes),
  `wrong-variants/` (an `any` variant, an `as` variant, a test file that
  misses each broken version in turn), `shots.mjs` (headless Edge), and
  `README.md` with defence answers

## Verification

Prototype in the scratchpad before the handout is written:

1. **Broken-version swap.** The plugin swaps `.jsx` before and `.tsx` after
   the migration. A broken copy's `@/…` imports load the student's files.
   Each copy fails at least one reference test. Copy 5 is caught only by the
   axe check. The real code passes everything. Record the runner's total
   time on Windows.
2. **axe in jsdom.** `axe-core` 4.14 runs in Vitest 5 + jsdom 31. Decide
   whether `color-contrast` must be disabled in the helper or comes back as
   "incomplete" on its own, and say which in the helper's comment. Check
   that the helper's failure message names the rule, its help text and the
   element.
3. **TypeScript toolchain.** TypeScript 6.0.3 + typescript-eslint 8.74 +
   ESLint 10. Points to confirm:
   - `tsc -b` with three tsconfig files and the given `vite.config.ts`, no
     TS18003;
   - `main.tsx` imports the given `server/*.ts` with no TS7016;
   - `tests/setup.ts` in `tsconfig.app.json` brings jest-dom's matcher
     types to `src/**/*.test.tsx`; if not, `types` in `tsconfig.app.json`;
   - the `types` project (`vitest --project types --run`) checks
     `types.test-d.tsx` through `tsconfig.test.json`;
   - a type error in `api.test.ts` also fails `test:types`: it is in
     `tsconfig.test.json` but isn't a `*.test-d` file, so Vitest reports it
     as a source error, which fails the run unless `ignoreSourceErrors` is
     set; if it doesn't, add `api.test.ts` to the project's
     `typecheck.include`;
   - each type test fails on the starter, on the `any` variant and on a
     `Genre = string` variant;
   - `consistent-type-assertions: never` and `as const`;
   - in `src/`, `@ts-expect-error` with a description and an
     `eslint-disable-next-line` comment are both errors;
   - Vite and Vitest load the given `.ts` files before TypeScript is
     installed (step 1 of Task 2);
   - the given `.ts` files (`server/`, `tests/*.ts`, `vite.config.ts`) are
     clean under step 3's ESLint config, which lints them with
     `tseslint.configs.recommended`.
4. **`@testing-library/jest-dom` 8.0.0** (peer `vitest >=5 <6`; ЛР-14 used
   7.0.1): what changed, and that `toHaveAccessibleDescription` and
   `toBeInvalid` work.
5. **MSW 3.0.9** in Vitest (`msw/node`) and in the browser (the worker setup
   from ЛР-14), `server.use` for the 500 test; `npm run build` puts
   `mockServiceWorker.js` into `dist/`, and the deployed page loads the
   books.
6. **CI/CD on a throwaway `react-labs`-shaped repository** with a real
   Vercel Hobby account. Points to confirm:
   - `npm ci` at the root, then `-w lab-17` scripts;
   - whether `vercel pull/build/deploy` run from the repository root or with
     `working-directory: lab-17`, given the project's Root Directory
     `lab-17` and npm workspaces (Vercel's guide doesn't cover Root
     Directory; this is the main risk);
   - `lab-17/vercel.json`'s `git.deploymentEnabled: false` stops the Git
     deploy of `lab-17` only;
   - the workflow commit's global-change builds of the other projects;
   - current major versions of `actions/checkout` and `actions/setup-node`.
     If the Root Directory combination doesn't work, fall back to decision
     4's alternative (Vercel's Git integration as CD + required check) and
     tell the instructor before writing §4.7.
7. Starter: `npm run lint` clean, Prettier clean, `npm run build` passes,
   `npm test` green, `npm run test:given` failing on `api.test.ts` only.
   Zip = starter.
8. Site: `npm run check && npm run build`.
9. Timed dry run by someone who hasn't seen the reference tests.

## Decisions

Settled with the instructor on 2026-12-07:

1. **A new small app** built for this lab (not ЛР-8's page, ЛР-11/12's queue
   or ЛР-14's cinema).
2. **The student's tests are checked by seeded broken versions:** done when
   the tests pass on the real code and catch every broken version.
3. **ЛР-19** (row 4.3, TypeScript) is decided later. This plan only records
   the overlap and the ЛР-1 sentence that it makes wrong.
4. **+1 CI/CD = GitHub Actions checks, then a Vercel deploy from Actions**
   with the Vercel CLI and repository secrets, only after the checks pass;
   Git deployments off for `lab-17`.
5. From the request: testing (Vitest, RTL, axe) + TypeScript (props, state,
   API) in one lab, low-to-medium complexity, CI/CD as the +1 task.

Proposed, need confirmation:

6. Tests first (Task 1), then the TypeScript migration under those tests
   (Task 2).
7. The app «Бібліотека» as described: catalogue from `/api/books`, search,
   genre, favourites, «Запропонувати книжку».
8. The starter is JavaScript with runtime shapes ready for TypeScript; file
   names, named exports and prop names are a fixed contract.
9. Eight broken versions as listed, in the starter and readable; at least
   one caught only by axe.
10. Four required test files (names fixed), checked to exist by the runner.
11. Test rules: role/label/text queries, `userEvent`, no snapshots, no
    mocking of `fetch`/`useBooks`, MSW for the integration test.
12. axe through `axe-core` and a given helper, not `vitest-axe`/`jest-axe`.
13. TypeScript 6.0.3, not 7, because of typescript-eslint.
14. ESLint bans `any`, assertions except `as const`, `!` and `@ts-`
    comments in `src/`, with inline `eslint-disable` comments turned off
    there.
15. `Book` comes from a Zod schema with `z.infer`; `fetchBooks` parses the
    response; given `tests/api.test.ts` checks it at runtime.
16. Given type tests (`tests/types.test-d.tsx`, `vitest --typecheck`) check
    that the types exist and aren't `any`, not their spelling.
17. A worked example on `StarRating` (a different shape), printed in the
    handout.
18. §4.7 starts in class after §4.6 and is finished by the defence.
19. Secrets named `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID_LAB_17`;
    the token gets an expiry date.
20. The handout warns that the workflow file is a global change for Vercel.
21. Proof of CI for +1: a red pull request run, then a green `main` run with
    the deploy, and a badge.
22. Report: broken versions missed in the first round, the hardest
    TypeScript errors, the +1 links.
23. Deploy to Vercel as in every lab (the Git integration for the main part,
    the Actions deploy after §4.7).
24. Maximum of current work becomes 74 (65 + extras from ЛР 4, 6, 10, 11, 12,
    14 and now 17).

## Open

- ЛР-19's content (decision 3), and with it ЛР-1's «TypeScript з'явиться в
  ЛР 19» (handout §4.2 and `docs/react/lab-1/README.md`).
- Допоміжна 6, 7, 12: match them to the readings at build time.
- Workload after the dry run (see **Timing**): the cuts as the default, or
  the tsconfig files given instead of printed.
- English translation: after the Ukrainian lab is merged, as with the other
  React labs (none translated yet).
