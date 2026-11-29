# Lab 14 — HTTP clients and TanStack Query

| Route | Source | What it is |
| --- | --- | --- |
| `/react/labs/lab-14/` | `src/content/labs/react/uk/lab-14.md` | the handout: the educational server's requests and the three tabs (§4), a walkthrough of ЛР-13's blog with the same three tabs on a Mock Service Worker server (§4.3: the `fetch` tab with `ignore`, the Axios tab, the TanStack Query tab with `useQuery` and one `useMutation`, five probes and a comparison table), four tasks in numbered steps on ЛР-13's cinema (§4.4 the fetch tab: an API client on `fetch` and hooks on `useEffect`, §4.5 the Axios tab: the same contract on Axios, §4.6 the TanStack Query tab, §4.7 its booking as a mutation), the AI rule, checks and Vercel (§4.8); report, defence; no extra task |
| `/uk/react/starters/lab-14.zip` | `starters/react/lab-14/` | the starter: ЛР-13's reference solution with its data on the educational server (`server/`), a «Запити через» tab panel above every page, pages that take their data hooks from `useApi()`, naive hooks for the fetch and Axios tabs, client stubs, query-hook stubs, the blog in `example/`, the given tests in `tests/`, unpacked by students into `react-labs/lab-14/` |
| `/uk/react/labs/lab-14/result.webp` | the reference solution | «Розклад» in the TanStack Query tab with a day chosen and React Query Devtools open at 1280 px, in the handout's §1 |

No PDF yet: it is built after the instructor's review on localhost (`handout:`
is added to the frontmatter then).

`solution/` holds the instructor's material (gitignored): `stages/`, one
folder per task (`4.4-fetch-tab` … `4.7-mutation`), each holding only the
files it changes, copied over the starter in order; `variants-tabs/`, the
handout's partial steps and plausible mistakes as single files (see
**Verified**); `tabs-shots.mjs`, the headless Edge checks and the screenshot;
and a `README.md` with the defence answers. `stages-v1-measurements/`,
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
`example/tabs/`, written out per tab and simpler than the cinema's (no
client, no `refetch`, `ignore` instead of `AbortController`, `axios.get`
without an instance, default `QueryClient`), so the cinema's code isn't the
blog's with names changed.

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

Not verified after the redesign: a production build on `vite preview`
(verified before it; `main.jsx`, `server/` and `vercel.json` didn't change);
a timed dry run; the zip unpacked into a fresh `react-labs`; the Vercel
project; a screen reader; Firefox and Safari.

## Build

```bash
git add starters/react/lab-14                                # the script packs tracked files only
python docs/web/build-pack.py starters/react/lab-14          # public/uk/react/starters/lab-14.zip
python docs/web/build-handout.py lab-14 react                # public/uk/react/labs/lab-14.pdf, from PowerShell
```

Rebuild the zip after the starter is committed: each entry is dated by the
file's last commit. Build the PDF after the instructor's review and after
every later handout edit, and add `handout: /uk/react/labs/lab-14.pdf` to the
frontmatter. Keep code lines in the handout within 75 characters, or they
wrap in the PDF.

To check the stages again: copy the starter into a `react-labs` workspace,
copy `solution/stages/4.4-fetch-tab` … `4.7-mutation` over it in order, and
run `npm test -- --run`, `npm run lint`, `npm run format:check` and `npm run
build`; for a step or a mistake, copy one file from `variants-tabs/` over
`src/shared/api/effectHooks.js` (after the 4.4 stage) or
`src/shared/api/queryHooks.js` (after the 4.6 stage).
