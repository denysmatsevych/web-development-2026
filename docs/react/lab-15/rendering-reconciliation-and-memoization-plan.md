# Plan: React ЛР-15 «Оптимізація продуктивності: мемоізація компонентів та обчислень, React Compiler (Частина 1)»

Status: proposed on 2026-11-30. Four decisions were settled with the instructor
before the plan was written (**Decisions** 1–4). The rest are proposals that need
the instructor's confirmation before the lab is built. Nothing was prototyped
yet: the risky parts are listed in **Verification** and are checked before the
handout is written. Expected console output, answer keys and defence answers go
only in the gitignored `solution/` folder next to this file, never in this plan,
the lab README or a PR body. Once the lab is built, the lasting facts go into
this folder's `README.md`, as for ЛР-13 and ЛР-14, and this file stays as the
plan.

## Context

From [../course-plan.md](../course-plan.md), row 3.5:

- **Тема:** «Оптимізація продуктивності: мемоізація компонентів та обчислень,
  React Compiler (Частина 1)», Лабораторна 15 (2 год.)
- **Самостійна робота:** «Усунення зайвих повторних рендерів» (2 год.)
- **Читання:** Основна 1 (react.dev), 5 (Makarevich, *Advanced React*);
  Допоміжна 8 (developerway.com)
- **Position:** after ЛР-14 (HTTP, TanStack Query), before ЛР-16 (code splitting,
  lazy, Suspense, "Частина 2"). Lecture 6 (row 3.4) has П6.1 (why a component
  re-renders, Profiler), П6.2 (`memo`/`useMemo`/`useCallback`, when memoisation
  hurts), П6.3 (React Compiler), and Lecture 1 has П1.1 (reconciliation and
  `key`). No deck is built yet, so the readings carry the topic.

The instructor asked for code challenges with two tasks:

1. **Understand the rendering process.**
2. **Understand how to optimise diffing (reconciliation).**

The level is set by the instructor's own tasks from a 2025 group
(`lab-13-313-2025/src/pages/tasks/Task1–8`): a short component tree in which
each component calls `console.log`, and the question "what does the console
print?". They are a reference for how hard the tasks should be, not material to
copy. ЛР-15's tasks are new, with different shapes.

What earlier labs left for this one:

- **ЛР-4 (`useEffect`), ЛР-11 (`<StrictMode>` and pure reducers):** students
  saw double renders in development but were never asked to predict them.
- **ЛР-8 (`children`), ЛР-12 (Context, Profiler):** ЛР-12 recorded which
  components re-render in a `MEASUREMENTS.md`; this lab explains why and
  removes the extra renders, with no measurement table (new labs have none).
- **`eslint-plugin-react-hooks` 7.1** has been in every starter since ЛР-7. Its
  `recommended` config already contains the React Compiler's rules
  (`static-components`, `immutability`, `purity`, `refs`,
  `preserve-manual-memoization`, …), so students have met their errors
  without knowing where they come from.

### What the lab is for

Students learn to read a component tree as React does: what triggers a render,
in what order components and effects run, which elements React can reuse, and
when a component keeps or loses its state. Then they cut the work React does,
first with composition and `key`, then with `memo`, `useMemo` and
`useCallback`, and finally let React Compiler do the memoisation and see where
it gives up.

Two kinds of task, both checked by given Vitest tests:

- **Прогноз (prediction):** read a given component, write in
  `src/predictions.js` what the console will print, commit, and only then run
  it. The tests compare the prediction with the real log and say only whether
  it matched, not what the right answer is.
- **Виправлення (fix):** a given component does extra work. The task states a
  target ("after typing in the note field `SlowList` does not render") and a
  constraint ("without `memo`, `useMemo`, `useCallback`"). The tests check the
  target, the behaviour and the constraint.

### The readings

To be checked again when the lab is built (dates, anchors, quotes). react.dev
pages show no dates.

| Page | Use |
| --- | --- |
| react.dev: [Render and Commit](https://react.dev/learn/render-and-commit) | trigger → render → commit; «This process is recursive»; «React only changes the DOM nodes if there's a difference between renders» (Task 1) |
| react.dev: [Queueing a Series of State Updates](https://react.dev/learn/queueing-a-series-of-state-updates), [State as a Snapshot](https://react.dev/learn/state-as-a-snapshot) | batching, updater functions, a handler's value of state (Task 1) |
| react.dev: [StrictMode](https://react.dev/reference/react/StrictMode) | double render in development; «If you have React DevTools installed, any `console.log` calls during the second render call will appear slightly dimmed» (Task 1, the shell's choice) |
| react.dev: [Preserving and Resetting State](https://react.dev/learn/preserving-and-resetting-state) | same component at the same position; a different one resets the subtree; «you should not nest component function definitions»; the ways to reset state (Task 2) |
| react.dev: [Rendering Lists](https://react.dev/learn/rendering-lists) | «Index as a key often leads to subtle and confusing bugs»; «do not generate keys on the fly» (Task 2) |
| react.dev: [`memo`](https://react.dev/reference/react/memo) | «memoization is a performance optimization, not a guarantee»; «Minimizing props changes»; the DeepDive on when `memo` is worth it: accept JSX as children, keep state local (Task 2) |
| react.dev: [`useMemo`](https://react.dev/reference/react/useMemo), [`useCallback`](https://react.dev/reference/react/useCallback) | «How to tell if a calculation is expensive?» (`console.time`, about 1 ms); the two cases for `useCallback` (Task 2) |
| react.dev: [React Compiler: Introduction](https://react.dev/learn/react-compiler/introduction), [Installation](https://react.dev/learn/react-compiler/installation), [Incremental Adoption](https://react.dev/learn/react-compiler/incremental-adoption) | what it memoises; the Vite setup for `@vitejs/plugin-react` 6 (`@rolldown/plugin-babel` with `reactCompilerPreset()`); «When the ESLint rule reports an error, it means the compiler will skip optimizing that specific component or hook»; the «Memo ✨» badge; `"use no memo"` (Task 2) |
| developerway.com (Допоміжна 8): «React re-renders guide», «The mystery of React Element, children, parents and re-renders», «How to useMemo and useCallback: you can remove most of them», «React reconciliation», «React key attribute», «I tried React Compiler today…» | the same topics in one author's deep dives; Makarevich also wrote Основна 5 |
| Dan Abramov: [Before You memo()](https://overreacted.io/before-you-memo/) | background reading for the fixes (Task 2) |

**Considered, not used:**

- **Profiler measurement tables:** new labs have no `MEASUREMENTS.md`. The
  Profiler and «Highlight updates when components render» are the browser
  check of each fix, with nothing to fill in.
- **List virtualisation** (react-window), **`useTransition` /
  `useDeferredValue`:** other techniques; the defence may ask what they solve.
- **The Rust React Compiler** (`react({ compiler: true })` in
  `@vitejs/plugin-react`): the plugin's README marks it experimental, and
  react.dev's Installation page documents the Babel route, so the lab uses that.
- **Splitting a context into two:** ЛР-12 did it.
- **Code splitting, `lazy`, Suspense:** ЛР-16.

## The starter: `starters/react/lab-15/`

A new Vite app (React 19, Vite 8, Vitest 5, the usual ESLint and Prettier
config), unpacked into `react-labs/lab-15/`. It reuses no earlier lab's
solution, so the branch can be pushed whenever the lab is ready.

```
lab-15/
  src/
    main.jsx            renders <App /> without <StrictMode> (comment says why)
    App.jsx             the task shell: list of tasks, the chosen task, its question
    predictions.js      the student's predictions (`null` for every step in the starter)
    tasks/
      example.jsx       the worked example from §4.3 (prediction given)
      render/           Task 1: nine prediction tasks, not to be changed
      diffing/          Task 2: three prediction tasks, not to be changed
    fixes/              Task 2: six components to fix (+ summarize.js, SlowList.jsx)
    compiler/           Task 2: what React Compiler compiles
  tests/
    steps.js            the steps of every prediction task (mount, which button)
    predictions.test.jsx
    NotePage.test.jsx … ContactEditor.test.jsx, compiler.test.jsx
```

**The shell (`App.jsx`)** works like the 2025 example app: a task list on the
left; the chosen task on the right with its question («Що виведе консоль під
час першого показу? Після кліку «+1»?»), a hint to open the console, and
«Перезапустити задачу», which clears the console and remounts the task with a
new `key`. The address is a hash (`#1.3`), so no router. The shell never
renders while a task runs, so it adds nothing to the log.

**No `<StrictMode>` in `main.jsx`** (decision 6). With StrictMode every body
`console.log` prints twice in development, and the second line is dimmed only
when React DevTools is installed. The predictions describe one render; task
1.8 wraps its own tree in `<StrictMode>` to show the difference. `main.jsx`
says this in a comment.

**The render log is `console.log`** (decision 7), as in the 2025 tasks: each
component logs its name in its body, and some log `mount X` / `unmount X` in an
effect. The tests spy on `console.log`.

## The tasks

Task numbers are exercise numbers inside a section (1.1–1.9, 2.1–2.3), each with
a literal title that describes the code, not the answer. Fix tasks are named
after the component they fix (no C1/C2 labels, as settled in ЛР-7's review). The expected
logs are in `solution/README.md` only.

### §4.3. Worked example: how a prediction task works

`src/tasks/example.jsx`: one component with a button that changes its state.
`predictions.js` already holds its prediction, and §4.3 walks through the loop:
read, write the prediction, commit, run in the browser, run
`npm test -- tests/predictions -t "0"`, explain. The example has no child
components, so it predicts none of Task 1's answers.

### §4.4. Завдання 1: процес рендерингу (nine predictions)

Each task is under 30 lines and has one or two steps («перший показ», a click on
a named button). Shapes and what each one asks about (the answers are in
`solution/README.md`):

| Task | Code | What it asks about |
| --- | --- | --- |
| 1.1 «Лічильник у батьківському компоненті» | `App` with `count` and a «+1» button renders `<A />` (no props) → `<B />`, and `<C count={count} />` | which components a state change renders, with and without props |
| 1.2 «Ефекти трьох рівнів» | `A → B → C`, each logs in its body and in `useEffect(…, [])` | the order of rendering and of effects across three levels |
| 1.3 «Обгортка зі станом» | `App` (no state) renders `<Panel><B /></Panel>`; `Panel` has its own state and button and renders `children` and its own `<C />` | `children` created by a component that has no state |
| 1.4 «Той самий вміст, стан вище» | the same tree, but the state and the button are in `App`, and `Panel` has none | `children` created by the component whose state changes |
| 1.5 «Три виклики setState» | one handler mixes `setN(value)` and `setN(updater)` | how many renders, with which value |
| 1.6 «Значення в обробнику і в таймері» | a handler calls `setN(n + 1)`, logs `n`, and logs it again in `setTimeout` | the value of `n` in the handler, the timeout and the render |
| 1.7 «Той самий об'єкт і копія» | a `user` object state; «Те саме» calls `setUser(user)`, «Копія» calls `setUser({ ...user })` | setting the same object against setting a copy |
| 1.8 «Строгий режим» | `<StrictMode><A /></StrictMode>`; `A` logs in its body, its effect and the cleanup | what `<StrictMode>` adds in development |
| 1.9 «Текст абзацу через ref» | `step` state, «Далі» button, `<p ref={pRef}>Крок {step}</p>`; the body logs `pRef.current?.textContent`, an effect logs it again | what a ref shows during render and in an effect. The body line carries `// eslint-disable-next-line react-hooks/refs` with a comment that the error is the subject of the task |

1.9 covers the mechanism of the 2025 Task7 (a ref read during render) with
a different shape, at the instructor's request; there is no separate section
modelled on Task1–8.

Each `console.log` call is one line of the log: its arguments turned into
strings and joined by a space, as the console shows them (`undefined` included).
§4.3 shows how to write such lines in `predictions.js`.

### §4.5. Завдання 2: оптимізація reconciliation

**Part 1: three predictions** (same format as Task 1):

| Task | Code | What it asks about |
| --- | --- | --- |
| 2.1 «Список з індексом як key» | three `Item`s keyed by index, each with an `<input>` and `mount X`/`unmount X` in an effect; «Видалити перший» | which item's component is removed, and where the typed text stays |
| 2.2 «Той самий компонент, інша обгортка» | «Режим» switches `<Counter label="Pro" />` and `<Counter label="Basic" />` at one position; «Рамка» wraps a counter in a `<div>` | when a counter keeps its state and when it starts again |
| 2.3 «Компонент, оголошений усередині компонента» | `App` with state defines `function Row()` in its body | what happens to `Row` when `App` renders again. The file carries `// eslint-disable-next-line react-hooks/static-components` with a comment that the error is the subject of the task |

**Part 2: six fixes.** Each section opens with «У цьому завданні потрібно …»,
has «**Довідка:**» right under its heading, a target, a constraint, a browser
check (Profiler / «Highlight updates»), and ends with «**Коміт:**».

| Component (file, test) | Problem in the starter | Target | Constraint |
| --- | --- | --- | --- |
| `NotePage` | the note's state sits next to `<SlowList />` | typing in the note does not render `SlowList`; the note still works | no `memo`, `useMemo`, `useCallback` |
| `ThemedPage` | the theme state and `<SlowList />` are in one component | switching the theme does not render `SlowList`; the theme still changes | no `memo`, `useMemo`, `useCallback` |
| `SelectableList` | `memo(Row)` gets `onSelect={() => …}` | selecting a row renders only the rows whose selection changed | `Row` stays a component that gets a function prop |
| `PaymentsReport` | `summarize(payments, onlyPaid)` runs on every render | «Деталі» does not call `summarize`; changing the filter calls it once | `summarize.js` stays as is (the test spies on it) |
| `EditableList` | index keys | after «Видалити перший» every remaining field keeps its own text; «Додати на початок» works too | no index, no `Math.random()` |
| `ContactEditor` | the draft from `useState(contact.name)` survives switching contacts | switching shows the new contact's name; a draft never moves to another contact | no `useEffect` |

The technique each fix needs is the student's decision; it is named only in
`solution/README.md`, with one plausible wrong variant per fix.

Constraints are checked by importing the file's source with `?raw` (decision
9). The check looks for the forbidden names as identifiers anywhere in the
source, not only in the named imports from `react`, so `React.memo`,
`import * as R from 'react'` followed by `R.useMemo`, and an aliased import
(`useCallback as cb`) fail it too. The target is checked from the render log or
a spy; the behaviour from the DOM.

**Part 3: React Compiler** (decision 3):

1. The packages (`babel-plugin-react-compiler`, `@rolldown/plugin-babel`,
   `@babel/core`) are already in the starter's `devDependencies` (decision 10).
   The student adds the plugin to `vite.config.js` as react.dev's Installation
   page shows for `@vitejs/plugin-react` 6, plus one given line that limits it
   to `src/compiler/` (`reactCompilerPreset().rolldown.filter.id`). The limit is
   needed: compiled code in `src/tasks/` would stop matching the predictions, and
   compiled fixes would pass without the student's work.
2. `src/compiler/` holds the unchanged starting code of `NotePage` and
   `PaymentsReport`. Their compiler tests (the same targets) fail before the
   config and pass after it, with no manual memoisation.
3. `src/compiler/SortedList.jsx` sorts its `items` prop in place during render.
   ESLint reports `react-hooks/immutability` (the starter's only lint error), the
   compiler skips the component, and its test fails. The student fixes the rule
   violation, the lint passes, the test passes, and React DevTools shows «Memo ✨»
   on it.

## How the tests work

- `tests/steps.js` lists every prediction task's steps; `predictions.test.jsx`
  runs one test per step: render the task (RTL, no StrictMode), click the named
  button with `fireEvent` inside `act`, wait for pending timers (1.6), and
  compare the logged lines with the prediction. A mismatch fails with «Прогноз
  для 1.3, крок «клік «<назва кнопки>»», не збігся з консоллю. Відкрийте задачу
  в браузері, порівняйте й поясніть різницю у звіті.» and no expected value
  (`expect(equal, message).toBe(true)`, not `toEqual`, so Vitest prints no
  diff).
- **`null` means "not predicted", `[]` means "prints nothing".** Every step of
  `predictions.js` starts as `null`. A step that really prints nothing is a
  valid answer, written `[]`, so an empty array can't be the placeholder: it
  would pass on the starter and show which steps print nothing. A `null`, a
  missing step or a value that isn't an array fails with its own message that
  says the step is not predicted yet.
- Fix tests spy on `console.log` for render targets and use
  `vi.mock(path, { spy: true })` for `summarize` (verified in ЛР-8).
- `tests/` never changes (rule from ЛР-7). `npm test -- tests/<Name>` runs one
  file; `-t "1.3"` runs one task.
- Approximate counts, fixed by the prototype: predictions ~26 (example 2,
  Task 1 ~17, Task 2 ~7), fixes ~18, compiler ~4, about 48 in total. On the
  starter only the example's two tests and the "still works" checks pass; every
  other prediction test fails with "not predicted yet".

## Rules for students

- **Predictions before running.** The prediction commit comes before the task
  is opened in the browser. A wrong first prediction costs nothing if the report
  explains the difference; editing the prediction afterwards is expected (it
  makes the test pass), and the git history keeps the first one.
- **AI:** not used for predictions at all. For fixes it may explain a concept
  but writes no code; editor completions off (ЛР-7's rule).
- **All in class;** an unfinished part is made up like a missed class (ЛР-7
  decision 10).

## Timing (80 minutes in class)

| Part | Minutes |
| --- | --- |
| §4.1 setup, `npm test` on the starter | 5 |
| §4.3 worked example | 3 |
| §4.4 Task 1: predict 9 (14), commit, run and check (9), explanations (4) | 27 |
| §4.5 part 1: predict 3, commit, check | 8 |
| §4.5 part 2: six fixes (~4 each) | 24 |
| §4.5 part 3: compiler | 8 |
| §4.6 lint, push, Vercel | 5 |
| **Total** | **80** |

No slack is left, so the dry run decides. Cuts if it runs over, in order: task
1.8 (`<StrictMode>` stays a defence question); the `ThemedPage` fix (the lab
then has no fix that applies `children` as a way to avoid renders; task 1.3
still asks about it); step 3 of the compiler part moves to the defence.

## Handout: `src/content/labs/react/uk/lab-15.md`

Structure of ЛР-14's handout, with ЛР-14's wording rules (task first, «Довідка»
under the heading, literal names, plain definitions, no story frames):

1. **Мета роботи** — the two tasks in one sentence each, then the skills.
2. **Корисні посилання** — the readings above.
3. **Завдання** — Завдання 1 «Процес рендерингу», Завдання 2 «Оптимізація
   reconciliation» (predictions, fixes, React Compiler).
4. **Хід виконання** — 4.1 starter; 4.2 AI rules; 4.3 worked example and the
   test format; 4.4 Task 1; 4.5 Task 2 (three parts); 4.6 checks, GitHub, Vercel.
   The task code lives only in the starter; the handout names the file and the
   question (decision 8).
5. **Звіт** — the tasks whose first prediction did not match, with what was
   printed and one sentence why; one line per fix on what was changed.
6. **Усний захист** — interview-style questions grouped by topic: what starts a
   render; render and commit; `children` and composition; batching, snapshots,
   `Object.is`; StrictMode; reconciliation and `key`; position and type; `memo` /
   `useMemo` / `useCallback` and when they don't help; React Compiler (what it
   memoises, the Rules of React, `"use no memo"`, «Memo ✨»); the Profiler.
7. **Критерії готовності** — `npm test` all green, `npm run lint` clean, the
   prediction commits before the check commits, deployed, defended. 1 point.

## Files to create or change

Plan PR (`docs/react-lab-15-plan`): `.gitignore` (`docs/react/lab-15/solution/`)
and this plan.

Build (`feat/react-lab-15`, after the decisions are confirmed):

- `starters/react/lab-15/` and `public/uk/react/starters/lab-15.zip`
  (`docs/web/build-pack.py`, from the committed starter)
- `src/content/labs/react/uk/lab-15.md`; `public/uk/react/labs/lab-15/result.webp`
  (the shell on a task, 1280 px)
- `docs/react/lab-15/README.md` (as built, changes from this plan, Verified)
- `docs/react/course-plan.md`: the ЛР 15 row; root `README.md`: the starter's
  tree line
- the PDF (`docs/web/build-handout.py`) and the `handout:` field after the
  instructor's review on localhost
- gitignored `docs/react/lab-15/solution/`: the answer key `predictions.js`,
  `stages/` per fix and the compiler, `wrong-variants/`, `shots.mjs` (headless
  Edge), `README.md` with expected logs and defence answers

## Verification

Prototype in the scratchpad before the handout is written:

1. **Browser = Vitest.** Every prediction task's console in headless Edge (dev
   server, no DevTools) matches the Vitest log, step by step.
2. **Risky mechanisms:** 1.6's three log lines; 1.7's two clicks in
   the given order (the log can depend on which click came first, so the step
   order is fixed in `steps.js`); 1.8's log in development;
   1.9's `textContent` in the body and in the effect, the same in jsdom and in
   Edge; 2.2's two clicks.
3. **Compiler:** the `rolldown.filter.id` limit works in `vite`, `vite build`
   and Vitest; a compiled component's body `console.log` still runs on every
   call (if not, compiler tests count calls with `vi.mock` spies instead);
   compiled `NotePage` / `PaymentsReport` meet the targets with no manual
   memoisation; `SortedList` is skipped until fixed; «Memo ✨» shows in Edge
   with React DevTools.
4. **Answer key → all pass; starter → only the example and the "still works"
   checks pass;** each fix's stage passes its test alone; each fix's wrong
   variants (listed in `solution/README.md`) fail one test each, including a
   variant that gets round the constraint through `React.memo` or an aliased
   import.
5. **The mismatch message shows no expected value** in `npm test` output, and
   a step whose answer is `[]` passes only when it was written as `[]`, not
   when it is still `null`.
6. Starter: `npm run lint` shows only the `SortedList` error, Prettier clean,
   `npm run build` passes; zip = starter.
7. Site: `npm run check && npm run build`.
8. Timed dry run of the whole lab by someone who hasn't seen the answers.

## Decisions

Settled with the instructor on 2026-11-30:

1. Predictions go in `src/predictions.js`, committed before running; tests say
   only "matched / didn't"; wrong first predictions cost nothing when explained.
2. Task 2's optimisation is done on small tasks of the same kind with a target
   and a constraint, checked by the render log; no new app to read.
3. React Compiler is a task in class: on for one folder, the unoptimised code
   meets the targets, a rule-breaking component gets fixed.
4. Task1–8 from the 2025 lab only set the level; ЛР-15's tasks are new. No
   separate section modelled on them; Task 1 gets 1.9 for Task7's mechanism
   (a ref read during render).

Proposed, need confirmation:

5. Two tasks, as the instructor asked: Task 1 predictions, Task 2 predictions +
   fixes + compiler.
6. No `<StrictMode>` in `main.jsx`; 1.8 shows it on its own tree.
7. `console.log` is the render log; tests spy on it.
8. Task code only in the starter; the handout gives file and question.
9. Constraints checked through the file's `?raw` source.
10. Compiler packages preinstalled; students write the config.
11. No extra task: the lab gives 1 point and the maximum of current work
    doesn't change.
12. All in class; make-up like a missed class.
13. Deploy to Vercel as in every lab.
14. A worked example (§4.3) with its prediction given.
