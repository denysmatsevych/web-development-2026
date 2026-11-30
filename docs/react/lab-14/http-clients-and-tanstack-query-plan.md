# Plan: React ЛР-14 «Робота з HTTP-клієнтами (Axios/Fetch) та кешування даних (TanStack Query)»

Status: built on 2026-11-29 as proposed below, then redesigned the same day
at the instructor's request: no measurements and no `MEASUREMENTS.md`; the
blog and the cinema get three tabs (fetch, Axios, TanStack Query) with the
same pages and different data hooks, and the four tasks build the cinema's
tabs. [README.md](README.md) describes the lab as built and lists every
change from this plan; where they differ, the README is right. Proposed on
2026-11-29. Five decisions were settled with the
instructor before the plan was written (see **Decisions**, 1–5): the cinema
from ЛР-13 continues, its data comes from an educational server built on
Mock Service Worker in the browser, students write the API client twice
(on `fetch` and on Axios) against one contract and one set of tests,
§4.3 walks through ЛР-13's blog with its posts on such a server, and there
is no extra task (superseded on 2026-11-30: §4.9, a +1 React Router tab;
see **Decisions**, 5). The rest are proposals that need the instructor's
confirmation before the lab is built. The risky parts (MSW 3 in Vitest and
in a production build, both clients under one contract, TanStack Query's
behaviour under `<StrictMode>`, retries, invalidation after a 409, the
ESLint plugin) were checked on a prototype the same day (see
**Verification**). The prototype and the results the defence asks for are
in the gitignored `solution/` folder next to this file. Once the lab is
built, the lasting facts go into this folder's `README.md`, as for ЛР-13,
and this file stays as the plan.

The handout follows ЛР-13's handout as it was rebuilt on 2026-11-28
([../lab-13/README.md](../lab-13/README.md)): a walkthrough on a given app
in §4.3, then tasks in numbered steps written in words, each step ending
with «Крок завершено, коли…» and naming the decision it makes, so the
defence asks why. The test tooling and the AI rule come from ЛР-7, with
the changes ЛР-11–ЛР-13 made; this plan names only what ЛР-14 changes.

## Context

From [../course-plan.md](../course-plan.md), row 3.3:

- **Тема:** «Робота з HTTP-клієнтами (Axios/Fetch) та кешування даних
  (TanStack Query)»
- **Самостійна робота:** «Інтеграція зовнішніх REST API» (2 год.)
- **Читання:** Основна 1 (React docs), Допоміжна 3 (TanStack Query docs)
- **Learning outcome 6:** «Інтегрувати сторонні API у застосунки за
  допомогою Axios або Fetch для обміну даними з бекендом.»
- **Position:** the second lab of Part 3, after ЛР-13 (routing) and before
  ЛР-15 (memoisation). Lecture 5 (row 3.1) covers routing and async APIs,
  so П5.5 (TanStack Query as a cache), П5.6 (mutations and optimistic
  updates), П5.7 (Fetch against Axios and the API layer), П5.9 (errors in
  routes and requests), П5.13 (SWR against TanStack Query) and П5.14 (CORS
  and Vite's proxy) are defended around this lab, and П6.8 (MSW in tests)
  in Lecture 6. No deck is built yet, so the readings carry the topic.

What earlier labs left for this one:

- **Web Development ЛР-11 (ShowFinder):** students already sent `fetch`
  requests to TVmaze, read `ok` and `status`, cancelled stale requests with
  `AbortController` and met CORS. This lab doesn't teach `fetch` again; it
  puts it behind a module with a contract and compares it with Axios.
- **ЛР-13's cinema** is the app (decision 1). Its pages read local data
  modules (`movies.js`, `sessions.js`, `tickets.js` in `localStorage`); here
  that data moves behind an HTTP API. ЛР-13's routes, middleware and lazy
  pages are the starter's, as ЛР-13's reference solution, so the starter
  answers ЛР-13 (see **Files to create or change** for when the branch can
  be pushed).
- **ЛР-13's plan kept loaders and actions out** and said data loading is
  ЛР-14's. This plan keeps them out too and loads data with TanStack Query
  in the components (decision 21); the defence asks how a loader would
  change that.
- **ЛР-7's custom hooks:** the starter's naive `useFetch` is a custom hook
  in ЛР-7's style; the lab measures what it gets wrong and removes it.
- **ЛР-4's `useEffect`** and **ЛР-11's `<StrictMode>` rule:** the starter's
  requests run in an effect, so in development `<StrictMode>` sends them
  twice, which the first measurement shows.
- **ЛР-6's fake server** (`api.js` with a delay) was a module the form
  called directly. This lab's server answers real HTTP requests, so the
  Network tab shows them and `fetch` and Axios both work against it.

### What the lab is for

The lab moves the cinema's data from local modules to an HTTP API, in two
layers, and measures what each layer changes.

First the walkthrough (§4.3): ЛР-13's blog, given and running, now reads
its posts and comments from the same kind of educational server. Students
read the post page written with `useEffect`, as most tutorials still write
it, see its problems in the Network tab, then the same page with
TanStack Query: `QueryClientProvider`, `useQuery` with a key and a query
function, `isPending`/`isError`, the Devtools' fresh and stale queries,
and one `useMutation` that invalidates one query.

Then four tasks on the cinema, each checked by given tests:

1. **The API client on `fetch`** (§4.4): one module that sends requests to
   `/api`, adds the signed-in user's token, turns a failed response into an
   `HttpError` with its status, a missing server into status 0, and leaves
   a cancelled request cancelled. Before it, the starter's requests are
   measured.
2. **The same client on Axios** (§4.5): an instance with `baseURL` and two
   interceptors, passing the same tests.
3. **Queries** (§4.6): the cache's defaults, the key of each kind of data,
   every page on `useQuery`, so the schedule shows the day that was chosen,
   a page opened again shows its data without a request, a 404 isn't
   retried while a 500 is, and one user's tickets never show to another.
4. **The booking mutation** (§4.7): one request per booking while the
   button waits, then the tickets and every view of the session's seats
   refreshed, and a seat taken in the meantime (409) shown as taken.

Two measurements run through the lab, in a `MEASUREMENTS.md` the starter
provides: the requests the site sends in five situations, before §4.4 and
after §4.7, and the build's main file with each client. The first answers
"what does a cache change"; the second "what does Axios cost". Which client
the cinema keeps is the student's decision, written under the second
table.

### The readings

Checked on 2026-11-29. TanStack Query's pages show no dates; the API is the
reference, so the table gives the version. Axios's docs moved to
`axios.rest`; the old `axios-http.com/docs/*` addresses redirect there, and
the handout links the new ones. None of these pages is in Ukrainian.

| Page | Date | Use |
| --- | --- | --- |
| TanStack Query: [Important Defaults](https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults) | 5.108.4 | before class. «Query instances via `useQuery` or `useInfiniteQuery` by default consider cached data as stale»; the three refetch triggers (mount, window refocus, reconnect; in v5 "refocus" is the tab becoming visible again, the `visibilitychange` event, which query-core 5.108.4's `focusManager` listens for alone); «By default, "inactive" queries are garbage collected after 5 minutes»; «Queries that fail are silently retried 3 times, with exponential backoff delay» (§4.3, §4.6) |
| TanStack Query: [Query Keys](https://tanstack.com/query/latest/docs/framework/react/guides/query-keys) | 5.108.4 | «As long as the query key is serializable using `JSON.stringify`, and unique to the query's data, you can use it!»; «If your query function depends on a variable, include it in your query key»; object key order doesn't matter, array order does (§4.3, §4.6) |
| TanStack Query: [Query Functions](https://tanstack.com/query/latest/docs/framework/react/guides/query-functions) | 5.108.4 | «some utilities like `fetch` do not throw errors by default. If that's the case, you'll need to throw them on your own.» — why the client throws (§4.3, §4.4) |
| TanStack Query: [Query Retries](https://tanstack.com/query/latest/docs/framework/react/guides/query-retries) | 5.108.4 | «Setting `retry = (failureCount, error) => ...` allows for custom logic based on why the request failed»; the default delay doubles from 1000 ms up to 30 s (§4.6) |
| TanStack Query: [Query Cancellation](https://tanstack.com/query/latest/docs/framework/react/guides/query-cancellation) | 5.108.4 | the `signal` the query function receives; «When a query becomes out-of-date or inactive, this `signal` will become aborted» (§4.4, §4.6) |
| TanStack Query: [Query Invalidation](https://tanstack.com/query/latest/docs/framework/react/guides/query-invalidation) and [Invalidations from Mutations](https://tanstack.com/query/latest/docs/framework/react/guides/invalidations-from-mutations) | 5.108.4 | prefix matching («we can use the `todos` prefix to invalidate any queries that start with `todos`»); `onSuccess` with `invalidateQueries` (§4.3, §4.7) |
| TanStack Query: [Devtools](https://tanstack.com/query/latest/docs/framework/react/devtools) | 5.108.4 | «By default, React Query Devtools are only included in bundles when `process.env.NODE_ENV === 'development'`» (§4.3, §4.6) |
| TanStack Query: [ESLint Plugin Query](https://tanstack.com/query/latest/docs/eslint/eslint-plugin-query), [exhaustive-deps](https://tanstack.com/query/latest/docs/eslint/exhaustive-deps) | 5.108.4 | the flat config; «Query keys should contain the serializable values that identify the data returned by your queryFn» (§4.6, the starter's config) |
| TkDodo: [Effective React Query Keys](https://tkdodo.eu/blog/effective-react-query-keys) | 2021-06-13, updated 2022-04-23 | «Structure your Query Keys from _most generic_ to _most specific_…» — the key table's rule (§4.6) |
| TkDodo: [Why You Want React Query](https://tkdodo.eu/blog/why-you-want-react-query) | 2023-11-07 | «React Query is NOT a data fetching library - it's an async state manager»; «network responses can arrive in a different order than you sent them» (§4.3) |
| TkDodo: [React Query Error Handling](https://tkdodo.eu/blog/react-query-error-handling) | 2021-09-10, updated 2023-10-21 | the error states the pages show (§4.6, defence) |
| react.dev: [`useEffect`](https://react.dev/reference/react/useEffect), «Fetching data with Effects» | current | the `ignore` flag against race conditions; «This is, however, a very manual approach and it has significant downsides»; «consider using or building a client-side cache. Popular open source solutions include TanStack Query, useSWR, and React Router» (§4.3) |
| react.dev: [You Might Not Need an Effect](https://react.dev/learn/you-might-not-need-an-effect), «Fetching data» | current | «This is called a "race condition"…» (§4.3, §4.4's measurement) |
| MDN: [Using the Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) | 2025-08-20 | «The `fetch()` function will reject the promise on some errors, but not if the server responds with an error status like `404`…»; cancelling with `AbortController`, «The `fetch()` call will reject the promise with an `AbortError` exception» (§4.4) |
| MDN: [`Response.ok`](https://developer.mozilla.org/en-US/docs/Web/API/Response/ok) | 2025-03-13 | «status in the range 200-299» (§4.4) |
| Axios: [Creating an instance](https://axios.rest/pages/advanced/create-an-instance), [Interceptors](https://axios.rest/pages/advanced/interceptors), [Error handling](https://axios.rest/pages/advanced/error-handling), [Cancellation](https://axios.rest/pages/advanced/cancellation) | current | `axios.create()` with `baseURL`; «Any status codes that falls outside the range of 2xx cause this function to trigger»; `error.response`, `error.request` or neither; `validateStatus`; «Starting from v0.22.0 Axios supports AbortController…», `CancelToken` deprecated (§4.5) |
| GitHub Advisory: [GHSA-fw8c-xr5c-95f9 «Malware in axios»](https://github.com/advisories/GHSA-fw8c-xr5c-95f9) | 2026-03-31 | axios 1.14.1 and 0.30.4 were published from a hijacked maintainer account with a dependency whose `postinstall` script installed a remote-access trojan; removed about three hours later. The handout's note on what a dependency costs besides bytes (§4.5, defence) |
| MSW: [Browser](https://mswjs.io/docs/integrations/browser), [Node.js](https://mswjs.io/docs/integrations/node), [2.x → 3.x](https://mswjs.io/docs/migrations/2.x-to-3.x), [Life-cycle events](https://mswjs.io/docs/api/life-cycle-events) | 2026-10-02 / 2026-11-09 | for building the server and the test helpers; the handout's paragraph on the educational server links the Browser page. MSW's page says «We also only want to enable API mocking in development», which this lab doesn't do on purpose (decision 2) |
| Vercel: [Vite on Vercel](https://vercel.com/docs/frameworks/frontend/vite) | 2026-11-14 | §4.8, as in ЛР-13 |

Programme reading: Основна 1 is React's docs (the two react.dev pages);
Допоміжна 3 is TanStack Query's docs.

**Considered, not used:**

- **React Router loaders with `queryClient.ensureQueryData`** (TkDodo's
  «React Query meets React Router»): a second way to load the same data,
  and П5.2 compares loaders with effects. The defence asks what a loader
  would change.
- **Optimistic updates** (`onMutate` with a rollback, or React's
  `useOptimistic`): П5.6.
- **`useSuspenseQuery`** with Suspense and error boundaries: Suspense is
  Lecture 6 and ЛР-16's.
- **Pagination, infinite queries, prefetching on hover:** no list in the
  cinema is long enough to need them.
- **A real backend** (json-server, Vercel functions): the deployed site
  would have no data, or no state between requests (decision 2).
- **Token expiry with a 401 interceptor that signs out:** the session is a
  fake with no expiry; the defence asks what such an interceptor would do.
- **Students writing the server's handlers:** testing with MSW is П6.8 and
  ЛР-17's.
- **SWR:** П5.13.

## The app: the cinema with a server

The pages, addresses and guards are ЛР-13's reference solution, unchanged:
«Афіша», a film, «Розклад», «Вхід», «Бронювання» (lazy, signed in),
«Кабінет» with «Профіль» and «Мої квитки» (lazy, signed in), 404. Three
things change in the starter (decision 7):

- **The data comes from `/api`.** The data modules move into the server
  (`server/`), and every page reads its data through a given hook,
  `useFetch(path)` in `src/shared/api/useFetch.js`: `useState` plus a
  `useEffect` that calls `fetch('/api' + path)`, adds the token, and stores
  `response.json()`. It doesn't check `response.ok`, doesn't cancel, keeps
  no cache and resets nothing when the path changes. On the happy path the
  site works as in ЛР-13. A comment at the top says the lab replaces it.
  The booking button sends its `POST` with a bare `fetch` in the click
  handler and goes to «Мої квитки».
- **«Розклад» shows one day at a time,** with the three days as links that
  set `?day=` in the address (the page reads it with `useSearchParams`),
  and each session shows its free seats («Вільних місць: 23»). The day
  links are where the race shows (§4.4's measurement, §4.6's test). The
  three days are a given list next to the page (`days.js`). Without
  `?day=`, or with a day that isn't in the list, the page shows the first
  day, and it settles the day before anything uses it, so `/schedule` and
  `/schedule?day=2026-12-08` are one query with one key, and the header's
  link can be either.
- **Two accounts, signed in through the server,** so the per-user cache
  can be tested and tried: `glyadach@kino.test` («Глядач») and
  `kinoman@kino.test` («Кіноман»), one password, in the starter's README.
  The accounts live only on the server (`server/data/`). Instead of
  ЛР-13's timer, `signIn()` in `session.js` sends `POST /api/login` with a
  plain `fetch` (the module is given and comes before the student's
  client), and the server answers with the user and a token (`demo.` plus
  the email in base64); a comment in the handler says a real server signs
  it. `signIn()` stays at the blog's level: it checks `ok` and throws the
  server's message, and nothing more, because a status, a missing server
  or a cancellation is what §4.4 asks students to handle (the rename test
  covers `session.js` too, decision 23). That is enough because the
  panel's «Наступні запити» doesn't touch `/api/login`.
  `session.js` keeps the user and the token together under a new key,
  `kino-session`, and `getToken()` reads the token there. ЛР-13 ran at the
  same `localhost:5173`: a tab that still holds ЛР-13's `kino-user`, which
  has no token, would otherwise count as signed in and get 401 from
  `/api/tickets`.

### The educational server

A fake HTTP API, given in `server/` at the lab's root, outside `src/`,
written with Mock Service Worker 3 (decision 2). In the browser, MSW
registers a service worker (`/mockServiceWorker.js`, served by MSW's
Vite plugin, see **The worker file** below) that intercepts the page's
requests to `/api/*` and answers them from the handlers, so the requests
show in the Network tab, `fetch` and Axios both work, and the deployed
site on Vercel has data. In Vitest, `msw/node` runs the same
handlers. Students don't change `server/`, as they don't change `tests/`.

| Request | Answer | Who |
| --- | --- | --- |
| `GET /api/movies` | the films | everyone |
| `GET /api/movies/:movieId` | a film; 404 `{ message: 'Фільм не знайдено' }` | everyone |
| `GET /api/sessions?movieId=…` or `?day=YYYY-MM-DD` | sessions with the film's title and `free` | everyone |
| `GET /api/sessions/:sessionId` | a session with its hall's size and `taken` seats; 404 | everyone |
| `GET /api/tickets` | the user's tickets with the film, time and hall | signed in; 401 for a guest |
| `POST /api/bookings` `{ sessionId, seats }` | 201 with the new tickets; 409 `{ message: 'Місце вже зайняте', seats }`; 400 for no seats; 401 | signed in |
| `POST /api/login` `{ email, password }` | `{ user, token }`; 401 `{ message: 'Невірна пошта або пароль' }` | everyone |

Each answer waits for MSW's `delay()`: 100–400 ms in the browser, 5 ms in
Node (checked in msw 3.0.8's source). The server keeps its bookings in
`localStorage`, so a reload keeps them and tests start empty (`setup.js`
clears storage, as in ЛР-13). Its key is `kino-server-bookings`, not
ЛР-13's `kino-tickets`: ЛР-13's tickets, left on the same
`localhost:5173`, have another shape and would otherwise be read here.

**«Навчальний сервер» panel.** A given `<details>` at the bottom of every
page (`src/app/ServerPanel.jsx`, kept in `localStorage`) switches three
things, so students can see the states tests check. The settings outlast
a reload, so the panel's `<summary>` names every switch that isn't at its
default («Навчальний сервер: помилка 500»): a switch left on would
otherwise change table 1's rows and the next day's site without a sign.

- «Затримка»: звичайна (0,1–0,4 с) або нерівна (0,5–3 с, so responses come
  back in another order);
- «Наступні запити»: успішні, помилка 500 або сервер недоступний, for
  every request except `POST /api/login` (the switch is for the data the
  tasks load; see the accounts above);
- «Наступне бронювання»: успішне або «помилка 409: місця вже зайняті»
  (the server marks the chosen seats as taken by another viewer and
  answers 409), named like the second switch's «помилка 500».

**In the build.** `main.jsx` starts the server before the first render,
through a dynamic `import()` of `server/browser.js`, so the server is a
file of its own in `dist/assets/` and table 2 can leave it out (decision
22; 158.6 kB gzip on the prototype, which is MSW itself). A comment in
`server/browser.js` says a real app enables MSW only in development, as
MSW's docs say, and this lab enables it everywhere because it has no other
server. React Query Devtools drop out of the production build on their
own.

**The worker file.** `vite.config.js` adds MSW's Vite plugin as
`msw({ mode: 'worker-only' })` from `msw/vite`. In msw 3.0.8's source the
plugin serves `/mockServiceWorker.js` from the installed package in
development (`configureServer`, so under `npm run example` too) and writes
it into `dist/` in a build (`generateBundle`, which respects `base`);
`worker-only` turns off the plugin's own setup, so `setupWorker` in
`server/browser.js` stays as it is. So neither the app nor the blog has a
copy in `public/`. A copy made by `msw init` would stay at 3.0.8 while
`^3.0.8` installs a later 3.0.x, because MSW 3 has no `postinstall` that
refreshes it, and MSW then warns «The currently registered Service Worker
has been generated by a different version of MSW». The plugin is read, not
yet run (see **Verification**).

## The walkthrough: «Блог» із сервером (§4.3)

ЛР-13's blog, in the starter's `example/` (`npm run example`), with its
posts now on a small server of its own (`example/server.js`, the same MSW
setup, and the same panel), and two things ЛР-13's blog doesn't have:
comments under each post, and a second post page at
`/effect/posts/:postId`. Its routes, middleware and lazy page stay as in
ЛР-13, so nothing about routing is new. «Нова публікація» stays a form
that saves nothing: a mutation that creates a post, invalidates
`['posts']` and goes to the new post would be the booking with other names
(a `POST`, an invalidation, a navigation), which the rename test rules
out; the comment form invalidates one key and stays on the page. The
handout prints its code part by part and explains each part in full
sentences; students run it, try the probes and read on. Nothing in it is
graded or committed (as in ЛР-13).

The parts, each where the blog first needs it:

1. **The educational server** in one paragraph: what MSW does in the
   browser and why the lab has one, and what marks its requests in the
   Network tab.
2. **The post page with `useEffect`** (`example/pages/EffectPostPage.jsx`,
   reachable at `/effect/posts/:postId`): `fetch` with a check of
   `response.ok`, `useState` for data, loading and error, and react.dev's
   `ignore` flag. The handout defines **серверний стан** (data the server
   owns, which the browser only holds a copy of) and **кеш** in full
   sentences here.
3. **The same page with TanStack Query** (`PostPage.jsx`):
   `QueryClientProvider` and `ReactQueryDevtools` in `App.jsx`, a
   `QueryClient` created outside the component, `useQuery` with
   `['posts', postId]` and a query function that receives `signal`,
   `isPending` and `isError`. The terms **ключ запиту** (query key),
   **функція запиту**, **свіжі й застарілі дані**, `staleTime` and `gcTime`
   are defined here.
4. **A comment form** with `useMutation`: `mutationFn` posts the comment,
   `onSuccess` invalidates `['posts', postId, 'comments']`, the button is
   disabled while `isPending`.

**The probes.** Each is a visit or a change, with what to look at:

- open `/effect/posts/client-routing` (ЛР-13's posts have slugs for ids)
  with the Network tab's Fetch/XHR filter: two requests for one post (the
  handout says why: `<StrictMode>` in development); open
  `/posts/client-routing`: one;
- on `/effect/posts/client-routing`, go to the list and back:
  «Завантаження…» and a new request; on `/posts/client-routing`: the post
  at once, and the Devtools show it stale, then fresh after a `staleTime`
  of a minute is added to the post's query;
- switch to another browser tab and back: a stale query refetches
  (Network). The handout says "tab", not "window": TanStack Query 5 listens
  only for `visibilitychange`, and switching to another program's window
  often leaves the page visible;
- with «Наступні запити: помилка 500», open a post: the requests the
  default retries send before the error (the docs say how many);
- remove `onSuccess` from the comment form and add a comment: it shows
  only after the next refetch.

Then a table for the defence:

| | `useEffect` + `useState` | TanStack Query |
| --- | --- | --- |
| Requests on the first open in development | one per effect run | one per key |
| Returning to a page | a new request and «Завантаження…» | the cached data at once; a request only if it is stale |
| Two components need the same data | two requests | one |
| A response that arrives late | shown, unless the code ignores it | kept under its own key |
| A failed request | the code decides | retried by default |
| Where the data is kept | the component's state, lost on unmount | the `QueryClient`, until `gcTime` |

**What the blog shows and what the cinema adds** (decision 23):

| Mechanism | The blog (§4.3) | The cinema (§4.4–§4.7) |
| --- | --- | --- |
| `fetch` | inline in the query function, `if (!response.ok) throw new Error(…)` | a client module: `HttpError` with the status and the server's message, status 0 for a missing server, a cancelled request left cancelled, the token, JSON bodies |
| Axios | named in one sentence | the same contract: instance, two interceptors, the error conversion |
| Data in an effect | read on the post page, with the `ignore` flag | the starter's `useFetch`, measured, then removed |
| Keys | `['posts']`, `['posts', postId]`, `['posts', postId, 'comments']` | six kinds of data, all session data under one prefix, tickets per user |
| `staleTime` | one, added in a probe | per kind of data, from the site's requirements |
| Retries | the default, seen once | a policy by status |
| Errors | `error.message` | 404 → «… не знайдено», other errors → a message with «Спробувати ще» |
| `useMutation` | one invalidated key | pending state, two prefixes invalidated, a 409 that refreshes the session data, a navigation |
| Measurements | the probes | two tables |

**The rename test** (decision 23, after ЛР-12's rule): the blog's code
with the cinema's names gives `useQuery`'s and `useMutation`'s API, which
the walkthrough is for. It doesn't give the client's contract beyond the
`ok` check, the retry policy, the key table's prefixes, the per-user
tickets, what to invalidate after a booking or the 409. The same holds
for the cinema's given `signIn()` in `session.js`: a `fetch` with an `ok`
check and the server's message, no status, no missing server, no
cancellation. To check at build time on the written blog and
`session.js`, with its result in `solution/README.md`.

## The tasks

Students do §4.4 → §4.7 in order, one commit each, and nothing in `tests/`
or `server/` changes in any commit. Each task opens with what the site
must do after it and its test file, then numbered steps in words without
code, each ending with «Крок завершено, коли…» and the tests that pass by
then (decision 6). The steps name the decisions; the defence asks why.

### §4.4. The API client on `fetch`

**Requirement.** The module `src/shared/api/fetchClient.js` exports
`fetchClient` with `get(path, { signal })` and `post(path, body, {
signal })`, which send requests to `/api` plus the path and resolve with
the response's JSON. The contract (decision 8) is in a comment in the
stub and in `src/shared/api/HttpError.js`, given:

- a response outside 200–299 rejects with `HttpError(status, message,
  body)`, the message from the body's `message` or «Помилка <status>»,
  whether or not the body is JSON;
- a request that doesn't reach the server rejects with `HttpError(0,
  'Сервер недоступний')`;
- a request cancelled through `signal` rejects with the cancellation's own
  error, not an `HttpError`: a cancellation isn't a failure, so the site
  neither shows it nor retries it;
- a signed-in user's requests carry `Authorization: Bearer <token>`
  (`getToken()` from `session.js`), a guest's carry none;
- a `post` sends its body as JSON with `Content-Type: application/json`.

**Steps:**

1. **Запити стартового проєкту.** Before any change, fill the first column
   of `MEASUREMENTS.md`'s first table in `npm run dev`, with the Network
   tab's Fetch/XHR filter (rows under **Measurements** below). Крок
   завершено, коли every row of the column is filled.
2. **`get`.** The URL, the headers (`Accept`, and `Authorization` when
   `getToken()` returns a token), `fetch` with `signal`; for a response
   that isn't `ok`, read the body as JSON if it is JSON and throw
   `HttpError`. 5 of 7 `fetch` tests pass after it: the cancellation test
   passes already, because `fetch` rejects with its own `AbortError`
   (checked on the prototype).
3. **`post`.** The same with `method: 'POST'`, the body and its
   `Content-Type`; one shared function for both is the step's suggestion.
   6 of 7 pass.
4. **A missing server and a cancellation.** `fetch` itself rejects in both
   cases; catch its rejection, rethrow it as it is when `signal.aborted`,
   and turn it into `HttpError(0, …)` otherwise. The cancellation test now
   guards the first half: a `catch` that turns every rejection into status
   0 fails it. Крок завершено, коли `npm test -- tests/client` shows the 7
   `fetch` tests passing (the 7 Axios tests still fail).

**Tests** (`tests/client.test.js`, run with `describe.each` over both
clients, 7 each):

- повертає тіло відповіді як дані;
- надсилає дані POST у тілі запиту як JSON;
- додає заголовок Authorization лише тоді, коли користувач увійшов;
- відповідь 404 стає помилкою HttpError зі статусом і повідомленням
  сервера;
- відповідь 500 без JSON стає помилкою HttpError зі статусом 500;
- недоступний сервер стає помилкою HttpError зі статусом 0;
- скасований запит відхиляється помилкою скасування, а не HttpError.

**Commit:** `feat: add the fetch API client`, with the filled column.

### §4.5. The same client on Axios

**Requirement.** `src/shared/api/axiosClient.js` exports `axiosClient`
with the same two methods and passes the same seven tests.

**Steps:**

1. **The instance:** `axios.create` with `baseURL: '/api'`.
2. **The request interceptor** adds `Authorization` when there is a token.
3. **The response interceptor:** on success it returns `response.data`, so
   callers get the data as from `fetchClient`; on an error, a cancellation
   (`axios.isCancel`) is rethrown as it is, an error with `response`
   becomes `HttpError` with its status and message, and one without
   becomes `HttpError(0, …)`. The handout names Axios's rule: it rejects
   any status outside 2xx by itself (`validateStatus`).
4. **`get` and `post`** pass `signal` in the request's config. Крок
   завершено, коли `npm test -- tests/client` shows 14 of 14.

The handout's paragraph after the steps: the two clients do the same job;
what Axios adds (interceptors, JSON by default, its own error rule), what
it costs (table 2 in §4.8), and that a dependency is also code someone
else publishes, with the 2026-03-31 incident as the example and the
lockfile as the protection. Which client the cinema keeps is decided in
§4.8, after table 2.

**Commit:** `feat: add the Axios API client`.

### §4.6. Queries

**Requirement.** Every page reads its data through TanStack Query and
`src/shared/api/client.js`, which exports `api` (`fetchClient` until §4.8).
After the task:

- a page shows «Завантаження…» while its data loads; an unknown film or
  session shows «Фільм не знайдено» / «Сеанс не знайдено»; any other error
  shows the server's message with «Спробувати ще», which loads the data
  again;
- a 404 is not retried, a 500 or a missing server is, at most twice;
- the schedule shows the sessions of the day that was chosen last, however
  fast the days are switched;
- the first open of a page sends one request per kind of data, in
  development too;
- a page opened again within a minute shows its data at once, without a
  request: «Афіша», a day of «Розклад», «Мої квитки»;
- the seat map is requested from the server every time «Бронювання»
  opens;
- after one user signs out and another signs in, «Мої квитки» show only
  the second user's tickets.

**Steps:**

1. **The cache's defaults.** In `src/app/queryClient.js`,
   `createQueryClient()` (a stub that returns `new QueryClient()`) gets
   `staleTime` of 60 seconds and a `retry` function that retries only an
   `HttpError` with status 0 or 500 and above, at most twice (decision
   10). The handout defines `staleTime` and `gcTime` again in one sentence
   each, pointing to §4.3.
2. **The provider.** In `App.jsx`, a `queryClient` from
   `createQueryClient()` outside the component, `QueryClientProvider`
   around `RouterProvider`, and `ReactQueryDevtools`. ESLint's
   `stable-query-client` rule fails a client created inside the component.
3. **The queries.** In `src/shared/api/queries.js`, one function per kind
   of data that returns `queryOptions({ queryKey, queryFn })`, with the
   keys from the handout's table (decision 11), each query function passing
   its `signal` to `api.get`:

   | Data | Key | Request |
   | --- | --- | --- |
   | films | `['movies']` | `/movies` |
   | a film | `['movies', movieId]` | `/movies/:movieId` |
   | a film's sessions | `['sessions', { movieId }]` | `/sessions?movieId=` |
   | a day's sessions | `['sessions', { day }]` | `/sessions?day=` |
   | a session with its seats | `['sessions', sessionId]`, `staleTime: 0` | `/sessions/:sessionId` |
   | the user's tickets | `['tickets', email]` | `/tickets` |

   The rule above the table: keys go from the most general to the most
   specific, so every key that holds session data starts with
   `'sessions'`. ESLint's `exhaustive-deps` rule fails a key without a
   variable its query function uses. The handout names the one key the
   rule can't check: the tickets' query function uses no variable, because
   the client reads the token itself, so the rule accepts `['tickets']`.
   The email is in that key because the answer depends on who is signed
   in (decision 12). The ninth test fails `['tickets']` unless «Вийти»
   removes the tickets from the cache, the alternative decision 12 allows.
4. **The pages.** In `MoviesPage`, `MoviePage`, `SchedulePage`,
   `BookingPage` (the session only; the booking stays for §4.7) and
   `TicketsPage`, `useFetch(…)` becomes `useQuery(…)`, with the given
   `Loading` and `LoadError` (`error`, `onRetry`), and `NotFoundPage` for a
   404. Крок завершено, коли `npm test -- tests/queries` shows 9 of 9.
5. **`useFetch` goes.** Delete `src/shared/api/useFetch.js`; `npm run lint`
   finds anything that still imports it.

The handout says what happens to `tests/booking` now: two of its tests
that passed on the starter fail, because the cache keeps the old tickets
and the old free seats after a booking. §4.7 fixes that.

**Tests** (`tests/queries.test.jsx`, 9):

- «Афіша» показує фільми із сервера;
- невідомий фільм показує «Фільм не знайдено»;
- помилка сервера показує повідомлення, а «Спробувати ще» завантажує дані
  знову;
- помилку 404 сайт не повторює, а помилку 500 повторює;
- після швидкого перемикання днів «Розклад» показує сеанси останнього
  обраного дня;
- перше відкриття сторінки надсилає один запит на кожні дані, навіть у
  StrictMode;
- сторінки, відкриті вдруге протягом хвилини, показують дані без нового
  запиту;
- карту залу сайт запитує в сервера щоразу, коли відкривають бронювання;
- після виходу й входу іншого користувача «Мої квитки» показують лише його
  квитки.

Three pass on the starter (the first, the eighth and the ninth: `useFetch`
always asks the server and keeps nothing); the handout says why and that
they guard what the cache could break. The retry test counts requests: one
for a 404, at least two for a 500, so the default (which retries a 404
too) fails it. The race test answers the first day late and the second
early through `server.use`, so it fails on the starter on every run.

**Commit:** `feat: load the data with TanStack Query`.

### §4.7. The booking mutation

**Requirement.** «Забронювати» sends one request per booking: while it
runs, the button is disabled and reads «Бронюємо…». After a booking, «Мої
квитки» show the new tickets and «Розклад» shows fewer free seats, even
when both were opened before. If a chosen seat was taken in the meantime,
the page shows «Місце вже зайняте», clears the chosen seats and shows the
seat map as the server has it now.

**Steps:**

1. **The mutation.** In `BookingPage`, `useMutation` whose `mutationFn`
   posts `{ sessionId, seats }` to `/bookings` through `api`; the button's
   click calls `mutate` with the chosen seats instead of the bare `fetch`.
2. **The pending state.** The button is disabled and reads «Бронюємо…»
   while the mutation is pending. 1 of 4 tests passes after it.
3. **After success.** `onSuccess` invalidates the `['tickets']` and the
   `['sessions']` prefixes and goes to `/account/tickets` without waiting
   for the refetch (decision 14). The handout says what an invalidation
   does to a query that is shown (refetched now) and to one that isn't
   (refetched when it is shown next). 3 of 4 pass.
4. **A seat taken in the meantime.** `onError` with status 409 clears the
   chosen seats and invalidates the `['sessions']` prefix, as after a
   success: a 409 means another viewer booked, so the free seats on
   «Розклад» and on the film page are out of date too, not only the seat
   map. Only the seat map is on the screen, so it is the one refetched now;
   the others are refetched when they are shown next. Any error's message
   shows in the line under the seat map. Крок завершено, коли
   `npm test -- --run` shows every test passing.

**Перевірка в браузері:** with «Наступне бронювання» set to «помилка 409:
місця вже зайняті», choose two seats and book.

**Tests** (`tests/booking.test.jsx`, 4):

- поки бронювання триває, кнопка вимкнена й показує «Бронюємо…», а сервер
  отримує один запит на бронювання;
- після бронювання «Мої квитки» показують нові квитки;
- після бронювання «Розклад» показує менше вільних місць;
- якщо обране місце вже зайняте, сторінка показує «Місце вже зайняте» й
  оновлену карту залу.

The first clicks twice and counts only `POST /api/bookings`: from step 3
on, the invalidation refetches the seat map on the screen and «Мої квитки»
asks for the tickets, so a count of every request would fail it after
step 3. The second and third open the page they check before booking, so
they fail without the invalidation once §4.6 caches.
The fourth marks the seat as taken between the page's load and the click
(a test helper writes to the server's storage).

**Commit:** `feat: book seats with a mutation`.

### Measurements

**Table 1, «Запити до сервера»** (`npm run dev`, Network, Fetch/XHR), two
columns, «Стартовий проєкт» (§4.4, step 1) and «Після §4.7» (§4.8):

1. open «Афіша» by its address: how many `GET /api/movies`;
2. open a film, then «Назад»: is there a new `GET /api/movies`;
3. on «Розклад» with «Затримка: нерівна», switch the days quickly five
   times: do the sessions match the chosen day;
4. open `/movies/nope`: what the page shows;
5. with «Наступні запити: помилка 500», open a film: how many requests
   before the page shows the error, and what it shows.

**Table 2, «Файли збірки»** (§4.8): `npm run build` with `client.js`
exporting `fetchClient`, then `axiosClient`; for each, the main `.js`
file's size and gzip size. The build prints two other `.js` files to leave
out: the server's (its name starts with `browser`) and
`mockServiceWorker.js`, the worker the plugin writes next to `index.html`.
Under it, «Що вирішити»: which client the cinema keeps,
and one or two sentences why. The handout asks the question and doesn't
answer it; either choice passes.

The answers on the prototype are in `solution/README.md`.

## What the tests check, and what they don't

- **The app at any address:** `tests/app.jsx` keeps ЛР-13's `renderApp`
  (a memory router in `<StrictMode>`, a copy of the routes per router) and
  wraps it in a `QueryClientProvider` with a new client from the student's
  `createQueryClient()` for every test, so the student's defaults are what
  the tests run, and no test sees another's cache.
- **Retries without the wait.** The helper keeps the student's options and
  sets `retryDelay: 0`. With the default backoff a test of a 500 runs
  longer than Vitest's 5-second timeout (checked on the prototype; the
  time is in `solution/README.md`). A comment in the helper says why.
- **The server in tests** is `tests/server.js`: `setupServer` with
  `server/handlers.js`, `onUnhandledFrame: 'error'` (MSW 3's name for
  `onUnhandledRequest`), handlers reset after each test. Requests are
  counted through `server.events.on('request:start')`, because a logging
  handler misses the requests a `server.use()` override answers (checked).
  Every test counts by method and path, never all requests: a test that
  signs in through the form sends `POST /api/login` first, and the first
  booking test counts only `POST /api/bookings` (§4.7).
- **Signed-in tests** use ЛР-13's `signInAs()`, which now writes the user
  and the token under `kino-session`; `signInWithForm()` signs in through
  `POST /api/login` on the test server.
- **ЛР-13's 20 tests stay** (decision 17), changed only to wait for data
  that now arrives asynchronously (`findBy…`). They pass on the starter and
  must keep passing; they live in `tests/routing/`.
- **Not tested:** the keys themselves (the table is given, but another key
  that meets the requirements passes), the retry count for a 500 beyond
  "at least one retry", `gcTime`, the Devtools and `App.jsx`'s provider (the
  helper has its own; the browser shows both), which client `client.js`
  exports, the free seats on «Розклад» after a 409 (the fourth booking
  test checks the seat map), the blog.

Counts on the starter, to confirm at build time: `tests/client` 0 of 14,
`tests/queries` 3 of 9, `tests/booking` 2 of 4, `tests/routing` 20 of 20.
After §4.4 7 of 14; after §4.5 14 of 14; after §4.6 `queries` 9 of 9 and
`booking` 0 of 4; after §4.7 47 of 47.

## ESLint in this lab

The starter's config adds `@tanstack/eslint-plugin-query`'s
`flat/recommended` to ЛР-13's (decision 20), with the plugin in
`devDependencies`. Checked on the prototype: a query function that uses
`day` under `queryKey: ['sessions']` fails with «The following
dependencies are missing in your queryKey: day», and a `new QueryClient()`
inside a component fails `stable-query-client`. On the prototype, a copied
`public/mockServiceWorker.js` made ESLint warn «Unused eslint-disable
directive», and `npm run lint` must be free of warnings. The starter has
no copy (the worker comes from `msw/vite`, see **The worker file**), so it
needs no ignore; if the plugin fails at build time and the copy comes
back, the copy goes into `globalIgnores`. To check at build time: the
starter and the reference lint clean, and the naive `useFetch` passes
React Hooks 7's `set-state-in-effect` (it only sets state in the promise's
callback).

## Design principles

ЛР-7's, ЛР-11's, ЛР-12's and ЛР-13's principles apply. In addition:

1. **Server state is a cache.** The browser holds a copy of data the server
   owns; the lab names that and measures what keeping the copy changes.
2. **One contract, two implementations.** The client tests are the
   contract, and they run on both clients, so the comparison is between
   code that does the same thing.
3. **A failure has a kind.** The status decides whether to retry and which
   page to show, so the client keeps it.
4. **Keys are a hierarchy.** Keys go from general to specific, so one
   invalidation reaches every view of data that changed, and nothing else.
5. **One user's data never shows to another.**
6. **Measure:** requests in the Network tab before and after, bytes in the
   build with each client.
7. **The server is honest about being fake.** The handout, the panel and
   `server/browser.js` say it is MSW in the browser, and what a real server
   would add.
8. **An example shows a mechanism; the task asks for decisions** (ЛР-12's
   rename test; see the walkthrough).

## Timing

The slot is 80 minutes.

| Step | Handout | Minutes |
| --- | --- | --- |
| Starter, `npm install`, `npm test`, first commit | §4.1 | 5 |
| The AI rule | §4.2 | 1 |
| The blog: the server, the `useEffect` page, `useQuery`, the Devtools, the mutation, the probes | §4.3 | 13 |
| The starter's requests (table 1), the client on `fetch` | §4.4 | 12 |
| The client on Axios | §4.5 | 8 |
| The defaults, the provider, `queries.js`, five pages | §4.6 | 16 |
| The booking mutation, the 409 | §4.7 | 9 |
| Table 1 again, two builds, checks, Vercel | §4.8 | 9 |
| **The lab** | | **73** |

These are estimates; the timed dry run decides. Counting lines written by
hand on the prototype's pattern: about 35 for the `fetch` client, 25 for
Axios, 10 for the defaults and the provider, 40 for `queries.js`, 30 for
the pages and 20 for the mutation, about 160 in all, near ЛР-12's 175 and
above ЛР-13's 90. The API is new, so the estimate is tight. §4.8 is the
tightest row: ЛР-13's §4.8 took 6 minutes for the checks, `vercel.json`
and the Vercel project, and this one adds table 1's five situations again
(row 5 waits for the retries), two builds with an edit between them,
«Що вирішити» and a booking on the deployed site. If the lab takes longer
than 73 minutes, the cuts, in order:

1. table 1's second column with rows 1, 2 and 5 only: after §4.7, row 3
   is what §4.6's race test checks and row 4 what its 404 test checks;
2. give the Axios client's instance and request interceptor; students
   write the response interceptor and the methods;
3. table 2 with one build: the Axios size is given in the handout;
4. give `queries.js` with the first two query functions;
5. move §4.3's `useEffect` page to the defence's reading;
6. give the 409 branch of `onError`.

## Starter: `starters/react/lab-14/` → `/uk/react/starters/lab-14.zip`

Packed like ЛР-13's: `python docs/web/build-pack.py starters/react/lab-14`
after the starter is committed. It starts as ЛР-13's starter with
`../lab-13/solution/stages/4.4-routes` … `4.7-lazy` copied over it and the
`vercel.json` that ЛР-13's §4.8 has students write, then changes as below.

```text
starters/react/lab-14/
├── .gitignore, .prettierrc.json, jsconfig.json    ЛР-13's
├── vercel.json            ЛР-13's §4.8, with the rewrite's source skipping api/
├── eslint.config.js       ЛР-13's + @tanstack/eslint-plugin-query
├── vite.config.js         ЛР-13's + msw({ mode: 'worker-only' }) from msw/vite
├── index.html             lang="uk", <title>ЛР-14. Кінотеатр</title>
├── package.json           "name": "lab-14"; + @tanstack/react-query ^5.108.4,
│                          @tanstack/react-query-devtools ^5.108.4, axios ^1.21.1,
│                          msw ^3.0.8; devDependencies + @tanstack/eslint-plugin-query
│                          ^5.108.4; "example" as in ЛР-13
├── README.md              the app, two accounts, the server and its panel, the blog,
│                          «Що вже є», the commands
├── MEASUREMENTS.md        two empty tables and «Що вирішити»
├── public/                favicon.svg (the worker comes from msw/vite)
├── server/                handlers.js (+ POST /api/login), db.js (localStorage,
│                          kino-server-bookings), controls.js (the panel's switches),
│                          browser.js (setupWorker, start), data/ (films, sessions,
│                          halls, accounts)
├── example/               ЛР-13's blog with a server: server.js,
│                          pages/EffectPostPage.jsx, PostPage.jsx with useQuery and
│                          the comment form, NewPostPage.jsx as in ЛР-13
├── src/
│   ├── app/               App.jsx (no provider yet), main.jsx (starts the server,
│   │                      then renders), routes.js, RootLayout.jsx, authMiddleware.js,
│   │                      queryClient.js (stub), ServerPanel.jsx, index.css
│   ├── routes/            ЛР-13's pages on useFetch; schedule with days.js, day links
│   │                      and free seats
│   └── shared/            api/ (HttpError.js, fetchClient.js and axiosClient.js stubs,
│                          client.js, useFetch.js), auth/session.js (sign-in through
│                          POST /api/login, the token, key kino-session),
│                          components/ (+ Loading, LoadError), utils/
└── tests/                 setup.js, server.js, app.jsx, client.test.js, queries.test.jsx,
                           booking.test.jsx, routing/ (ЛР-13's four files)
```

The stubs throw `Not implemented: fetchClient.get` and the like, so the
client tests fail with readable messages. `client.js` exports
`fetchClient` as `api` from the start; nothing imports `api` until §4.6.

The starter contains ЛР-13's reference solution, so the branch stays
local until the last group's ЛР-13 class, as ЛР-12's did for ЛР-11.

## Handout: `src/content/labs/react/uk/lab-14.md`

About ЛР-13's length. The blog's code is printed in §4.3, part by part;
the cinema's is not, and no example gives a decision the rename test
protects. Frontmatter as in ЛР-13, with `number: 14`, the programme's title
and `duration: "2 академічні години (самостійна робота — 2 години)"`.
`handout:` is added once the PDF is built after the instructor's review.
Ukrainian only; English later. ЛР-13's style: definitions in full
sentences, no story frames, literal names for tables and steps, no «живе»,
«завдання» rather than «challenge».

Draft `summary`: «Спершу ви розбираєте на прикладі блогу, як сторінка
завантажує дані з сервера через `useEffect` і через TanStack Query: ключ
запиту, кеш, свіжі й застарілі дані, повторні спроби та мутацію. Потім
переносите дані сайту кінотеатру на HTTP API навчального сервера: пишете
API-клієнт на `fetch` і той самий клієнт на Axios, переводите сторінки на
TanStack Query і бронювання — на мутацію, яка оновлює квитки й карту залу.
Запити до сервера ви вимірюєте у вкладці Network до і після змін, а розмір
збірки — з кожним клієнтом. Чотири завдання з готовими тестами Vitest.
Деплой на Vercel.»

**Top note.** The usual «Примітка щодо актуальності»: React 19, React
Router 8, TanStack Query 5, Axios 1, MSW 3, Vite 8, Vitest 5.

### §1. Мета роботи

«Навчитися отримувати дані з HTTP API в React-застосунку та кешувати їх за
допомогою TanStack Query:

- писати API-клієнт на `fetch` і на Axios, який перетворює невдалі
  відповіді на помилки зі статусом;
- описувати запити ключами й функціями запиту та налаштовувати, як довго
  дані вважаються свіжими і коли запит повторюється;
- змінювати дані на сервері мутацією й оновлювати після неї всі сторінки,
  яких зміна стосується;
- вимірювати запити у вкладці Network і розмір збірки.»

**Очікуваний результат:** `lab-14/` passes `npm test -- --run` (47 of 47),
`npm run lint`, `format:check` and `build`; both tables in
`MEASUREMENTS.md` are filled and the client is chosen; the site works in
`npm run dev`; on Vercel the site has data, and a booking there shows in
«Мої квитки». Screenshot `/uk/react/labs/lab-14/result.webp` at 1280 px:
«Розклад» with a day chosen, free seats on each session, and the Devtools'
panel open with the queries listed.

### §2. Корисні посилання

The readings table, in its order, with ЛР-13's opening paragraph: before
class, TanStack Query's «Important Defaults»; the rest when §4.3 or a task
points to it.

### §3. Завдання

1. `lab-14/` from the starter, tests (§4.1).
2. The walkthrough on the blog (§4.3).
3. The client on `fetch` (§4.4).
4. The client on Axios (§4.5).
5. Queries (§4.6).
6. The booking mutation (§4.7).
7. Checks, GitHub and Vercel (§4.8), report (§5).

Then ЛР-13's notes: 1 point, all in class, unfinished tasks at home, §4.3
not graded and with no commit, the AI line pointing to §4.2.

### §4. Хід виконання

The intro defines **HTTP API**, **серверний стан** and **кеш** in full
sentences and says that the cinema's data now comes from a server, and
which one (one paragraph on MSW, pointing to §4.3).

- **4.1. Стартовий проєкт.** ЛР-13 §4.1 with `lab-14`, `MEASUREMENTS.md`,
  the two accounts and the panel in the file table. `npm test`: 25 of 47
  pass, and the handout says which and why. Commit
  `chore: add lab 14 starter`.
- **4.2. Правила роботи з AI.** ЛР-13's rule.
- **4.3. Розбір: дані з сервера на прикладі блогу.** As under **The
  walkthrough**. No commit.
- **4.4–4.7.** As under **The tasks**.
- **4.8. Перевірки, GitHub і Vercel.** Table 1's second column; table 2
  and «Що вирішити», leaving `client.js` on the chosen client; all checks;
  commit `docs: measure the requests and choose the client`; `git push`;
  a new Vercel project `react-lab-14` with Root Directory `lab-14`; open
  «Розклад» on the deployed site, sign in, book, open «Мої квитки». The
  history is the starter's commit plus five. Before the Vercel project, one
  paragraph on the starter's `vercel.json`: it differs from the one written
  in ЛР-13 §4.8, because its rewrite skips addresses under `/api/`, so a
  request the service worker misses gets Vercel's 404 instead of
  `index.html`; students leave it as it is (decision 27).

### §5. Вимоги до звіту

Subject `[React] ЛР-14: HTTP-клієнти й TanStack Query`, with ЛР-13's two
lines for `lab-14`. The report contains:

1. a screenshot of `npm test -- --run` with all tests passing;
2. a screenshot of `npm run lint`, `format:check` and `build`;
3. both tables from `MEASUREMENTS.md` with the chosen client, copied or
   linked on GitHub;
4. the Vercel address of the site;
5. per task (§4.4–§4.7), one or two sentences on what was done;
6. whether AI was used, and for what;
7. a short conclusion.

### §6. Усний захист

ЛР-13's intro. Grouped interview questions, answerable from the lab and its
readings, asking to explain or compare rather than to recall:

- **«HTTP і `fetch`»:** when `fetch`'s promise rejects and when it doesn't;
  why the client throws on a response that isn't `ok`; what status 0 means
  in your client; why a cancelled request isn't an `HttpError`; what
  `Content-Type` and `Authorization` tell the server; why the token goes in
  a header and not in the address; what CORS is and why the educational
  server needs none.
- **«Axios»:** what an instance and `baseURL` give; what request and
  response interceptors are for; how Axios decides that a response is an
  error, and how to change that; `error.response` against `error.request`;
  `AbortController` against `CancelToken`; what Axios costs, from table 2;
  what the 2026-03-31 incident shows about dependencies and what a
  lockfile protects against; which client the cinema keeps and why.
- **«Дані в ефекті»:** what row 3 of table 1 shows and why it happens; what
  react.dev's `ignore` flag fixes and what it doesn't; why `<StrictMode>`
  makes two requests in development and none of that in production; why
  the starter's pages show «Завантаження…» on every return.
- **«TanStack Query»:** server state against the state of a component; what
  the key and the query function are each for; why every variable the
  query function uses belongs in the key, and what the ESLint rule checks;
  why the rule doesn't flag `['tickets']` without the email; fresh, stale
  and inactive queries in the Devtools; `staleTime` against
  `gcTime`; when a stale query refetches by itself; the default retries and
  why your policy depends on the status; `isPending` against `isFetching`;
  why the `QueryClient` is created outside the component; why two
  components with the same key send one request.
- **«Ключі й інвалідація»:** why keys go from general to specific; what
  `invalidateQueries` with `['sessions']` refreshes, and what happens to a
  query that isn't on the screen; why the seat map has a `staleTime` of 0
  and «Афіша» of a minute; how your «Мої квитки» keep one user's tickets
  from another, and how the alternative (removing them on «Вийти») differs
  on a shared computer; what `placeholderData: keepPreviousData` would
  change on «Розклад», and why the lab doesn't use it.
- **«Мутації»:** a mutation against a query; what stops a double booking;
  why the booking doesn't wait for the refetch before going to «Мої
  квитки»; what the 409 means, why the page asks the server for the seat
  map again, and why it invalidates all of `['sessions']`, not only this
  session; what an optimistic update would change (the docs' level).
- **«Навчальний сервер і тести»:** what MSW does in the browser and in
  Vitest; why the Network tab shows its requests; why a real app turns it
  off in production; why each test gets a new `QueryClient` and no retry
  delay; how a test counts requests; why the client tests run twice; why
  the starter's `vercel.json` doesn't send `/api/…` to `index.html`; how a
  React Router loader would change where the cinema loads its data.

The handout's §6 will be the full list; the answers go in
`solution/README.md`.

### §7. Критерії готовності

«Лабораторна робота оцінюється в 1 бал після захисту (§6).»

| Критерій | Мінімальна вимога |
| --- | --- |
| Тести | у теці `lab-14` `npm test -- --run` проходить: усі тести; файли в `tests/` і `server/` не змінено в жодному коміті |
| Якість | `npm run lint` без помилок і попереджень; `format:check` і `build` — без помилок |
| Клієнти | `fetchClient` і `axiosClient` проходять ті самі тести; `useFetch` видалено |
| Дані | усі сторінки отримують дані через TanStack Query; бронювання — мутацією |
| Вимірювання | обидві таблиці в `MEASUREMENTS.md` заповнено, клієнт обрано й пояснено |
| GitHub | коміт стартового проєкту й по одному на §4.4–§4.7 і вимірювання |
| На занятті | усі коміти відправлено на занятті; незавершене — вдома, як у ЛР-13 |
| Vercel | проєкт з Root Directory `lab-14`; на сайті є дані, бронювання з'являється в «Моїх квитках» |
| AI | §4.2 дотримано; у звіті вказано, як використовувався AI |
| Звіт | усі пункти §5 |

## Files to create or change

- `starters/react/lab-14/` (above);
- `public/uk/react/starters/lab-14.zip`: built by `build-pack.py` after the
  starter's commit, in its own commit;
- `src/content/labs/react/uk/lab-14.md`: the handout;
- `public/uk/react/labs/lab-14/result.webp`, from the reference in headless
  Edge;
- `public/uk/react/labs/lab-14.pdf`: `python docs/web/build-handout.py
  lab-14 react` from PowerShell, after the instructor's review;
- `docs/react/lab-14/solution/` (gitignored; the `.gitignore` line comes
  with this plan): the prototype and its results today; at build time the
  reference as one stage per task, wrong variants, the rename test's
  result, the measurements, the defence answers and a `shots.mjs`;
- `docs/react/lab-14/README.md`: the lasting facts and what was verified,
  with no answers;
- `docs/react/course-plan.md`: a ЛР 14 row in **How the site maps to the
  plan**; the «not built» row becomes `ЛР 15–27`; the date above the
  table;
- `README.md` (root): a `lab-14/` line in the `starters/react/` tree.

Work on `feat/react-lab-14` from `main`; it stays local until the last
group's ЛР-13 class.

## Verification

**Checked while writing this plan (2026-11-29)** on a prototype in a
scratch workspace on Windows 11, Node.js 24.20.0, npm 11.19.0: ЛР-13's
starter with its four reference stages (20 of 20 ЛР-13 tests pass), plus
msw 3.0.8, @tanstack/react-query 5.108.4, @tanstack/react-query-devtools
5.108.4, @tanstack/eslint-plugin-query 5.108.4 and axios 1.21.1, on React
19.3.1, react-router 8.5.3, Vite 8.4.0, Vitest 5.1.2, jsdom 31. The
prototype is in `solution/prototype/`; its results are in
`solution/README.md`.

- Versions on npm that day: @tanstack/react-query 5.108.4 (2026-11-23;
  React's adapter is still on v5), axios 1.21.1 (2026-11-09), msw 3.0.8
  (2026-11-26; 3.0.0 came out on 2026-09-28; `engines` asks for Node.js
  22.12 or newer).
- **MSW 3 in Vitest's jsdom** intercepts both clients with relative
  addresses (`/api/...`): `fetch` and Axios (whose default adapter list
  starts with XHR, which jsdom provides). MSW 3's subpath imports
  (`msw/http`, `msw/utils/delay`) and `onUnhandledFrame` work; `delay()`
  waits 5 ms in Node and 100–400 ms in a browser (msw's source).
- **The client contract** (decision 8) passes on a `fetch` and an Axios
  implementation, 7 tests each: JSON, POST body, `Authorization` only when
  signed in, 404 with the server's message, 500 without JSON, a missing
  server as status 0, a cancellation left as the client's own error. A
  `fetch` client at §4.4's step 2 (only `get`, no `catch`) passes 5 of 7.
- **TanStack Query under `<StrictMode>`:** the race with a slow first day
  shows on a naive `useEffect` and not on `useQuery` with the day in the
  key; the request counts on the first open, on a remount within
  `staleTime` and with `staleTime` 0; the default retries and the plan's
  policy, with and without `retryDelay: 0`; a 409 followed by an
  invalidation refetches the seat map.
- **Request counting:** `server.events.on('request:start')` counts every
  request; a logging handler misses those a `server.use()` override
  answers.
- **MSW in a production build** (`vite build`, `vite preview`, headless
  Edge 158 over CDP): the service worker controls the page on the first
  load, on a reload and on a reload with `ignoreCache`; both clients'
  requests are answered by the service worker and show in the Network
  domain.
- **Build sizes:** the two clients and the fake server, each in its own
  file through dynamic imports; the server's file is by far the largest.
- **ESLint:** the plugin's `flat/recommended` catches a key without its
  variable and an unstable `QueryClient`; a copied worker file needs
  `globalIgnores` (the starter has none, see **The worker file**).

**To check at build time:**

- the counts per step under **What the tests check**, on the reference's
  stages, and that following the handout's steps one by one gives them;
- ЛР-13's 20 tests rewritten for asynchronous data, on the starter and on
  every stage;
- that `invalidateQueries` on an inactive `['tickets', email]` makes «Мої
  квитки» show the new tickets in `tests/booking` without a reload, and
  that the second and third booking tests fail after §4.6 for every
  `staleTime` the requirements allow;
- the blog in `example/`: the worker served by the plugin under
  `npm run example`, both dev servers at once, the probes on its post
  addresses, the rename test;
- `msw({ mode: 'worker-only' })` (read in msw 3.0.8's source on
  2026-11-29, not yet run): `/mockServiceWorker.js` in `npm run dev` and
  `npm run example`, the file in `dist/` after `npm run build`, no version
  warning in the console, Vitest unaffected;
- `signIn()` through `POST /api/login`, the `kino-session` key, and a tab
  that still holds ЛР-13's `kino-user` opening ЛР-14 as a guest;
- Vercel: the rewrite's source skips `api/`
  (`"source": "/((?!api/).*)"`), so a request the worker misses gets
  Vercel's 404, which the client turns into an `HttpError`, instead of
  `index.html` with status 200, which the client would try to read as
  JSON and fail with a `SyntaxError`; the rewrite doesn't catch
  `/mockServiceWorker.js` (static files go first); the site has data; a
  hard reload (`Ctrl+Shift+R`, which bypasses service workers for the
  navigation) still gets data. MSW doesn't claim such a page: in 3.0.8,
  `worker.start()` reloads a page the worker doesn't control, so the
  check sees a second reload of its own, which is expected;
- the panel's three switches in the browser, including the race with
  «нерівна» delay, which is random and may need several tries; the
  `<summary>` naming a switch left on after a reload; signing in while
  «Наступні запити» is at «сервер недоступний»;
- the Devtools' panel in the screenshot at 1280 px without horizontal
  scroll; no horizontal scroll at 390 px on «Розклад» with the panel open;
- the naive `useFetch` lints clean under React Hooks 7;
- a timed dry run.

## Decisions

**Settled with the instructor before this plan (2026-11-29):**

1. **The cinema from ЛР-13,** its data moved to a server. The starter
   holds ЛР-13's reference solution, so the branch stays local until the
   last group's ЛР-13 class.
2. **The server is Mock Service Worker in the browser,** on the deployed
   site too, with the same handlers in Vitest; students don't write
   handlers.
3. **Both clients, one contract:** the client on `fetch`, then on Axios,
   checked by the same tests; the app uses one, and the student explains
   the choice.
4. **A walkthrough on ЛР-13's blog,** with its posts and comments on the
   same kind of server.
5. **No extra task:** 1 point after the defence; current work can still
   reach 72. (Superseded on 2026-11-30 by §4.9, the React Router tab, +1;
   see [README.md](README.md) → «Extra task».)

**Proposed in this plan:**

6. **Format:** ЛР-13's as rebuilt on 2026-11-28: §4.3 a walkthrough,
   §4.4–§4.7 numbered steps without code, each ending with «Крок
   завершено, коли…», naming the decisions; given Vitest tests; all in
   class; AI explains only.
7. **The starter's "before"** is ЛР-13's reference with every page on a
   naive `useFetch`, a bare `fetch` for the booking, «Розклад» by day with
   free seats (the first day without `?day=`, settled before the key), and
   a second account.
8. **The client contract** as in §4.4, with `HttpError(status, message,
   body)` given.
9. **The files:** `src/shared/api/` (`HttpError.js`, `fetchClient.js`,
   `axiosClient.js`, `client.js`, `queries.js`) and
   `src/app/queryClient.js`, in ЛР-10's hybrid structure; the server in
   `server/`, outside `src/`.
10. **The defaults are named in the steps:** `staleTime` 60 seconds,
    retries for status 0 and 500+ only, at most two, the seat map at
    `staleTime` 0. The defence asks why.
11. **The key table is given,** with the general-to-specific rule; the
    defence asks why every session key starts with `'sessions'`.
12. **Tickets per user** through the email in the key; removing them on
    «Вийти» passes too, and the defence compares the two.
13. **No `keepPreviousData` on «Розклад»;** the defence asks what it would
    change.
14. **After a booking,** invalidate the `['tickets']` and `['sessions']`
    prefixes and go to «Мої квитки» without waiting; on a 409, clear the
    chosen seats and invalidate the `['sessions']` prefix too, since
    another viewer's booking changed every view of the session's seats.
15. **The «Навчальний сервер» panel** with three switches (delay, next
    requests, next booking).
16. **Two viewer accounts on the server** and a fake token (`demo.` plus
    the email in base64) that `POST /api/login` issues; `session.js` keeps
    the user and the token under `kino-session`, and the server keeps its
    bookings under `kino-server-bookings`, so nothing ЛР-13 left on
    `localhost:5173` is read.
17. **ЛР-13's 20 tests stay** in `tests/routing/`, adapted to asynchronous
    data, as guards that pass from the start.
18. **Two tables** in `MEASUREMENTS.md`: requests in five situations
    before and after; the main build file with each client, and the
    choice.
19. **React Query Devtools in `App.jsx`,** development only by the
    library's default.
20. **The TanStack ESLint plugin's `flat/recommended`** in the starter's
    config, the plugin in `devDependencies`.
21. **No loaders, optimistic updates, suspense queries or token refresh**
    (see **Considered, not used**).
22. **The server is loaded with a dynamic `import()`,** so it is a build
    file of its own and table 2 leaves it out.
23. **The blog's rename test:** its code with the cinema's names gives the
    API of `useQuery` and `useMutation`, not decisions 8 and 10–14; checked
    when the blog is written. It covers the cinema's given `signIn()` too,
    which stays at the blog's level of `fetch`.
24. **Versions in caret ranges,** as in ЛР-13 (`axios ^1.21.1`,
    `msw ^3.0.8`, the TanStack packages `^5.108.4`); the workspace's
    committed `package-lock.json` pins them, and the defence asks what it
    protects against.
25. **Commits:** `feat: add the fetch API client`, `feat: add the Axios API
    client`, `feat: load the data with TanStack Query`, `feat: book seats
    with a mutation`, `docs: measure the requests and choose the client`.
26. **The worker from `msw/vite`** in `worker-only` mode, served in
    development and written into the build, with no copy in `public/` and
    no ESLint ignore (see **The worker file**).
27. **`vercel.json`'s rewrite skips `api/`,** so a request the worker
    misses fails as a 404 the client knows rather than as `index.html`.
