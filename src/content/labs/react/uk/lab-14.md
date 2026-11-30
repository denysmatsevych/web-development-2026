---
number: 14
title: "Робота з HTTP-клієнтами (Axios/Fetch) та кешування даних (TanStack Query)"
summary: "Спершу ви розбираєте блог з трьома вкладками — fetch, Axios і TanStack Query: сторінки в них однакові, а дані вони отримують по-різному. Потім робите такі самі вкладки для сайту кінотеатру: у вкладці fetch пишете API-клієнт на `fetch` і хуки на `useEffect`, у вкладці Axios — API-клієнт на Axios, у вкладці TanStack Query — хуки на `useQuery` з кешем і бронювання через `useMutation`, яке оновлює квитки й карту залу. Чотири завдання з готовими тестами Vitest. Деплой на Vercel. +1 бал: вкладка React Router, у якій дані завантажують loader-и маршрутів, а бронює action маршруту."
discipline: "«Розробка вебзастосунків на React»"
level: "3 курс, спеціальність «Комп'ютерні науки»"
format: "Індивідуально"
duration: "2 академічні години (самостійна робота — 2 години)"
updated: 2026-11-30
handout: /uk/react/labs/lab-14.pdf
---

> **Примітка щодо актуальності.** Документ підготовлено станом на 29 листопада
> 2026 року: React 19, React Router 8, TanStack Query 5, Axios 1, Mock Service
> Worker 3, Vite 8, Vitest 5. У разі відмінностей орієнтуйтеся на документацію
> за посиланнями в §2.

## 1. Мета роботи

Навчитися отримувати дані з HTTP API в React-застосунку трьома способами —
через `fetch`, через Axios і через TanStack Query — і кешувати їх:

- писати API-клієнт на `fetch` і на Axios, який перетворює невдалі відповіді
  на помилки зі статусом;
- завантажувати дані в `useEffect`: стан завантаження й помилки, скасування
  запиту через `AbortController`, повторне завантаження;
- описувати запити TanStack Query ключами й функціями запиту та
  налаштовувати, як довго дані вважаються свіжими і коли запит повторюється;
- змінювати дані на сервері мутацією й оновлювати після неї всі сторінки, яких
  зміна стосується;
- за додатковий бал — завантажувати дані в loader-ах маршрутів React Router і
  змінювати їх в action маршруту (§4.9).

**Очікуваний результат:** у теці `lab-14/` репозиторію `react-labs` — сайт
кінотеатру, над сторінками якого є панель вкладок «fetch», «Axios», «TanStack
Query» і «React Router». У перших трьох вкладках сайт показує афішу, розклад і
квитки та бронює місця, а запити надсилає по-своєму: вкладки fetch і Axios —
через API-клієнт в `useEffect`, вкладка TanStack Query — через кеш, тож
сторінка, відкрита в ній удруге протягом хвилини, показує дані одразу, без
нового запиту. У кожній із цих вкладок бронювання не можна надіслати двічі, а
місце, зайняте тим часом іншим глядачем, сторінка показує зайнятим. У теці
`npm test -- --run` проходить 66 тестів з 66, `npm run lint` — без помилок і
попереджень, `format:check` і `build` — без помилок; на Vercel сайт має дані,
а бронювання з'являється в «Моїх квитках». За додатковий бал (§4.9) так само
працює й вкладка React Router: дані сторінкам завантажують loader-и маршрутів,
бронює action маршруту, а `npm run test:loader -- --run` проходить 14 тестів
з 14.

![Сторінка «Розклад» кінотеатру. У темній шапці — «Кінотеатр», «Афіша», позначений «Розклад», «Кабінет» і «Вийти». Під шапкою панель «Запити через» з вкладками «fetch», «Axios», обраною «TanStack Query» і «React Router». Нижче три кнопки днів: «Вівторок, 8 грудня», позначена «Середа, 9 грудня» і «Четвер, 10 грудня». Під заголовком «Середа, 9 грудня» чотири сеанси, кожен з часом, назвою фільму, залою, кількістю вільних місць і кнопкою «Обрати місця», наприклад «16:30, Пропала грамота, Зала 2 · Вільних місць: 40». Унизу відкрито панель React Query Devtools: один запит свіжий, чотири неактивні, і їхні ключі: ["sessions",{"day":"2026-12-09"}], ["sessions",{"day":"2026-12-08"}], ["movies","zemlia"], ["sessions",{"movieId":"zemlia"}], ["movies"].](/uk/react/labs/lab-14/result.webp)

## 2. Корисні посилання

Сторінки нижче англійською. Перед заняттям прочитайте «Important Defaults»;
решту — коли на них посилається §4.3 чи завдання.

1. TanStack Query: [Important Defaults](https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults) —
   що TanStack Query робить за замовчуванням: застарілі дані, коли запит
   повторюється, скільки зберігаються неактивні запити й скільки разів
   повторюється невдалий (§4.3, §4.6).
2. TanStack Query: [Query Keys](https://tanstack.com/query/latest/docs/framework/react/guides/query-keys) —
   ключ запиту; змінні, від яких залежить функція запиту, належать ключу
   (§4.3, §4.6).
3. TanStack Query: [Query Functions](https://tanstack.com/query/latest/docs/framework/react/guides/query-functions) —
   функція запиту має кинути помилку сама, бо `fetch` її не кидає (§4.3,
   §4.6).
4. TanStack Query: [Query Retries](https://tanstack.com/query/latest/docs/framework/react/guides/query-retries) —
   власне правило повторних спроб, функція `retry` (§4.6).
5. TanStack Query: [Query Cancellation](https://tanstack.com/query/latest/docs/framework/react/guides/query-cancellation) —
   `signal`, який отримує функція запиту, і коли TanStack Query скасовує
   запит (§4.3, §4.6).
6. TanStack Query: [Query Invalidation](https://tanstack.com/query/latest/docs/framework/react/guides/query-invalidation)
   і [Invalidations from Mutations](https://tanstack.com/query/latest/docs/framework/react/guides/invalidations-from-mutations) —
   інвалідація за початком ключа й інвалідація після мутації (§4.3, §4.7).
7. TanStack Query: [Devtools](https://tanstack.com/query/latest/docs/framework/react/devtools) —
   панель запитів і чому її немає в production-збірці (§4.3, §4.6).
8. TanStack Query: [ESLint Plugin Query](https://tanstack.com/query/latest/docs/eslint/eslint-plugin-query),
   правило [exhaustive-deps](https://tanstack.com/query/latest/docs/eslint/exhaustive-deps) —
   що перевіряє ESLint у ключах запитів (§4.6).
9. TkDodo: [Effective React Query Keys](https://tkdodo.eu/blog/effective-react-query-keys)
   (2021, оновлено 2022) — ключі від загального до конкретного (§4.6).
10. TkDodo: [Why You Want React Query](https://tkdodo.eu/blog/why-you-want-react-query)
    (2023) — чого бракує завантаженню даних в ефекті (§4.3).
11. TkDodo: [React Query Error Handling](https://tkdodo.eu/blog/react-query-error-handling)
    (2021, оновлено 2023) — як показувати помилки запитів (§4.6).
12. react.dev: [`useEffect`](https://react.dev/reference/react/useEffect#fetching-data-with-effects),
    розділ «Fetching data with Effects» — прапорець `ignore` і чому кеш краще
    за ефект (§4.3, §4.4).
13. react.dev: [You Might Not Need an Effect](https://react.dev/learn/you-might-not-need-an-effect#fetching-data),
    розділ «Fetching data» — гонка відповідей (race condition) (§4.3, §4.4).
14. MDN: [Using the Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) —
    коли `fetch` відхиляє проміс, а коли ні; скасування через
    `AbortController` (§4.4).
15. MDN: [`Response.ok`](https://developer.mozilla.org/en-US/docs/Web/API/Response/ok) —
    які статуси вважаються успішними (§4.4).
16. MDN: [`AbortController`](https://developer.mozilla.org/en-US/docs/Web/API/AbortController) —
    `signal` і `abort()` (§4.4).
17. Axios: [Creating an instance](https://axios.rest/pages/advanced/create-an-instance),
    [Interceptors](https://axios.rest/pages/advanced/interceptors),
    [Error handling](https://axios.rest/pages/advanced/error-handling),
    [Cancellation](https://axios.rest/pages/advanced/cancellation) — екземпляр,
    перехоплювачі, помилки й скасування в Axios (§4.3, §4.5).
18. GitHub Advisory: [GHSA-fw8c-xr5c-95f9 «Malware in axios»](https://github.com/advisories/GHSA-fw8c-xr5c-95f9)
    (31.03.2026) — шкідливі версії Axios на npm (§4.5).
19. Mock Service Worker: [Browser integration](https://mswjs.io/docs/integrations/browser) —
    як навчальний сервер працює в браузері (§4.3).
20. Vercel: [Vite on Vercel](https://vercel.com/docs/frameworks/frontend/vite),
    розділ «Using Vite to make SPAs» — `vercel.json` для застосунку з
    клієнтською маршрутизацією (§4.8).
21. React Router: [Data Loading](https://reactrouter.com/start/data/data-loading)
    і [Actions](https://reactrouter.com/start/data/actions) — loader і action
    маршруту в режимі даних, `useLoaderData` (§4.9).
22. React Router: [Route Object](https://reactrouter.com/start/data/route-object) —
    поля маршруту `loader` і `action`; у розділі `shouldRevalidate` — коли
    роутер знову запускає loader-и (§4.9).
23. React Router: [`useFetcher`](https://reactrouter.com/api/hooks/useFetcher)
    і [`useRevalidator`](https://reactrouter.com/api/hooks/useRevalidator) —
    action без переходу на іншу сторінку й повторний запуск loader-ів (§4.9).
24. React Router: [Race Conditions](https://reactrouter.com/explanation/race-conditions) —
    що роутер робить із запитами переходу, який перервав інший перехід
    (§4.9).
25. TkDodo: [React Query meets React Router](https://tkdodo.eu/blog/react-query-meets-react-router)
    (2022) — loader-и разом із кешем TanStack Query (§6).

Основна література програми — документація React (Основна 1) і React Router
(Основна 3, §4.9); допоміжна — документація TanStack Query (Допоміжна 3).

## 3. Завдання лабораторної роботи

1. Додати в репозиторій `react-labs` теку `lab-14/` зі стартового проєкту й
   запустити тести (§4.1).
2. Розібрати завантаження даних з сервера на прикладі блогу з трьома
   вкладками: fetch, Axios і TanStack Query (§4.3).
3. API-клієнт на `fetch` (§4.4).
4. API-клієнт на Axios (§4.5).
5. Запити з кешуванням (TanStack Query, §4.6).
6. Мутація бронювання (§4.7).
7. Перевірки, GitHub і Vercel (§4.8).
8. **+1 бал:** вкладка React Router: дані з loader-ів маршрутів, бронювання
   через action маршруту (§4.9).
9. Звіт (§5).

**Основна частина — §4.1–4.8, вона оцінюється в 1 бал; усі її завдання
виконуються на занятті.** §4.3 — розбір готового коду: він не оцінюється й не
має коміту. Якщо завдання не вдалося завершити на занятті, наприкінці заняття
відправте на GitHub коміти тих завдань, тести яких уже проходять, а решту
виконайте вдома. §4.9 дає ще 1 бал; беріться за неї, лише коли §4.1–4.8
відправлено на GitHub. Її можна почати на занятті й завершити вдома, до
захисту. Звіт (§5) можна надіслати після заняття.

**AI.** AI пояснює, але коду не пише: правила — у §4.2.

## 4. Хід виконання роботи

У стартовому проєкті — сайт кінотеатру з ЛР-13: ті самі сторінки, маршрути,
захищені сторінки й ліниві сторінки. Відмінність одна: фільми, сеанси й
квитки тепер зберігає сервер, а сторінки отримують їх HTTP-запитами.

**HTTP API** — набір адрес на сервері, на які застосунок надсилає HTTP-запити,
щоб отримати чи змінити дані. Сервер відповідає статусом (200 — успіх, 404 —
даних немає, 500 — помилка сервера тощо) і тілом відповіді, зазвичай у
форматі JSON. **Серверний стан** (server state) — дані, якими володіє сервер:
браузер має лише їхню копію, а змінити їх може й хтось інший, наприклад
інший глядач, який бронює місце. **Кеш** — збережена копія даних, отриманих
раніше, яку застосунок показує замість нового запиту.

Сервер у цій роботі навчальний. Справжнього сервера в кінотеатру немає: на
запити до `/api` відповідає бібліотека Mock Service Worker у браузері. Як
вона працює, пояснює §4.3. Запити, які вона приймає:

| Запит                                               | Відповідь                                                                                               | Кому                      |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | ------------------------- |
| `GET /api/movies`                                   | фільми                                                                                                  | усім                      |
| `GET /api/movies/:movieId`                          | фільм; 404 `{ message: 'Фільм не знайдено' }`                                                           | усім                      |
| `GET /api/sessions?movieId=…` або `?day=2026-12-08` | сеанси фільму чи дня з назвою фільму й кількістю вільних місць (`free`)                                 | усім                      |
| `GET /api/sessions/:sessionId`                      | сеанс з розміром зали (`rows`, `seats`) і зайнятими місцями (`taken`); 404                              | усім                      |
| `GET /api/tickets`                                  | квитки користувача з назвою фільму, часом і залою                                                       | лише з токеном; гостю 401 |
| `POST /api/bookings` з тілом `{ sessionId, seats }` | 201 і нові квитки; 409 `{ message: 'Місце вже зайняте', seats }`; 400, якщо місць немає; 401 без токена | лише з токеном            |
| `POST /api/login` з тілом `{ email, password }`     | `{ user, token }`; 401 `{ message: 'Невірна пошта або пароль' }`                                        | усім                      |

**Токен** — рядок, який сервер видав після входу і за яким він дізнається,
хто надіслав запит. Сервер кінотеатру приймає його в заголовку
`Authorization: Bearer <токен>`.

**Вкладки.** На сайті кінотеатру під шапкою, над кожною сторінкою, — панель
«Запити через» з чотирма вкладками: «fetch», «Axios», «TanStack Query» і
«React Router» (вкладка додаткового завдання, §4.9); її видно на знімку в
§1. Це частина сайту, а не інструментів розробника браузера. Унизу кожної
сторінки сайту — згорнута панель «Навчальний сервер» (§4.3).

Сторінки в усіх вкладках однакові: ті самі файли
в `src/routes/` і той самий вигляд. Різниться лише те, як вони отримують
дані. Сторінка не надсилає запитів сама, а бере хуки даних з `useApi()`
(`src/shared/api/useApi.js`):

```jsx
const { useMovie } = useApi()
const movie = useMovie(movieId)
```

`useApi()` повертає хуки обраної вкладки:

| Вкладка        | Хуки                                                       | Запити надсилає                           |
| -------------- | ---------------------------------------------------------- | ----------------------------------------- |
| fetch          | `effectHooks.js`: `useEffect` і стан компонента            | `fetchClient` (§4.4)                      |
| Axios          | ті самі хуки з `effectHooks.js`                            | `axiosClient` (§4.5)                      |
| TanStack Query | `queryHooks.js`: `useQuery` і `useMutation` (§4.6–§4.7)    | `fetchClient` (§4.4)                      |
| React Router   | `loaderHooks.js`: дані, які завантажили loader-и маршрутів | `fetchClient` у loader-ах і action (§4.9) |

Хуки всіх вкладок мають ті самі назви й повертають те саме, тож сторінкам
байдуже, яку вкладку обрано. `useMovies()`, `useMovie(movieId)`,
`useMovieSessions(movieId)`, `useDaySessions(day)` і `useTickets()`
повертають `{ data, isPending, isError, error, refetch }`: `data` — дані з
сервера, `isPending` — `true`, поки даних ще немає, `isError` і `error` —
помилка запиту, `refetch()` запитує дані знову («Спробувати ще»).
`useBooking(sessionId)` повертає `{ session, book }`: `session` — сеанс із
картою залу в тому самому вигляді, `book` — бронювання з методом
`mutate(seats, { onSuccess, onError })` і полями `isPending`, `isError`,
`error`. Так само повертає результат `useQuery` і `useMutation` TanStack
Query: хуки вкладок fetch і Axios повторюють його форму.

Компонент не може змінити хук, поки змонтований: React зіставляє хуки за
порядком викликів. Тому, коли вкладку змінюють, сторінка монтується заново і
починає з порожнього стану. Обрана вкладка зберігається в `localStorage`, тож
лишається після перезавантаження сторінки.

### 4.1. Стартовий проєкт

1. Відкрийте в редакторі теку `react-labs` і перевірте, що `git status`
   чистий. Якщо працюєте на іншому комп'ютері, спершу клонуйте `react-labs` з
   GitHub.
2. Завантажте [lab-14.zip](/uk/react/starters/lab-14.zip) і розпакуйте його в
   провіднику (Windows: **Extract All**, macOS: подвійний клік). Вийде тека
   `lab-14`. Перемістіть її в корінь `react-labs`, поруч із теками
   попередніх робіт.

   Не розпаковуйте архів командою в терміналі в корені `react-labs`: файли в
   ньому лежать без теки й замінили б кореневі `package.json` і `.gitignore`.

3. У корені репозиторію виконайте `git status -u`: усі нові файли мають бути
   в `lab-14/`.
4. Встановіть залежності в корені й запустіть dev-сервер:

   ```bash
   npm install
   cd lab-14
   npm run dev
   ```

   `npm install` додасть нові пакети: `@tanstack/react-query`,
   `@tanstack/react-query-devtools`, `axios`, `msw` і
   `@tanstack/eslint-plugin-query`. Відкрийте http://localhost:5173: «Афіша»
   з шістьма фільмами, а над нею, під шапкою сайту, — панель вкладок
   «Запити через» з обраною «fetch». Під час першого відкриття сторінка може
   перезавантажитися один раз: так навчальний сервер починає відповідати на
   її запити. Унизу сторінки — згорнута панель «Навчальний сервер» (§4.3).
   Dev-сервер не зупиняйте до §4.8.

   У стартовому проєкті вкладки fetch і Axios отримують дані через наївні
   хуки: `fetch` просто в ефекті, без API-клієнта. Вкладка TanStack Query
   показує «Вкладку TanStack Query ще не написано (§4.6)», а вкладка React
   Router — «Вкладку React Router ще не написано (§4.9)».

5. **Тести.** Відкрийте другий термінал, перейдіть у `lab-14/` і запустіть:

   ```bash
   npm test
   ```

   Зараз проходить 26 тестів з 66. Тести ЛР-13 у `tests/routing/` (20)
   проходять усі: маршрути й захист сторінок уже такі, як у розв'язку ЛР-13,
   і мають такими лишитися. Ці тести відкривають сайт у вкладці fetch.
   Проходять і 6 тестів з `tests/effect.test.jsx`, по три у вкладках fetch і
   Axios: наївні хуки вже показують афішу, «Фільм не знайдено» і
   «Завантаження…», поки відповіді немає, і ці тести стежать, щоб ваші хуки
   цього не зламали. Під результатами Vitest показує ще й «Unhandled Errors»:
   чотири помилки `TypeError: fetch failed`. Їх кидають наївні хуки в тестах
   недоступного сервера, бо не обробляють помилки `fetch`. Після кроку 4 в
   §4.4 їх не буде. У кожного завдання свій файл тестів: §4.4 і §4.5 —
   `tests/client.test.js` і `tests/effect.test.jsx`, §4.6 — `queries`, §4.7 —
   `booking`. Назва тесту — правило, яке він перевіряє, а під нею — що тест
   очікував і що отримав. Щоб бачити лише тести одного файлу, зупиніть Vitest
   клавішею `q` і передайте початок шляху до файлу:
   `npm test -- tests/client`. Команди git виконуйте в третьому терміналі, у
   корені репозиторію.

   У тестах на запити відповідає той самий навчальний сервер, а тести
   рахують запити, які він отримав. Тести додаткового завдання (§4.9) лежать
   у `tests/loader.test.jsx`, і `npm test` їх не запускає: їхня команда —
   `npm run test:loader`.

6. `npm run lint` у теці `lab-14/` проходить без помилок.
7. Що вже є в проєкті:

   | Файл                         | Що в ньому                                                                                                   |
   | ---------------------------- | ------------------------------------------------------------------------------------------------------------ |
   | `src/app/main.jsx`           | запускає навчальний сервер, потім рендерить `<App />`                                                        |
   | `src/app/App.jsx`            | роутер з маршрутів `routes.js` і панель навчального сервера                                                  |
   | `src/app/ApiTabs.jsx`        | панель вкладок над сторінкою                                                                                 |
   | `src/app/queryClient.js`     | заготовка `createQueryClient()` (§4.6)                                                                       |
   | `src/routes/`                | сторінки, по теці на маршрут; дані отримують через `useApi()`                                                |
   | `src/shared/api/`            | `HttpError.js`; `tabs.js` і `useApi.js` — вкладки та їхні хуки; `client.js` — клієнт вкладки                 |
   | `src/shared/api/*Client.js`  | заготовки `fetchClient.js` (§4.4) і `axiosClient.js` (§4.5)                                                  |
   | `src/shared/api/*Hooks.js`   | наївні хуки `effectHooks.js` (§4.4), заготовки `queryHooks.js` (§4.6, §4.7) і `loaderHooks.js` (§4.9)        |
   | `src/shared/api/loaders.js`  | `inLoaderTab` і `settle` для loader-ів вкладки React Router (§4.9)                                           |
   | `src/shared/auth/session.js` | вхід через сервер, `getUser()`, `getToken()`                                                                 |
   | `src/shared/components/`     | «Завантаження…» (`Loading`), помилка з кнопкою «Спробувати ще» (`LoadError`), «Сторінку не знайдено» та інші |
   | `server/`                    | навчальний сервер: обробники запитів, дані, сховище квитків                                                  |
   | `example/`                   | блог з вкладками fetch, Axios і TanStack Query для розбору в §4.3                                            |
   | `tests/`                     | файли тестів завдань, `loader.test.jsx` (§4.9) і `routing/` з тестами ЛР-13                                  |

   Облікових записів два, обидва з паролем `kino2026`: `glyadach@kino.test`
   («Глядач») і `kinoman@kino.test` («Кіноман»). Сторінка «Вхід» надсилає
   пошту й пароль на сервер, а сервер відповідає користувачем і токеном.

8. Зробіть коміт у корені репозиторію: так до нього потрапить і
   `package-lock.json`.

   ```bash
   git add .
   git commit -m "chore: add lab 14 starter"
   ```

Далі шляхи до файлів (`src/shared/api/fetchClient.js`) — відносно `lab-14/`.
**Файли в `tests/` і `server/` не змінюйте в жодному коміті**: тести — це
умова задачі, а сервер — її частина. Сторінки в `src/routes/` теж змінювати
не треба: усі завдання — у файлах `src/shared/api/` і `src/app/`. Після
кожного завдання зробіть коміт, щойно його тести пройшли.

### 4.2. Правила роботи з AI

**AI пояснює, але не пише код.** Можна попросити пояснити поняття
(HTTP-статус, кеш, ключ запиту, мутація, перехоплювач Axios), повідомлення
тесту чи помилку ESLint. Не можна просити написати клієнт, хуки, запити,
мутацію чи виправлення — ні цілком, ні «підказкою» з готовим кодом. Агент у
редакторі використовуйте в режимі без редагування (ask / plan).

### 4.3. Розбір: блог з трьома вкладками

Перш ніж змінювати кінотеатр, розберіть готовий приклад: блог з ЛР-13 у теці
`example/`. Його публікації й коментарі тепер приходять з навчального сервера
блогу, а над сторінками — та сама панель вкладок, що й у кінотеатрі, лише
без вкладки React Router: її механізми описує §4.9. Блог показує кожен
механізм, потрібний у §4.4–§4.7, один раз і в найпростішому вигляді.
Кінотеатру знадобиться більше: клієнт із контрактом, скасування
запиту через `AbortController`, повторне завантаження, повторні спроби
залежно від статусу, ключі для шести видів даних, інвалідація після
бронювання й конфлікт 409. Файли в `example/` змінюйте лише тимчасово, як
просять пункти нижче, і щоразу повертайте як було: у комітах роботи не має
бути змін в `example/`.

Запустіть блог у ще одному терміналі, у теці `lab-14/`:

```bash
npm run example
```

Порт 5173 зайнятий сайтом кінотеатру, тож Vite відкриє блог на наступному
вільному, наприклад http://localhost:5174. Адреса — у виводі команди.

**Навчальний сервер.** **Mock Service Worker** (MSW) — бібліотека, яка
відповідає на HTTP-запити замість сервера. У браузері вона реєструє **Service
Worker** — скрипт, який браузер виконує окремо від сторінки і який може
перехопити кожен запит сторінки та відповісти на нього сам. Скрипт MSW
`/mockServiceWorker.js` передає запити до `/api/…` обробникам: у блозі — в
`example/server.js`, у кінотеатрі — в `server/handlers.js`. Сторінка отримує
відповідь так, ніби її надіслав сервер. Тому запити видно у вкладці
**Network** інструментів розробника: у стовпці **Size** у таких відповідей
написано «(ServiceWorker)». MSW також записує в консоль кожен запит, на який
відповів. Справжній застосунок вмикає MSW лише під час розробки й тестів, а
в production-збірці надсилає запити справжньому серверу; у цій роботі
іншого сервера немає, тож MSW працює й на Vercel.

Панель «Навчальний сервер» унизу кожної сторінки сайту згорнута: клацніть
її заголовок, і з'являться перемикачі «Затримка» й «Наступні запити» (у
кінотеатрі — ще «Наступне бронювання»). Перемикачі лишаються
після перезавантаження сторінки, тож заголовок панелі називає кожен, який не
в положенні за замовчуванням.

**Сторінки й вкладки блогу.** Сторінки блогу (`example/pages/PostsPage.jsx`,
`PostPage.jsx`, `Comments.jsx`) однакові в усіх вкладках і беруть хуки з
`example/useApi.js`: `usePosts()`, `usePost(postId)` і `useComments(postId)`.
Хуки кожної вкладки — в окремому файлі в `example/tabs/`: `fetchTab.js`,
`axiosTab.js` і `queryTab.js`. Сторінка публікації, `PostPage.jsx`:

```jsx
export default function PostPage() {
  const { postId } = useParams()
  const { usePost } = useApi()
  const post = usePost(postId)

  if (post.isPending) return <p className="loading">Завантаження…</p>
  if (post.isError) return <h1>{post.error.message}</h1>
  // далі — заголовок і текст публікації та коментарі
}
```

**Вкладка fetch.** Так завантажують дані більшість посібників: запит в
ефекті, а дані, помилка й завантаження — у стані компонента.
`example/tabs/fetchTab.js`:

```js
async function fetchJson(url, options) {
  const response = await fetch(url, options)
  if (!response.ok) throw new Error(`Помилка ${response.status}`)
  return response.json()
}

function useJson(url, version = 0) {
  const [result, setResult] = useState(null)

  useEffect(() => {
    let ignore = false
    fetchJson(url).then(
      (data) => {
        if (!ignore) setResult({ url, data, error: null })
      },
      (error) => {
        if (!ignore) setResult({ url, data: undefined, error })
      },
    )
    return () => {
      ignore = true
    }
  }, [url, version])

  const current = result?.url === url ? result : null
  return {
    data: current?.data,
    isPending: current === null,
    isError: Boolean(current?.error),
    error: current?.error ?? null,
  }
}

export function usePost(postId) {
  return useJson(`/api/posts/${postId}`)
}
```

`fetch` відхиляє проміс лише тоді, коли запит не дійшов до сервера. Відповідь
404 чи 500 для нього успішна: проміс завершується відповіддю, а її поле `ok`
дорівнює `false` (MDN: «status in the range 200-299»). Тому `fetchJson` сам
кидає помилку, коли `ok` — `false`; інакше сторінка показала б тіло помилки як
публікацію.

Прапорець `ignore` взято зі сторінки `useEffect` на react.dev. Функція
очищення ефекту ставить його в `true`, коли `url` змінюється або компонент
демонтується, тож відповідь на старий запит уже не потрапляє в стан. Без
нього відповіді, які приходять в іншому порядку, ніж запити, показали б не ту
публікацію: це **гонка відповідей** (race condition). Запит прапорець не
скасовує: він лише не дає показати його відповідь.

Скасувати сам запит можна через `AbortController`. Ось той самий ефект
`useJson`, але з `AbortController` замість прапорця `ignore`:

```js
useEffect(() => {
  const controller = new AbortController()
  const { signal } = controller
  fetchJson(url, { signal }).then(
    (data) => {
      if (!signal.aborted) setResult({ url, data, error: null })
    },
    (error) => {
      if (!signal.aborted) setResult({ url, data: undefined, error })
    },
  )
  return () => controller.abort()
}, [url, version])
```

`new AbortController()` створює контролер, а його поле `signal` — сигнал
скасування, який ефект передає в `fetch`. Функція очищення викликає
`controller.abort()`, і браузер обриває запит: у вкладці Network він
позначений «(canceled)». Перевірка все одно потрібна, лише тепер її робить
`signal.aborted` замість `ignore`. Скасований `fetch` відхиляє проміс з
помилкою `AbortError`, тож другий колбек `then` виконується й для нього і
без умови `if (!signal.aborted)` записав би цю помилку в стан.

Результат зберігається разом з адресою, для якої його отримано. Коли `url`
змінюється, ефект не скидає стан на «завантаження»: правило ESLint
`react-hooks/set-state-in-effect` не дозволяє змінювати стан синхронно в тілі
ефекту. Натомість хук порівнює адресу результату з поточною: поки вони різні,
даних для поточної адреси ще немає, і `isPending` дорівнює `true`. `version`
— номер завантаження: якщо його збільшити, ефект виконується знову й запитує
дані ще раз.

Публікація тут зберігається в стані компонента. Коли компонент демонтується,
стан зникає, і наступне відкриття сторінки знову починається з
«Завантаження…» і нового запиту. react.dev пише про це: «consider using or
building a client-side cache».

**Вкладка Axios.** **Axios** — бібліотека HTTP-запитів. `example/tabs/axiosTab.js`
— та сама вкладка, але запити надсилає Axios:

```js
function toError(error) {
  return error.response
    ? new Error(`Помилка ${error.response.status}`)
    : new Error('Сервер недоступний')
}

// у useData, замість fetchJson(url):
axios.get(url).then(
  (response) => {
    if (!ignore) setResult({ url, data: response.data, error: null })
  },
  (error) => {
    if (!ignore) setResult({ url, data: undefined, error: toError(error) })
  },
)
```

На відміну від `fetch`, Axios повертає об'єкт відповіді, а дані, уже
прочитані з JSON, лежать у його полі `data`. Відповідь зі статусом поза 2xx
Axios відхиляє сам, і помилка має поле `response` зі статусом; помилка без
`response` означає, що запит не дійшов до сервера. `axios.post` сам надсилає
об'єкт як JSON із заголовком `Content-Type`. У браузері Axios працює через
`XMLHttpRequest`, тож у стовпці **Type** вкладки Network його запити
позначено `xhr`, а запити `fetch` — `fetch`.

**Вкладка TanStack Query.** **TanStack Query** — бібліотека, яка зберігає
серверний стан у кеші поза компонентами й сама вирішує, коли запитувати дані
знову. Запитів вона не надсилає: це робить функція запиту, тут — через
`fetch`. Кеш зберігає **клієнт TanStack Query** — об'єкт `QueryClient`.
`example/App.jsx` створює його один раз, поза компонентом, як роутер, і
передає компонентам через `QueryClientProvider`:

```jsx
const router = createBrowserRouter(routes)
const queryClient = new QueryClient()

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      <ServerPanel bookings={false} />
      <ReactQueryDevtools />
    </QueryClientProvider>
  )
}
```

`ReactQueryDevtools` — панель, яка показує вміст кешу: кнопка з логотипом
TanStack у правому нижньому куті сторінки її відкриває. У production-збірці
панелі немає: вона потрапляє туди, лише коли `NODE_ENV` дорівнює
`development` (сторінка «Devtools»).

Хук публікації в `example/tabs/queryTab.js`:

```js
export function usePost(postId) {
  return useQuery({
    queryKey: ['posts', postId],
    queryFn: ({ signal }) => fetchJson(`/api/posts/${postId}`, { signal }),
  })
}
```

`useQuery` отримує два головні параметри:

- **Ключ запиту** (query key) — масив, який називає дані в кеші:
  `['posts', postId]`. Однаковий ключ — ті самі дані: два компоненти з тим
  самим ключем отримують одну копію даних і один запит. Усе, від чого залежить
  відповідь, має бути в ключі, бо інакше публікація `address` отримала б з
  кешу дані `client-routing`.
- **Функція запиту** (query function) — функція, яка отримує дані й повертає
  проміс. Коли проміс відхилено, TanStack Query вважає запит невдалим, тож
  функція кидає помилку сама, як `fetchJson` (сторінка «Query
  Functions»).

`useQuery` повертає `data`, `isPending`, `isError`, `error` і `refetch` — ту
саму форму, яку хуки вкладок fetch і Axios повторюють. Тому `PostPage.jsx`
однаковий в усіх вкладках.

Функція запиту отримує `signal` — сигнал скасування (`AbortSignal`, як у
`AbortController`) і передає його в `fetch`. TanStack Query скасовує запит
через `signal`, коли його відповідь уже нікому не потрібна: наприклад, коли
компонент, який чекав на дані, демонтується до відповіді (сторінка «Query
Cancellation»).

**Свіжі й застарілі дані.** Дані в кеші **свіжі** (fresh), поки від їхнього
отримання минуло менше часу, ніж `staleTime`, і **застарілі** (stale) після
цього. Свіжі дані TanStack Query показує без запиту. Застарілі теж показує
одразу, але водночас запитує знову: коли компонент з цим ключем монтується,
коли вкладка браузера знову стає видимою і коли відновлюється з'єднання з
мережею. За замовчуванням `staleTime` дорівнює 0, тож дані застарілі одразу.
Запит, чиїх даних не показує жоден компонент, **неактивний** (inactive):
кеш зберігає його дані ще `gcTime` (за замовчуванням 5 хвилин), а потім
видаляє. Невдалий запит TanStack Query за замовчуванням повторює; скільки
разів і з якою паузою — на сторінці «Important Defaults».

**Мутація.** **Мутація** (mutation) — запит, який змінює дані на сервері:
`POST`, `PUT`, `DELETE`. `useMutation`, на відміну від `useQuery`, не
надсилає запит сам: його надсилає виклик `mutate(…)`, наприклад в обробнику
форми. **Інвалідація** (invalidation) — позначка, що дані в кеші застаріли.
Коментарі у `queryTab.js`:

```js
export function useComments(postId) {
  const queryClient = useQueryClient()
  const comments = useQuery({
    queryKey: ['posts', postId, 'comments'],
    queryFn: ({ signal }) =>
      fetchJson(`/api/posts/${postId}/comments`, { signal }),
  })
  const addComment = useMutation({
    mutationFn: (text) =>
      fetchJson(`/api/posts/${postId}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['posts', postId, 'comments'],
      })
    },
  })
  return { comments, addComment }
}
```

`mutationFn` надсилає коментар; `onSuccess` виконується після успішної
відповіді. `useQueryClient()` повертає клієнт з `QueryClientProvider`, а
`invalidateQueries` позначає застарілими всі запити, ключ яких починається з
переданого ключа. Запит, дані якого зараз на сторінці, TanStack Query
запитує знову одразу, тож новий коментар з'являється в списку. Поки мутація
триває, `addComment.isPending` дорівнює `true`, і кнопка «Надіслати»
вимкнена. Ключі коментарів починаються з `['posts', postId]`, тож
`invalidateQueries({ queryKey: ['posts'] })` позначив би застарілими і
список, і публікації, і всі коментарі.

У вкладках fetch і Axios кешу немає, тож `useComments` робить те саме вручну:
`addComment.mutate` тримає `isPending` і помилку у власному стані, а після
успішної відповіді збільшує `version`, і список коментарів завантажується
знову. Сторінка `Comments.jsx` про це не знає: вона викликає
`addComment.mutate(text, { onSuccess })` у кожній вкладці однаково.

**Спробуйте в блозі.** Відкрийте інструменти розробника, вкладку **Network** з
фільтром **Fetch/XHR**.

1. У вкладці fetch відкрийте за адресою `/posts/client-routing`: у Network по
   два запити публікації й коментарів, обидва з відповіддю. Блог, як і
   кінотеатр, рендериться в `<StrictMode>`: у режимі розробки React монтує
   компонент, на мить демонтує й монтує знову (ЛР-11), тож ефект
   виконується двічі, а прапорець `ignore` запиту не скасовує. Те саме у
   вкладці Axios, але в стовпці **Type** — `xhr`. У вкладці TanStack Query
   запит з відповіддю 200 один, а поруч може бути ще один, позначений
   «(canceled)»: коли StrictMode на мить демонтував компонент, TanStack Query
   скасував запит, на який уже ніхто не чекав, бо функція запиту передала
   `signal` у `fetch`. Скасований запит даних не дає. У production-збірці
   StrictMode компонентів не демонтує.
2. На публікації клацніть «Усі публікації», потім «Назад» у браузері. У
   вкладках fetch і Axios — знову «Завантаження…» і новий запит. У вкладці
   TanStack Query публікація з'являється одразу, а в Network — запит у фоні.
   Поки він триває, `isPending` дорівнює `false`, бо дані вже є, а
   `isFetching` — `true`: так TanStack Query розрізняє «даних ще немає» і
   «дані є, але запит триває». Відкрийте панель Devtools: запит
   `["posts","client-routing"]` там позначений як stale. Тимчасово додайте в `useQuery` хука `usePost` у
   `queryTab.js` властивість `staleTime: 60_000` і повторіть: протягом
   хвилини запит позначений як fresh, і повернення на публікацію нового
   запиту не надсилає. Поверніть файл як було.
3. У вкладці TanStack Query на публікації перейдіть на іншу вкладку браузера й
   поверніться: застарілий запит надсилається знову. Саме вкладку, а не
   вікно: TanStack Query 5 стежить за тим, чи видима вкладка (подія
   `visibilitychange`), а перехід до вікна іншої програми часто лишає вкладку
   видимою.
4. На панелі «Навчальний сервер» оберіть «Наступні запити: помилка 500» і в
   кожній вкладці відкрийте за адресою іншу публікацію, наприклад
   `/posts/address`. Вкладки fetch і Axios показують «Помилка 500» одразу.
   Вкладка TanStack Query спершу кілька разів повторює запит: скільки й з
   якою паузою, сказано на сторінці «Important Defaults». Поверніть
   «успішні».
5. На сторінці публікації, наприклад `/posts/client-routing`, під текстом є
   форма «Новий коментар». Додайте через неї коментар у кожній вкладці блогу:
   він з'являється в списку, а в Network після `POST` видно новий запит
   коментарів. У вкладках fetch і Axios цей запит надсилає хук: він збільшує
   `version`. У вкладці TanStack Query його надсилає інвалідація в
   `onSuccess` мутації. Тимчасово приберіть `onSuccess` з `useMutation` у
   `queryTab.js` і додайте коментар у вкладці TanStack Query. Поле
   очищується, бо його очищує інший `onSuccess`, переданий у `mutate` у
   `Comments.jsx`. `POST` успішний, але коментаря в списку немає, доки
   TanStack Query не запитає коментарі знову, наприклад після переходу на
   іншу вкладку браузера. Отже, мутація сама не змінює даних у кеші: їх
   оновлює новий запит, а після інвалідації TanStack Query надсилає його
   одразу. Те саме ви напишете для бронювання в §4.7. Поверніть файл як
   було.

|                                                    | fetch і Axios (`useEffect` і стан компонента)      | TanStack Query                                                                                                                 |
| -------------------------------------------------- | -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Запити під час першого відкриття в режимі розробки | по одному на кожне виконання ефекту, тобто два     | один з відповіддю; ще один скасований, бо функція запиту читає `signal`                                                        |
| Повернення на сторінку                             | новий запит і «Завантаження…»                      | дані з кешу одразу; запит — лише якщо дані застарілі                                                                           |
| Два компоненти потребують тих самих даних          | два запити                                         | один запит на ключ                                                                                                             |
| Відповідь, яка прийшла запізно                     | не потрапляє в стан, бо код її відкидає (`ignore`) | запит скасовано через `signal`; без `signal` відповідь зберігається під своїм ключем і не потрапляє на сторінку з іншим ключем |
| Невдалий запит                                     | що робити, вирішує код хука                        | за замовчуванням повторюється                                                                                                  |
| Дані після мутації                                 | хук сам завантажує їх знову                        | інвалідація позначає їх застарілими                                                                                            |
| Де зберігаються дані                               | у стані компонента, до демонтування                | у `QueryClient`, поки запит активний, і ще `gcTime` після цього                                                                |

**Розбір завершено, коли** ви спробували п'ять пунктів вище й можете сказати,
що робить кожен рядок `fetchTab.js` і `queryTab.js` і чим `axiosTab.js`
відрізняється від `fetchTab.js`.

### 4.4. Завдання 1: API-клієнт на `fetch`

**Довідка:** [Using the Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch),
[`Response.ok`](https://developer.mozilla.org/en-US/docs/Web/API/Response/ok),
[`AbortController`](https://developer.mozilla.org/en-US/docs/Web/API/AbortController),
[Fetching data](https://react.dev/learn/you-might-not-need-an-effect#fetching-data).

У цьому завданні потрібно написати вкладку fetch: API-клієнт на `fetch` —
об'єкт `fetchClient` у `src/shared/api/fetchClient.js` — і хуки на
`useEffect` у `src/shared/api/effectHooks.js`, які надсилають запити через
клієнт вкладки. **API-клієнт** — модуль, через який застосунок надсилає всі
запити до сервера: він знає базову адресу, додає токен і перетворює невдалу
відповідь на помилку з її статусом. У стартовому проєкті клієнта немає:
наївні хуки в `effectHooks.js` викликають `fetch` просто в ефекті. Вони не
скасовують запиту, не відкидають відповіді, яка прийшла запізно, не
помічають, що сервер недоступний, «Спробувати ще» нічого не робить, а
бронювання переходить у «Мої квитки», хоч би що відповів сервер. Тести
завдання — 7 тестів `fetchClient` у `tests/client.test.js` і 9 тестів
вкладки fetch у `tests/effect.test.jsx`. Обидва файли виконують ті самі
тести ще й для вкладки Axios (§4.5), тож щоб бачити лише тести цього
завдання, додайте до команди `-t fetchClient`: Vitest виконає тести, у назві
яких чи в назві їхньої групи є `fetchClient`, а решту пропустить (skipped).
Зараз `npm test -- tests/client -t fetchClient` показує 0 тестів з 7, що
проходять, а `npm test -- tests/effect -t fetchClient` — 3 з 9.

**Контракт клієнта** — правила, які клієнт виконує для коду, що його
викликає: які методи він має, що вони повертають і якими помилками
відхиляють проміс. Тести перевіряють саме ці правила, а коментар у
`fetchClient.js` їх повторює:

- `get(path, { signal })` надсилає `GET` на адресу `'/api' + path`, а
  `post(path, body, { signal })` — `POST` з тілом `body`. Обидва повертають
  проміс, який завершується тілом відповіді, прочитаним з JSON;
- відповідь зі статусом поза 200–299 відхиляє проміс помилкою
  `HttpError(status, message, body)` з `src/shared/api/HttpError.js`:
  `message` — поле `message` тіла відповіді або «Помилка <статус>», якщо
  такого поля немає чи тіло не в JSON. Статус у помилці потрібен, щоб
  вирішити, що робити далі: 404 означає, що даних немає, і повторювати запит
  марно, а після 500 наступна спроба може вдатися (§4.6);
- запит, який не дійшов до сервера, відхиляє проміс помилкою
  `HttpError(0, 'Сервер недоступний')`: як і після 500, наступна спроба
  може вдатися;
- запит, скасований через `signal`, відхиляє проміс тією помилкою
  скасування, яку кинув `fetch` (чи Axios), а не `HttpError`. Скасування —
  не помилка: запит скасовує сам застосунок, коли відповідь уже не потрібна,
  тож сайт його не показує й не повторює;
- якщо користувач увійшов, тобто `getToken()` з
  `src/shared/auth/session.js` повертає токен, запит має заголовок
  `Authorization: Bearer <токен>`; запит гостя такого заголовка не має;
- `post` надсилає `body` як JSON із заголовком
  `Content-Type: application/json`.

Порядок виконання:

1. **`get`.** У `fetchClient.js` напишіть функцію, яка надсилає запит:
   адреса — `'/api' + path`; заголовки — `Accept: application/json` і, якщо
   `getToken()` повертає токен, `Authorization`; `fetch` отримує `signal`.
   Якщо `ok` відповіді — `false`, функція читає тіло з JSON, коли заголовок
   `Content-Type` відповіді містить `application/json`, інакше бере `null`, і
   кидає `HttpError` зі статусом, повідомленням і тілом. Інакше вона повертає
   тіло, прочитане з JSON. Метод `get` в об'єкті `fetchClient` викликає цю
   функцію. `getToken` і `HttpError` імпортуйте. Крок завершено, коли
   проходять 5 тестів `fetchClient` з 7. Тест скасування проходить уже зараз:
   `fetch` сам відхиляє скасований запит власною помилкою `AbortError`.
2. **`post`.** Те саме з `method: 'POST'`, тілом `JSON.stringify(body)` і
   заголовком `Content-Type: application/json`. Найпростіше — одна спільна
   функція для обох методів, наприклад `request(path, { method, body,
signal })`. Крок завершено, коли проходять 6 тестів з 7.
3. **Недоступний сервер і скасування.** `fetch` відхиляє проміс в обох
   випадках: `TypeError`, коли сервер не відповів, і `AbortError`, коли запит
   скасовано. Загорніть виклик `fetch` у `try…catch`: якщо `signal?.aborted`,
   киньте помилку далі як є, а інакше киньте `HttpError(0, 'Сервер
недоступний')`. Тест скасування тепер стежить за першою половиною:
   `catch`, який перетворює кожну помилку на статус 0, його не проходить.
   Крок завершено, коли `npm test -- tests/client -t fetchClient` показує,
   що проходять 7 тестів з 7.
4. **Хук `useRequest`.** У `effectHooks.js` перепишіть `useRequest(path)`, на
   якому побудовано решту хуків. Клієнт хук бере з `useClient()`
   (`client.js`): у вкладці fetch це `fetchClient`. Ефект створює
   `AbortController`, викликає `client.get(path, { signal })`, а функція
   очищення викликає `abort()`: так запит, відповідь на який уже не потрібна,
   скасовано. Відповідь чи помилку ефект записує в стан лише тоді, коли
   `signal.aborted` дорівнює `false`, а записує разом з `path`, як `useJson`
   блогу (§4.3): поки адреса результату не збігається з `path`, хук повертає
   `isPending: true`. Залежності ефекту — `client` і `path`. Крок завершено,
   коли `npm test -- tests/effect -t fetchClient` показує, що проходять 6
   тестів з 9. Без `-t` число тестів файлу, що проходять, не зміниться:
   хуки вкладки Axios тепер теж беруть клієнт з `useClient()`, тобто
   `axiosClient`, якого ще немає (§4.5). Тож 9 тестів вкладки Axios падають,
   серед них і 3, які проходили з наївними хуками.
5. **«Спробувати ще».** `refetch()` має запитувати дані знову. Тримайте в
   стані лічильник спроб, додайте його в залежності ефекту, а `refetch`
   нехай його збільшує. Поки нова відповідь не прийшла, сторінка показує
   попередній результат. Крок завершено, коли проходять 7 тестів з 9.
6. **Бронювання.** У `useBooking` перепишіть `book.mutate(seats, { onSuccess,
onError })`: він надсилає `{ sessionId, seats }` на `/bookings` через
   `client.post`, а `isPending` і помилку тримає у власному стані, як
   `addComment` у `fetchTab.js` блогу. Після відповіді `mutate` викликає
   `onSuccess` чи `onError`, які передала сторінка: `BookingPage` переходить
   у «Мої квитки» чи, після 409, знімає вибір місць. Поки запит триває,
   сторінка вимикає кнопку й показує «Бронюємо…»: так другий клік не надсилає
   другого бронювання. Крок завершено, коли проходять 8 тестів з 9.
7. **Місце зайняли тим часом.** Відповідь 409 означає, що місце забронював
   інший глядач, тож карта залу на сторінці застаріла. Якщо статус помилки
   409, `mutate` ще й викликає `session.refetch()`. Кешу у вкладці fetch
   немає, тож після успішного бронювання нічого оновлювати не треба: «Мої
   квитки» й «Розклад» запитують дані щоразу, коли їх відкривають. Крок
   завершено, коли `npm test -- tests/effect -t fetchClient` показує, що
   проходять 9 тестів з 9.

**Перевірка в браузері.** У вкладці fetch відкрийте «Афішу» за адресою
http://localhost:5173/: у Network один запит `GET /api/movies` з
відповіддю й один «(canceled)». Це запит, який ваш хук скасував, коли
StrictMode на мить демонтував сторінку. Потім на панелі «Навчальний сервер»
унизу сторінки оберіть «Наступні запити: сервер недоступний» і оновіть
сторінку: «Афіша» показує «Сервер недоступний» і «Спробувати ще». Поверніть «успішні» й клацніть «Спробувати
ще»: фільми з'являються.

**Коміт:** `feat: add the fetch tab`.

### 4.5. Завдання 2: API-клієнт на Axios

**Довідка:** [Creating an instance](https://axios.rest/pages/advanced/create-an-instance),
[Interceptors](https://axios.rest/pages/advanced/interceptors),
[Error handling](https://axios.rest/pages/advanced/error-handling),
[Cancellation](https://axios.rest/pages/advanced/cancellation).

У цьому завданні потрібно написати вкладку Axios: API-клієнт на Axios —
об'єкт `axiosClient` у `src/shared/api/axiosClient.js` з тим самим
контрактом, що й `fetchClient` (§4.4). Axios додає те, чого `fetch` не має:
екземпляри з налаштуваннями, перехоплювачі запитів і відповідей, JSON за
замовчуванням і власне правило, яка відповідь є помилкою. Хуки вкладки вже
готові: це ваші хуки з `effectHooks.js`, які у вкладці Axios отримують від
`useClient()` `axiosClient`. Тести завдання — ті самі 7 тестів клієнта й 9
тестів вкладки: `npm test -- tests/client -t axiosClient` і
`npm test -- tests/effect -t axiosClient`.

1. **Екземпляр.** Створіть екземпляр через `axios.create` з
   `baseURL: '/api'`. **Екземпляр** (instance) — об'єкт Axios з власними
   налаштуваннями, які діють на кожен його запит: шлях `/movies` він
   надсилає на `/api/movies`.
2. **Перехоплювач запиту.** **Перехоплювач** (interceptor) — функція, яку
   Axios викликає для кожного запиту перед надсиланням (перехоплювач запиту)
   або для кожної відповіді, перш ніж повернути її коду (перехоплювач
   відповіді). Додайте екземпляру перехоплювач запиту через
   `interceptors.request.use`: він отримує налаштування запиту (`config`),
   додає `Authorization`, якщо `getToken()` повертає токен, і повертає
   `config`.
3. **Перехоплювач відповіді.** `interceptors.response.use` отримує дві
   функції. Перша, для успішної відповіді, повертає `response.data`: тоді
   методи клієнта повертають дані, як `fetchClient`. Друга, для помилки,
   кидає помилку скасування далі як є (`axios.isCancel(error)`), помилку з
   полем `response` перетворює на `HttpError` зі статусом і повідомленням з
   `response.data`, а помилку без `response` — на `HttpError(0, 'Сервер
недоступний')`. Перевіряти статус самим не треба: Axios сам відхиляє
   відповідь зі статусом поза 2xx (налаштування `validateStatus`).
4. **`get` і `post`.** Методи `axiosClient` викликають `get` і `post`
   екземпляра й передають `signal` у налаштуваннях запиту. Об'єкт у тілі
   `post` Axios сам надсилає як JSON із заголовком `Content-Type`. Крок
   завершено, коли `npm test -- tests/client` показує 14 з 14, а
   `npm test -- tests/effect` — 18 з 18.

Обидва клієнти роблять ту саму роботу. Axios дає перехоплювачі й власне
правило помилок, а коштує розміру: його код потрапляє в збірку застосунку,
тоді як `fetch` уже є в браузері. Крім байтів, залежність — це ще й код,
який публікує хтось інший. 31 березня 2026 року з викраденого облікового
запису одного з авторів Axios на npm опублікували версії 1.14.1 і 0.30.4:
вони додавали залежність, чий скрипт `postinstall` встановлював програму
віддаленого доступу. npm прибрав їх приблизно за три години
(GHSA-fw8c-xr5c-95f9). Від такого захищає `package-lock.json` у корені
`react-labs`, але лише тоді, коли версію вже записано в ньому. Перший
`npm install` з новою залежністю встановлює найновішу версію з діапазону
`^1.21.1` у `package.json` і записує її в `package-lock.json`. Наступні
`npm install`, зокрема на іншому комп'ютері чи на Vercel, встановлюють уже
записану версію, а не найновішу.

**Перевірка в браузері.** Відкрийте «Афішу» у вкладці fetch, потім у вкладці
Axios: сторінка та сама, а в стовпці **Type** вкладки Network запити
позначено `fetch` і `xhr`.

**Коміт:** `feat: add the Axios tab`.

### 4.6. Завдання 3: запити з кешуванням (TanStack Query)

**Довідка:** [Important Defaults](https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults),
[Query Keys](https://tanstack.com/query/latest/docs/framework/react/guides/query-keys),
[Query Retries](https://tanstack.com/query/latest/docs/framework/react/guides/query-retries),
[Effective React Query Keys](https://tkdodo.eu/blog/effective-react-query-keys),
[exhaustive-deps](https://tanstack.com/query/latest/docs/eslint/exhaustive-deps).

У цьому завданні потрібно написати хуки вкладки TanStack Query в
`src/shared/api/queryHooks.js`: сторінки цієї вкладки отримують дані через
`useQuery`, а функції запитів надсилають запити через `fetchClient` з §4.4.
Бронювання — у §4.7. Вимоги до вкладки:

- поки дані завантажуються, сторінка показує «Завантаження…»; невідомий фільм
  чи сеанс — «Фільм не знайдено» чи «Сеанс не знайдено»; будь-яка інша
  помилка — повідомлення сервера й кнопку «Спробувати ще», яка завантажує дані
  знову;
- помилку 404 сайт не повторює, а помилку 500 чи недоступний сервер
  повторює, не більше двох разів;
- «Розклад» показує сеанси того дня, який обрали останнім, хоч як швидко
  перемикати дні, а запит дня, який уже не потрібен, скасовано;
- перше відкриття сторінки дає один запит з відповіддю на кожні дані, також у
  режимі розробки;
- сторінка, відкрита вдруге протягом хвилини, показує дані одразу, без запиту:
  «Афіша», день «Розкладу», «Мої квитки»;
- карту залу сайт запитує в сервера щоразу, коли відкривають «Бронювання»;
- після того як один користувач вийшов, а інший увійшов, «Мої квитки»
  показують лише квитки другого.

Тести завдання — `npm test -- tests/queries`, 10 тестів; зараз проходить 0.
Тести рахують лише ті запити, на відповідь яких сторінка чекала: запити,
скасовані через `signal` (пункт 1 «Спробуйте в блозі»), не рахуються.

1. **Налаштування кешу.** У `src/app/queryClient.js` функція
   `createQueryClient()` передає в `new QueryClient` налаштування
   `defaultOptions.queries`, які діють на кожен запит вкладки:
   - `staleTime` — 60 секунд (`60_000` мілісекунд): скільки дані лишаються
     свіжими (§4.3). Фільми, сеанси й квитки змінюються рідко, і хвилина без
     нових запитів їх не псує;
   - `retry` — функція `(failureCount, error) => …`, яка вирішує, чи
     повторити невдалий запит. `failureCount` — скільки повторних спроб уже
     було (0 після першої невдачі). Функція повертає `true` лише для
     `HttpError` зі статусом 0 або 500 і більше і лише для двох перших
     повторних спроб: запит, який щоразу падає з такою помилкою, сайт
     надсилає тричі.

   Тести використовують саме цю функцію: кожен тест створює новий клієнт з
   `createQueryClient()`, лише без паузи між спробами. `gcTime` (§4.3)
   лишається за замовчуванням.

2. **Провайдер.** У `src/app/App.jsx` створіть `queryClient` через
   `createQueryClient()` поза компонентом, як `router`, і загорніть вміст
   `App` у `QueryClientProvider` з цим клієнтом. Додайте всередину
   `<ReactQueryDevtools />`. Клієнт, створений усередині `App`, з'являвся б
   заново на кожному рендері `App`, щоразу з порожнім кешем. Правило ESLint
   `stable-query-client` помічає таку помилку, лише коли в компоненті
   написано `new QueryClient()`; виклику `createQueryClient()` у компоненті
   воно не помічає, тож тут перевірте це самі. Крок завершено, коли в
   правому нижньому куті сайту є кнопка панелі Devtools.
3. **Запити.** Створіть `src/shared/api/queries.js`: по функції на кожен вид
   даних, яка повертає `queryOptions({ queryKey, queryFn })`. `queryOptions`
   з `@tanstack/react-query` повертає той самий об'єкт, і так ключ і функція
   запиту описані разом в одному місці для всіх хуків, яким потрібні ці
   дані. Функція запиту передає свій `signal` у `fetchClient.get`. Ключі — з
   таблиці:

   | Дані                 | Ключ                        | Запит                  |
   | -------------------- | --------------------------- | ---------------------- |
   | фільми               | `['movies']`                | `/movies`              |
   | фільм                | `['movies', movieId]`       | `/movies/:movieId`     |
   | сеанси фільму        | `['sessions', { movieId }]` | `/sessions?movieId=…`  |
   | сеанси дня           | `['sessions', { day }]`     | `/sessions?day=…`      |
   | сеанс із картою залу | `['sessions', sessionId]`   | `/sessions/:sessionId` |
   | квитки користувача   | `['tickets', email]`        | `/tickets`             |

   Ключі йдуть від загального до конкретного, тож кожен ключ даних сеансів
   починається з `'sessions'`: одна інвалідація `['sessions']` у §4.7
   позначить застарілими всі дані сеансів. Запит сеансу з картою залу має
   власний `staleTime: 0`: місця займають інші глядачі, тож карту залу сайт
   запитує щоразу, коли бронювання відкривають.

   Правило ESLint `exhaustive-deps` не пропускає ключ без змінної, яку
   використовує функція запиту: `npm run lint` покаже, якої змінної бракує.
   Один ключ правило перевірити не може. Функція запиту квитків не
   використовує жодної змінної, бо токен додає сам клієнт, тож правило
   пропускає й `['tickets']`. Але відповідь залежить від того, хто ввійшов,
   тому пошта користувача — частина ключа. Без неї останній тест падає, якщо
   «Вийти» не видаляє квитків з кешу; таке видалення — інше рішення, яке тест
   теж пропускає. Крок завершено, коли `npm run lint` проходить без помилок.

4. **Хуки.** У `queryHooks.js` замініть заготовки: `useMovies`, `useMovie`,
   `useMovieSessions`, `useDaySessions` і `useTickets` повертають
   `useQuery(…)` з відповідною функцією з `queries.js`; `useTickets` бере
   пошту з `useUser()`. У `useBooking` поле `session` — `useQuery` сеансу з
   картою залу, а `book` поки лишається заготовкою, до §4.7. Сторінки міняти
   не треба: `useQuery` повертає `data`, `isPending`, `isError`, `error` і
   `refetch`, які вони читають. Крок завершено, коли
   `npm test -- tests/queries` показує 10 з 10, а `npm test -- --run` — 62 з
   66: чотири тести, що лишилися, — у `tests/booking.test.jsx` (§4.7).

**Перевірка в браузері.** У вкладці TanStack Query відкрийте «Афішу», фільм і
«Назад»: «Афіша» з'являється одразу, без нового запиту в Network. На панелі
Devtools видно запити з ключами з таблиці. Потім перемикайте дні в
«Розкладі»: день, якого ще немає в кеші, спершу показує «Завантаження…», бо
для нового ключа даних ще немає, а день, відкритий протягом останньої
хвилини, — одразу. Параметр `placeholderData: keepPreviousData` у `useQuery`
показував би замість «Завантаження…» дані попереднього ключа, поки не
прийдуть нові ([Paginated / Lagged Queries](https://tanstack.com/query/latest/docs/framework/react/guides/paginated-queries)).

**Коміт:** `feat: add the TanStack Query tab`.

### 4.7. Завдання 4: мутація бронювання

**Довідка:** [Invalidations from Mutations](https://tanstack.com/query/latest/docs/framework/react/guides/invalidations-from-mutations),
[Query Invalidation](https://tanstack.com/query/latest/docs/framework/react/guides/query-invalidation).

У цьому завданні потрібно написати бронювання у вкладці TanStack Query:
поле `book` хука `useBooking` у `queryHooks.js` — мутацію TanStack Query
(`useMutation`). «Забронювати» має надсилати один запит на одне бронювання:
поки запит триває, кнопка вимкнена й показує «Бронюємо…». Після бронювання
«Мої квитки» показують нові квитки, а «Розклад» — менше вільних місць, навіть
якщо обидві сторінки вже відкривали раніше і їхні дані ще свіжі в кеші. Якщо
обране місце тим часом зайняв інший глядач, сторінка показує «Місце вже
зайняте», знімає вибір місць і показує карту залу такою, якою її знає сервер.
Тести завдання — `npm test -- tests/booking`, 4 тести; зараз проходить 0.

1. **Мутація.** У `useBooking` створіть мутацію через `useMutation`:
   `mutationFn` отримує обрані місця й надсилає `{ sessionId, seats }` на
   `/bookings` через `fetchClient.post`. Поверніть мутацію як `book`:
   `useMutation` повертає `mutate`, `isPending`, `isError` і `error`, які
   читає сторінка. Перехід у «Мої квитки» й зняття вибору після 409
   `BookingPage` передає сам, у виклику `book.mutate(chosen, { onSuccess,
onError })`. `useMutation` і `useQueryClient` викликайте разом з іншими
   хуками. Крок завершено, коли бронювання в браузері веде в «Мої квитки», а
   проходить 1 тест з 4: кнопка «Бронюємо…».
2. **Після успіху.** Кеш ще пам'ятає старі квитки й старі вільні місця, і вони
   свіжі. В `onSuccess` мутації позначте застарілими запити з ключами, що
   починаються з `['tickets']` і з `['sessions']`. Сторінка переходить у «Мої
   квитки», не чекаючи, доки дані запитають знову: користувач одразу бачить
   сторінку, а квитки завантажуються вже там. Запит, дані якого зараз на
   сторінці, після інвалідації TanStack Query запитує одразу, а запит, якого
   на сторінці немає, — коли його покажуть наступного разу. Крок завершено,
   коли проходять 3 тести з 4.
3. **Місце зайняли тим часом.** Додайте мутації `onError`: якщо статус
   помилки 409, позначте застарілими запити з ключами, що починаються з
   `['sessions']`, як після успіху. Відповідь 409 означає, що місце
   забронював інший глядач, тож застаріли й вільні місця на «Розкладі» та на
   сторінці фільму, а не лише карта залу. На сторінці зараз лише карта залу,
   тож саме її TanStack Query запитує одразу, а решту — коли їх покажуть.
   Крок завершено, коли `npm test -- --run` показує 66 з 66.

**Перевірка в браузері.** На своєму сайті кінотеатру
(http://localhost:5173) на панелі «Запити через» під шапкою оберіть вкладку
«TanStack Query». На панелі «Навчальний сервер» унизу сторінки оберіть «Наступне бронювання: помилка 409: місця вже зайняті». Потім
оберіть два місця й забронюйте: сторінка показує «Місце вже зайняте», а ці
місця на карті — зайнятими.

**Коміт:** `feat: book seats with a mutation`.

### 4.8. Перевірки, GitHub і Vercel

1. Зупиніть сервери й Vitest (`Ctrl+C` і `q`) і виконайте в `lab-14/`:

   ```bash
   npm test -- --run
   npm run lint
   npm run format:check
   npm run build
   ```

   `npm test -- --run` виконує тести один раз: 66 з 66. Не замінюйте її на
   `npx vitest run`, як у ЛР-10–12: та виконує ще й 14 тестів §4.9, які без
   §4.9 не проходять. Решта команд має пройти без помилок, а
   `npm run lint` — ще й без попереджень. Якщо
   `format:check` назве файл, відкрийте його, збережіть ще раз і закомітьте:
   `style: format lab 14 files`.

2. **`vercel.json`.** Він уже є в стартовому проєкті й відрізняється від
   того, який ви написали в ЛР-13, §4.8:

   ```json
   {
     "rewrites": [
       { "source": "/((?!api/).*)", "destination": "/index.html" }
     ]
   }
   ```

   Правило віддає `index.html` за будь-якою адресою, крім тих, що починаються
   з `/api/`. Запити до `/api` перехоплює Service Worker. Якщо він якогось
   запиту не перехопив, Vercel відповідає на нього 404, і клієнт перетворює
   цю відповідь на `HttpError`. З правилом ЛР-13 такий запит отримав би
   `index.html` зі статусом 200, і клієнт спробував би прочитати HTML як JSON.
   Файл не змінюйте.

3. Перевірте історію: у корені `git log --oneline -- lab-14/tests
lab-14/server` має показати лише коміт стартового проєкту. Відправте
   коміти на GitHub: `git push`. Історія комітів роботи:

   1. `chore: add lab 14 starter`;
   2. `feat: add the fetch tab`;
   3. `feat: add the Axios tab`;
   4. `feat: add the TanStack Query tab`;
   5. `feat: book seats with a mutation`.

   Коміт §4.9, якщо ви її виконаєте, буде останнім.

4. На [vercel.com](https://vercel.com) → **Add New → Project** ще раз
   імпортуйте `react-labs`. Перед **Deploy** налаштуйте:

   | Поле             | Значення                         |
   | ---------------- | -------------------------------- |
   | Project Name     | `react-lab-14`                   |
   | Root Directory   | **Edit** → `lab-14`              |
   | Framework Preset | Vite (Vercel розпізнає його сам) |
   | Output Directory | `dist`                           |

   Vercel виконує лише `npm run build`: тести там не запускаються.

5. Після деплою відкрийте на адресі застосунку «Розклад» у вкладках fetch,
   Axios і TanStack Query: сеанси є. Увійдіть, забронюйте місце й відкрийте
   «Мої квитки»: квиток там. Навчальний сервер працює у вашому браузері, тож
   квитки зберігаються в його `localStorage`: інший браузер їх не бачить.

### 4.9. +1 бал: вкладка React Router (loader і action маршрутів)

**Довідка:** [Data Loading](https://reactrouter.com/start/data/data-loading),
[Actions](https://reactrouter.com/start/data/actions),
[Route Object](https://reactrouter.com/start/data/route-object),
[`useFetcher`](https://reactrouter.com/api/hooks/useFetcher),
[`useRevalidator`](https://reactrouter.com/api/hooks/useRevalidator),
[Race Conditions](https://reactrouter.com/explanation/race-conditions).

У цьому завданні потрібно написати четверту вкладку панелі, «React Router».
У ній сторінки не завантажують дані самі. Дані завантажує **loader**
маршруту — функція, яку роутер викликає перед тим, як показати сторінку
маршруту. Сторінка читає результат loader-а через `useLoaderData()`.
Бронювання надсилає **action** маршруту — функція, яку роутер викликає, коли
сторінка надсилає йому дані. Після action роутер сам знову запускає loader-и
відкритої сторінки. loader-и й action є в режимі даних React Router (ЛР-13,
§4), а кінотеатр написано саме в ньому.

Вимоги до вкладки:

- сторінки й повідомлення ті самі, що в інших вкладках: «Фільм не
  знайдено», «Сеанс не знайдено», повідомлення сервера з кнопкою «Спробувати
  ще», яка завантажує дані знову, «Сервер недоступний»;
- сторінка фільму запитує фільм і його сеанси одночасно, а не чекає
  відповіді на перший запит, щоб надіслати другий;
- «Розклад» показує день з адреси сторінки (`?day=`), а запит дня, який уже
  не потрібен, скасовано;
- в інших вкладках loader-и не надсилають запитів, а коли обирають вкладку
  React Router, відкрита сторінка показує дані з loader-а;
- бронювання надсилає action маршруту бронювання: один запит на одне
  бронювання, після нього «Мої квитки» й «Розклад» показують нові дані, а
  після відповіді 409 сторінка показує «Місце вже зайняте», знімає вибір
  місць і показує оновлену карту залу.

Беріться за це завдання, лише коли основну частину (§4.1–4.8) відправлено на
GitHub. Запустіть dev-сервер знову (`npm run dev`), а в другому терміналі —
тести завдання:

```bash
npm run test:loader
```

Тестів 14; зараз проходить 1: в інших вкладках loader-и не надсилають
запитів, бо loader-ів ще немає. `npm test` цих тестів не запускає й далі
показує 66 з 66.

У стартовому проєкті вже є:

- вкладка React Router у панелі. `useApi()` повертає для неї хуки з
  `src/shared/api/loaderHooks.js`; поки це заготовки, як були у вкладці
  TanStack Query до §4.6;
- `inLoaderTab(loader)` у `src/shared/api/loaders.js` — обгортка, з якою
  loader працює лише у вкладці React Router. В інших вкладках сторінки
  завантажують дані самі, і без обгортки кожен перехід надсилав би ті самі
  запити ще й з loader-а. Коли обирають вкладку React Router, панель вкладок
  запускає loader-и відкритої сторінки знову (`ApiTabs.jsx`);
- `settle(promise)` у тому самому файлі. Вона перетворює проміс запиту на
  `{ data }`, якщо запит вдався, або на `{ error }`, якщо ні. Сторінки самі
  показують помилку кожних даних, наприклад помилка сеансів не ховає
  сторінки фільму. Тому loader не кидає помилку запиту, а повертає результат
  кожного запиту;
- поле `book` хука `useBooking`. Воно надсилає обрані місця в action
  маршруту через `useFetcher`, без переходу на іншу сторінку. Як воно
  викликає `onSuccess` і `onError`, описано в коментарі над
  `useBookingAction`.

Кожен loader — це три зміни в трьох файлах:

1. у `loaders.js` — експортована async-функція
   `назваLoader({ params, request })`. Вона надсилає запити сторінки через
   `fetchClient.get(шлях, { signal })`, де `signal` — це `request.signal`,
   загортає кожен запит у `settle(…)` і повертає об'єкт з полем на кожен
   запит;
2. у `routes.js` — властивість маршруту сторінки
   `loader: inLoaderTab(назваLoader)`;
3. у `loaderHooks.js` — хуки сторінки замість заготовок. Кожен хук читає
   своє поле цього об'єкта з `useLoaderData()`.

Таблиця показує ці три зміни для кожної сторінки:

| Крок | Маршрут у `routes.js`               | Функція в `loaders.js`                   | Запити                                                | Поле → хук, що його читає                             |
| ---- | ----------------------------------- | ---------------------------------------- | ----------------------------------------------------- | ----------------------------------------------------- |
| 1    | «Афіша»: `index`                    | `moviesLoader`                           | `/movies`                                             | `movies` → `useMovies`                                |
| 2    | фільм: `movies/:movieId`            | `movieLoader`                            | `/movies/:movieId` і `/sessions?movieId=…`, одночасно | `movie` → `useMovie`, `sessions` → `useMovieSessions` |
| 3    | «Розклад»: `schedule`               | `scheduleLoader`                         | `/sessions?day=…`                                     | `sessions` → `useDaySessions`                         |
| 3    | «Мої квитки»: `tickets` у `account` | `ticketsLoader`                          | `/tickets`                                            | `tickets` → `useTickets`                              |
| 4    | бронювання: `booking/:sessionId`    | `bookingLoader`                          | `/sessions/:sessionId`                                | `session` → поле `session` у `useBooking`             |
| 5    | бронювання: `booking/:sessionId`    | `bookingAction`, підключений як `action` | `POST /bookings`                                      | — (`book` у `useBooking` готовий)                     |

Порядок виконання — рядки таблиці згори вниз:

1. **«Афіша».** Напишіть `moviesLoader` і підключіть його до маршруту
   «Афіші». У `loaderHooks.js` замініть заготовку `useMovies`: хук читає
   поле `movies` з `useLoaderData()` і повертає
   `{ data, isPending, isError, error, refetch }`:
   - `data` і `error` — з результату `settle`;
   - `isPending` — `true`, поки результату немає. Так буває одразу після
     переходу на вкладку React Router: поки була обрана інша вкладка, loader
     повернув `null`, і роутер запускає його знову;
   - `refetch()` викликає `revalidate()` з `useRevalidator()`: роутер знову
     запускає loader-и сторінки.

   Решта хуків вкладки робить те саме з іншими полями, тож напишіть це
   однією функцією, яка отримує назву поля; хуки лише викликають її. Крок
   завершено, коли `npm run test:loader` показує 4 з 14.

2. **Сторінка фільму.** id фільму — `params.movieId`. Надішліть обидва
   запити одразу й дочекайтеся обох через `Promise.all`. Якби loader чекав
   (`await`) відповіді на перший запит, перш ніж надіслати другий, сторінка
   чекала б на обидві відповіді по черзі. Крок завершено, коли проходять 6
   з 14.

3. **«Розклад» і «Мої квитки».** `scheduleLoader` бере параметри адреси із
   запиту роутера: `new URL(request.url).searchParams`. День з них обирає
   функція `chosenDay(searchParams)` з `src/routes/schedule/days.js` — та
   сама, якою день обирає сторінка, тож loader запитує день, який сторінка
   показує. `ticketsLoader` не додає токен і не перевіряє гостя: токен додає
   `fetchClient`, а гостя на сторінку не пускає middleware `requireUser`,
   бо роутер виконує middleware маршруту раніше за loader. Маршрут «Моїх
   квитків» має `lazy`: `loader` додайте поруч із `lazy`, як в інших
   маршрутах. Крок завершено, коли проходять 10 з 14.

   Коли новий перехід перериває попередній, роутер скасовує
   `request.signal` loader-а попереднього переходу. Тест на скасування дня
   проходить, лише якщо loader передав цей `signal` у `fetchClient`.

4. **Карта залу.** Напишіть `bookingLoader` і підключіть його до маршруту
   бронювання, теж поруч із `lazy`. Поле `session` у `useBooking` читає його
   результат. Крок завершено, коли у вкладці React Router сторінка
   бронювання показує карту залу. Бронювання ще не працює.

5. **Бронювання через action.** `bookingAction({ params, request })` бере
   обрані місця з тіла запиту роутера:

   ```js
   const { seats } = await request.json()
   ```

   Далі action надсилає `{ sessionId, seats }` на `/bookings` через
   `fetchClient.post` і повертає результат `settle(…)` цього запиту, без
   об'єкта з полями. Маршрутові бронювання додайте `action: bookingAction`,
   без `inLoaderTab`: action роутер викликає лише тоді, коли сторінка
   надсилає дані, а надсилає їх лише вкладка React Router.

   Карту залу після 409 оновлює сам роутер: він знову запускає loader-и
   сторінки після action, який повернув відповідь без статусу помилки
   (Route Object → `shouldRevalidate`). Тому action не кидає помилку 409 і
   не повертає її зі статусом 409, а повертає результат `settle`. Крок
   завершено, коли `npm run test:loader` показує 14 з 14.

**Перевірка в браузері.** Відкрийте свій сайт кінотеатру,
http://localhost:5173. На панелі «Запити через» під шапкою сайту оберіть
вкладку «React Router». Розгорніть панель «Навчальний сервер» унизу
сторінки й оберіть «Затримка: нерівна (0,5–3 с)». Відкрийте фільм з
«Афіші». Поки loader-и працюють, на екрані лишається «Афіша», а
«Завантаження…» не з'являється: роутер показує нову сторінку, коли її
loader-и завершилися. Поверніться «Назад»: на вкладці Network інструментів
розробника знову є запит фільмів, бо loader-и не мають кешу. Потім на панелі «Навчальний сервер» оберіть «Наступне бронювання:
помилка 409: місця вже зайняті» й забронюйте два місця: сторінка показує
«Місце вже зайняте», а ці місця на карті — зайнятими.

Перед комітом виконайте в `lab-14/` команди з §4.8, крок 1, і
`npm run test:loader -- --run`: 14 з 14. Відправте коміт на GitHub
(`git push`): Vercel збере сайт з нього сам.

**Коміт:** `feat: add the React Router tab`.

## 5. Вимоги до звіту

**Тема листа:**

```
[React] ЛР-14: HTTP-клієнти й TanStack Query
```

У листі вкажіть теку лабораторної на GitHub і адресу застосунку на Vercel:

```
GitHub repository: https://github.com/<user>/react-labs/tree/main/lab-14
Vercel: https://<project>.vercel.app/
```

Звіт повинен містити:

1. знімок екрана `npm test -- --run`: 66 тестів з 66;
2. знімок екрана `npm run lint`, `npm run format:check` і `npm run build` без
   помилок;
3. адресу сайту на Vercel;
4. для кожного завдання (§4.4–§4.7) одне-два речення про те, що зроблено;
5. чи виконано §4.9, і якщо так, знімок екрана `npm run test:loader -- --run`
   (14 тестів з 14) і одне-два речення про те, чим вкладка React Router
   відрізняється від вкладки TanStack Query;
6. чи використовували AI і для чого (інструмент, модель, дата);
7. короткий висновок: що було складним.

## 6. Усний захист

Формат здачі передбачає усну співбесіду за результатами роботи. Питання
нижче — типові питання співбесіди frontend-розробника з тем цієї роботи.
Відповідайте на прикладах власного коду. Викладач може попросити показати
відповідь у коді, тестах чи браузері, змінити запит чи виправити помилку
наживо, без AI. Питання групи «Вкладка React Router» глибше ставлять тим, хто
виконав §4.9.

**Питання для підготовки:**

_HTTP і `fetch`_

- Коли `fetch` відхиляє проміс, а коли завершує його відповіддю з помилкою?
  Чому ваш клієнт кидає помилку, коли `ok` — `false`?
- Що означає статус 0 у вашому клієнті? Чому скасований запит — не
  `HttpError`?
- Що повідомляють серверу заголовки `Content-Type` і `Authorization`? Чому
  токен надсилають у заголовку, а не в адресі запиту?
- Що таке CORS? Чому навчальному серверу він не потрібен, а TVmaze в ЛР-11
  веброзробки був потрібен?

_Axios_

- Що дають екземпляр Axios і `baseURL`? Для чого перехоплювачі запитів і
  відповідей?
- Як Axios вирішує, що відповідь — помилка, і як це змінити? Порівняйте
  `error.response` і `error.request`.
- Порівняйте скасування через `AbortController` і `CancelToken` в Axios.
- Чого коштує Axios як залежність? Що показує історія з версіями 1.14.1 і
  0.30.4, і від чого захищає `package-lock.json`?
- Коли ви обрали б для застосунку Axios, а коли `fetch`?

_Дані в ефекті_

- Що стається на «Розкладі», коли відповіді приходять в іншому порядку, ніж
  запити? Як це виправляє ваш `useRequest`?
- Що виправляє прапорець `ignore` з react.dev, а чого не виправляє? Чим від
  нього відрізняється `AbortController` у вашому хуку?
- Навіщо перевіряти `signal.aborted` у колбеках, якщо функція очищення вже
  викликала `abort()`?
- Чому ваш `useRequest` зберігає адресу разом з результатом, а не скидає стан
  на початку ефекту?
- Чому в режимі розробки `<StrictMode>` дає два запити, а в production-збірці
  — ні? Чому поруч із запитом у Network буває скасований?
- Чому вкладки fetch і Axios показують «Завантаження…» на кожному поверненні
  на сторінку?

_Вкладки_

- Чому сторінки однакові в усіх вкладках, а хуки різні? Що мають повертати
  хуки кожної вкладки?
- Чому сторінку треба змонтувати заново, коли змінюють вкладку?

_TanStack Query_

- Порівняйте серверний стан і стан компонента.
- Для чого ключ запиту і для чого функція запиту? Чому кожна змінна, яку
  використовує функція запиту, має бути в ключі, і що перевіряє правило
  ESLint `exhaustive-deps`?
- Чому правило не помічає `['tickets']` без пошти?
- Що означають fresh, stale й inactive у панелі Devtools? Порівняйте
  `staleTime` і `gcTime`. Коли застарілий запит повторюється сам?
- Що TanStack Query робить з невдалим запитом за замовчуванням? Чому ваше
  правило повторних спроб залежить від статусу?
- Порівняйте `isPending` і `isFetching`.
- Чому `QueryClient` створюють поза компонентом? Чому два компоненти з тим
  самим ключем надсилають один запит?

_Ключі й інвалідація_

- Чому ключі йдуть від загального до конкретного?
- Що позначає застарілим `invalidateQueries` з `['sessions']`? Що стається із
  запитом, якого зараз немає на сторінці?
- Чому карта залу має `staleTime` 0, а «Афіша» — хвилину?
- Як ваші «Мої квитки» не показують квитків одного користувача іншому? Чим
  інше рішення, видалення квитків з кешу на «Вийти», відрізняється на
  спільному комп'ютері?
- Що змінило б `placeholderData: keepPreviousData` на «Розкладі», і чому
  робота його не використовує?

_Мутації_

- Порівняйте мутацію й запит (`useMutation` і `useQuery`).
- Що не дає забронювати місця двічі?
- Порівняйте бронювання у вкладці fetch і у вкладці TanStack Query. Чому у
  вкладці fetch після успішного бронювання нічого не треба інвалідовувати?
- Чому бронювання не чекає, доки дані запитають знову, перш ніж перейти в
  «Мої квитки»?
- Що означає відповідь 409? Чому сторінка знову запитує карту залу, і чому
  інвалідація охоплює весь `['sessions']`, а не лише цей сеанс?
- Що змінило б оптимістичне оновлення (optimistic update)? Відповідайте на
  рівні документації TanStack Query.

_Навчальний сервер і тести_

- Що робить MSW у браузері і що — у Vitest? Чому його запити видно у вкладці
  Network? Чому справжній застосунок вимикає його в production?
- Чому кожен тест отримує новий `QueryClient`, а повторні спроби в тестах
  починаються без паузи?
- Як тест рахує запити? Чому він не рахує скасованих, і як перевіряє, що
  запит скасовано?
- Чому тести клієнта й тести вкладок fetch і Axios виконуються двічі?
- Чому `vercel.json` цієї роботи не віддає `index.html` за адресами `/api/…`?

_Вкладка React Router (§4.9)_

- Як змінюється кінотеатр, коли дані завантажує loader маршруту, а не
  компонент? Коли роутер викликає loader, а коли action, і що отримують
  обидва?
- Чому у вкладці React Router перехід на іншу сторінку не показує
  «Завантаження…», а у вкладці fetch показує? Що бачить користувач, поки
  loader-и працюють, і як показати йому, що сторінка завантажується
  (`useNavigation`)?
- Що таке «водоспад» запитів (request waterfall)? Чому `movieLoader`
  використовує `Promise.all`, і як виглядав би водоспад, якби сеанси
  завантажував компонент, що з'являється лише після фільму?
- Порівняйте вкладки React Router і TanStack Query: де зберігаються дані,
  коли сайт запитує їх знову, що робить `revalidate()` і що —
  `invalidateQueries`?
- Чому `bookingAction` повертає помилку 409, а не кидає її? Що сталося б з
  картою залу, якби action повернув цю помилку зі статусом 409?
- Хто скасовує запит дня, який уже не потрібен, у вкладці React Router, і що
  для цього робить ваш loader?
- Навіщо `inLoaderTab`? Які тести інших вкладок впали б без неї і чому?
- Як поєднати loader-и з кешем TanStack Query? Відповідайте на рівні статті
  TkDodo «React Query meets React Router».

## 7. Критерії готовності

Основна частина (§4.1–4.8) оцінюється в 1 бал після захисту (§6). §4.9 — ще
1 бал, теж після захисту. Це додатковий бал понад 65 балів за поточну роботу.

**1 бал: §4.1–4.8**

| Критерій   | Мінімальна вимога                                                                                                                   |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Тести      | у теці `lab-14` `npm test -- --run` проходить: 66 з 66; файли в `tests/` і `server/` не змінено в жодному коміті                    |
| Якість     | `npm run lint` без помилок і попереджень; `format:check` і `build` — без помилок                                                    |
| Клієнти    | `fetchClient` і `axiosClient` проходять ті самі тести                                                                               |
| Вкладки    | fetch і Axios отримують дані через хуки на `useEffect` з клієнтом вкладки; TanStack Query — через `useQuery`, бронювання — мутацією |
| GitHub     | коміт стартового проєкту й по одному на §4.4–§4.7                                                                                   |
| На занятті | коміти відправлено на занятті (час `git push` видно в **Activity** репозиторію); незавершене — вдома                                |
| Vercel     | проєкт з Root Directory `lab-14`; на сайті є дані, а бронювання з'являється в «Моїх квитках»                                        |
| AI         | §4.2 дотримано; у звіті вказано, чи використовувався AI і як                                                                        |
| Звіт       | усі пункти §5                                                                                                                       |

**+1 бал: §4.9**

| Критерій | Мінімальна вимога                                                                                                                       |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Тести    | `npm run test:loader -- --run` проходить: 14 з 14; `npm test -- --run` — і далі 66 з 66; файли в `tests/` не змінено                    |
| Якість   | `npm run lint` без помилок і попереджень; `format:check` і `build` — без помилок                                                        |
| Вкладка  | дані завантажують loader-и маршрутів (`inLoaderTab` у `routes.js`), хуки читають їх через `useLoaderData`; бронювання — action маршруту |
| GitHub   | коміт §4.9 — після комітів основної частини                                                                                             |
| Vercel   | у вкладці React Router на сайті є дані, а бронювання з'являється в «Моїх квитках»                                                       |
