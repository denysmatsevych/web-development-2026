# Lab 15 — rendering, reconciliation and memoisation

| Route | Source | What it is |
| --- | --- | --- |
| `/react/labs/lab-15/` | `src/content/labs/react/uk/lab-15.md` | the handout: how to do the tasks and the AI rule (§4.1), Part 1 (tasks 1.1–1.9 on the rendering process, §4.2), Part 2 (tasks 2.1–2.11 on reconciliation, the choice of a fix and React Compiler, §4.3); the oral defence, which replaces the report, and criteria |
| `/uk/react/labs/lab-15.pdf` | the handout, built by `python docs/web/build-handout.py lab-15 react` | the PDF the handout's `handout:` field links to |
| `/uk/react/labs/lab-15/task-2-5-*.svg` | `diagrams/*.mmd`, rendered by `node docs/react/render-diagrams.mjs lab-15 <mermaid.min.js> --svg` | task 2.5's trees: the code's (`start`) and one per option (`a`–`d`) |

The lab has no starter and no tests. Each task is a heading, a condition, the
code to analyse and four answer options, one of them correct; students read
the code, don't run it, and defend their answers orally: the instructor
calls each student and asks about the tasks the instructor picks (§5). No
report is sent. The instructor
chose this format on 2026-11-30 over the first build, in which students
predicted the console in a runnable starter with given Vitest tests.

`solution/` holds the instructor's material (gitignored):

- `answers.json` — the key: the correct letter and an explanation of every
  option for each task. The dev server shows it on the lab page
  (`src/components/InstructorAnswers.astro`); the build never reads it.
- `old-starter/` — the first build's starter (source without
  `node_modules`), its zip and screenshot, kept because the console answers
  of tasks 1.1–2.3 were verified on it.
- `stages/predictions.js`, `README.md` and the scripts — the first build's
  answer key, expected consoles, fix stages and headless Edge scripts.

The plan the lab was first built from is
[rendering-reconciliation-and-memoization-plan.md](rendering-reconciliation-and-memoization-plan.md);
the topics and the task components are the same, the format is not.

## How the tasks map to the first build

- **1.1–1.9, 2.1–2.3** are the first build's prediction tasks with the same
  code. Each asks about the steps that carry the mechanism (for example only
  «after the click» in 1.1, both clicks in 1.5); the correct option is the
  console the first build's Vitest tests and headless Edge both printed.
  2.1 and 2.3 also ask what happens to the text typed into the field.
- **2.4–2.9** are the six fixes: the original component, its target and
  constraint, and four changes to choose from. The correct option is the
  technique of the first build's verified fix stage, or an equivalent one.
  2.5's options differ only in where the theme state lives, who creates
  `<SlowList />` and how it reaches the `div`, which took a long sentence
  each; on 2026-12-01 the instructor asked for them as diagrams instead: a
  tree of components and HTML elements per option, with the code's tree and
  a legend above them. The trees are SVG, so the site and the PDF show them
  at their own size (all under the PDF's 3.8 in image cap, so all print at
  one scale), and «проп children» sits in the box rather than on an arrow,
  since an edge label adds a rank of height.
- **2.10–2.11** are the React Compiler part: what the compiler does to the
  unoptimised `NotePage`, and which change lets it compile `PriceList`.
- Every wrong option is a named misconception; `answers.json` says which.
- Correct letters are spread across А–Г (6, 5, 4, 5).

## Verified

On 2026-11-30 and 2026-12-01:

- The console options of 1.1–2.3 match the first build's answer key, which
  passed in Vitest and in headless Edge (see `solution/README.md`).
- 2.11's code and options were checked with eslint-plugin-react-hooks 7
  (which ones report `react-hooks/immutability` is in `solution/README.md`).
- The dev server marks the key's option on every task; `npm run build` output
  has no trace of the key.
- Not checked: a timed dry run by someone who hasn't seen the answers.
- Not built: the English translation.
