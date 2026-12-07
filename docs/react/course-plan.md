# React course plan — Розробка вебзастосунків на REACT

A copy of the official course programme for the React course: «Робоча програма
навчальної дисципліни "Розробка вебзастосунків на REACT" [05.123]», approved
on 26 August 2026 (кафедра ІТ та аналітики даних, протокол № 1). The programme
document lives outside this repo and is authoritative: when it changes, update
both in the same sitting. The Web Development course has its own plan in
[../web/course-plan.md](../web/course-plan.md).

## Course facts

| | |
| --- | --- |
| Рівень, програма | Перший (бакалаврський); ОПП «Комп'ютерні науки», спеціальність F3 Комп’ютерні науки |
| Рік і семестр | 3 рік навчання, 1 семестр (2026/2027) |
| Кредити та години | 5 ECTS, 150 год.: 16 лекційних, 54 лабораторних, 78 самостійної роботи, 2 год. консультація |
| Підсумковий контроль | Екзамен (публічний захист фінального проєкту) |
| Статус | Обов’язкова дисципліна циклу професійної підготовки |
| Мова навчання | Українська, англійська |
| Форма навчання | Очна |
| Викладач | Мацевич Денис Володимирович, denys.matsevych@oa.edu.ua |

## How the site maps to the plan

The course is registered under the slug `react` with `status: 'published'`
(see `src/data/courses.ts`), so it is on the public site. As of 2026-11-29,
the built parts are Лекція 0, an introductory deck that isn't in the
programme, the individual assignment, ЛР 1–8 and ЛР 10–14.

When a lab is built, add a row here, as the Web Development plan does, and put
its instructor docs in `docs/react/lab-N/` (the README's **Docs** section has
the folder layout).

**Students keep the labs in one repository.** `react-labs` has one `lab-N/`
folder per lab, each its own Vite app, under npm workspaces. Each lab is its
own Vercel project with Root Directory `lab-N`. ЛР 1 sets this up, and
[lab-1/README.md](lab-1/README.md) gives the reasons. So a later lab's handout
has students add `lab-N/` and import a new Vercel project rather than create
a repository. ЛР 20 (Next.js) and the final project (ЛР 21–27) get their own
repositories.

**From ЛР 7 the labs are code challenges.** ЛР 2–6 printed the code for
students to type by hand; ЛР 7 and ЛР 8 give a starter with stubs and Vitest
tests, and each challenge is done when its tests pass. The reasons and the
rules are in [lab-7/custom-hooks-and-render-props-plan.md](lab-7/custom-hooks-and-render-props-plan.md).

| Plan | Site | Note |
| --- | --- | --- |
| — | `/react/lectures/lecture-0` | Лекція 0: the course on one diagram, grading, course rules and every presentation topic |
| — | `/react/labs/individual` | the individual assignment (ІЗ) for students on an individual plan, listed as card `00`: a React app graded by tiers E–A in place of the labs and module tests; [individual/README.md](individual/README.md) |
| Лекції 1–8 | not built | |
| ЛР 1 | `/react/labs/lab-1` | local setup: the `react-labs` repository, Node.js, Vite, ESLint, Prettier, React DevTools, `AGENTS.md`, deploy to Vercel; [lab-1/README.md](lab-1/README.md) |
| ЛР 2 | `/react/labs/lab-2` | components and props, written by hand in class: a starter for `lab-2/`, `Header`, `Avatar`, `Profile`, `Card`, the render and module trees, deploy to Vercel; [lab-2/README.md](lab-2/README.md) |
| ЛР 3 | `/react/labs/lab-3` | Thinking in React, done by hand in class: a starter for `lab-3/` with the whole app in `App`, the component hierarchy from a framed mockup, `MenuItemRow`, `MenuCategory`, `MenuTable` and `SearchBar` extracted without changing the page, the state table, deploy to Vercel; [lab-3/README.md](lab-3/README.md) |
| ЛР 4 | `/react/labs/lab-4` | useState and useEffect, by hand in class, on ЛР-3's café menu: a starter for `lab-4/`, Thinking in React steps 4–5 in code, the filters saved to `localStorage` by an effect, a data flow diagram, deploy to Vercel; +1 point for moving the state into `FilterableMenuTable` (state colocation); [lab-4/README.md](lab-4/README.md) |
| ЛР 5 | `/react/labs/lab-5` | events and controlled/uncontrolled components, by hand in class, on a new table booking form: a starter for `lab-5/`, the browser's own form submission first, then `onSubmit` with `FormData`, a controlled comment with a counter, `Ctrl+Enter` on the form, a guests stepper that goes from uncontrolled to controlled, the native reset with `onReset` and a ref, a README table of who owns each value, deploy to Vercel; [lab-5/README.md](lab-5/README.md) |
| ЛР 6 | `/react/labs/lab-6` | complex forms and validation, by hand in class, on ЛР-5's booking form: a starter for `lab-6/` with a phone field and a fake server, a Zod schema checked in the console, React Hook Form (`register`, `Controller`, `useWatch`), error messages with `aria-invalid` and `aria-describedby`, sending through `useActionState` with a pending state and clearing after success, deploy to Vercel; +1 point in class for a newsletter form on `<form action>` and `useFormStatus`, +1 point at home for the same booking form with other libraries and a comparison; [lab-6/README.md](lab-6/README.md) |
| ЛР 7 | `/react/labs/lab-7` | custom hooks, Container/Presentational, conditional rendering and render props as five code challenges with given Vitest tests, all in class, on a new coffee-bean product page: a starter for `lab-7/` with stubs, `useLocalStorage` from ЛР-4's duplicated code, a hooks-free `TimerView` with four states under a `BrewTimer` container, `useCountdown` with a seeded effect bug, `ShowMore` with a render prop, the same logic as `useShowMore` for a grid layout, deploy to Vercel; [lab-7/README.md](lab-7/README.md) |
| ЛР 8 | `/react/labs/lab-8` | children as a prop, compound components and HOCs as four code challenges with given Vitest tests, all in class, on ЛР-7's coffee-bean page: a starter for `lab-8/` built on ЛР-7's reference solution, a compound `Tabs` that takes its content as `children` and shares its state through context, the same tabs made accessible by the ARIA APG Tabs pattern (roles, `useId`, arrow keys), a `withAnalytics` HOC, a seeded timer button that the HOC breaks, deploy to Vercel; [lab-8/README.md](lab-8/README.md) |
| ЛР 9 | not built | |
| ЛР 10 | `/react/labs/lab-10` | folder structures and Feature-Sliced Design, all in class, on ЛР-8's page grown into a three-page coffee shop with a hash router: four approaches read from articles and docs (by file type, by route, by feature after bulletproof-react, FSD), each shown on the same cinema site, then a starter for `lab-10/` organised by file type moved once into a hybrid structure (route folders with type folders inside, the cart as a feature folder inside `shared/`), 12 given app-level Vitest tests through `#app`, dependency-cruiser checking the hybrid's rules, the folders that hold the cart counted before and after the move, a structure chosen for five projects, deploy to Vercel; +1 point in class for moving the cart into a local package (`@coffee/cart`); [lab-10/README.md](lab-10/README.md) |
| ЛР 11 | `/react/labs/lab-11` | useReducer and complex state as four code challenges with given Vitest tests, all in class, on a new barista's order queue: a starter for `lab-11/` with an order form on several `useState`, a given queue reducer with seeded defects that show only in development and stubs, the form moved to the student's own `draftReducer` with the total derived during render, the queue reducer made pure under `<StrictMode>`, the queue's state normalized into `byId` and `ids` behind selectors, undo and redo through a `withUndo` higher-order reducer, deploy to Vercel; +1 point in class for the form's reducer written with Immer's `produce`; [lab-11/README.md](lab-11/README.md) |
| ЛР 12 | `/react/labs/lab-12` | Context API and prop drilling as five code challenges with given Vitest tests, all in class, on ЛР-11's order queue: a starter for `lab-12/` built on ЛР-11's reference solution, with the queue's state and `dispatch` in `App` passed down as props, ЛР-11's page tests, two data flow diagrams of the starter and the end state, a `MEASUREMENTS.md` for the components that render on a tick and on opening «Деталі» (React DevTools' Profiler), a board column that takes its cards as `children`, the queue and `dispatch` in two contexts provided from `App`, then a `QueueProvider` with `useQueue` and `useQueueDispatch` that name the provider when it is missing, the opened order's id moved down into a `QueuePanel` so `App` holds no state, a café stop-list in its own context and provider with a container for a given panel, deploy to Vercel; +2 points for the queue in a Zustand store per provider behind the same hooks, with Zustand learned from its docs; [lab-12/README.md](lab-12/README.md) |
| ЛР 13 | `/react/labs/lab-13` | React Router's data mode, protected routes and lazy loading as four tasks in numbered steps with given Vitest tests, all in class, on a new cinema site with given pages: a walkthrough of each mechanism on a given blog in `example/`, read in both the data and the declarative mode, then the cinema's routes and shared layout with `NavLink` and a 404 under the header, the account's nested routes with `end`, middleware guards (`requireUser`, `guestOnly`) with `HydrateFallback` and a `redirectTo` checked by a given `safeRedirect`, lazy booking and tickets pages, a `MEASUREMENTS.md` of the build's files and of what a guest's browser downloads, `vercel.json` and deploy to Vercel; [lab-13/README.md](lab-13/README.md) |
| ЛР 14 | `/react/labs/lab-14` | HTTP clients and TanStack Query as four tasks in numbered steps with given Vitest tests, all in class, on ЛР-13's cinema with its data moved behind an HTTP API answered by Mock Service Worker in the browser (also on Vercel, with a «Навчальний сервер» panel for delay, errors and a 409) and a tab panel above every page — fetch, Axios, TanStack Query — where the given pages stay the same and only the data hooks differ: a walkthrough of ЛР-13's blog with the same three tabs (`useEffect` with `fetch` and `ignore`, the same with Axios, `useQuery` and one `useMutation` that invalidates one key), then the fetch tab (an API client on `fetch` with a contract and hooks on `useEffect` with `AbortController`, a retry button and a booking with a pending state), the Axios tab (the same contract on Axios, checked by the same tests), the TanStack Query tab (cache defaults, a retry policy by status, a given key table, per-user tickets) and its booking as a mutation that invalidates tickets and sessions and handles a 409, deploy to Vercel; +1 point: a fourth tab, React Router, whose data comes from route loaders (with `Promise.all`, `request.signal`, `useRevalidator`) and whose booking is a route action the router revalidates after, with its own given tests; [lab-14/README.md](lab-14/README.md) |
| ЛР 15 | `/react/labs/lab-15` | rendering, reconciliation and memoisation as 20 code-analysis tasks with four answer options each, all in class, no starter and no tests: nine on the rendering process (what triggers a render, the order of renders and effects, `children` made by a component that doesn't render, batching and snapshots, the same object against a copy, `<StrictMode>`, a ref read during render), three on `key` and position, six on choosing the change that removes extra work under a constraint (a slow list that renders on typing and on a theme switch, a memoised row with a new function prop, an expensive summary, index keys, a draft that survives a change of contact) and two on React Compiler (what it memoises, a component it skips for changing its prop); answers defended orally when the instructor calls the student, no report, the key shown on the page by the dev server only; no extra task; [lab-15/README.md](lab-15/README.md) |
| ЛР 16 | not built | |
| ЛР 17 | `/react/labs/lab-17` | component tests and TypeScript, all in class, on a new small library app (a catalogue from a Mock Service Worker server, search, genre, favourites, a suggestion form): a worked example of Vitest, React Testing Library, `user-event`, `vi.fn` and an axe check on a star rating, then the student's own tests in four files (a pure filter, a card, the form, the whole app against the mock server with a server error and axe), checked by eight seeded broken copies of app files (`npm run check:tests`, «Спіймано 8 з 8»), then the app migrated to strict TypeScript under those tests in numbered steps (TypeScript 6.0 for typescript-eslint, three tsconfig files printed, ESLint banning `any`, `as`, `!` and `@ts-` comments in `src/`, the book type from a Zod schema with `z.infer`, given runtime and type tests), deploy to Vercel; +1 point: CI/CD in GitHub Actions (checks on push and pull request, a Vercel CLI deploy from `main` only after them, a red pull request run as proof); [lab-17/README.md](lab-17/README.md) |
| ЛР 18–27 | not built | |

Лекція 0 reads its topic slides from the **Теми презентацій** table below
when the site is built. Keep that table's rows in their current shape: the
build fails on a topic row it can't read, one that is out of order, or one
outside its lecture's block.

## Course at a glance

Each part has two lectures, then its labs. Lab slots 21–22, 23–24 and 25–26
are double (4 h each), so the 27 slots are 24 lab sessions. ПМК stands for
проміжний модульний контроль.

| Частина | Лекції | Лабораторні | Контроль | Лекції, год. | ЛР, год. | Самостійна, год. | Бали |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1. Основи React та семантика | 1, 2 | ЛР 1–6 | — | 4 | 12 | 18 | 6 |
| 2. Патерни проєктування та управління станом | 3, 4 | ЛР 7, 8, 10–12 | ПМК 1 (ЛР 9) | 4 | 12 | 19 | 5 + 10 |
| 3. Маршрутизація, асинхронні дані, оптимізація та тестування | 5, 6 | ЛР 13–17 | ПМК 2 (ЛР 18) | 4 | 12 | 19 | 5 + 10 |
| 4. Екосистема React 19, Next.js та фінальний проєкт | 7, 8 | ЛР 19–27 | — | 4 | 18 | 22 | 9 |
| **Разом** | 8 | 27 слотів | | **16** | **54** | **78** | **45** |

Presentations add 20 points (current work 65) and the exam 35 (100 in total).
With the 2-hour consultation, the hours add up to 150.

## Компетентності та результати навчання

**Загальні:** ЗК2. Здатність застосовувати знання у практичних ситуаціях.

**Спеціальні:**

- **СК3.** Здатність до логічного мислення, побудови логічних висновків, використання формальних мов і моделей алгоритмічних обчислень, проєктування, розроблення й аналізу алгоритмів, оцінювання їх ефективності та складності, розв’язності та нерозв’язності алгоритмічних проблем для адекватного моделювання предметних областей і створення програмних та інформаційних систем.
- **СК8.** Здатність проєктувати та розробляти програмне забезпечення із застосуванням різних парадигм програмування: узагальненого, об’єктно-орієнтованого, функціонального, логічного, з відповідними моделями, методами й алгоритмами обчислень, структурами даних і механізмами управління.
- **СК18.** Здатність проектувати та розробляти інтерактивні інтерфейси на REACT.

**Результати навчання.** У результаті вивчення навчальної дисципліни студенти зможуть:

1. Розуміти принципи компонентної архітектури та застосовувати їх для розробки вебзастосунків за допомогою бібліотеки React.
2. Створювати інтерактивні та ефективні користувацькі інтерфейси, використовуючи React та JSX.
3. Використовувати хуки (useState, useEffect та інші) для управління станом компонентів та взаємодії із зовнішніми ресурсами.
4. Застосовувати Context API, useReducer або інші інструменти для управління станом у складних застосунках.
5. Реалізовувати маршрутизацію в React-застосунках за допомогою бібліотеки React Router.
6. Інтегрувати сторонні API у застосунки за допомогою Axios або Fetch для обміну даними з бекендом.
7. Застосовувати методи оптимізації продуктивності React-застосунків та дотримуватися найкращих практик написання коду.
8. Створювати та розгортати повноцінні вебзастосунки, використовуючи сучасні інструменти фронтенд-розробки.
9. Створювати доступні (a11y) інтерфейси та форми з валідацією даних (React Hook Form, Zod) відповідно до рекомендацій WAI-ARIA.
10. Тестувати React-компоненти за допомогою Vitest, React Testing Library та axe.
11. Типізувати React-застосунки засобами TypeScript і створювати застосунки з рендерингом на стороні сервера (Next.js).

**Програмні результати навчання (ОПП «Комп’ютерні науки»):**

- **ПРН9.** Розробляти програмні моделі предметних середовищ, вибирати парадигму програмування з позицій зручності та якості застосування для реалізації методів та алгоритмів розв’язання задач в галузі комп’ютерних наук.
- **ПРН10.** Використовувати інструментальні засоби розробки клієнт-серверних застосувань, проектувати концептуальні, логічні та фізичні моделі баз даних, розробляти та оптимізувати запити до них, створювати розподілені бази даних, сховища та вітрини даних, бази знань, у тому числі на хмарних сервісах, із застосуванням мов веб-програмування.
- **ПР11.** Володіти навичками управління життєвим циклом програмного забезпечення, продуктів і сервісів інформаційних технологій відповідно до вимог і обмежень замовника, вміти розробляти проектну документацію (техніко-економічне обґрунтування, технічне завдання, бізнес-план, угоду, договір, контракт).
- **ПР18.** Використовувати сучасні фреймворки на основі JavaScript для розробки серверних та клієнтських застосунків.

## Структура дисципліни

### Частина 1. Основи React та семантика

| № | Тема дисципліни | Вид заняття | Самостійна робота | Обов’язкове читання | Контрольні заходи |
| --- | --- | --- | --- | --- | --- |
| 1.1 | Вступ до екосистеми React 19. Virtual DOM, JSX, семантична розмітка та основи доступності (a11y). Vite та інструментарій розробки | Лекція 1 (2 год.) | Ознайомлення з документацією React 19 та Vite (3 год.) | Основна: 1, 2, 7. Допоміжна: 7 | Захист презентацій |
| 1.2 | Налаштування локального середовища розробки (Node.js, Vite, ESLint, Prettier) | Лабораторна 1 (2 год.) | Налаштування проектної структури (2 год.) | Основна: 1, 2 | Захист ЛР №1 |
| 1.3 | Створення компонентів. Побудова дерева компонентів та передача Props | Лабораторна 2 (2 год.) | Проєктування ієрархії компонентів (2 год.) | Основна: 1, 5, 7 | Захист ЛР №2 |
| 1.4 | Рефакторинг додатку відповідно до дерева компонентів (Thinking in React) | Лабораторна 3 (2 год.) | Декомпозиція UI на атомарні елементи (2 год.) | Основна: 1, 6 | Захист ЛР №3 |
| 1.5 | Управління станом компонентів. Фундаментальні хуки (useState, useEffect) та нові хуки React 19 (use, useActionState, useOptimistic) | Лекція 2 (2 год.) | Дослідження життєвого циклу компонентів (3 год.) | Основна: 1, 4, 6 | Захист презентацій |
| 1.6 | Практична реалізація хуків useState та useEffect у клієнтських компонентах | Лабораторна 4 (2 год.) | Розробка інтерактивних віджетів (2 год.) | Основна: 1, 4 | Захист ЛР №4 |
| 1.7 | Управління подіями. Контрольовані та неконтрольовані компоненти | Лабораторна 5 (2 год.) | Обробка подій клавіатури та миші (2 год.) | Основна: 1, 4 | Захист ЛР №5 |
| 1.8 | Робота зі складними формами та валідація (Actions React 19, React Hook Form, Zod) | Лабораторна 6 (2 год.) | Проєктування доступних форм (2 год.) | Основна: 1. Допоміжна: 7, 9, 10 | Захист ЛР №6 |

### Частина 2. Патерни проєктування та управління станом

| № | Тема дисципліни | Вид заняття | Самостійна робота | Обов’язкове читання | Контрольні заходи |
| --- | --- | --- | --- | --- | --- |
| 2.1 | Патерни проєктування в React (Container/Presentational, Custom Hooks, Render Props, HOC, Compound Components) | Лекція 3 (2 год.) | Вивчення архітектурних шаблонів (3 год.) | Основна: 5. Допоміжна: 8 | Захист презентацій |
| 2.2 | Патерни проєктування React. Частина 1 (Custom Hooks, Render Props) | Лабораторна 7 (2 год.) | Створення власних хуків (2 год.) | Основна: 5 | Захист ЛР №7 |
| 2.3 | Патерни проєктування React. Частина 2 (Compound Components, HOC) | Лабораторна 8 (2 год.) | Імплементація складових компонентів (2 год.) | Основна: 5 | Захист ЛР №8 |
| 2.4 | Проміжний модульний контроль 1 | Лабораторна 9 (2 год.) | Повторення матеріалу Модуля 1 (3 год.) | Основна: 1, 4, 5 | Модульне тестування + практичне завдання |
| 2.5 | Сучасні підходи до управління глобальним станом (Context API, Zustand, Redux Toolkit). Архітектура застосунку (Feature-Sliced Design) | Лекція 4 (2 год.) | Порівняльний аналіз стейт-менеджерів (3 год.) | Основна: 1, 4. Допоміжна: 1, 2, 11 | Захист презентацій |
| 2.6 | Організація структури папок та архітектура React-застосунку | Лабораторна 10 (2 год.) | Оптимізація структури модулів (2 год.) | Допоміжна: 11 | Захист ЛР №10 |
| 2.7 | Управління станом: useReducer для роботи зі складними структурами даних | Лабораторна 11 (2 год.) | Проєктування ред’юсерів (2 год.) | Основна: 1, 4 | Захист ЛР №11 |
| 2.8 | Глобальний стан за допомогою Context API та вирішення проблеми Prop Drilling | Лабораторна 12 (2 год.) | Імплементація глобальних контекстів (2 год.) | Основна: 1 | Захист ЛР №12 |

### Частина 3. Маршрутизація, асинхронні дані, оптимізація та тестування

| № | Тема дисципліни | Вид заняття | Самостійна робота | Обов’язкове читання | Контрольні заходи |
| --- | --- | --- | --- | --- | --- |
| 3.1 | Клієнтська маршрутизація (React Router v7) та інтеграція асинхронних API | Лекція 5 (2 год.) | Вивчення REST API та TanStack Query (3 год.) | Основна: 1, 3. Допоміжна: 3 | Захист презентацій |
| 3.2 | Налаштування React-маршрутизації, захищених роутів та лінивого завантаження | Лабораторна 13 (2 год.) | Створення структури роутингу (2 год.) | Основна: 3 | Захист ЛР №13 |
| 3.3 | Робота з HTTP-клієнтами (Axios/Fetch) та кешування даних (TanStack Query) | Лабораторна 14 (2 год.) | Інтеграція зовнішніх REST API (2 год.) | Основна: 1. Допоміжна: 3 | Захист ЛР №14 |
| 3.4 | Оптимізація продуктивності React-застосунків (React Compiler, React.memo, useMemo, useCallback, Suspense). Тестування React-компонентів (Vitest, React Testing Library, axe) | Лекція 6 (2 год.) | Аналіз профілювання за допомогою React Profiler (3 год.) | Основна: 1, 5. Допоміжна: 6, 8, 12 | Захист презентацій |
| 3.5 | Оптимізація продуктивності: мемоізація компонентів та обчислень, React Compiler (Частина 1) | Лабораторна 15 (2 год.) | Усунення зайвих повторних рендерів (2 год.) | Основна: 1, 5. Допоміжна: 8 | Захист ЛР №15 |
| 3.6 | Оптимізація продуктивності: Code Splitting, Lazy loading та Suspense (Частина 2) | Лабораторна 16 (2 год.) | Аудит розміру бандлу (2 год.) | Основна: 1, 5 | Захист ЛР №16 |
| 3.7 | Тестування React-компонентів (Vitest, React Testing Library, axe) | Лабораторна 17 (2 год.) | Написання юніт- та інтеграційних тестів (2 год.) | Допоміжна: 6, 7, 12 | Захист ЛР №17 |
| 3.8 | Проміжний модульний контроль 2 | Лабораторна 18 (2 год.) | Повторення матеріалу Модуля 2 (3 год.) | Основна: 1, 3, 5. Допоміжна: 3 | Модульне тестування + захист завдань |

### Частина 4. Екосистема React 19, Next.js та фінальний проєкт

| № | Тема дисципліни | Вид заняття | Самостійна робота | Обов’язкове читання | Контрольні заходи |
| --- | --- | --- | --- | --- | --- |
| 4.1 | Огляд екосистеми React: Next.js, Server Components (RSC) та сучасна веброзробка | Лекція 7 (2 год.) | Ознайомлення з документацією Next.js App Router (3 год.) | Допоміжна: 4 | Захист презентацій |
| 4.2 | TypeScript у React та розгортання в CI/CD (Vercel) | Лекція 8 (2 год.) | Налаштування автоматичного деплою (3 год.) | Допоміжна: 5, 13 | Захист презентацій |
| 4.3 | Інтеграція TypeScript у React-застосунки (типізація props, state, API) | Лабораторна 19 (2 год.) | Типізація кодової бази проєкту (2 год.) | Допоміжна: 5 | Захист ЛР №19 |
| 4.4 | Ознайомлення з Next.js та рендерингом на стороні сервера (SSR/SSG) | Лабораторна 20 (2 год.) | Створення базового SSR-застосунку (2 год.) | Допоміжна: 4 | Захист ЛР №20 |
| 4.5 | Фінальний проєкт (Етап 1: планування архітектури, вибір стеку та проєктування UI/UX) | Лабораторна 21-22 (4 год.) | Робота над фінальним проєктом (3 год.) | Основна: 1-6 | Захист ЛР №21–22 (етап 1) |
| 4.6 | Фінальний проєкт (Етап 2: Реалізація компонентів, стану та асинхронних запитів) | Лабораторна 23-24 (4 год.) | Робота над фінальним проєктом (3 год.) | Основна: 1-6 | Захист ЛР №23–24 (етап 2) |
| 4.7 | Фінальний проєкт (Етап 3: Оптимізація, тестування та інтеграція a11y) | Лабораторна 25-26 (4 год.) | Робота над фінальним проєктом (3 год.) | Основна: 1-6 | Захист ЛР №25–26 (етап 3) |
| 4.8 | Фінальний проєкт (Етап 4: Деплоймент та попередній захист) | Лабораторна 27 (2 год.) | Робота над фінальним проєктом (3 год.) | Основна: 1-6 | Захист ЛР №27 (етап 4) |

## Теми презентацій

A presentation is defended at the lecture whose topic it extends (the rules
are under the grading table below). Each topic goes beyond the lecture rather
than retelling it, and each needs working code: the programme grades
«аналітичні дослідження … із демонстрацією прикладів коду». Topic numbers read
П‹lecture›.‹n›; the reading for each lecture is in its row of the structure
table.

Each lecture has 15 topics, 120 in all. With 40+ students defending at least
two presentations each, the course needs 80–90 or more. If each topic goes to
one student, 120 covers two per student with room to choose, and students
aiming for three or four can take what is left.

| № | Тема презентації | Що дослідити й показати в коді |
| --- | --- | --- |
| **Лекція 1** | **Вступ до екосистеми React 19: Virtual DOM, JSX, семантика й доступність, Vite** | |
| П1.1 | Virtual DOM і reconciliation: як React вирішує, що змінити в DOM | Алгоритм порівняння дерев, роль `key`. Демо: список із `key={index}` губить стан полів після видалення елемента; виправлення стабільним `id`. |
| П1.2 | JSX без магії: у що компілюється JSX | `react/jsx-runtime`, відмінності від HTML (`className`, `htmlFor`, вирази, фрагменти). Демо: той самий компонент у JSX і через виклики `jsx()`; результат компіляції у Vite. |
| П1.3 | Семантична розмітка в React-компонентах | Фрагменти замість зайвих `div`, landmarks, ієрархія заголовків у компонентах, які перевикористовуються. Демо: «div soup» і семантична версія у вкладці Accessibility в DevTools. |
| П1.4 | Доступність у JSX: атрибути, фокус, лінтинг | `alt`, `label` і `htmlFor`, `aria-*`, керування фокусом через `ref`, `eslint-plugin-jsx-a11y`. Демо: лінтер знаходить помилки в компоненті, виправлення. |
| П1.5 | Vite зсередини: dev-сервер, HMR і production-збірка | Нативні ES-модулі в dev, React Fast Refresh, що змінюється після `vite build`. Демо: правка компонента без втрати стану; запити у вкладці Network у dev і після збірки. |
| П1.6 | Як почати React-проєкт у 2026 році | Чому Create React App застарів; шаблон Vite проти фреймворків (Next.js, React Router у framework mode). Демо: одна сторінка у двох стартерах — структура, скрипти, розмір збірки. |
| П1.7 | React DevTools як інструмент дослідження | Дерево компонентів, props і state наживо, пошук компонента за елементом сторінки, `useDebugValue`. Демо: налагодження невеликого застосунку без `console.log`. |
| П1.8 | Еволюція React: від класів до хуків і React 19 | Декларативний UI, односпрямований потік даних, чому з’явилися хуки. Демо: один компонент у класовому і функційному стилі; що зникло й чому. |
| П1.9 | Декларативний проти імперативного UI | Скільки ручних DOM-операцій замінює React і де в них ховаються помилки. Демо: той самий список задач на DOM API і на React. |
| П1.10 | React поруч з Vue, Svelte, Angular і Solid | Моделі реактивності: Virtual DOM, сигнали, компіляція. Демо: лічильник у трьох фреймворках — розмір бандла й оновлення DOM. |
| П1.11 | Умовний рендеринг і списки: типові пастки | `&&` з числом `0`, тернарні оператори, ранній `return`, `map` і `key`. Демо: `{count && <Badge />}` виводить «0»; виправлення. |
| П1.12 | Стилізація React-компонентів | CSS Modules, Tailwind CSS, CSS-in-JS: ізоляція стилів, ціна під час виконання, сумісність із Server Components. Демо: одна картка в трьох підходах і вплив на бандл. |
| П1.13 | ESLint і Prettier у React-проєкті | Flat config, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, ролі лінтера й форматера, pre-commit хуки (husky, lint-staged). Демо: коміт, який блокує порушення правил хуків. |
| П1.14 | Безпека JSX і XSS | Як React екранує вивід, `dangerouslySetInnerHTML`, `javascript:` у `href`, санітизація (DOMPurify). Демо: XSS через `dangerouslySetInnerHTML` і захист від неї. |
| П1.15 | Змінні середовища й секрети у Vite | `import.meta.env`, префікс `VITE_`, режими dev і production; чому секрет у фронтенді перестає бути секретом. Демо: ключ API, знайдений у зібраному бандлі. |
| **Лекція 2** | **Стан компонентів і хуки: useState, useEffect, хуки React 19** | |
| П2.1 | Стан як знімок: чому `setState` не змінює значення одразу | Batching, функціональні оновлення, іммутабельне оновлення об’єктів і масивів. Демо: три виклики `setCount(count + 1)` проти `setCount(c => c + 1)`. |
| П2.2 | Ефекти та життєвий цикл компонента | Монтування, оновлення, розмонтування; масив залежностей, cleanup; подвійний запуск ефектів у StrictMode. Демо: підписка на подію `resize` з cleanup і без нього. |
| П2.3 | «You Might Not Need an Effect» | Обчислювані значення замість стану, скидання стану через `key`, логіка в обробниках подій. Демо: рефакторинг компонента із зайвими ефектами, кількість рендерів до й після. |
| П2.4 | Завантаження даних в `useEffect` і race conditions | Чому відповіді приходять не в тому порядку, `AbortController`, прапорець `ignore`. Демо: швидке перемикання запитів показує застарілі дані; виправлення. |
| П2.5 | Хук `use` і Suspense | Читання Promise і контексту через `use`, чому `use` можна викликати в умовах, чому Promise не можна створювати під час рендера. Демо: компонент читає Promise через `use` всередині `<Suspense>`. |
| П2.6 | Контрольовані та неконтрольовані компоненти | `value` з `onChange` проти `defaultValue` з `ref`, `useRef`, коли доречний кожен підхід. Демо: одна форма в обох варіантах і поведінка під час введення. |
| П2.7 | Actions у React 19: `useActionState`, `useFormStatus`, `useOptimistic` | `<form action>`, стани очікування, оптимістичні оновлення з відкатом при помилці. Демо: «лайк» або коментар з оптимістичним оновленням та імітованою помилкою сервера. |
| П2.8 | Доступні форми з React Hook Form і Zod | Реєстрація полів, схема Zod як єдине джерело правил, помилки через `aria-invalid` і `aria-describedby`. Демо: форма реєстрації, перевірена зі скрінрідером. |
| П2.9 | Структура стану компонента | Мінімальний стан, дубльовані й суперечливі стани, підйом стану (lifting state up). Демо: форма з дубльованим станом, що розсинхронізується, і рефакторинг. |
| П2.10 | Синтетичні події React | Делегування на корені застосунку, `stopPropagation` і `preventDefault`, фази capture і bubble, відмінності від нативних подій. Демо: вкладені обробники кліку і порядок їх виклику. |
| П2.11 | Клавіатурна взаємодія у віджетах | Roving tabindex, обробка клавіш, гарячі клавіші без конфліктів зі скрінрідерами. Демо: меню або список, яким можна повністю керувати з клавіатури. |
| П2.12 | `useRef` і робота з DOM | Фокус, вимірювання розмірів, інтеграція сторонніх бібліотек, ref callback з cleanup у React 19. Демо: обгортка над Chart.js або Leaflet. |
| П2.13 | Рідковживані вбудовані хуки | `useLayoutEffect`, `useId`, `useSyncExternalStore`, `useImperativeHandle`: коли вони потрібні. Демо: тултіп без «миготіння» з `useLayoutEffect`; `useId` для зв’язку `label` і `input`. |
| П2.14 | URL як стан | Search params для фільтрів і сортування, збереження стану між перезавантаженнями, посилання, якими можна поділитися. Демо: фільтри каталогу в `URLSearchParams`, що переживають перезавантаження. |
| П2.15 | Нативна валідація HTML проти бібліотек | Constraint Validation API, атрибути `required` і `pattern`; коли їх досить, а коли потрібні React Hook Form і Zod. Демо: одна форма з нативною валідацією і з бібліотекою. |
| **Лекція 3** | **Патерни проєктування в React** | |
| П3.1 | Container/Presentational після появи хуків | Чи потрібен цей поділ сьогодні; як custom hook замінює контейнер. Демо: один компонент в обох підходах. |
| П3.2 | Custom Hooks: правила, композиція, тестування | Правила хуків; чому хук ділить логіку, а не стан. Демо: `useLocalStorage` або `useDebounce` у двох компонентах з незалежним станом. |
| П3.3 | Render Props і функція як `children` | Де патерн живе досі (наприклад, `Controller` у React Hook Form), порівняння з хуками. Демо: компонент з render prop і його заміна хуком. |
| П3.4 | Higher-Order Components | Композиція HOC; проблеми: «wrapper hell», колізії props, `displayName`; `ref` як звичайний prop у React 19. Демо: `withAuth` і його заміна хуком. |
| П3.5 | Compound Components і доступність | Неявний спільний стан через Context; ролі та клавіатура за ARIA APG. Демо: `<Tabs>` з ролями `tablist`, `tab`, `tabpanel` і навігацією стрілками. |
| П3.6 | Headless-бібліотеки компонентів | Radix UI, React Aria, Headless UI: які патерни всередині і що вони дають для a11y. Демо: власний діалог проти діалогу з бібліотеки — пастка фокусу, `Esc`, Accessibility Tree. |
| П3.7 | Inversion of control: state reducer і control props | Патерни з Epic React, зв’язок із `useReducer`. Демо: `useToggle`, поведінку якого змінює зовнішній reducer. |
| П3.8 | Композиція через `children` і слоти | Props-слоти (`header`, `footer`), композиція як спосіб уникнути prop drilling. Демо: `Layout` зі слотами замість десяти props. |
| П3.9 | Поліморфні компоненти: `as` і `asChild` | Кнопка, що рендериться як посилання, збереження семантики й доступності. Демо: `<Button as="a">` і чому `div` з `onClick` — не кнопка. |
| П3.10 | Context як впровадження залежностей | Провайдери сервісів (API-клієнт, логер), підміна залежностей у тестах. Демо: тест, у якому API-клієнт підміняється через провайдер. |
| П3.11 | Портали та модальні вікна | `createPortal`, спливання подій крізь портал, фокус, `inert`, нативний `<dialog>`. Демо: модальне вікно через портал і на `<dialog>` — порівняння доступності. |
| П3.12 | Error Boundaries | Межі помилок, fallback UI, відновлення, `react-error-boundary`, `onCaughtError` і `onUncaughtError` у React 19. Демо: компонент, що падає, не ламає решту застосунку. |
| П3.13 | Prop getters і prop collections | Як бібліотеки (Downshift, React Aria) віддають готові props для доступності. Демо: `getToggleProps()` для власного `useToggle`. |
| П3.14 | Антипатерни React | Компонент, оголошений усередині іншого компонента, мутація props і стану, ланцюжки ефектів, індекс як `key`, компоненти на тисячу рядків. Демо: рев’ю навмисно поганого компонента і рефакторинг. |
| П3.15 | Бібліотека компонентів і Storybook | Дизайн-токени, варіанти компонентів, документування станів. Демо: компонент з усіма варіантами в Storybook. |
| **Лекція 4** | **Глобальний стан і архітектура застосунку** | |
| П4.1 | Context API і ціна ре-рендерів | Prop drilling; чому Context — механізм передачі даних, а не стейт-менеджер; розділення контекстів, мемоізація `value`. Демо: React Profiler з одним великим контекстом і з кількома розділеними. |
| П4.2 | `useReducer` разом із Context | Події замість сеттерів, чисті ред’юсери, іммутабельність, Immer. Демо: кошик на `useReducer` і Context. |
| П4.3 | Zustand | Зовнішній стор, селектори, `useSyncExternalStore` під капотом. Демо: той самий кошик на Zustand; рендеряться лише підписані компоненти. |
| П4.4 | Redux Toolkit | `createSlice`, `configureStore`, RTK Query, Redux DevTools і time travel. Демо: той самий кошик на RTK, перегляд дій у DevTools. |
| П4.5 | Порівняльний аналіз стейт-менеджерів | Context, Zustand, Redux Toolkit, Jotai: обсяг коду, розмір бандла, інструменти налагодження, складність навчання. Демо: одна функція в трьох реалізаціях і таблиця вимірів. |
| П4.6 | Feature-Sliced Design на практиці | Шари, слайси, сегменти, public API, правило імпортів, лінтер Steiger. Демо: реорганізація невеликого застосунку за FSD і перевірка лінтером. |
| П4.7 | Альтернативи FSD | Feature folders, colocation, bulletproof-react; коли FSD надмірний. Демо: той самий застосунок у двох структурах — що змінюється, коли додається нова функція. |
| П4.8 | Jotai та атомарний стан | Атоми, похідні атоми, порівняння з Zustand; що сталося з Recoil. Демо: фільтр і список на атомах. |
| П4.9 | MobX і реактивність на observables | Мутабельна модель проти іммутабельної, автоматичне відстеження залежностей. Демо: кошик на MobX поруч із версією на Zustand. |
| П4.10 | Сигнали та React | Preact Signals, пропозиція TC39 Signals; чому React обрав іншу модель. Демо: лічильник на сигналах у React-застосунку і кількість рендерів. |
| П4.11 | Збереження й синхронізація глобального стану | Persist у `localStorage`, синхронізація вкладок (подія `storage`, `BroadcastChannel`), міграції версій стану. Демо: Zustand з `persist` у двох вкладках. |
| П4.12 | Скінченні автомати для стану UI | XState, ред’юсер як автомат, неможливі стани. Демо: оформлення замовлення як автомат і його діаграма. |
| П4.13 | Великі React-застосунки: монорепозиторії та мікрофронтенди | Nx, Turborepo, спільні пакети, Module Federation; ціна такої архітектури. Демо: два застосунки зі спільним пакетом UI-компонентів. |
| П4.14 | Класифікація стану: де має жити кожне значення | Локальний, глобальний і серверний стан, URL, стан форми; як правильне місце для даних зменшує глобальний стор. Демо: глобальний стор до й після рефакторингу. |
| П4.15 | Межі модулів і barrel-файли | `index.ts` як public API, вплив barrel-файлів на tree-shaking і швидкість dev-сервера, правила імпортів в ESLint. Демо: лінтер забороняє імпорт в обхід public API модуля. |
| **Лекція 5** | **Маршрутизація (React Router v7) та асинхронні дані** | |
| П5.1 | Три режими React Router v7 | Declarative, data і framework mode: що дає кожен і як обрати. Демо: той самий маршрут у declarative і data mode. |
| П5.2 | Loaders і actions замість `useEffect` | Дані до рендера, «водоспади» запитів, `<Form>` і ревалідація. Демо: вкладка Network з водоспадом у `useEffect` і з loader. |
| П5.3 | Захищені маршрути й автентифікація | Guard-компоненти, redirect у loader, повернення на початкову сторінку після входу; токен у `localStorage` проти httpOnly cookie. Демо: приватний маршрут із входом і поверненням. |
| П5.4 | Доступність клієнтської маршрутизації | Що втрачає скрінрідер, коли сторінка не перезавантажується: фокус, заголовок документа, оголошення переходу. Демо: перехід зі скрінрідером без керування фокусом і з ним. |
| П5.5 | TanStack Query: серверний стан як кеш | `queryKey`, `staleTime` проти `gcTime`, інвалідація, фонове оновлення. Демо: TanStack Query Devtools — повернення на сторінку без нового запиту. |
| П5.6 | Мутації й оптимістичні оновлення в TanStack Query | `useMutation`, відкат при помилці, інвалідація після успіху; порівняння з `useOptimistic`. Демо: додавання елемента з імітованою помилкою сервера. |
| П5.7 | Fetch проти Axios і API-шар застосунку | Інтерсептори, скасування запитів, обробка HTTP-помилок, розмір бандла. Демо: один API-клієнт на `fetch` і на Axios з інтерсептором токена. |
| П5.8 | Вкладені маршрути та layouts | `<Outlet>`, індексні маршрути, спільні макети, сторінка 404. Демо: адмін-панель із вкладеними маршрутами. |
| П5.9 | Помилки в маршрутизації та запитах | `ErrorBoundary` у маршрутах React Router, повторні спроби, сторінки для різних HTTP-помилок. Демо: loader падає, а користувач бачить зрозумілу сторінку помилки. |
| П5.10 | Пагінація й нескінченне прокручування | `useInfiniteQuery`, курсорна й offset-пагінація; доступність кнопки «Показати ще» проти нескінченного скролу. Демо: список на `useInfiniteQuery` з кнопкою «Показати ще». |
| П5.11 | Дані в реальному часі | WebSocket, Server-Sent Events, polling; оновлення кешу TanStack Query з повідомлень. Демо: чат або живий лічильник через WebSocket. |
| П5.12 | GraphQL у React | Apollo Client або urql проти REST і TanStack Query; over-fetching і under-fetching. Демо: той самий екран на REST і на публічному GraphQL API. |
| П5.13 | SWR проти TanStack Query | Стратегія stale-while-revalidate, API, розмір, можливості. Демо: однаковий екран на обох бібліотеках. |
| П5.14 | CORS і проксі у Vite | Чому запит працює в Postman, але не в браузері; preflight-запити; `server.proxy` у Vite і заголовки на сервері. Демо: CORS-помилка і два способи її виправити. |
| П5.15 | Prefetching даних і швидка навігація | Попереднє завантаження при наведенні, `queryClient.prefetchQuery`, `prefetch` у `<Link>`. Демо: вкладка Network показує, що дані завантажилися до кліку. |
| **Лекція 6** | **Оптимізація продуктивності й тестування** | |
| П6.1 | Чому компонент рендериться повторно | Причини ре-рендерів, міф «компонент рендериться, бо змінилися props», React Profiler. Демо: профілювання застосунку і пошук зайвих рендерів. |
| П6.2 | `React.memo`, `useMemo`, `useCallback`: коли мемоізація шкодить | Референційна рівність, ціна мемоізації. Демо: `memo`, який не спрацьовує через inline-об’єкт у props, і виправлення. |
| П6.3 | React Compiler | Автоматична мемоізація, правила React, яких він вимагає, правила `eslint-plugin-react-hooks`, вимкнення компіляції для окремого компонента. Демо: той самий компонент у Profiler до й після компілятора. |
| П6.4 | Code splitting, `React.lazy` і Suspense | Розбиття за маршрутами, межі Suspense, prefetch, аналіз бандла (`rollup-plugin-visualizer`). Демо: розмір бандла до й після lazy-маршрутів. |
| П6.5 | Конкурентний рендеринг і довгі списки | `useTransition`, `useDeferredValue`, віртуалізація списків. Демо: фільтр на 10 000 рядків без оптимізацій, з `useDeferredValue` і з віртуалізацією. |
| П6.6 | Тестування з погляду користувача | Підхід React Testing Library, пріоритет запитів (`getByRole`), `user-event`, Vitest. Демо: тест форми через ролі й `user-event`. |
| П6.7 | Автоматизована перевірка доступності з axe | `axe-core` у тестах (`vitest-axe`); що знаходить автоматика, а що лише ручна перевірка. Демо: тест ловить кнопку без доступного імені, і помилка, яку axe пропускає. |
| П6.8 | Мокування мережі в тестах з MSW | Mock Service Worker; тести станів loading, error і success. Демо: тест компонента з TanStack Query на MSW. |
| П6.9 | Core Web Vitals у React-застосунках | LCP, INP, CLS; як на них впливають бандл, гідратація й довгі задачі. Демо: INP до й після розбиття важкого обробника події. |
| П6.10 | Залежності й tree-shaking | Вартість залежностей, поле `sideEffects`, заміна важких бібліотек, динамічний `import()` бібліотек. Демо: заміна важкої бібліотеки і різниця в кілобайтах. |
| П6.11 | Зображення й шрифти в SPA | `loading="lazy"`, `srcset`, AVIF і WebP, `font-display`; вплив на LCP і CLS. Демо: Lighthouse до й після оптимізації. |
| П6.12 | Тестування хуків і контексту | `renderHook`, обгортки з провайдерами, фейкові таймери Vitest. Демо: тест `useDebounce` з `vi.useFakeTimers()`. |
| П6.13 | E2E-тестування з Playwright | Коли потрібні E2E, а коли компонентні тести; піраміда і «трофей» тестування. Демо: сценарій входу й оформлення замовлення в Playwright. |
| П6.14 | Snapshot-тести й візуальна регресія | Коли знімки шкодять; скриншот-тести в Playwright або Storybook. Демо: тест, що ловить ненавмисну зміну стилю. |
| П6.15 | Покриття коду й мутаційне тестування | Що насправді означає 100 % покриття; Stryker. Демо: тест зі 100 % покриттям, який пропускає баг, і мутант, що виживає. |
| **Лекція 7** | **Next.js, Server Components і сучасна веброзробка** | |
| П7.1 | Стратегії рендерингу: CSR, SSR, SSG, ISR і streaming | Порівняння за TTFB, LCP і навантаженням на сервер. Демо: одна сторінка в кількох режимах і виміри Lighthouse. |
| П7.2 | React Server Components | Серверні й клієнтські компоненти, `'use client'`, що може перетнути межу між ними (серіалізація props). Демо: дані читаються на сервері без API-маршруту; помилка при передачі функції в клієнтський компонент. |
| П7.3 | Server Functions (`'use server'`) і їхня безпека | Мутації без API-маршрутів; чому кожна серверна функція — публічний endpoint, якому потрібні валідація й перевірка доступу. Демо: форма із серверною функцією і валідацією Zod. |
| П7.4 | App Router: layouts, loading і error | Файлова маршрутизація, вкладені layouts, `loading.js` і `error.js`, streaming із Suspense. Демо: вкладені layouts і стрімінг повільного блоку. |
| П7.5 | Кешування та ревалідація в Next.js | Статичний і динамічний рендеринг, `revalidatePath` і `revalidateTag`; як модель кешування змінювалася між версіями Next.js. Демо: сторінка, що оновлює дані за часом і за подією. |
| П7.6 | Гідратація та hydration mismatch | Як клієнт «оживляє» серверний HTML, selective hydration, типові причини розбіжностей. Демо: відтворення mismatch (`Date.now()` або `window` під час рендера) і виправлення. |
| П7.7 | Альтернативи Next.js | React Router у framework mode, TanStack Start, Astro з React-островами: модель рендерингу, деплой, обмеження. Демо: та сама сторінка в Next.js і в одному з альтернативних фреймворків. |
| П7.8 | Метадані й SEO в Next.js | Metadata API, `generateMetadata`, Open Graph, `sitemap.xml` і `robots.txt`; порівняння з SPA. Демо: сторінка товару з динамічними метаданими і прев’ю посилання. |
| П7.9 | Route Handlers і middleware в Next.js | API-маршрути в App Router; перевірки й перенаправлення до рендера — як цей шар називається й працює в актуальній версії Next.js. Демо: перенаправлення неавторизованого користувача. |
| П7.10 | Автентифікація в Next.js | Auth.js, сесії в cookie, захист серверних компонентів і серверних функцій. Демо: вхід через GitHub OAuth і захищена сторінка. |
| П7.11 | База даних у Server Components | ORM (Prisma, Drizzle), запити без API-шару; ризики: N+1, витік секретів у клієнт, пакет `server-only`. Демо: список із SQLite у серверному компоненті. |
| П7.12 | Вбудовані оптимізації Next.js | `next/image`, `next/font`, `next/script` і їхній вплив на Core Web Vitals. Демо: Lighthouse сторінки з `<img>` і з `next/image`. |
| П7.13 | Інтернаціоналізація | Маршрути з локаллю, `Intl`, next-intl або react-i18next, форми множини в українській мові. Демо: «1 студент, 2 студенти, 5 студентів» через `Intl.PluralRules`. |
| П7.14 | Хостинг SPA і static export | SPA на статичному хостингу та 404 після оновлення сторінки, `output: 'export'` у Next.js; edge, serverless і Node-сервер. Демо: SPA з клієнтською маршрутизацією на GitHub Pages і виправлення 404. |
| П7.15 | React поза вебом | React Native і Expo, React Three Fiber, спільна логіка між платформами. Демо: той самий custom hook у вебзастосунку і в Expo. |
| **Лекція 8** | **TypeScript у React і CI/CD (Vercel)** | |
| П8.1 | Типізація компонентів | Props, `children` (`ReactNode` проти `ReactElement`), чому від `React.FC` відмовилися, `ComponentProps<'button'>` для обгорток. Демо: кнопка-обгортка, що приймає всі атрибути `<button>`. |
| П8.2 | Типізація хуків і подій | `useState` з union і `null`, два види `useRef`, `useReducer` з discriminated union, типи подій. Демо: reducer з discriminated union і перевіркою вичерпності через `never`. |
| П8.3 | Generic-компоненти | `<List<T>>`, `<Select<T>>`, обмеження generic-параметрів, виведення типів із props. Демо: таблиця, що виводить типи колонок з даних. |
| П8.4 | Типобезпечні дані з API | TypeScript не перевіряє дані під час виконання: схеми Zod, `z.infer`, валідація відповідей, генерація типів з OpenAPI. Демо: зламана відповідь API, яку ловить Zod, але пропускає TypeScript. |
| П8.5 | CI як quality gate | GitHub Actions: lint, typecheck, тести і build перед деплоєм; обов’язкові перевірки PR. Демо: workflow, що блокує PR з помилкою типів. |
| П8.6 | Деплой на Vercel | Preview-деплої для кожного PR, змінні середовища для preview і production, відкат. Демо: PR з preview-посиланням і відкат production-версії. |
| П8.7 | Моніторинг після деплою | Core Web Vitals з реальних відвідувань (`web-vitals`, Vercel Speed Insights), відстеження помилок, source maps. Демо: збір LCP та INP з production. |
| П8.8 | Типізація Context і сторів | Контекст без `undefined` через власний хук із перевіркою; типізація Zustand і Redux Toolkit (`RootState`, `AppDispatch`). Демо: `useAuth()`, що гарантує непорожній контекст. |
| П8.9 | Типобезпечна маршрутизація | Типи параметрів маршрутів у React Router (typegen у framework mode) або TanStack Router. Демо: помилка компіляції при посиланні на неіснуючий маршрут. |
| П8.10 | Просунуті типи для props | Discriminated unions для взаємовиключних props, `satisfies`, `as const`, template literal types для варіантів. Демо: `Alert`, якому не можна передати одночасно `onClose` і `persistent`. |
| П8.11 | Строгий TypeScript і міграція з JavaScript | `strict`, `noUncheckedIndexedAccess`, `allowJs`, поступова міграція, `@ts-expect-error` проти `@ts-ignore`. Демо: які помилки знаходять додаткові прапорці в наявному проєкті. |
| П8.12 | Наскрізна типізація клієнта й сервера | tRPC без кодогенерації проти генерації типів з OpenAPI. Демо: перейменоване поле на сервері ламає компіляцію клієнта. |
| П8.13 | Docker для фронтенду | Multi-stage build, nginx для SPA, розмір образу, кешування шарів. Демо: Dockerfile для React-застосунку і порівняння розмірів образів. |
| П8.14 | Платформи деплою | Vercel, Netlify, Cloudflare, GitHub Pages, Render: SSR, edge-функції, ліміти, ціна. Демо: той самий застосунок на двох платформах. |
| П8.15 | Бюджети продуктивності в CI | Lighthouse CI, size-limit; що робити, коли бюджет перевищено. Демо: PR, що збільшує бандл понад бюджет, і перевірка, яка падає. |

## Порядок оцінювання результатів навчання

Section 5 of the programme, as approved.

| Результати навчання | Контрольні заходи | Вимоги до виду контролю | Оцінювання |
| --- | --- | --- | --- |
| Опанування компонентної архітектури, JSX, хуків (useState, useEffect) та створення валідних вебформ. | Лабораторні роботи №1-6 (Частина 1) | Вчасне виконання та захист лабораторних робіт, дотримання вимог до якості коду. | 6 балів (6 робіт × 1 б.) |
| Застосування патернів проєктування, побудова структури FSD та управління станом (Context API, useReducer). | Лабораторні роботи №7, 8, 10–12; Проміжний модульний контроль 1 (ЛР №9) (Частина 2) | Виконання робіт із застосуванням патернів. Успішне проходження модульного тестування та практичного завдання. | Лабораторні: 5 балів (5 робіт × 1 б.). Модуль 1: 10 балів |
| Налаштування React Router, асинхронного фетчінгу даних (TanStack Query), оптимізація та тестування. | Лабораторні роботи №13–17; Проміжний модульний контроль 2 (ЛР №18) (Частина 3) | Коректне налаштування роутингу, відсутність зайвих повторних рендерів, наявність автоматизованих тестів. | Лабораторні: 5 балів (5 робіт × 1 б.). Модуль 2: 10 балів |
| Інтеграція TypeScript у React-застосунки та робота з серверним рендерингом (Next.js); поетапний робота над фінальним проєктом (ЛР №21–27) | Лабораторні роботи №19–27 (Частина 4) | Правильна типізація даних, розробка компонентів із серверним рендерингом. | 9 балів (9 робіт × 1 б.) |
| Самостійне вивчення та поглиблений аналітичний аналіз лекційного матеріалу. | Захист презентацій на лекційних заняттях | Підготовка та публічний захист аналітичних досліджень за темами лекцій із демонстрацією прикладів коду. | 20 балів (4 презентації × 5 б.) |
| **Усього за поточну роботу** | | | **65 балів** |
| Підтвердження системного теоретичного фундаменту та практичних навичок розробки на React. | Екзамен (публічний захист фінального проєкту) | Публічний захист підсумкового проєкту з демонстрацією коду, архітектури, відповідності a11y стандарту та відповідями на теоретичні питання. | 35 балів |
| **Усього за семестр** | | | **100 балів** |

Rules stated under the table:

- A lab counts once it is defended and is worth 1 point.
- Presentations are defended at the lecture on their topic; each is worth up
  to 5 points.
- Every student defends at least 2 presentations; at most 4 count towards the
  total (20 points). Topics and order are agreed with the teacher.

**Extra points in ЛР 4, ЛР 6, ЛР 10, ЛР 11, ЛР 12, ЛР 14 and ЛР 17** (the teacher's decisions,
not in the programme): in each, the main part gives the usual 1 point and the
extra tasks more. ЛР 4's §4.7 gives 1 (2026-11-08); ЛР 6's §4.7, done in
class, and §4.8, homework due by the defence, give 1 each (2026-11-12); ЛР
10's §4.10, the cart as a local package, done in class once the main part is
pushed, gives 1 (2026-11-18); ЛР 11's §4.8, the form's reducer with Immer,
done in class the same way, gives 1 (2026-11-19); ЛР 12's §4.9, the queue
in a Zustand store, started in class once the main part is pushed and
finished by the defence, gives 2, since students learn Zustand from its docs
on their own (1 on 2026-11-24, 2 since 2026-11-26); ЛР 14's §4.9, the React
Router tab with route loaders and an action, started once the main part is
pushed and finished by the defence, gives 1 (2026-11-30); ЛР 17's §4.7,
CI/CD in GitHub Actions, started once the main part is pushed and finished
by the defence, gives 1 (2026-12-07). The programme counts 1 point per lab,
so with them Part 1 can give 9 points rather than 6, Part 2 four more than
its labs, and Part 3 two more. Extra points are a bonus above the 65 points
for current work (settled 2026-11-08), so current work can reach 74; no
other task gives way.

**Students on an individual plan** take another route, agreed with the
teacher and not in the programme's table: instead of the labs and module
tests they do the individual assignment (ІЗ), and the tier they reach and
defend at the exam sets the course grade. The handout at
`/react/labs/individual` holds the tiers, rules and dates. The final project (ЛР 21–27) belongs to the regular route and gets its
own task.

### Шкала оцінювання: національна та ECTS

| Сума балів | Оцінка ECTS | Для екзамену, курсового проєкту (роботи), практики | Для заліку |
| --- | --- | --- | --- |
| 91–100 | A | відмінно | зараховано |
| 83–90 | B | добре | зараховано |
| 76–82 | C | добре | зараховано |
| 68–75 | D | задовільно | зараховано |
| 61–67 | E | задовільно | зараховано |
| 20–60 | FX | незадовільно з можливістю повторного складання | не зараховано з можливістю повторного складання |
| 0–19 | F | незадовільно з обов’язковим повторним вивченням дисципліни | не зараховано з обов’язковим повторним вивченням дисципліни |

## Notes for building the course

**Topics a lab needs but no lecture names.** These are worth placing in a
lecture when the decks are written:

- **useReducer (ЛР 11).** Lecture 2 lists useState, useEffect and the React 19
  hooks; Lecture 4 lists Context API, Zustand and Redux Toolkit. Learning
  outcome 4 names useReducer, so Lecture 4 is the natural home. ЛР 11
  practises it with no lecture behind it: reducers, purity under
  `<StrictMode>`, normalization and a higher-order reducer, from the readings.
- **Controlled and uncontrolled components (ЛР 5).** Not in Lecture 1 or 2;
  Lecture 2 fits, next to state.
- **React Hook Form and Zod (ЛР 6).** Lecture 2 has React 19's Actions
  (`useActionState`) but not the form libraries.
- **Conditional rendering and Container/Presentational (ЛР 7).** Row 2.2
  names custom hooks and render props only. Container/Presentational is in
  Lecture 3's list; conditional rendering is in no lecture, though ЛР 2–3
  already use `&&`. Lecture 1 or 2 fits conditional rendering.
- **Context (ЛР 8).** ЛР 8's compound `Tabs` share their state through
  `createContext` and `use`, before Lecture 4 (row 2.5) and ЛР 12 (row 2.8)
  cover Context API. ЛР 8 uses context only as the private channel between
  `Tabs` and its parts; ЛР 12 practises global state, prop drilling and the
  cost of re-renders. Lecture 3 should introduce context together with
  compound components.

**TypeScript and CI/CD in ЛР 17, before their lecture and row.** The
programme places «Інтеграція TypeScript у React-застосунки» in row 4.3 (ЛР
19) and TypeScript with CI/CD (Vercel) in Лекція 8 (row 4.2). At the
instructor's request ЛР 17 (row 3.7, testing) also migrates its app to
TypeScript and has CI/CD in GitHub Actions as its +1 task, so both come
before Лекція 8, from the readings. What ЛР 19 becomes is still open; until
then ЛР 1's handout says «TypeScript з'явиться в ЛР 19» (§4.2) and
[lab-1/README.md](lab-1/README.md) says the same.

**React Router 8, not 7 (ЛР 13).** The programme names React Router v7
(rows 3.1, 3.2, Lecture 5, Основна 3). ЛР 13 uses v8, current since
2026-06-17: the data mode API is the same, `react-router-dom` is gone and
its imports come from `react-router`. Lecture 5's deck should say so.

Presentation topics П4.2, П2.6 and П2.8 cover these, but a topic may go
unpicked, so the lectures should still introduce them.

**Issues in the programme text** (fix them in the programme document):

- **Specialty code.** The title page says «Спеціальність F3 Комп’ютерні
  науки»; the outcomes table says «Спеціальність: 122 … (галузь знань: 12
  Інформаційні технологій)», with a case error in «технологій».
- **Outcome codes.** The table mixes ПРН9, ПРН10 with ПР11, ПР18.
- **Section 1, first paragraph.** The second sentence has no subject:
  «…бібліотеки React. спрямована на набуття…» (likely «Дисципліна
  спрямована…»).
- **Part 4 lab points.** «9 робіт × 1 б.» counts the slot numbers 19–27, but
  stages 1–3 are double slots with one defence each, so Part 4 has 6 defences.
  The rule «Лабораторна робота … оцінюється в 1 бал» doesn't say a double-slot
  defence is worth 2.
- **Part 4 grading row.** «поетапний робота» should be «поетапна робота».
- **Section 8, individual plan.** It says students on an individual plan
  still sit current control. On their route they do the ІЗ in place of the
  labs and module tests (see the grading note above), so the sentence should
  end with the exam, as the summary under «Політики курсу» does.

## Рекомендована література

### Основна

1. React Documentation. Official React Documentation (React 19). URL: https://react.dev/
2. Vite Documentation. Next Generation Frontend Tooling. URL: https://vitejs.dev/
3. React Router Documentation (v7). URL: https://reactrouter.com/
4. Wieruch R. The Road to React: Your journey to master React. 2024. URL: https://www.roadtoreact.com/
5. Makarevich N. Advanced React. 2023. URL: https://www.advanced-react.com/
6. Dodds K. C. Epic React. URL: https://epicreact.dev/
7. Стефанов С. React: швидкий старт. К.: Фабула, 2023. 280 с.

### Допоміжна література та інтернет-ресурси

1. Redux Toolkit Documentation. URL: https://redux-toolkit.js.org/
2. Zustand Documentation. Bear necessities for state management in React. URL: https://zustand.docs.pmnd.rs/
3. TanStack Query (React Query) Documentation. URL: https://tanstack.com/query/latest
4. Next.js Documentation. The React Framework for the Web. URL: https://nextjs.org/docs
5. TypeScript Documentation. React with TypeScript. URL: https://www.typescriptlang.org/docs/handbook/react.html
6. Vitest & React Testing Library Documentation. URL: https://vitest.dev/; https://testing-library.com/docs/react-testing-library/intro/
7. W3C ARIA Authoring Practices Guide (APG) – Accessibility in React components. URL: https://www.w3.org/WAI/ARIA/apg/
8. Developer Way – React deep dives & performance guides. URL: https://www.developerway.com/
9. React Hook Form Documentation. URL: https://react-hook-form.com/
10. Zod Documentation. TypeScript-first schema validation. URL: https://zod.dev/
11. Feature-Sliced Design. Architectural methodology for frontend projects. URL: https://feature-sliced.design/
12. axe-core. Accessibility engine for automated testing. URL: https://github.com/dequelabs/axe-core
13. Vercel Documentation. URL: https://vercel.com/docs

## Політики курсу

A summary of section 8; the programme has the full wording.

- **Attendance** at lectures and labs is mandatory. Missed classes are made up
  within the term set by the dean's office. Students on an individual plan
  agree their assignments with the teacher and sit the exam.
- **Non-formal learning** is recognised at the teacher's discretion, case by
  case.
- **Online classes** run on Google Meet (meeting code word «denysmatsevych»)
  from the student's oa.edu.ua account, with a recognisable photo and full
  name. Video is on for oral answers; tests and computer tasks need both the
  screen and the camera shared. The format is announced through Google
  Calendar.
- **Academic integrity** follows the Law of Ukraine «Про академічну
  доброчесність» № 4742-IX, the university Statute and the NaUOA Academic
  Integrity Code. Sanctions range from annulling the result to academic
  liability, with the right to explain and appeal.
- **AI use** must be recorded: the tool's name, how it was used, and so on.
  AI output is «неперевірений вихідний матеріал» and must be checked. The
  teacher may add stricter, task-specific AI rules.
