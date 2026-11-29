# Lab 14 — HTTP clients and TanStack Query

| Route | Source | What it is |
| --- | --- | --- |
| `/react/labs/lab-14/` | `src/content/labs/react/uk/lab-14.md` | the handout: the educational server's requests and the three tabs (§4), a walkthrough of ЛР-13's blog with the same three tabs on a Mock Service Worker server (§4.3: the `fetch` tab with `ignore`, the Axios tab, the TanStack Query tab with `useQuery` and one `useMutation`, five probes and a comparison table), four tasks in numbered steps on ЛР-13's cinema (§4.4 the fetch tab: an API client on `fetch` and hooks on `useEffect`, §4.5 the Axios tab: the same contract on Axios, §4.6 the TanStack Query tab, §4.7 its booking as a mutation), the AI rule, checks and Vercel (§4.8); report, defence; no extra task |
| `/uk/react/starters/lab-14.zip` | `starters/react/lab-14/` | the starter: ЛР-13's reference solution with its data on the educational server (`server/`), a «Запити через» tab panel above every page, pages that take their data hooks from `useApi()`, naive hooks for the fetch and Axios tabs, client stubs, query-hook stubs, the blog in `example/`, the given tests in `tests/`, unpacked by students into `react-labs/lab-14/` |
| `/uk/react/labs/lab-14/result.webp` | the reference solution | «Розклад» in the TanStack Query tab with a day chosen and React Query Devtools open at 1280 px, in the handout's §1 |
| `/uk/react/labs/lab-14.pdf` | built from the handout | the downloadable handout, 26 pages |

The PDF was built on 2026-11-30, after the instructor's review on localhost
and the PR review's fixes.

`solution/` holds the instructor's material (gitignored): `stages/`, one
folder per task (`4.4-fetch-tab` … `4.7-mutation`), each holding only the
files it changes, copied over the starter in order; `variants-tabs/`, the
handout's partial steps and plausible mistakes as single files (see
**Verified**); `tabs-shots.mjs`, the headless Edge checks and the screenshot;
`prod-check.mjs`, the three tabs on a production build (`node
prod-check.mjs <out-dir> prod=<vite preview url>`, from PowerShell); and a
`README.md` with the defence answers. `stages-v1-measurements/`,
`wrong-variants/`, `rename-test/`, `shots.mjs` and the measurement results in
`README.md` belong to the first build, before the redesign below. The plan
the lab was first built from is
[http-clients-and-tanstack-query-plan.md](http-clients-and-tanstack-query-plan.md).

## The educational server

`server/` in the starter is a fake HTTP API on Mock Service Worker 3: in the
browser `server/browser.js` registers the worker, which hands `/api/*`
requests to `server/handlers.js`; in Vitest `tests/server.js` runs the same
handlers through `msw/node`. Students change neither `server/` nor `tests/`.
The worker script comes from `msw({ mode: 'worker-only' })` in
`vite.config.js`: the plugin serves `/mockServiceWorker.js` under `npm run
dev` and `npm run example` and writes it into `dist/` on a build, so there is
no copy in `public/` and no ESLint ignore for it. `main.jsx` loads the server
with a dynamic `import()`, so it is a build file of its own (`browser-….js`).

Storage keys, all new so nothing ЛР-13 left on `localhost:5173` is read:
`kino-session` (user and token, `sessionStorage`), `kino-server-bookings`
(the server's tickets), `kino-server-controls` (the panel's switches),
`blog-server-comments` (the blog's comments), `api-tab` (the chosen tab, in
both apps; they run on different ports, so different origins). The token is
`demo.` plus the email in base64, issued by `POST /api/login`.

## The tabs

`src/shared/api/tabs.js` keeps the chosen tab (`fetch`, `axios`, `query`) in
`localStorage`; `src/app/ApiTabs.jsx` is the WAI-ARIA tab list under the
header (arrows, Home, End) and the tab panel around `<Outlet />`, keyed by
the tab so the page remounts. `useApi()` returns the chosen tab's hook set:
`effectHooks.js` for fetch and Axios (the client comes from `useClient()` in
`client.js`), `queryHooks.js` for TanStack Query. Every set has the same
names and returns `useQuery`'s shape (`data`, `isPending`, `isError`,
`error`, `refetch`); `useBooking(sessionId)` returns `{ session, book }`, with
`book` shaped like `useMutation`'s result, so the booking page passes its own
`onSuccess` (navigate) and `onError` (clear the choice on a 409) to
`book.mutate`. Pages are given and never change; all the tasks are in
`src/shared/api/` and `src/app/`. React Hooks 7 lints `const { useMovie } =
useApi()` clean; `react-hooks/set-state-in-effect` forbids resetting state at
the top of an effect, so the effect hooks store each result with the path it
belongs to (the blog shows that with `ignore`, the cinema needs it with
`AbortController`).

The blog shares `tabs.js` and `ApiTabs.jsx` and has its own hook sets in
`example/tabs/`, written out per tab and simpler than the cinema's: no API
client (a bare `fetchJson` with no contract, token or status 0), `ignore` in
the effect, `axios.get` without an instance, a default `QueryClient`, and
one key invalidated after its mutation. §4.3 also prints the blog's effect
rewritten with `AbortController`, and the `version` the comments hook bumps
is the mechanism behind `refetch`. So §4.4's `useRequest` (steps 4–5) and
the booking's pending state (step 6) are the blog's code with the client
plugged in. The instructor kept that snippet after the PR review
(2026-11-30): the effect is learnt from the example. What the student
works out is the client contract (§4.4 steps 1–3, §4.5), the 409 refetch,
and, in the TanStack Query tab, the cache defaults, the retry rule, the
query functions and the booking's invalidation.

## Where the build differs from the plan

- **Redesigned on 2026-11-29, after the first build** (the instructor:
  measurements make no sense; the blog should show three tabs — fetch, Axios,
  TanStack Query — that look the same but send requests differently, and the
  tasks are the same three tabs for the cinema, with the tab panel above the
  content; students learn from the examples and the docs). Settled with the
  instructor: one set of pages with three hook sets, and the booking in all
  three tabs. So:
  - `MEASUREMENTS.md`, both tables, the build-size comparison and the choice
    of a client in §4.8 are gone; the report and the criteria lose them, and
    the defence questions that used the tables are reworded;
  - the request table moved from the starter's README to the handout's §4
    (one source; the README points to it);
  - the plan's §4.4–§4.7 split became: §4.4 the fetch tab (the client plus
    `useRequest` with `AbortController`, `refetch` and the booking with a
    pending state and a refetch of the seat map after a 409), §4.5 the
    Axios tab (only `axiosClient`), §4.6 the TanStack Query tab (cache
    defaults, provider, `queries.js`, `queryHooks.js` except the booking),
    §4.7 the booking as a mutation; the query tab sends its requests through
    `fetchClient`;
  - `useFetch.js` and the blog's `EffectPostPage.jsx` (`/effect/posts/…`)
    are gone; the naive code lives in the starter's `effectHooks.js`;
  - commits: `feat: add the fetch tab`, `feat: add the Axios tab`,
    `feat: add the TanStack Query tab`, `feat: book seats with a mutation`.
- **The tests count only requests the page didn't cancel.** Under
  `<StrictMode>` React unmounts a freshly mounted page once; a query whose
  function reads `signal` is then cancelled by TanStack Query
  (`removeObserver` cancels a fetch whose signal was consumed), and the
  fetch tab's `AbortController` does the same. Whether the cancelled request
  reaches MSW depends on timing, so `countRequests` in `tests/server.js`
  skips requests whose `signal` is aborted; `countAbortedRequests` counts
  them for the cancellation tests.
- **The blog keeps ЛР-13's routes, middleware and lazy «Про блог», and drops
  ЛР-13's declarative version**: this lab is about data, and that version
  would need its own provider.
- **`ServerPanel` is rendered by `App.jsx`, below `RouterProvider`,** not by
  the layout, so the tests (which render the routes) don't render it; the
  blog renders the same component with `bookings={false}`.
- **«Наступне бронювання: помилка 409» works once** and returns to
  «успішне», as its singular name says; the other two switches stay until
  changed. The panel's `<summary>` names every switch that isn't at its
  default.
- **The pending-booking tests hold the `POST` for 0.2 s** through a
  `server.use` handler that returns nothing, so the request falls through to
  the real handler: with Node's 5 ms delay the pending state could pass
  before the test looked.

## Changed after the PR review (2026-11-30)

- §4.1 names all three behaviours behind the 6 effect tests the starter
  passes, and explains the 4 «Unhandled Errors» (`TypeError: fetch failed`)
  Vitest prints on the starter: the naive hooks in the offline tests; they
  are gone after §4.4 step 4.
- §4.4 and §4.5 read per-tab counts with `-t fetchClient` /
  `-t axiosClient` (the effect tests' group names contain the client's
  name). Step 4 says why the file's total doesn't move there (fetch 3 → 6,
  Axios 3 → 0, because the Axios tab now takes `axiosClient`); step 7 no
  longer carries that note. The starter README lists the `-t` command.
- §4.4's browser check uses «Афіша»: on the film page «Спробувати ще»
  retried only the film, and the sessions kept their own error box.
- §4.5 opens with the task.
- §4.6 step 1 states the retry rule exactly (the first two retries; a
  request that keeps failing is sent three times), and the queries test,
  renamed «…а помилку 500 повторює двічі», asserts 3 requests on a 500;
  one or three retries fail it.
- §4.6 step 2: `@tanstack/query/stable-query-client` reports
  `new QueryClient()` inside a component but not `createQueryClient()`
  (checked with ESLint), so the handout no longer says the rule catches the
  lab's mistake, and the `eslint.config.js` comment names `new
  QueryClient()`. The plan's sentence about the rule is wrong for this lab.
- §4.6's browser check switches days in «Розклад» and names
  `placeholderData: keepPreviousData` with the «Paginated / Lagged Queries»
  page; §4.3 check 2 names `isFetching`. Both defence questions now have a
  source in the handout.
- §4.3's table: a late response for a key nobody shows any more is
  cancelled through `signal`; only without `signal` is it stored under its
  key.
- §4.5: `package-lock.json` protects once a version is recorded; the first
  install of a new dependency still resolves the newest version in range.
- `tests/app.jsx` gives the real reason for `retryDelay: 0` (the default
  1 s + 2 s before the error shows, against `findBy…`'s 1 s wait), which a
  defence question asks about; `server/browser.js` lost a stale «Файли
  збірки» comment.

## Verified

In a scratch `react-labs` workspace on Windows 11, Node.js 24.20.0, npm
11.19.0: msw 3.0.8, @tanstack/react-query 5.108.4,
@tanstack/react-query-devtools 5.108.4, @tanstack/eslint-plugin-query 5.108.4,
axios 1.21.1, react-router 8.5.3, React 19.3.1, Vite 8.4.0, Vitest 5.1.2,
jsdom 31.0.1, eslint-plugin-react-hooks 7.1.1. On 2026-11-29, after the
redesign:

- The starter and every stage pass ESLint and Prettier; they pass 26, 36,
  52, 62 and 66 of 66 tests (`client` 14, `effect` 18, `queries` 10,
  `booking` 4, ЛР-13's `routing` 20); the reference passed 66 of 66 five
  runs in a row.
- §4.4's steps give the counts the handout names in the fetch tab's 9 tests:
  3 on the starter, 6 after `useRequest` (`variants-tabs/s4.js`), 7 with
  `refetch` (`s5.js`), 8 with the booking's pending state (`s6a.js`), 9 with
  the 409 refetch. §4.7's: 1, 3 and 4 of 4 (`q47-step1.js`, `q47-step2.js`).
- These mistakes fail the test aimed at them: `ignore` instead of
  `AbortController` (the cancellation test); `AbortController` without the
  `signal.aborted` check (the page shows the cancelled request's error for a
  moment under StrictMode: «поки відповіді немає…»). The fetch client's and
  the query tab's mistakes from the first build still apply
  (`wrong-variants/`): its tests didn't change.
- In headless Edge (`solution/tabs-shots.mjs`, `npm run dev` and `npm run
  example`): the tab panel switches with a click and with the arrows, Home
  and End, and keeps the choice after a reload; in the fetch tab Network
  shows the requests as `fetch`, in the Axios tab as `xhr`; a first open in
  development shows one request with a response and one «(canceled)» in the
  fetch and TanStack Query tabs; «Назад» in the TanStack Query tab shows the
  page from the cache without a request; 404, 500 and «сервер недоступний»
  in the fetch tab; a 409 in the Axios tab clears the choice and refetches
  the seat map; the blog's comments in all three tabs; no horizontal scroll
  at 390, 768 and 1280 px; the console free of warnings and errors.

On 2026-11-30, in the PR review and after its fixes:

- The zip as first pushed, unpacked into a fresh npm-workspaces root with
  only `lab-14/`, installed the versions above and gave 26 of 66 with ESLint
  and Prettier clean.
- After the fixes, the starter and every stage still pass ESLint and
  Prettier and give 26, 36, 52, 62 and 66 of 66 (§4.7's steps 1, 3 and 4 of
  4); the reference passed 66 of 66 five runs in a row with no unhandled
  errors; the step-4 state shows «3 failed | 6 passed | 9 skipped» with
  `-t fetchClient` through `npm test` in PowerShell.
- A production build of the reference on `vite preview` in headless Edge:
  in each tab «Афіша» and «Розклад» load through the worker, a booking ends
  in «Мої квитки», and a 409 shows «Місце вже зайняте» with the seat taken
  and the choice cleared; a hard reload stays controlled by the worker; no
  Devtools in the build; the console free of warnings and errors.

Not verified: a timed dry run; the zip in a real `react-labs` with the
earlier labs; the Vercel project; a screen reader; Firefox and Safari.

## Build

```bash
git add starters/react/lab-14                                # the script packs tracked files only
python docs/web/build-pack.py starters/react/lab-14          # public/uk/react/starters/lab-14.zip
python docs/web/build-handout.py lab-14 react                # public/uk/react/labs/lab-14.pdf, from PowerShell
```

Rebuild the zip after the starter is committed: each entry is dated by the
file's last commit. Rebuild the PDF after every handout edit; the
handout's `handout:` field points to it. Keep code lines in the handout
within 75 characters, or they wrap in the PDF.

To check the stages again: copy the starter into a `react-labs` workspace,
copy `solution/stages/4.4-fetch-tab` … `4.7-mutation` over it in order, and
run `npm test -- --run`, `npm run lint`, `npm run format:check` and `npm run
build`; for a step or a mistake, copy one file from `variants-tabs/` over
`src/shared/api/effectHooks.js` (after the 4.4 stage) or
`src/shared/api/queryHooks.js` (after the 4.6 stage).
