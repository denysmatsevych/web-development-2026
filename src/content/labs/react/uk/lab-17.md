---
number: 17
title: "Тестування React-компонентів (Vitest, React Testing Library, axe) та інтеграція TypeScript"
summary: "Ви пишете власні тести для невеликого застосунку «Бібліотека»: юніт-тести функції й компонента, тест форми, інтеграційний тест усього застосунку з мок-сервером і перевірки доступності axe. Чи помічають тести помилки, перевіряють вісім зламаних версій застосунку. Потім переводите застосунок на TypeScript так, щоб ці тести й далі проходили: строгий режим, типи пропсів і стану, тип відповіді API зі схеми Zod. Деплой на Vercel. +1 бал: CI/CD у GitHub Actions — перевірки для push у `main` і для pull request, а деплой на Vercel лише після них."
discipline: "«Розробка вебзастосунків на React»"
level: "3 курс, спеціальність «Комп'ютерні науки»"
format: "Індивідуально"
duration: "2 академічні години (самостійна робота — 2 години)"
updated: 2026-12-07
handout: /uk/react/labs/lab-17.pdf
---

> **Примітка щодо актуальності.** Документ підготовлено станом на 7 грудня
> 2026 року: React 19, Vite 8, Vitest 5, React Testing Library 16, axe-core
> 4.14, TypeScript 6.0, typescript-eslint 8, Zod 4, Mock Service Worker 3. У
> разі відмінностей орієнтуйтеся на документацію за посиланнями в §2.

## 1. Мета роботи

Навчитися писати тести для React-застосунку й переводити застосунок з
JavaScript на TypeScript так, щоб ці тести перевіряли, що поведінка
застосунку не змінилася:

- писати юніт-тести для функції без React і для компонента;
- шукати елементи так, як їх бачить користувач: за роллю, підписом або
  текстом;
- виконувати дії користувача (натискання, введення тексту) через
  `user-event` і перевіряти через `vi.fn()`, як компонент викликає
  функції-пропси;
- писати інтеграційний тест усього застосунку, у якому на запити
  відповідає мок-сервер, і перевіряти в ньому й випадок, коли сервер
  повертає помилку;
- перевіряти доступність відрендереного компонента бібліотекою axe і знати,
  яких правил axe у тестах не перевіряє;
- перевіряти власні тести: чи помічають вони навмисні помилки в коді;
- налаштовувати TypeScript у проєкті Vite у строгому режимі й типізувати
  пропси, стан, події та відповідь API;
- за додатковий бал — налаштувати CI/CD у GitHub Actions: перевірки для
  push у `main` і для pull request і деплой на Vercel лише після успішних
  перевірок (§4.7).

**Очікуваний результат:** у теці `lab-17/` репозиторію `react-labs` є
застосунок «Бібліотека» на TypeScript і чотири файли ваших тестів. Команди
`npm test -- --run`, `npm run test:given -- --run`, `npm run test:types`,
`npm run typecheck` і `npm run lint` проходять без помилок, а
`npm run check:tests` показує «Спіймано 8 з 8». Застосунок опубліковано на
Vercel. За додатковий бал (§4.7) застосунок на Vercel розгортає GitHub
Actions, і лише після того, як пройшли перевірки.

![Застосунок «Бібліотека» шириною 1280 пікселів. У білій шапці — «Бібліотека» і «Обране: 2». Ліворуч розділ «Каталог»: поле «Пошук за назвою або автором», список «Жанр» з обраним «Усі жанри» і картки книжок у три колонки, наприклад «Тіні забутих предків, Михайло Коцюбинський, 1911, Роман» з кнопкою «☆ В обране»; на картках «Місто» і «Чарівник Земномор'я» кнопки натиснуті: «★ В обране» на блакитному тлі. Праворуч розділ «Запропонувати книжку»: форма з полями «Назва», «Автор» і «Ваш email», обведеними червоним, під ними помилки «Вкажіть назву книжки», «Вкажіть автора» і «Вкажіть email», і кнопка «Запропонувати».](/uk/react/labs/lab-17/result.webp)

## 2. Корисні посилання

Усі сторінки нижче англійською. Перед заняттям прочитайте «Guiding
Principles» (посилання 1) і «About Queries» (посилання 2); решту — тоді,
коли на них посилається завдання.

1. Testing Library: [Guiding Principles](https://testing-library.com/docs/guiding-principles) —
   чим більше тест схожий на те, як застосунком користуються, тим більше
   впевненості він дає (§4.4, §6).
2. Testing Library: [About Queries](https://testing-library.com/docs/queries/about),
   розділи «Types of Queries» і «Priority» — різниця між `getBy`, `queryBy`
   і `findBy` і порядок, у якому обирати методи пошуку: роль, підпис, текст
   (§4.3, §4.4).
3. Testing Library: [`ByRole`](https://testing-library.com/docs/queries/byrole) —
   параметри `name`, `level`, `pressed` (§4.4).
4. Testing Library: [user-event: Introduction](https://testing-library.com/docs/user-event/intro) —
   чому `userEvent.setup()` викликають перед `render` і чому дії
   користувача виконують через `user-event`, а не `fireEvent` (§4.3, §4.4).
5. Testing Library: [jest-dom](https://github.com/testing-library/jest-dom) —
   методи перевірки `toBeInTheDocument`, `toBeInvalid`,
   `toHaveAccessibleDescription`, `toHaveTextContent` (§4.3, §4.4).
6. Kent C. Dodds: [Common mistakes with React Testing Library](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)
   (2020, оновлено 2024) — чому елементи шукають через `screen`, чому
   `findBy` краще, ніж `waitFor` з `getBy`, і чому `queryBy` використовують
   лише для перевірки, що елемента немає (§4.4).
7. Kent C. Dodds: [The Testing Trophy and Testing Classifications](https://kentcdodds.com/blog/the-testing-trophy-and-testing-classifications)
   (2021) — види тестів (юніт-, інтеграційні, end-to-end) і чому найбільше
   зусиль ідуть на інтеграційні тести (§4.4, §6).
8. Vitest: [Mocking → Functions](https://vitest.dev/guide/mocking/functions)
   і [`vi.fn`](https://vitest.dev/api/vi#vi-fn) — мок-функція замість
   пропса-функції (§4.3, §4.4).
9. Mock Service Worker: [Network behavior overrides](https://mswjs.io/docs/best-practices/network-behavior-overrides) —
   `server.use()`: як замінити відповідь сервера в одному тесті (§4.4).
10. Deque: [axe-core API](https://github.com/dequelabs/axe-core/blob/develop/doc/API.md)
    і [Rule Descriptions](https://github.com/dequelabs/axe-core/blob/develop/doc/rule-descriptions.md) —
    що повертає `axe.run` і які правила перевіряє axe (§4.3, §4.4).
11. W3C: [ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/),
    шаблон [Button](https://www.w3.org/WAI/ARIA/apg/patterns/button/) —
    кнопка-перемикач з `aria-pressed` (§4.4).
12. react.dev: [Using TypeScript](https://react.dev/learn/typescript) —
    типи пропсів, `useState`, подій і `children` (§4.5).
13. TypeScript Handbook: [Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
    і [Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html),
    розділ «Discriminated unions» — псевдоніми типів, об'єднання літералів,
    звуження типу перевіркою поля (§4.5).
14. [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/docs/basic/getting-started/basic_type_example) —
    типи пропсів, подій і форм (§4.5).
15. TypeScript: [TSConfig Reference](https://www.typescriptlang.org/tsconfig/) —
    опис кожного параметра `tsconfig.json` (§4.5).
16. Vite: [Features → TypeScript](https://vite.dev/guide/features#typescript) —
    Vite лише перетворює `.ts` на JavaScript і типів не перевіряє, тому
    збірка спершу запускає `tsc -b` (§4.5).
17. typescript-eslint: [Getting Started](https://typescript-eslint.io/getting-started/)
    і правила [`no-explicit-any`](https://typescript-eslint.io/rules/no-explicit-any/),
    [`consistent-type-assertions`](https://typescript-eslint.io/rules/consistent-type-assertions/),
    [`no-non-null-assertion`](https://typescript-eslint.io/rules/no-non-null-assertion/),
    [`ban-ts-comment`](https://typescript-eslint.io/rules/ban-ts-comment/) —
    як ESLint перевіряє файли `.ts` і `.tsx`, і правила, якими в цій роботі
    заборонено `any`, `as`, `!` і коментарі `@ts-…` (§4.5).
18. Zod: [Basic usage](https://zod.dev/basics), розділ «Inferring types» —
    тип даних, отриманий зі схеми через `z.infer` (§4.5).
19. Vitest: [Testing Types](https://vitest.dev/guide/testing-types) — тести
    типів `expectTypeOf`, які перевіряє `npm run test:types` (§4.5).
20. GitHub Docs: [Quickstart for GitHub Actions](https://docs.github.com/en/actions/get-started/quickstart),
    [Workflow syntax](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax)
    (розділи `on.<push|pull_request>.paths`, `jobs.<job_id>.needs`,
    `jobs.<job_id>.if`) і [Using secrets in GitHub Actions](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets) —
    workflow, його jobs і секрети (§4.7).
21. Vercel: [How can I use GitHub Actions with Vercel?](https://vercel.com/kb/guide/how-can-i-use-github-actions-with-vercel)
    (оновлено 07.12.2026) і [Git configuration](https://vercel.com/docs/project-configuration/git-configuration),
    розділ `git.deploymentEnabled` — деплой з GitHub Actions через Vercel CLI
    і, у розділі FAQ, секрети для кількох проєктів в одному репозиторії
    (§4.7).

Джерела з переліку допоміжної літератури програми курсу: документація
Vitest і React Testing Library (Допоміжна 6, посилання 2–5 і 8), ARIA
Authoring Practices Guide (Допоміжна 7, посилання 11) і axe-core
(Допоміжна 12, посилання 10).

## 3. Завдання лабораторної роботи

1. Додати в репозиторій `react-labs` теку `lab-17/` зі стартового проєкту,
   запустити застосунок і тести (§4.1).
2. Ознайомитися з правилами роботи (§4.2).
3. Розібрати тести прикладу `StarRating` (§4.3).
4. Завдання 1: тести для бібліотеки (§4.4).
5. Завдання 2: TypeScript у застосунку (§4.5).
6. Перевірки, GitHub і Vercel (§4.6).
7. **+1 бал:** CI/CD у GitHub Actions (§4.7).
8. Звіт (§5).

**Основна частина (§4.1–4.6) оцінюється в 1 бал. Усі її завдання
виконують на занятті.** §4.3 — розбір готових тестів: він не оцінюється і
не має коміту. Якщо завдання не вдалося завершити на занятті, наприкінці
заняття відправте на GitHub готові коміти, а решту виконайте вдома.

Додаткове завдання §4.7 дає ще 1 бал. Беріться за нього лише тоді, коли
коміти §4.1–4.6 відправлено на GitHub. Його можна почати на занятті й
завершити вдома, до захисту. Звіт (§5) можна надіслати після заняття.

**AI.** AI може пояснювати, але не писати тести, типи і YAML. Докладні
правила — у §4.2.

## 4. Хід виконання роботи

Стартовий проєкт — застосунок «Бібліотека» на JavaScript. Застосунок
завантажує з сервера каталог з дванадцяти книжок. Над каталогом є поле
пошуку за назвою або автором і список для вибору жанру. На кожній картці
книжки є кнопка «В обране», а в шапці показано, скільки книжок в обраному.
Праворуч розташована форма «Запропонувати книжку»: вона перевіряє, чи
заповнено поля, і надсилає пропозицію на сервер.

Терміни роботи:

- **Тест** — код, який запускає частину застосунку і перевіряє, що вона
  поводиться, як очікується. Тест **проходить** (зелений), коли всі його
  перевірки виконуються, і **провалюється** (червоний), коли хоча б одна
  перевірка не виконується.
- **Юніт-тест** — тест однієї частини застосунку окремо від решти: функції
  або компонента, якому тест сам передає пропси.
- **Інтеграційний тест** — тест кількох частин застосунку разом. У цій
  роботі це тест усього застосунку `<App />`, який надсилає запити до
  сервера.
- **Мок-сервер** — навчальний сервер, який відповідає на запити замість
  справжнього. У цій роботі це бібліотека Mock Service Worker (MSW).
  Обробники запитів з `server/handlers.ts` однакові для браузера і для
  тестів: вони відповідають на запити `fetch` до `/api`.
- **Зламана версія** — копія одного файлу застосунку з однією навмисною
  помилкою. Якщо на зламаній версії хоча б один тест провалюється, тести
  помітили помилку: кажуть, що вони «спіймали» зламану версію. Якщо всі
  тести проходять, таку саму помилку в справжньому коді ваші тести теж не
  помітили б.

Запити, на які відповідає навчальний сервер:

| Запит                                                      | Відповідь                                                     |
| ---------------------------------------------------------- | ------------------------------------------------------------- |
| `GET /api/books`                                           | масив книжок `{ id, title, author, year, genre }`             |
| `POST /api/suggestions` з тілом `{ title, author, email }` | статус 201 і `{ id }`; статус 400 і `{ message }`, якщо якесь поле порожнє |

Жанр книжки — один із чотирьох рядків: `novel` (роман), `fantasy`
(фентезі), `history` (історія), `science` (наука).

### 4.1. Стартовий проєкт

У цьому розділі потрібно додати стартовий проєкт у репозиторій
`react-labs`, запустити застосунок і тести та зробити перший коміт.

Порядок виконання:

1. Відкрийте в редакторі теку `react-labs`, виконайте `git status` і
   перевірте, що незакомічених змін немає. Якщо працюєте на іншому
   комп'ютері, спершу клонуйте `react-labs` з GitHub.
2. Завантажте [lab-17.zip](/uk/react/starters/lab-17.zip) і розпакуйте його
   в провіднику (Windows: **Extract All**, macOS: подвійний клік). Провідник
   сам створить теку з назвою архіву — `lab-17`. Перемістіть її в корінь
   `react-labs`, поруч із теками попередніх робіт.

   У самому архіві файли лежать без теки. Тому не розпаковуйте його
   командою в терміналі в корені `react-labs`: файли потрапили б просто в
   корінь і замінили б кореневі `package.json` і `.gitignore`.

3. У корені репозиторію виконайте `git status -u`: усі нові файли мають бути
   в `lab-17/`, а наявні файли не мають змінитися.
4. Встановіть залежності в корені й запустіть dev-сервер:

   ```bash
   npm install
   cd lab-17
   npm run dev
   ```

   `npm install` додасть нові пакети, зокрема `axe-core` і `zod`.

   Відкрийте http://localhost:5173. На сторінці мають бути каталог з
   дванадцяти книжок і форма праворуч. Під час першого відкриття сторінка
   може один раз перезавантажитися: браузер реєструє навчальний сервер, і
   після цього сервер відповідає на запити сторінки. Це очікувано.

   Перевірте, як працюють пошук, вибір жанру і кнопка «В обране», і
   надішліть порожню форму: під полями мають з'явитися помилки. Dev-сервер
   не зупиняйте до §4.6.

5. **Тести.** Відкрийте другий термінал, перейдіть у `lab-17/` і запустіть:

   ```bash
   npm test
   ```

   Проходять 5 тестів з 5: це тести прикладу з §4.3. Ваших тестів ще немає.

   Vitest працює в режимі спостереження: після кожного збереження файлу він
   запускає тести знову. Щоб зупинити Vitest, натисніть `q`.

   Перші два термінали зайняті dev-сервером і Vitest, тому команди git
   виконуйте в третьому терміналі, у корені репозиторію.

6. Виконайте `npm run lint` у теці `lab-17/`: команда має пройти без
   помилок.
7. Ознайомтеся з файлами проєкту:

   | Файл                    | Що в ньому                                                                                                                                       |
   | ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
   | `src/main.jsx`          | запускає навчальний сервер, потім рендерить `<App />`                                                                                            |
   | `src/App.jsx`           | зберігає пошук, жанр і обрані книжки; показує шапку, каталог і форму                                                                             |
   | `src/api/books.js`      | `fetchBooks(signal)` і `sendSuggestion(suggestion)`: запити до сервера                                                                           |
   | `src/hooks/useBooks.js` | хук `useBooks`: стан запиту каталогу (`loading`, `error` або `success`) і функція `reload()`, яка надсилає запит ще раз                           |
   | `src/filterBooks.js`    | `filterBooks(books, query, genre)`: повертає книжки, що відповідають пошуку і жанру                                                              |
   | `src/genres.js`         | назви жанрів українською                                                                                                                         |
   | `src/components/`       | `BookFilters` (пошук і жанр), `BookList` (список карток), `BookCard` (картка книжки), `SuggestionForm` (форма пропозиції)                        |
   | `server/`               | навчальний сервер: обробники запитів і книжки                                                                                                    |
   | `example/StarRating.jsx` | компонент прикладу з §4.3                                                                                                                       |
   | `tests/`                | підготовка тестів (`setup.ts`, `server.ts`), перевірка axe (`axe.ts`), тести прикладу (`example/`) і готові тести до Завдання 2 (`api.test.ts`, `types.test-d.tsx`) |
   | `checks/`               | вісім зламаних версій і скрипт `npm run check:tests`                                                                                             |
   | `vite.config.ts`        | налаштування Vite і Vitest                                                                                                                       |
   | `tsconfig.test.json`    | налаштування TypeScript для готових тестів типів (Завдання 2)                                                                                    |
   | `jsconfig.json`         | шлях `@/…` для редактора; у Завданні 2 його замінить `tsconfig.app.json`                                                                         |

   Файли навчального сервера, файли підготовки тестів і `vite.config.ts`
   уже написано на TypeScript. Це готові файли, і в Завданні 2 переводити
   їх не потрібно. Vite і Vitest видаляють з файлів `.ts` типи і
   виконують решту коду як JavaScript, не перевіряючи типів. Тому ці файли
   працюють і без пакета `typescript`.

8. Зробіть коміт у корені репозиторію. Саме в корені, бо `npm install`
   змінив кореневий `package-lock.json`, і він теж має потрапити в коміт:

   ```bash
   git add .
   git commit -m "chore: add lab 17 starter"
   ```

Далі в тексті шляхи до файлів (наприклад, `src/App.jsx`) вказано відносно
теки `lab-17/`.

**Файли в `tests/`, `server/` і `checks/`, а також `vite.config.ts` і
`tsconfig.test.json` не змінюйте в жодному коміті.** У `src/` не змінюйте
назв файлів, іменованих експортів (`export function BookCard`) і назв
пропсів, зокрема в Завданні 2: від них залежать зламані версії й готові
тести. У Завданні 2 змінюється лише розширення файлів (`.jsx` → `.tsx`).

### 4.2. Правила роботи

**AI пояснює, але не пише тестів, типів і YAML.**

Можна просити AI пояснити:

- поняття: метод пошуку `getByRole`, `vi.fn`, об'єднання типів, job у
  GitHub Actions;
- повідомлення тесту, який провалився;
- помилку TypeScript;
- журнал запуску GitHub Actions.

Не можна просити AI написати тест, тип, виправлення помилки чи workflow: ні
повністю, ні частинами у вигляді «підказки» з готовим кодом. AI-агента в
редакторі використовуйте лише в режимі, у якому він не змінює файлів (ask
або plan). Автодоповнення коду від AI (inline suggestions) вимкніть на час
роботи: головне в цій роботі — самостійно вирішити, що перевіряти в тестах
і які типи дати.

**Правила для тестів:**

- шукайте елементи за роллю, підписом або текстом (`getByRole`,
  `getByLabelText`, `getByText`), а не за класом чи `data-testid`;
- дії користувача виконуйте через `user-event`, а не `fireEvent`;
- не використовуйте знімки розмітки (snapshot);
- не підміняйте `fetch` чи `useBooks`: інтеграційний тест працює з
  навчальним сервером;
- один тест (`it`) перевіряє одну поведінку;
- назву тесту пишіть українською: вона описує поведінку так, як її бачить
  користувач, наприклад «передає в onChange оцінку, яку обрали мишею».

**Правила для TypeScript у `src/`.** Їх перевіряє ESLint після кроку 3
Завдання 2, і вони діють також для тестів у `src/`. Не використовуйте:

- тип `any`;
- приведення типу `as` (дозволено лише `as const`);
- оператор `!` після виразу;
- коментарі `@ts-ignore` і `@ts-expect-error`.

Вимкнути ці правила коментарем `eslint-disable` у `src/` не можна.

### 4.3. Розбір: тести для `StarRating`

У цьому розділі потрібно розібрати готові тести, перш ніж писати власні.
Вони перевіряють компонент `example/StarRating.jsx` — оцінку книжки від 1 до
5. Компонент показує групу з п'яти перемикачів (radio) під спільним
підписом:

```jsx
<fieldset className="star-rating">
  <legend>{label}</legend>
  {STARS.map((stars) => (
    <label key={stars}>
      <input
        type="radio"
        name={name}
        value={stars}
        checked={value === stars}
        onChange={() => onChange(stars)}
      />
      {stars} з 5
    </label>
  ))}
</fieldset>
```

Пропси компонента:

- `label` — підпис групи;
- `value` — обрана оцінка або `null`, якщо оцінку ще не обрано;
- `onChange` — функція, яку компонент викликає з новою оцінкою, коли
  користувач обирає перемикач.

Тести лежать у файлі `tests/example/StarRating.test.jsx`:

```jsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { StarRating } from '../../example/StarRating'
import { expectNoAxeViolations } from '../axe'

describe('StarRating', () => {
  it('показує підпис і п’ять варіантів оцінки', () => {
    render(
      <StarRating label="Оцінка книжки" value={null} onChange={vi.fn()} />,
    )

    const group = screen.getByRole('group', { name: 'Оцінка книжки' })
    expect(group).toBeInTheDocument()
    expect(screen.getAllByRole('radio')).toHaveLength(5)
    expect(
      screen.getByRole('radio', { name: '1 з 5' }),
    ).toBeInTheDocument()
  })

  it('позначає оцінку, передану у value', () => {
    render(
      <StarRating label="Оцінка книжки" value={4} onChange={vi.fn()} />,
    )

    expect(screen.getByRole('radio', { name: '4 з 5' })).toBeChecked()
    expect(screen.getByRole('radio', { name: '3 з 5' })).not.toBeChecked()
  })

  it('передає в onChange оцінку, яку обрали мишею', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(
      <StarRating
        label="Оцінка книжки"
        value={null}
        onChange={onChange}
      />,
    )

    await user.click(screen.getByRole('radio', { name: '3 з 5' }))

    expect(onChange).toHaveBeenCalledTimes(1)
    expect(onChange).toHaveBeenCalledWith(3)
  })

  it('обирає наступну оцінку стрілкою праворуч', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(
      <StarRating label="Оцінка книжки" value={2} onChange={onChange} />,
    )

    await user.tab()
    expect(screen.getByRole('radio', { name: '2 з 5' })).toHaveFocus()
    await user.keyboard('{ArrowRight}')

    expect(onChange).toHaveBeenCalledWith(3)
  })

  it('не має порушень доступності', async () => {
    const { container } = render(
      <StarRating label="Оцінка книжки" value={2} onChange={vi.fn()} />,
    )

    await expectNoAxeViolations(container)
  })
})
```

Пояснення до тестів:

- **`describe` і `it`** (з `vitest`). `describe` об'єднує тести одного
  компонента в групу, `it` — це один тест. У назві тесту описують
  поведінку, яку він перевіряє. Тест складається з трьох частин, розділених
  порожнім рядком: підготовка (`render`), дія користувача (`user.click`) і
  перевірка результату (`expect`). У перших двох тестах дії немає: вони
  перевіряють, що компонент показує одразу після `render`.
- **`render`** (з `@testing-library/react`) рендерить компонент у jsdom.
  jsdom — бібліотека, яка відтворює DOM браузера в Node.js, тому тести
  працюють без справжнього браузера. Після кожного тесту `tests/setup.ts`
  видаляє відрендерені елементи, і наступний тест починається з порожньої
  сторінки.
- **`screen.getByRole(роль, { name })`** шукає елемент за роллю і доступною
  назвою. Роль — це тип елемента: кнопка, перемикач, заголовок, група.
  Доступна назва — текст, яким програма зчитування з екрана (screen reader)
  називає елемент. У `StarRating` елемент `<fieldset>` має роль `group`, а
  його доступна назва — текст `<legend>`. Елемент `<input type="radio">` має
  роль `radio`, а його доступна назва — текст його `<label>`.

  Якщо такого елемента немає, `getBy…` кидає помилку і тест провалюється. У
  повідомленні про помилку перелічено ролі й назви всіх елементів на
  сторінці: з нього видно, як знайти потрібний елемент. Якщо знайдено кілька
  елементів, `getBy…` теж кидає помилку. Щоб отримати всі знайдені елементи
  масивом, використовують `getAllBy…`.

- **Три види методів пошуку** (у документації — queries):
  - `getBy…` — елемент уже має бути на сторінці, інакше тест провалюється;
  - `queryBy…` — повертає `null`, якщо елемента немає. Його використовують
    лише для перевірки, що елемента немає:
    `expect(screen.queryByRole(…)).not.toBeInTheDocument()`;
  - `findBy…` — повертає проміс і чекає на елемент до 1 секунди. Його
    використовують для елементів, які з'являються не одразу, наприклад
    після відповіді сервера: `await screen.findByRole(…)`.
- **`userEvent.setup()`** (з `@testing-library/user-event`) створює об'єкт
  `user`, через який тест виконує дії користувача: `click`, `type`, `tab`,
  `keyboard`, `selectOptions`. Об'єкт створюють на початку тесту, перед
  `render`. Кожна дія повертає проміс, тому перед нею пишуть `await`, а
  функцію тесту оголошують як `async`.

  Коли користувач клікає мишею, браузер створює кілька подій поспіль:
  наведення курсора, натискання кнопки миші, фокус, відпускання кнопки,
  `click`. `user-event` створює всі ці події в тому самому порядку, а
  `fireEvent` — лише одну. Тому тест з `user-event` точніше відтворює дії
  користувача.

- **`vi.fn()`** створює мок-функцію (mock function). Мок-функція нічого не
  виконує, але запам'ятовує кожен свій виклик і аргументи цього виклику. У
  тесті її передають у компонент замість пропса-функції, а потім
  перевіряють, як компонент її викликав:
  - `toHaveBeenCalledWith(3)` — функцію викликано з аргументом `3`;
  - `toHaveBeenCalledTimes(1)` — функцію викликано один раз;
  - `not.toHaveBeenCalled()` — функцію не викликано жодного разу.
- **Методи перевірки** `toBeInTheDocument`, `toBeChecked`, `toHaveFocus` та
  інші додає бібліотека jest-dom, підключена в `tests/setup.ts`. Повний
  перелік методів — у посиланні 5 з §2.
- **`expectNoAxeViolations(container)`** — готова функція з `tests/axe.ts`.
  Вона перевіряє відрендерені елементи бібліотекою **axe-core**. axe-core
  перевіряє правила доступності WCAG: чи мають поля підписи, чи правильні
  ролі, чи правильно вкладені списки, чи мають кнопки назви тощо. Якщо
  axe-core знаходить порушення, тест провалюється, а в повідомленні вказано
  правило і HTML елемента з порушенням. `container` — елемент, у який
  `render` відрендерив компонент; його повертає `render`.

  jsdom не обчислює розміри, положення і кольори елементів. Тому правила,
  яким ці дані потрібні (контраст тексту, розмір кнопки), axe-core у тестах
  не перевіряє: їх перевіряють у браузері.

Порядок виконання:

1. Зупиніть Vitest клавішею `q` і запустіть лише тести прикладу:

   ```bash
   npm test -- tests/example
   ```

2. У `example/StarRating.jsx` замініть `onChange(stars)` на
   `onChange(stars + 1)` і збережіть файл.
3. Подивіться, які тести провалилися, і прочитайте їхні повідомлення: що
   тест очікував отримати і що отримав.
4. Поверніть `onChange(stars)` і перевірте, що знову проходять 5 тестів з 5.
5. Зупиніть Vitest (`q`) і знову запустіть `npm test`, без шляху: у
   Завданні 1 Vitest має запускати і ваші тести з `src/`.

### 4.4. Завдання 1: тести для бібліотеки

**Довідка:** [About Queries](https://testing-library.com/docs/queries/about),
[`ByRole`](https://testing-library.com/docs/queries/byrole),
[user-event](https://testing-library.com/docs/user-event/intro),
[jest-dom](https://github.com/testing-library/jest-dom),
[Network behavior overrides](https://mswjs.io/docs/best-practices/network-behavior-overrides).

У цьому завданні потрібно написати тести для чотирьох частин застосунку:
функції `filterBooks`, компонентів `BookCard` і `SuggestionForm` і всього
застосунку `App`. Вимоги до тестів:

- на справжньому коді (файли `src/` без змін) усі тести проходять;
- на кожній зламаній версії з `checks/broken/` провалюється хоча б один
  тест.

Що саме має перевірити кожен файл, описано в кроках нижче як поведінку, яку
бачить користувач, а не як код.

Створіть файли тестів поруч із файлами, які вони перевіряють. Назви мають
бути саме такі, бо ці файли шукає `npm run check:tests`:

| Файл тестів                              | Що перевіряє                | Вид тесту                         |
| ---------------------------------------- | --------------------------- | --------------------------------- |
| `src/filterBooks.test.js`                | функцію `filterBooks`       | юніт-тест функції, без React      |
| `src/components/BookCard.test.jsx`       | компонент `BookCard`        | юніт-тест компонента              |
| `src/components/SuggestionForm.test.jsx` | компонент `SuggestionForm`  | юніт-тест компонента              |
| `src/App.test.jsx`                       | увесь застосунок `<App />`  | інтеграційний тест з мок-сервером |

Порядок виконання:

1. **`filterBooks`.** Тести мають перевірити, що:

   - пошук знаходить книжку за частиною назви;
   - пошук знаходить книжку за частиною імені автора;
   - пошук не залежить від регістру: великі й малі літери вважаються
     однаковими;
   - обраний жанр залишає лише книжки цього жанру;
   - пошук і жанр разом залишають лише книжки, які відповідають обом умовам;
   - порожній пошук і жанр `'all'` (усі жанри) повертають усі книжки.

   `filterBooks` — звичайна функція без React, тому тест викликає її і
   порівнює результат з очікуваним: `expect(результат).toEqual([…])`.
   Масиви книжок зручно порівнювати за назвами:
   `result.map((book) => book.title)`.

   Книжки для тесту опишіть у самому файлі тестів: три-чотири об'єкти з
   полями `id`, `title`, `author`, `year`, `genre`. Підберіть їх так, щоб у
   кожній перевірці, крім останньої, частина книжок не потрапляла в
   результат. Якщо в перевірці залишаються всі книжки, тест не помітить
   фільтра, який нічого не відсіює.

   Крок завершено, коли тести проходять.

   **Коміт:** `test: cover filterBooks`.

2. **`BookCard`.** Компонент отримує пропси `book` (об'єкт книжки),
   `isFavorite` (чи книжка в обраному) і `onToggleFavorite` (функція, яку
   викликає кнопка «В обране»). Тести мають перевірити, що:

   - назва книжки є заголовком;
   - на картці видно автора і рік видання;
   - кнопка «В обране» натиснута, коли `isFavorite` дорівнює `true`, і не
     натиснута, коли `false`;
   - натискання кнопки викликає `onToggleFavorite` з `id` книжки.

   Заголовок шукайте за роллю `heading`. Кнопка «В обране» — це
   кнопка-перемикач: чи вона натиснута, записано в її атрибуті
   `aria-pressed`. Знайти кнопку в потрібному стані допомагає параметр
   `getByRole` `pressed: true` або `pressed: false`.

   Щоб перевірити той самий компонент з іншими пропсами, використайте
   функцію `rerender`, яку повертає `render`: `rerender(<BookCard … />)`
   рендерить компонент з новими пропсами на місці попереднього.

   Крок завершено, коли тести проходять.

   **Коміт:** `test: cover BookCard`.

3. **`SuggestionForm`.** Компонент отримує один пропс — функцію `onSubmit`.
   Коли всі поля заповнено правильно, форма викликає `onSubmit` з об'єктом
   `{ title, author, email }` і чекає, поки виконається проміс, який
   повертає `onSubmit`. Тести мають перевірити, що:

   - після надсилання порожньої форми кожне поле позначене як невалідне, а
     текст помилки цього поля є його описом;
   - форму без автора не надіслано: `onSubmit` не викликано;
   - заповнена форма викликає `onSubmit` зі значеннями трьох полів, після
     чого на сторінці з'являється подяка;
   - коли на формі показано помилки, axe-core не знаходить порушень
     доступності.

   Поля шукайте за підписами «Назва», «Автор» і «Ваш email» через
   `getByLabelText`, а текст вводьте через `user.type(поле, текст)`.

   Чи поле невалідне, перевіряє `toBeInvalid()`: цей метод дивиться на
   атрибут `aria-invalid`. Текст помилки пов'язано з полем атрибутом
   `aria-describedby`, тому він стає описом поля (accessible description).
   Опис перевіряє `toHaveAccessibleDescription('текст помилки')`.

   Мок-функцію `onSubmit`, яка повертає виконаний проміс, створіть так:
   `vi.fn().mockResolvedValue(undefined)`. Подяка з'являється лише після
   того, як цей проміс виконається, тому шукайте її через `findBy…`.

   Крок завершено, коли тести проходять.

   **Коміт:** `test: cover SuggestionForm`.

4. **`App`.** Тести мають перевірити, що:

   - поки книжки завантажуються, видно текст «Завантажуємо книжки…», а
     після завантаження — дванадцять книжок;
   - пошук залишає в списку лише книжки, які йому відповідають;
   - обраний жанр залишає в списку лише книжки цього жанру;
   - натискання «В обране» змінює кількість обраних книжок у шапці;
   - якщо сервер повернув помилку, видно повідомлення про помилку, а кнопка
     «Спробувати ще» завантажує книжки знову;
   - після завантаження книжок axe-core не знаходить порушень доступності.

   У цих тестах `<App />` рендериться повністю, а книжки приходять від
   навчального сервера (`tests/server.ts`). Одразу після `render` книжок на
   сторінці ще немає, тому `getBy…` їх не знайде: чекайте на них через
   `findAllBy…`.

   Кожна картка книжки — елемент `<article>` з роллю `article`. Доступна
   назва картки — назва книжки, тому картку можна знайти так:
   `findByRole('article', { name: 'Космос' })`. На сторінці дванадцять
   кнопок «В обране». Щоб знайти кнопку однієї картки, шукайте лише
   всередині цієї картки: `within(картка).getByRole(…)`. Функцію `within`
   імпортують з `@testing-library/react`.

   Поле пошуку має роль `searchbox`. Жанр обирають так:
   `user.selectOptions(список, 'Наука')`, де `список` — елемент `<select>` з
   підписом «Жанр».

   Щоб в одному тесті сервер повернув помилку, замініть його відповідь через
   `server.use(…)` (посилання 9 з §2):

   ```js
   import { http, HttpResponse } from 'msw'
   import { server } from '../tests/server'

   server.use(
     http.get(
       '/api/books',
       () => new HttpResponse(null, { status: 500 }),
       { once: true },
     ),
   )
   ```

   Параметр `once: true` означає, що помилку отримає лише перший запит
   `GET /api/books`. Наступні запити, наприклад після натискання «Спробувати
   ще», отримають звичайну відповідь сервера. Після кожного тесту
   `tests/setup.ts` скасовує заміни, тому інші тести отримують звичайні
   відповіді. Повідомлення про помилку має роль `alert`.

   Крок завершено, коли тести проходять.

   **Коміт:** `test: cover the app with the mock server`.

5. **Зламані версії.** Зупиніть Vitest (`q`) і виконайте:

   ```bash
   npm run check:tests
   ```

   Скрипт спершу запускає ваші тести на справжньому коді, а потім ще вісім
   разів: щоразу один файл з `src/` замінено його зламаною версією.
   Перевірка триває приблизно 20–30 секунд. Приклад результату:

   ```
   Справжній код: тести проходять (14)
   Зламана версія 1 (filterBooks): спіймана
   …
   Зламана версія 5 (BookList): НЕ спіймана — допишіть тест, який її помітить
   Спіймано 7 з 8.
   ```

   Версію «спіймано», якщо на ній провалився хоча б один тест. Щоб
   побачити, що змінено в зламаній версії, порівняйте її файл з
   `checks/broken/N/` з однойменним файлом у `src/` (у VS Code: обидва
   файли в провіднику → **Select for Compare** і **Compare with Selected**).

   Для кожної не спійманої версії допишіть тест. Новий тест має перевіряти
   те, що бачить користувач або що повертає функція, а не повторювати
   змінений рядок коду. Запишіть у звіт, які версії ваші тести не спіймали з
   першого разу і який тест спіймав кожну з них.

   Крок завершено, коли `npm test -- --run` проходить, а
   `npm run check:tests` показує «Спіймано 8 з 8». Якщо для цього тести
   довелося доповнити:

   **Коміт:** `test: catch every broken version`.

### 4.5. Завдання 2: TypeScript у застосунку

**Довідка:** [Using TypeScript](https://react.dev/learn/typescript),
[Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html),
[Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html),
[React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/docs/basic/getting-started/basic_type_example),
[Zod: Inferring types](https://zod.dev/basics).

У цьому завданні потрібно перевести застосунок з JavaScript на TypeScript.
Типи не змінюють поведінки застосунку, тому тести із Завдання 1 мають
проходити після кожного кроку. Якщо після кроку тест провалився, на цьому
кроці змінилася поведінка: знайдіть причину і виправте її.

**TypeScript** — це JavaScript, до якого додано типи. Тип описує, які
значення може мати змінна, параметр чи проп. Компілятор `tsc` перевіряє
типи до запуску програми. Файли TypeScript мають розширення `.ts`, а файли
з JSX — `.tsx`.

**Строгий режим** (`strict: true`) вмикає додаткові перевірки. Наприклад:

- якщо TypeScript не може сам визначити тип параметра функції, це помилка:
  тип потрібно вказати;
- значення, яке може бути `null` чи `undefined`, не можна використати, доки
  код не перевірить, що воно не `null` і не `undefined`.

Назви файлів (без розширення), іменовані експорти й назви пропсів не
змінюйте: від них залежать зламані версії й готові тести. Vitest
(`npm test`) не зупиняйте: після кожного кроку тести мають проходити.

Приклади в цьому завданні написано не на коді бібліотеки, а на іншому коді:
вони показують, як працює механізм TypeScript. Ось `StarRating` з §4.3 з
типами:

```tsx
type StarRatingProps = {
  label: string
  value: number | null
  onChange: (stars: number) => void
}

export function StarRating({ label, value, onChange }: StarRatingProps) {
  // тіло — те саме, що в §4.3
}
```

Пояснення до прикладу:

- `type` оголошує тип і дає йому назву (`StarRatingProps`).
- Тип пропа-функції записують через типи її параметрів і результату:
  `(stars: number) => void` — це функція, яка отримує число і нічого не
  повертає.
- `number | null` — **об'єднання** (union): значення може мати один із двох
  типів, тобто бути числом або `null`.

Порядок виконання:

1. **Пакети.** У теці `lab-17/` виконайте:

   ```bash
   npm i -D typescript@~6.0.3 typescript-eslint
   ```

   Встановлюється TypeScript 6.0, а не новіший 7, бо пакет
   `typescript-eslint` (з ним ESLint перевіряє код TypeScript) поки
   підтримує лише версії до 6.0 включно. Пакети з типами React
   (`@types/react`, `@types/react-dom`) і Node.js (`@types/node`) уже є в
   стартовому проєкті.

   Крок завершено, коли в `devDependencies` файлу `package.json` з'явилися
   `typescript` і `typescript-eslint`.

2. **`tsconfig`.** Створіть у `lab-17/` три файли. Їх узято з шаблону
   create-vite для React і TypeScript і змінено в трьох місцях; ці зміни
   позначено в поясненні після файлів («зміна 1», «зміна 2», «зміна 3»).

   Файл `tsconfig.json` не містить налаштувань: він лише посилається на два
   інші файли, по одному для кожної частини проєкту:

   ```json
   {
     "files": [],
     "references": [
       { "path": "./tsconfig.app.json" },
       { "path": "./tsconfig.node.json" }
     ]
   }
   ```

   `tsconfig.app.json` — для коду застосунку:

   ```json
   {
     "compilerOptions": {
       "tsBuildInfoFile": "./node_modules/.tmp/tsconfig.app.tsbuildinfo",
       "target": "es2023",
       "lib": ["ES2023", "DOM"],
       "module": "esnext",
       "types": ["vite/client"],
       "allowArbitraryExtensions": true,
       "skipLibCheck": true,

       /* Bundler mode */
       "moduleResolution": "bundler",
       "allowImportingTsExtensions": true,
       "verbatimModuleSyntax": true,
       "moduleDetection": "force",
       "noEmit": true,
       "jsx": "react-jsx",
       "paths": { "@/*": ["./src/*"] },

       /* Linting */
       "strict": true,
       "noUnusedLocals": true,
       "noUnusedParameters": true,
       "erasableSyntaxOnly": true,
       "noFallthroughCasesInSwitch": true
     },
     "include": ["src", "server", "tests/setup.ts"]
   }
   ```

   `tsconfig.node.json` — для `vite.config.ts`, який виконує Node.js:

   ```json
   {
     "compilerOptions": {
       "tsBuildInfoFile": "./node_modules/.tmp/tsconfig.node.tsbuildinfo",
       "target": "es2023",
       "lib": ["ES2023"],
       "types": ["node"],
       "skipLibCheck": true,

       /* Bundler mode */
       "module": "nodenext",
       "allowImportingTsExtensions": true,
       "verbatimModuleSyntax": true,
       "moduleDetection": "force",
       "noEmit": true,

       /* Linting */
       "noUnusedLocals": true,
       "noUnusedParameters": true,
       "erasableSyntaxOnly": true,
       "noFallthroughCasesInSwitch": true
     },
     "include": ["vite.config.ts"]
   }
   ```

   Що означають параметри, яких не було в `jsconfig.json`, і три зміни
   шаблону:

   - `"noEmit": true` — `tsc` лише перевіряє типи і не створює файлів
     JavaScript. JavaScript для браузера збирає Vite.
   - `"strict": true` — строгий режим. У TypeScript 6 він і так увімкнений
     за замовчуванням, тому шаблон його не записує. Тут його записано явно,
     щоб було видно, що він увімкнений (зміна 1).
   - `"paths"` — шлях `@/…` в імпортах означає `src/…`, так само як у
     `vite.config.ts`. Цей параметр уже був у `jsconfig.json`, а в шаблоні
     його немає (зміна 2).
   - `"verbatimModuleSyntax": true` — імпорти без слова `type` залишаються в
     JavaScript без змін. Тому імпорт типу потрібно позначити словом
     `type`. Під час збірки:
     - `import type { A } from '…'` видаляється повністю;
     - з `import { b, type A } from '…'` видаляється лише `A`, а імпорт
       `b` залишається;
     - `import { type A } from '…'` стає `import {} from '…'`: модуль
       однаково завантажується. Тому, якщо з модуля потрібні лише типи,
       пишіть `import type { … }`.
   - `"noUnusedLocals"` і `"noUnusedParameters"` — невикористана змінна або
     невикористаний параметр вважаються помилкою.
   - `"erasableSyntaxOnly": true` — заборонено конструкції TypeScript, які
     створюють код під час виконання, наприклад `enum`. Дозволено лише
     типи, які можна видалити з файлу, щоб залишився звичайний JavaScript.
   - `"types": ["vite/client"]` — додає типи, які надає Vite: наприклад, для
     `import.meta.env` і для імпорту файлів `.css`.
   - `"include"` — які файли перевіряти: `src`, готові файли навчального
     сервера в `server` і `tests/setup.ts` (зміна 3). `setup.ts` підключає
     методи перевірки jest-dom (`toBeInTheDocument` та інші). Без нього
     TypeScript не знав би типів цих методів у ваших тестах.

     Решта файлів з `tests/` сюди не входить: готові тести до Завдання 2
     перевіряє `npm run test:types` з налаштуваннями з
     `tsconfig.test.json`.

   Видаліть `jsconfig.json`: тепер шлях `@/*` задає `tsconfig.app.json`.

   Крок завершено, коли три файли створено, а `jsconfig.json` видалено.

3. **ESLint.** У `eslint.config.js` імпортуйте `typescript-eslint` і додайте
   два блоки: після блоку для `**/*.{js,jsx}` і перед рядком
   `eslintConfigPrettier`.

   ```js
   import tseslint from 'typescript-eslint'

   // …

     {
       files: ['**/*.{ts,tsx}'],
       extends: [
         js.configs.recommended,
         tseslint.configs.recommended,
         reactHooks.configs.flat.recommended,
         reactRefresh.configs.vite,
       ],
       languageOptions: { globals: globals.browser },
     },
     {
       // Правила лабораторної для коду застосунку.
       files: ['src/**/*.{ts,tsx}'],
       linterOptions: { noInlineConfig: true },
       rules: {
         '@typescript-eslint/no-explicit-any': 'error',
         '@typescript-eslint/consistent-type-assertions': [
           'error',
           { assertionStyle: 'never' },
         ],
         '@typescript-eslint/no-non-null-assertion': 'error',
         '@typescript-eslint/ban-ts-comment': [
           'error',
           { 'ts-expect-error': true },
         ],
       },
     },
   ```

   Перший блок перевіряє всі файли `.ts` і `.tsx` рекомендованими правилами
   typescript-eslint і тими самими правилами React, що й файли `.jsx`.

   Другий блок діє лише для файлів у `src/`, зокрема для ваших тестів. Він
   забороняє чотири способи обійти перевірку типів:

   - `any` — тип «будь-що»: для значення такого типу TypeScript нічого не
     перевіряє;
   - `значення as Тип` — приведення типу: TypeScript приймає вказаний тип
     без перевірки. Дозволено лише `as const`: він нічого не приймає без
     перевірки, а лише робить тип точнішим. Наприклад, масив `['a', 'b']`
     з `as const` має тип `readonly ['a', 'b']`, а не `string[]`;
   - `значення!` — оператор `!` після виразу: TypeScript без перевірки
     вважає, що значення не `null` і не `undefined`;
   - `// @ts-ignore` і `// @ts-expect-error` — коментарі, які приховують
     помилку TypeScript у наступному рядку.

   `noInlineConfig: true` забороняє в `src/` коментарі
   `// eslint-disable…`: ними можна було б вимкнути і ці чотири правила.
   Файли поза `src/` (готові тести, навчальний сервер) ці правила не
   перевіряють.

   Крок завершено, коли `npm run lint` проходить без помилок.

4. **Скрипти.** У `package.json` замініть скрипт `build` і додайте два
   нові:

   ```json
   "typecheck": "tsc -b",
   "build": "tsc -b && vite build",
   "test:types": "vitest --project types --run",
   ```

   Що роблять скрипти:

   - `typecheck` — `tsc -b` перевіряє типи обох частин проєкту, на які
     посилається `tsconfig.json`;
   - `build` — спершу перевіряє типи, а потім збирає застосунок. Сам Vite
     лише видаляє типи з коду і не перевіряє їх (посилання 16 з §2);
   - `test:types` — запускає готові тести типів з `tests/types.test-d.tsx`.
     Тести типів не виконують код: Vitest лише перевіряє, чи мають функції
     і компоненти очікувані типи.

   Крок завершено, коли `npm run typecheck` проходить без помилок. Помилок
   ще немає, бо в `src/` поки немає файлів `.ts`, а готові файли
   (`server/`, `tests/setup.ts`, `vite.config.ts`) уже мають типи.
   `npm run test:types` до кінця кроку 6 провалюється, і це очікувано.

   **Коміт:** `build: add TypeScript, tsconfig and typed lint rules`.

5. **Типи даних.** Сервер повертає масив книжок, але `response.json()` має
   тип `any`: TypeScript не знає, які дані прийшли. Якщо просто вказати, що
   `fetchBooks` повертає `Promise<Book[]>`, TypeScript прийме це без
   перевірки. Якщо сервер надішле інші дані, цього ніхто не помітить.

   Тому дані перевіряють схемою Zod під час виконання програми. Схема Zod —
   це об'єкт, який описує очікувану структуру даних і перевіряє, чи дані їй
   відповідають. Тип даних отримують з тієї самої схеми. Приклад на іншій
   схемі:

   ```ts
   import { z } from 'zod'

   const ReviewSchema = z.object({ rating: z.number(), text: z.string() })
   // Review — це { rating: number; text: string }
   type Review = z.infer<typeof ReviewSchema>

   // reviews має тип Review[]; якщо дані не відповідають схемі — помилка
   const reviews = z.array(ReviewSchema).parse(data)
   ```

   `z.infer` створює тип зі схеми. Тип і перевірка описані в одному місці,
   тому вони завжди збігаються. `parse` кидає помилку, якщо дані не
   відповідають схемі.

   Що потрібно зробити:

   - перейменуйте `src/api/books.js` на `books.ts`;
   - додайте в `books.ts` дві схеми: `GenreSchema` — один із чотирьох
     жанрів (`z.enum([…])`) і `BookSchema` — книжка;
   - створіть `src/types.ts` з типами `Genre` і `Book`, отриманими з цих
     схем через `z.infer`. Схеми в `types.ts` потрібні лише для того, щоб
     отримати з них тип, тому імпортуйте їх через `import type { … }`;
   - `fetchBooks` має повертати книжки, перевірені схемою;
   - `sendSuggestion` має отримувати об'єкт з трьома рядками. Оголосіть тип
     цього об'єкта з назвою в `types.ts`: у кроці 6 його використає й
     `SuggestionForm`.

   Крок завершено, коли `npm run test:given -- --run` показує 3 тести з 3.
   Ці готові тести перевіряють, що `fetchBooks` повертає книжки каталогу і
   відхиляє відповідь, у якій рік книжки — рядок або жанр не з каталогу.

   **Коміт:** `feat: check the book data with a Zod schema`.

6. **Файли застосунку.** Перейменовуйте файли по одному (`.js` → `.ts`,
   `.jsx` → `.tsx`) у порядку зі списку нижче. У цьому порядку кожен файл
   імпортує лише файли, які вже переведено на TypeScript: спершу `genres` і
   `filterBooks`, наприкінці — `App` і `main`, які імпортують решту. Після
   кожного файлу виконайте `npm run typecheck` і перевірте, що тести у
   Vitest проходять.

   Що типізувати в кожному файлі:

   - **`genres`** — назви жанрів: об'єкт, ключі якого — саме жанри. Його
     тип — `Record<Genre, string>`.
   - **`filterBooks`** — типи параметрів і результату. Жанр у фільтрі — це
     `Genre` або `'all'`. Цей тип потрібен і в `App`, тому оголосіть його з
     назвою в `types.ts`.
   - **`BookCard`** — тип пропсів (`type BookCardProps = { … }`), зокрема
     тип пропа-функції.
   - **`BookList`** — тип пропсів. `favorites` — це `Set` рядків, який
     компонент лише читає: `ReadonlySet<string>`.
   - **`BookFilters`** — тип пропсів. `event.target.value` у `<select>` має
     тип `string`, а `onGenreChange` очікує жанр або `'all'`. Без `as` рядок
     можна передати як жанр лише після перевірки: схемою (`safeParse`) або
     порівнянням зі списком жанрів. Значення `'all'` (пункт «Усі жанри»)
     схему жанру не проходить, тому його теж потрібно передати в
     `onGenreChange`. Після переходу перевірте в браузері, що пункт «Усі
     жанри» знову показує дванадцять книжок.
   - **`SuggestionForm`**:
     - значення форми — тип з трьома рядками, оголошений у `types.ts` у
       кроці 5;
     - помилки — об'єкт, у якому кожне поле необов'язкове: `Partial<…>`;
     - `useState({})` без типу дає стан типу `{}`, тому тип стану задайте
       явно: `useState<Тип>(…)`;
     - статус — об'єднання чотирьох рядків;
     - тип пропсів локального компонента `Field`: проп `type`
       необов'язковий, а `error` дорівнює `undefined`, коли помилки немає;
     - типи параметрів функцій `validate` і `update`;
     - подія надсилання форми має тип `FormEvent<HTMLFormElement>`;
     - `onSubmit` повертає `Promise<void>`.
   - **`useBooks`**:
     - стан запиту — розмічене об'єднання (пояснення нижче);
     - помилка в `.then(…, (error) => …)` має тип `any`. Вкажіть для неї
       тип `unknown` і перевірте `error instanceof Error`, перш ніж читати
       `error.message`;
     - хук повертає стан і функцію `reload`.
   - **`App`** — тип стану жанру й обраних книжок (`useState<…>`).
     `catalog.books` можна читати лише там, де код уже перевірив `status`.
   - **`main`** — `document.getElementById('root')` повертає
     `HTMLElement | null`. Без `!` перевірте, чи результат не `null`, і якщо
     це `null`, киньте помилку. У `index.html` замініть `/src/main.jsx` на
     `/src/main.tsx`.

   **Розмічене об'єднання** (discriminated union) — це об'єднання кількох
   типів об'єктів зі спільним полем, наприклад `kind`. У кожному варіанті
   це поле має своє конкретне значення (літерал). Коли код перевіряє
   значення цього поля, TypeScript звужує тип: усередині перевірки він
   знає, який саме це варіант. Приклад з TypeScript Handbook:

   ```ts
   type Shape =
     | { kind: 'circle'; radius: number }
     | { kind: 'square'; sideLength: number }

   function area(shape: Shape) {
     if (shape.kind === 'circle') {
       return Math.PI * shape.radius ** 2 // тут shape — коло
     }
     return shape.sideLength ** 2 // а тут — квадрат
   }
   ```

   До перевірки `shape.kind` прочитати `shape.radius` чи `shape.sideLength`
   не можна: TypeScript не дозволяє читати поле, якого в об'єкті може не
   бути.

   Три можливі стани `useBooks` перелічено в коментарі над хуком. Опишіть
   їх розміченим об'єднанням: поле `books` має бути лише в стані `success`,
   а поле `message` — лише в стані `error`.

   Крок завершено, коли:

   - у `src/` не залишилося файлів `.js` і `.jsx`, крім тестів;
   - `npm run typecheck` проходить без помилок;
   - тести у Vitest проходять;
   - сторінка в браузері працює, як раніше.

   **Коміт:** `refactor: migrate the app to TypeScript`.

7. **Тести.** Перейменуйте чотири файли тестів: `.js` на `.ts`, `.jsx` на
   `.tsx`. Потім виконайте `npm run typecheck` і виправте помилки, які він
   покаже. Здебільшого це книжки, описані в тестах: їм потрібен тип `Book`.
   Правила ESLint з кроку 3 діють і для тестів у `src/`, тому `as` і `!` у
   тестах теж заборонені.

   **Коміт:** `test: migrate the tests to TypeScript`.

**Завдання виконано, коли:**

- `npm run typecheck` проходить без помилок;
- `npm run lint` проходить без помилок і попереджень;
- `npm test -- --run` проходить (ваші тести і тести прикладу);
- `npm run test:given -- --run` показує 3 тести з 3;
- `npm run test:types` проходить без помилок;
- `npm run check:tests`, як і раніше, показує «Спіймано 8 з 8». Скрипт
  знаходить файли тестів і з розширеннями `.ts` і `.tsx`, а зламані версії
  замінюють файли `.tsx` так само, як `.jsx`;
- сторінка працює в браузері.

**Як читати результат `npm run test:types`.** Тести типів у
`tests/types.test-d.tsx` перевіряють, які типи мають функції, компоненти і
дані, а не те, як ці типи записано. Неважливо, чи використано `type` чи
`interface`, `z.infer` чи тип, записаний вручну. Наприклад, тип жанру має
бути об'єднанням чотирьох рядків, а не `string`, а в результаті `useBooks()`
не має бути поля `books`, доки код не перевірив `status`.

Якщо в коді є помилка TypeScript (наприклад, якийсь файл ще має розширення
`.jsx`), Vitest показує її в розділі «Unhandled Errors», а в підсумку —
рядок `Errors`. У такому разі частина тестів типів може показати «passed»,
хоча насправді нічого не перевірила. Тому команда пройшла лише тоді, коли в
підсумку немає ні рядка `failed`, ні рядка `Errors`.

### 4.6. Перевірки, GitHub і Vercel

У цьому розділі потрібно перевірити роботу всіма командами, відправити
коміти на GitHub і опублікувати застосунок на Vercel.

1. **Перевірки.** Зупиніть dev-сервер (`Ctrl+C` у його терміналі) і Vitest
   (`q`). Потім виконайте в `lab-17/`:

   ```bash
   npm test -- --run              # ваші тести і тести прикладу
   npm run test:given -- --run    # готові тести fetchBooks
   npm run test:types             # готові тести типів
   npm run check:tests            # зламані версії: «Спіймано 8 з 8»
   npm run typecheck              # типи всього проєкту
   npm run lint                   # правила ESLint
   npm run format:check           # форматування Prettier
   npm run build                  # перевірка типів і збірка
   ```

   Кожна команда має завершитися без помилок, а `npm run lint` — ще й без
   попереджень.

   Якщо `format:check` показує файли з іншим форматуванням, відформатуйте
   кожен із них командою `npx prettier --write шлях/до/файлу` і знову
   виконайте `npm run format:check`. Потім закомітьте зміни.

   **Коміт:** `style: format lab 17 files`.

2. **Історія комітів.** Файли в `tests/`, `server/` і `checks/`, а також
   `vite.config.ts` і `tsconfig.test.json` не можна змінювати (§4.1).
   Перевірте це: у теці `lab-17/` виконайте

   ```bash
   git log --oneline -- tests server checks
   git log --oneline -- vite.config.ts tsconfig.test.json
   ```

   Кожна команда має показати лише один коміт — `chore: add lab 17 starter`.

   Історія комітів роботи має бути такою:

   1. `chore: add lab 17 starter`;
   2. `test: cover filterBooks`;
   3. `test: cover BookCard`;
   4. `test: cover SuggestionForm`;
   5. `test: cover the app with the mock server`;
   6. `test: catch every broken version`, якщо тести доповнювали;
   7. `build: add TypeScript, tsconfig and typed lint rules`;
   8. `feat: check the book data with a Zod schema`;
   9. `refactor: migrate the app to TypeScript`;
   10. `test: migrate the tests to TypeScript`;
   11. `style: format lab 17 files`, якщо форматування виправляли.

   Відправте коміти на GitHub: `git push`.

3. **Vercel.** Як і в попередніх роботах, створіть на Vercel окремий проєкт
   з репозиторію `react-labs`: на [vercel.com](https://vercel.com) →
   **Add New → Project** → `react-labs`. Перед **Deploy** налаштуйте:

   | Поле             | Значення                         |
   | ---------------- | -------------------------------- |
   | Project Name     | `react-lab-17`                   |
   | Root Directory   | **Edit** → `lab-17`              |
   | Framework Preset | Vite (Vercel визначає його сам)  |
   | Output Directory | `dist`                           |

   Під час деплою Vercel виконує лише `npm run build`: перевіряє типи
   (`tsc -b`) і збирає застосунок. Тестів Vercel не запускає. Як запускати
   тести перед кожним деплоєм, описано в додатковому завданні §4.7.

4. **Перевірка сайту.** Після деплою відкрийте адресу застосунку і
   перевірте, що:

   - у каталозі дванадцять книжок;
   - пошук, вибір жанру і кнопка «В обране» працюють;
   - після надсилання заповненої форми з'являється подяка.

   Адресу застосунку вкажіть у листі й у звіті (§5).

### 4.7. +1 бал: CI/CD у GitHub Actions

**Довідка:** [Quickstart for GitHub Actions](https://docs.github.com/en/actions/get-started/quickstart),
[Workflow syntax](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax),
[Using secrets](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets),
[How can I use GitHub Actions with Vercel?](https://vercel.com/kb/guide/how-can-i-use-github-actions-with-vercel).

У цьому завданні потрібно налаштувати перевірку й розгортання `lab-17`
через GitHub Actions. Перевірки мають запускатися після кожного push у
`main` і в кожному pull request. Production-деплой на Vercel має
відбуватися лише з `main` і лише після того, як перевірки пройшли.

Терміни завдання:

- **CI** (continuous integration, безперервна інтеграція) — кожна зміна,
  відправлена в репозиторій, автоматично проходить перевірки: тести, типи,
  лінтер, збірку.
- **CD** (continuous delivery / deployment, безперервна доставка /
  розгортання) — зміна, яка пройшла перевірки, автоматично потрапляє на
  сервер. У цій роботі це production-деплой на Vercel, тобто оновлення
  основної адреси застосунку.
- **GitHub Actions** — сервіс GitHub для CI/CD: він виконує команди на
  віртуальних машинах GitHub після подій у репозиторії.
- **Workflow** — файл YAML у `.github/workflows/`. Він описує, після яких
  подій запускатися (`on`) і що робити (`jobs`).
- **Job** — завдання у workflow. Кожен job виконується на окремій
  віртуальній машині. Jobs одного workflow виконуються одночасно, якщо в
  job не вказано `needs` — список jobs, які мають успішно завершитися перед
  ним.
- **Step** — крок job: команда (`run`) або готова дія (`uses`), наприклад
  `actions/checkout`, яка завантажує код репозиторію на машину.
- **Секрет репозиторію** — значення, яке GitHub зберігає зашифрованим.
  Workflow отримує його як `${{ secrets.НАЗВА }}`, а в журналах запуску
  GitHub замінює його зірочками. Токени й паролі не записують у код: їх
  зберігають у секретах.
- **Токен Vercel** — рядок, який дає програмі (тут Vercel CLI у GitHub
  Actions) доступ до вашого облікового запису Vercel без пароля.

Досі Vercel сам розгортав застосунок після кожного push (інтеграція Vercel
з GitHub) і тестів не запускав. У цьому завданні розгортання проєкту
`react-lab-17` виконуватиме GitHub Actions, і лише після успішних перевірок.

Порядок виконання:

1. **Вимкніть розгортання з Git для проєкту `react-lab-17`.** Створіть файл
   `lab-17/vercel.json`:

   ```json
   { "git": { "deploymentEnabled": false } }
   ```

   Без цього Vercel і далі розгортав би кожен push сам, без перевірок.
   Проєкти інших лабораторних і далі розгортаються з Git.

2. **Секрети.**

   1. На vercel.com → **Account Settings → Tokens** створіть токен з
      терміном дії до кінця семестру.
   2. У корені `react-labs` виконайте `npx vercel login`, потім
      `npx vercel link` і оберіть наявний проєкт `react-lab-17`. Vercel CLI
      створить файл `.vercel/project.json` з полями `orgId` і `projectId`
      і додасть `.vercel` у кореневий `.gitignore`. Теку `.vercel` не
      комітьте, а зміну в `.gitignore` закомітьте разом із workflow у
      кроці 3.
   3. На GitHub у репозиторії `react-labs` → **Settings → Secrets and
      variables → Actions → New repository secret** додайте три секрети:

      | Назва секрету              | Значення                              |
      | -------------------------- | ------------------------------------- |
      | `VERCEL_TOKEN`             | токен з пункту 1                      |
      | `VERCEL_ORG_ID`            | `orgId` з `.vercel/project.json`      |
      | `VERCEL_PROJECT_ID_LAB_17` | `projectId` з `.vercel/project.json`  |

      Токен і `orgId` однакові для всіх лабораторних, а `projectId` у
      кожної лабораторної свій: у репозиторії окремий проєкт Vercel на
      кожну лабораторну. Тому назва цього секрету закінчується на
      `_LAB_17`. Так само, з назвою проєкту в кінці, називає такі секрети
      посібник Vercel (посилання 21 з §2, розділ FAQ про кілька проєктів в
      одному репозиторії).

3. **Workflow.** Створіть у корені `react-labs` файл
   `.github/workflows/lab-17.yml`. Що має бути у workflow:

   - **`on`** — дві події: `push` у гілку `main` і `pull_request`. Обидві
     лише тоді, коли змінено файли в `lab-17/**`, файл `package-lock.json`
     або сам файл workflow (`paths`).

     `package-lock.json` у репозиторії один на всі лабораторні: у нього
     записав нові пакети крок 1 Завдання 2, і з нього встановлює пакети
     `npm ci`. Тому workflow запускатиметься і тоді, коли пакет
     встановлюють в іншій лабораторній. Це очікувано.

   - **job `check`** з такими кроками:
     1. `actions/checkout`;
     2. `actions/setup-node` з параметрами `node-version: lts/*` і
        `cache: npm`;
     3. `npm ci` у корені репозиторію;
     4. скрипти лабораторної: `lint`, `format:check`, `typecheck`,
        `test -- --run`, `test:given -- --run`, `test:types`, `check:tests`,
        `build`.

     Скрипти лабораторної запускайте з кореня репозиторію з прапорцем
     `-w lab-17`: він запускає скрипт з `lab-17/package.json`. Прапорець
     пишуть перед `--`, бо все, що після `--`, npm передає самій команді:
     `npm run lint -w lab-17`, `npm run test -w lab-17 -- --run`.

   - **job `deploy`.** Він виконується лише після успішного `check`
     (`needs`) і лише для події `push`
     (`if: github.event_name == 'push'`), тобто не для pull request.

     На рівні job задайте дві змінні середовища (`env`). Vercel CLI читає
     їх і з них знає, який проєкт розгортати:

     - `VERCEL_ORG_ID` — значення секрету `VERCEL_ORG_ID`;
     - `VERCEL_PROJECT_ID` — значення секрету `VERCEL_PROJECT_ID_LAB_17`.

     Кроки job:

     1. `actions/checkout`;
     2. `actions/setup-node` з параметром `node-version: lts/*`: тоді
        `vercel build` збирає застосунок на тій самій версії Node.js, на
        якій пройшли перевірки в `check`;
     3. `npm install --global vercel@latest` — встановлює Vercel CLI;
     4. три команди Vercel CLI, кожна з параметром
        `--token=${{ secrets.VERCEL_TOKEN }}`:

        ```bash
        vercel pull --yes --environment=production --token=…
        vercel build --prod --token=…
        vercel deploy --prebuilt --prod --token=…
        ```

     Що роблять ці команди:

     - `vercel pull` завантажує налаштування проєкту, зокрема Root
       Directory `lab-17`;
     - `vercel build` збирає застосунок на машині GitHub;
     - `vercel deploy --prebuilt` відправляє на Vercel лише готовий
       результат збірки.

     Робочу теку (`working-directory`) не змінюйте: команди виконуються в
     корені репозиторію, а теку `lab-17` Vercel CLI бере з налаштування
     Root Directory.

   Вище описано, з чого складається workflow; сам файл YAML напишіть
   самостійно. Використовуйте найновіші основні версії дій:
   `actions/checkout@v7` і `actions/setup-node@v7`.

   **Увага: файл workflow лежить поза теками `lab-*`.** Як пояснено в ЛР-1,
   зміна поза теками лабораторних вважається глобальною: після неї Vercel
   заново збирає проєкти **всіх** лабораторних. Тому:

   - закомітьте `vercel.json`, `.gitignore` і workflow одним комітом;
   - перед першим push уважно перевірте YAML: кожен наступний push з
     виправленням workflow знову перезбере всі проєкти;
   - помилки в скриптах лабораторної шукайте локально: виконайте ті самі
     команди в терміналі, а не через push.

   **Коміт:** `ci: check and deploy lab 17 with GitHub Actions`.

   Відправте коміт на GitHub: `git push`. Коміт змінює файл workflow, тому
   workflow одразу запуститься на `main`. На вкладці **Actions** перевірте,
   що `check` і `deploy` пройшли, і лише після цього переходьте до кроку 4.

4. **Гілка і значок.** Створіть гілку: `git switch -c ci-red`. Додайте на
   початок `lab-17/README.md` значок стану workflow:

   ```md
   ![lab-17](https://github.com/<user>/react-labs/actions/workflows/lab-17.yml/badge.svg)
   ```

   Замість `<user>` вкажіть свій логін на GitHub. Значок показує, чи пройшов
   останній запуск workflow на `main`.

   Значок додають у цій гілці, бо pull request з кроку 5 має змінювати хоча
   б один файл у `lab-17/`. Якщо в pull request є лише помилка та її
   виправлення, після злиття файли на `main` не зміняться. Тоді фільтр
   `paths` не знайде змінених файлів, і workflow на `main` не запуститься.

   **Коміт:** `docs: add the lab 17 workflow badge`.

5. **Перевірка: CI зупиняє зміну з помилкою.**

   1. У тій самій гілці `ci-red` внесіть у код застосунку помилку, яку
      помічає один з ваших тестів, і закомітьте її.
   2. Відправте гілку на GitHub (`git push -u origin ci-red`) і відкрийте
      pull request у `main`.
   3. На вкладці **Actions** перевірте: job `check` завершився з помилкою
      (червоний), а `deploy` не запускався.
   4. Виправте помилку новим комітом у тій самій гілці й відправте його:
      `check` має пройти (зелений).
   5. Злийте pull request (**Merge**). На `main` мають виконатися обидва
      jobs, а на Vercel — з'явитися новий production-деплой.

Завдання виконано, коли:

- на вкладці **Actions** є червоний `check` у pull request і зелені
  `check` і `deploy` на `main`;
- останній production-деплой проєкту `react-lab-17` на Vercel створено
  під час job `deploy`: час деплою в **Deployments** на Vercel збігається
  з часом у журналі запуску;
- значок у `lab-17/README.md` зелений.

## 5. Вимоги до звіту

**Тема листа:**

```
[React] ЛР-17: тести й TypeScript
```

У листі вкажіть теку лабораторної на GitHub і адресу застосунку на Vercel:

```
GitHub repository: https://github.com/<user>/react-labs/tree/main/lab-17
Vercel: https://<project>.vercel.app/
```

Звіт повинен містити:

1. знімок екрана з результатом `npm run check:tests`, на якому видно рядок
   «Спіймано 8 з 8»;
2. знімки екрана `npm test -- --run`, `npm run test:given -- --run` і
   `npm run test:types`: кожна команда завершилася без помилок;
3. знімки екрана `npm run typecheck`, `npm run lint`, `npm run format:check`
   і `npm run build`: кожна команда завершилася без помилок, а
   `npm run lint` — ще й без попереджень;
4. адресу застосунку на Vercel;
5. номери зламаних версій, які ваші тести не спіймали під час першого
   запуску `npm run check:tests`, і для кожної з них — назву тесту, який її
   спіймав. Якщо з першого запуску спіймано всі 8 версій, так і напишіть;
6. три помилки TypeScript із Завдання 2, які було найважче виправити. Для
   кожної вкажіть текст помилки, файл, у якому вона була, і як ви її
   виправили;
7. чи виконано §4.7. Якщо так, додайте три посилання:
   - на запуск workflow у pull request, у якому `check` червоний;
   - на запуск workflow на `main`, у якому `check` і `deploy` зелені;
   - на злитий pull request;
8. чи використовували AI і для чого (інструмент, модель, дата);
9. короткий висновок: що було складним.

## 6. Усний захист

Формат здачі передбачає усну співбесіду за результатами роботи. Питання
нижче — типові питання співбесіди frontend-розробника з тем цієї роботи.
Відповідайте на прикладах власного коду. Викладач може попросити показати
відповідь у коді, тестах чи браузері, написати чи виправити тест або тип
наживо, без AI. Питання з розділу «CI/CD» детальніше ставлять тим, хто
виконав §4.7.

**Питання для підготовки:**

_Тести_

- Чим юніт-тест відрізняється від інтеграційного і від end-to-end тесту?
  До якого виду належить кожен тест з вашої роботи?
- Що показує схема Testing Trophy (посилання 7 з §2)? Чому за нею
  найбільше зусиль ідуть на інтеграційні тести?
- Як ви розумієте принцип Testing Library «чим більше тест схожий на те, як
  застосунком користуються, тим більше впевненості він дає»? Наведіть
  приклад тесту, який цей принцип порушує.
- У якому порядку обирати методи пошуку Testing Library і чому `getByRole`
  стоїть першим? Чому в цій роботі не можна шукати елементи за
  `data-testid` чи класом?
- Чим відрізняються `getBy`, `queryBy` і `findBy`? Де у ваших тестах
  потрібен `findBy` і що сталося б, якби там був `getBy`?
- Чому дії користувача в тестах виконують через `userEvent`, а не через
  `fireEvent`? Навіщо `await` перед кожною дією?
- Що таке `vi.fn()` і що перевіряє `toHaveBeenCalledWith`? Чому тест
  `BookCard` перевіряє аргумент виклику, а не лише те, що функцію
  викликано?
- Чому інтеграційний тест працює з мок-сервером, а не з підміненим `fetch`
  чи `useBooks`? Які помилки пропустив би тест із підміненим хуком?
- Як `server.use(…)` змінює відповідь сервера в одному тесті і чому ця
  заміна не впливає на інші тести?
- Що таке покриття коду тестами (coverage)? Чому 100% покриття не означає,
  що тести помітять помилку? Як це показують зламані версії?
- Зламані версії в цій роботі — спрощений варіант мутаційного тестування
  (mutation testing). Як працює мутаційне тестування і чим його результат
  відрізняється від відсотка покриття?
- Чи є у вашій роботі зламана версія, яку спіймала лише перевірка axe?
  Якщо так, чому інші ваші тести її не помітили?
- Що axe не може перевірити в jsdom і чому? Чому автоматичні перевірки не
  замінюють ручної перевірки з клавіатурою і програмою зчитування з екрана?
- Чим перевірка axe відрізняється від перевірки `eslint-plugin-jsx-a11y`?
- Навіщо в цьому застосунку атрибути `aria-pressed`, `aria-invalid` і
  `aria-describedby`? Як ваші тести їх перевіряють?
- Чому в цій роботі не використовують знімки розмітки (snapshot)? У яких
  випадках знімок корисний?

_TypeScript_

- Чим файл `.ts` відрізняється від `.tsx`? Які перевірки вмикає
  `strict: true`?
- Чим відрізняються `type` і `interface` для типу пропсів? Що ви обрали і
  чому?
- Як типізувати проп-функцію, `children` (`ReactNode`) і подію
  (`ChangeEvent<HTMLInputElement>`, `FormEvent<HTMLFormElement>`)?
- Коли TypeScript сам визначає тип стану в `useState`, а коли тип потрібно
  вказати явно: `useState<Тип>(…)`? Наведіть приклад з `SuggestionForm`.
- Що таке розмічене об'єднання? Покажіть, як `App` звужує тип стану
  `useBooks` перевіркою `status`.
- Чому `response.json()` повертає `any`? Чому тип результату
  `Promise<Book[]>` без перевірки даних нічого не гарантує? Як цю проблему
  розв'язує схема Zod?
- Що дає тип, отриманий зі схеми через `z.infer`, порівняно з типом `Book`,
  написаним вручну поруч зі схемою?
- Чому в `src/` заборонені `any`, `as` і `!`? Як ви без них отримали жанр з
  `event.target.value` і елемент `#root` у `main`?
- Чим `unknown` відрізняється від `any`? Де `unknown` знадобився у вашому
  коді?
- Чому Vite не перевіряє типи? Що робить `tsc -b`? Навіщо проєкту три
  файли `tsconfig`?
- Що змінює параметр `verbatimModuleSyntax`? Коли потрібен `import type`?
- Як тести із Завдання 1 допомогли під час переходу на TypeScript? Що могло
  б статися, якби тести писали вже після переходу?
- Чому в цій роботі встановлено TypeScript 6.0, а не 7? Що робить пакет
  typescript-eslint?
- Що перевіряють тести типів (`expectTypeOf`)? Чому Vitest їх не виконує, а
  лише перевіряє типи?

_CI/CD_

- Чим відрізняються CI, continuous delivery і continuous deployment? Що з
  цього налаштовано у вашій роботі?
- Що таке workflow, job і step? Чому `deploy` чекає на `check` і що дає
  `needs`?
- Чому `deploy` не виконується для pull request?
- Що таке секрет репозиторію? Чому токен Vercel не можна записати у файл
  workflow? Навіщо токену обмежений термін дії?
- Що роблять `vercel pull`, `vercel build` і `vercel deploy --prebuilt`?
  Навіщо параметр `--prebuilt`?
- Навіщо для цього проєкту вимикати розгортання Vercel з Git? Що сталося б
  без `git.deploymentEnabled: false`?
- Чому коміт з файлом workflow перезбирає на Vercel проєкти всіх
  лабораторних?
- Навіщо `paths` в `on` і чому туди входить `package-lock.json`?
- Чому значок у §4.7 додають у гілці pull request? Що сталося б після
  злиття pull request, у якому є лише помилка та її виправлення?

## 7. Критерії готовності

Основна частина (§4.1–4.6) оцінюється в 1 бал після захисту (§6). §4.7 — ще
1 бал, теж після захисту. Цей бал додатковий: його нараховують понад 65
балів, які можна отримати за поточну роботу.

**1 бал: §4.1–4.6**

| Критерій     | Мінімальна вимога                                                                                                                                                              |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Тести        | є чотири файли тестів із §4.4; `npm test -- --run` проходить; `npm run check:tests` показує «Спіймано 8 з 8»; тести дотримуються правил для тестів з §4.2                       |
| TypeScript   | у `src/` немає файлів `.js` і `.jsx`; `npm run typecheck` проходить без помилок; `npm run test:given -- --run` показує 3 тести з 3; `npm run test:types` проходить без помилок |
| Якість       | `npm run lint` проходить без помилок і попереджень; `npm run format:check` і `npm run build` проходять без помилок                                                             |
| Готові файли | файли в `tests/`, `server/` і `checks/`, а також `vite.config.ts` і `tsconfig.test.json` не змінено в жодному коміті (перевірка — §4.6, крок 2)                               |
| GitHub       | історія комітів відповідає §4.6, крок 2: коміт стартового проєкту, окремий коміт для кожного файлу тестів і коміти кроків Завдання 2                                           |
| На занятті   | коміти, зроблені на занятті, відправлено на GitHub до кінця заняття (час `git push` видно на сторінці **Activity** репозиторію); незавершене можна доробити вдома               |
| Vercel       | проєкт з Root Directory `lab-17`; на сайті є дванадцять книжок, а пошук, вибір жанру, «В обране» і форма працюють                                                              |
| AI           | правил §4.2 дотримано; у звіті вказано, чи використовували AI і для чого (§5, пункт 8)                                                                                         |
| Звіт         | у звіті є всі пункти §5                                                                                                                                                        |

**+1 бал: §4.7**

| Критерій | Мінімальна вимога                                                                                                                                                             |
| -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Workflow | `.github/workflows/lab-17.yml` запускається для push у `main` і для pull request з фільтром `paths` з §4.7; job `check` виконує всі скрипти з §4.7; job `deploy` має `needs: check` і виконується лише для push |
| Секрети  | токен і ідентифікатори Vercel зберігаються лише в секретах репозиторію; теку `.vercel` не закомічено                                                                          |
| Vercel   | `lab-17/vercel.json` вимикає розгортання з Git; останній production-деплой проєкту `react-lab-17` створив job `deploy`                                                        |
| Доказ    | у pull request job `check` червоний; після злиття на `main` jobs `check` і `deploy` зелені; три посилання є у звіті (§5, пункт 7)                                             |
| Значок   | значок workflow є на початку `lab-17/README.md` і показує зелений стан                                                                                                        |
