---
number: 15
title: "Оптимізація продуктивності: мемоізація компонентів та обчислень, React Compiler (Частина 1)"
summary: "Двадцять завдань з аналізу коду з вибором однієї відповіді з чотирьох. У першій частині ви визначаєте, що запускає рендеринг, у якому порядку React викликає компоненти й виконує ефекти і яке значення стану бачить код. У другій — коли React зберігає компонент і його стан, а коли створює заново, як прибрати зайві рендеринги композицією, key, memo, useMemo і useCallback і що робить React Compiler."
discipline: "«Розробка вебзастосунків на React»"
level: "3 курс, спеціальність «Комп'ютерні науки»"
format: "Індивідуально"
duration: "2 академічні години (практична частина — близько 80 хвилин; самостійна робота — 2 години)"
updated: 2026-12-01
handout: /uk/react/labs/lab-15.pdf
---

> **Примітка щодо актуальності.** Документ підготовлено станом на 1 грудня
> 2026 року: React 19, React Compiler 1, ESLint з `eslint-plugin-react-hooks`
> 7. У разі відмінностей орієнтуйтеся на документацію React за посиланнями в
> §2.

## 1. Мета роботи

Навчитися читати дерево компонентів так, як його читає React, і зменшувати
роботу, яку React виконує:

- пояснювати, що запускає рендеринг компонента, у якому порядку React
  викликає компоненти й виконує ефекти та яке значення стану бачить код;
- визначати, які компоненти рендеряться після зміни стану;
- пояснювати, коли React зберігає компонент і його стан, а коли створює
  компонент заново, і як це залежить від `key`, позиції й типу компонента;
- вибирати спосіб прибрати зайві рендеринги: композицію, `key`, `memo`,
  `useMemo` чи `useCallback`, і знати, коли ці засоби не допомагають;
- пояснювати, що робить React Compiler і чому він пропускає компонент, який
  порушує правила React.

**Очікуваний результат:** вибрані відповіді на 20 завдань (§4) і вміння
пояснити кожну на усному захисті (§5).

## 2. Корисні посилання

Сторінки нижче англійською. Перед заняттям прочитайте сторінки 1, 2 і 4.
Решту відкривайте, коли до них відсилає завдання.

1. React: [Render and Commit](https://react.dev/learn/render-and-commit) —
   що запускає рендеринг, що React робить під час нього й після нього, коли
   він змінює сторінку (§4.2).
2. React: [State as a Snapshot](https://react.dev/learn/state-as-a-snapshot) і
   [Queueing a Series of State Updates](https://react.dev/learn/queueing-a-series-of-state-updates) —
   яке значення стану бачить обробник, і що React робить з кількома
   викликами `setState` підряд (§4.2).
3. React: [`StrictMode`](https://react.dev/reference/react/StrictMode) — що
   додає `<StrictMode>` у розробці (§4.2).
4. React: [Preserving and Resetting State](https://react.dev/learn/preserving-and-resetting-state) —
   коли React зберігає стан компонента, а коли скидає, і способи скинути
   його (§4.3).
5. React: [Rendering Lists](https://react.dev/learn/rendering-lists) —
   `key` у списку й чому не можна брати за `key` індекс (§4.3).
6. React: [`memo`](https://react.dev/reference/react/memo) — пропуск
   рендерингу компонента, чиї props не змінилися; розділ «Should you add
   memo everywhere?» (§4.3).
7. React: [`useMemo`](https://react.dev/reference/react/useMemo) і
   [`useCallback`](https://react.dev/reference/react/useCallback) —
   запам'ятовування значення й функції (§4.3).
8. React: [Introduction](https://react.dev/learn/react-compiler/introduction)
   до React Compiler — що він робить і як перевірити, що він обробив
   компонент (§4.3).
9. React: [Rules of React](https://react.dev/reference/rules) — правила, яких
   має дотримуватися код, щоб компілятор міг його оптимізувати (§4.3).
10. Dan Abramov: [Before You memo()](https://overreacted.io/before-you-memo/) —
    два способи прибрати зайвий рендеринг без `memo` (§4.3).
11. Developer Way: [React re-renders guide](https://www.developerway.com/posts/react-re-renders-guide),
    [The mystery of React Element, children, parents and re-renders](https://www.developerway.com/posts/react-elements-children-parents),
    [How to useMemo and useCallback: you can remove most of them](https://www.developerway.com/posts/how-to-use-memo-use-callback),
    [React reconciliation](https://www.developerway.com/posts/reconciliation-in-react)
    і [React key attribute](https://www.developerway.com/posts/react-key-attribute)
    — ті самі теми докладніше; за бажанням (§4.2, §4.3).

Основна література програми — книга Nadia Makarevich _Advanced React_. Вона
платна, але її розділи про ці теми мають безкоштовні відповідники в блозі
авторки (посилання 11).

## 3. Завдання лабораторної роботи

1. Прочитати, як виконувати завдання (§4.1).
2. **Частина 1.** Процес рендерингу: завдання 1.1–1.9 (§4.2).
3. **Частина 2.** Reconciliation і мемоізація: завдання 2.1–2.11 (§4.3).
4. Усний захист: викладач викликає студента й опитує за завданнями (§5).

**Усі завдання виконуються на занятті (орієнтовно 80 хвилин) і разом
оцінюються в 1 бал після захисту (§5). Звіт не надсилається.**

## 4. Хід виконання роботи

### 4.1. Як виконувати завдання

Кожне завдання має умову, код і чотири варіанти відповіді, з яких
правильний один. Прочитайте код, визначте, що він робить, і виберіть
варіант.

**Рендеринг** — виклик React-ом функції компонента. Рядок `console.log` у
тілі компонента виконується під час кожного такого виклику, тож рядки в
консолі показують, які компоненти React викликав і в якому порядку.

Що діє в усіх завданнях, якщо умова не каже інакше:

- застосунок запущено в режимі розробки (`npm run dev`), React 19;
- компонент завдання рендериться без `<StrictMode>`;
- рядок консолі — аргументи виклику `console.log`, з'єднані пробілом:
  `console.log("C", count)` при `count`, що дорівнює 1, дає рядок `C 1`;
- варіанти перелічують рядки консолі через кому в порядку їх появи;
  «нічого» означає, що консоль нічого не виведе;
- якщо в завданні кілька дій, кожна дія у варіанті — окремий рядок:
  «Відкриваємо сторінку: …» — рядки консолі під час першого показу,
  «Натискаємо на «+1»: …» — лише рядки, що з'явилися після цього
  натискання, а не всі від відкриття сторінки.

**AI не використовується.** Мета завдань — навчитися читати код так, як
його читає React; відповідь, яку дав AI, не показує, чи ви це вмієте. Не
запускайте код завдань: відповідайте, читаючи його.

### 4.2. Частина 1: процес рендерингу

У цій частині потрібно визначити, які компоненти React викликає після зміни
стану, у якому порядку виконуються компоненти й ефекти, скільки разів і з
яким значенням.

#### Завдання 1.1. Лічильник у батьківському компоненті

**Довідка:** [Render and Commit](https://react.dev/learn/render-and-commit).

У цьому завданні потрібно визначити, які компоненти React рендерить знову
після зміни стану батьківського компонента. Користувач натискає на кнопку
«+1» один раз.

Виберіть рядки, які з'являться в консолі після натискання.

```jsx
import { useState } from "react";

function B() {
  console.log("B");
  return <p>B</p>;
}

function A() {
  console.log("A");
  return <B />;
}

function C({ count }) {
  console.log("C", count);
  return <p>C: {count}</p>;
}

export default function App() {
  const [count, setCount] = useState(0);
  console.log("App");

  return (
    <>
      <button onClick={() => setCount(count + 1)}>+1</button>
      <A />
      <C count={count} />
    </>
  );
}
```

Варіанти відповіді (одна правильна):

- А. App
- Б. C 1
- В. App, C 1
- Г. App, A, B, C 1

#### Завдання 1.2. Порядок рендерингу й ефектів на трьох рівнях

**Довідка:** [Render and Commit](https://react.dev/learn/render-and-commit),
[`useEffect`](https://react.dev/reference/react/useEffect).

У цьому завданні потрібно визначити, у якому порядку React викликає
компоненти й виконує ефекти і які ефекти виконуються знову після зміни
стану. Користувач відкриває сторінку й натискає на кнопку «+1» один раз.

Виберіть варіант, у якому правильно подано рядки консолі під час відкриття
сторінки й після натискання.

```jsx
import { useEffect, useState } from "react";

function C() {
  console.log("C");
  useEffect(() => {
    console.log("effect C");
  }, []);
  return <p>C</p>;
}

function B() {
  console.log("B");
  useEffect(() => {
    console.log("effect B");
  });
  return <C />;
}

export default function A() {
  const [n, setN] = useState(0);
  console.log("A");
  useEffect(() => {
    console.log("effect A");
  }, [n]);

  return (
    <>
      <button onClick={() => setN(n + 1)}>+1</button>
      <B />
    </>
  );
}
```

Варіанти відповіді (одна правильна):

- А. Відкриваємо сторінку: A, B, C, effect A, effect B, effect C\
  Натискаємо на «+1»: A, B, C, effect A, effect B
- Б. Відкриваємо сторінку: A, B, C, effect C, effect B, effect A\
  Натискаємо на «+1»: A, B, C, effect B, effect A
- В. Відкриваємо сторінку: A, effect A, B, effect B, C, effect C\
  Натискаємо на «+1»: A, effect A, B, effect B, C
- Г. Відкриваємо сторінку: A, B, C, effect C, effect B, effect A\
  Натискаємо на «+1»: A, B, C, effect C, effect B, effect A

#### Завдання 1.3. Обгортка зі станом і вмістом у `children`

**Довідка:** [Passing JSX as children](https://react.dev/learn/passing-props-to-a-component#passing-jsx-as-children),
[The mystery of React Element, children, parents and re-renders](https://www.developerway.com/posts/react-elements-children-parents).

У цьому завданні потрібно визначити, які компоненти рендеряться, коли
змінюється стан компонента, що отримує частину вмісту через `children`.
Користувач натискає на кнопку «+1» один раз.

Виберіть рядки, які з'являться в консолі після натискання.

```jsx
import { useState } from "react";

function B() {
  console.log("B");
  return <p>B</p>;
}

function C() {
  console.log("C");
  return <p>C</p>;
}

function Panel({ children }) {
  const [count, setCount] = useState(0);
  console.log("Panel");

  return (
    <section>
      <button onClick={() => setCount(count + 1)}>+1</button>
      <span>{count}</span>
      {children}
      <C />
    </section>
  );
}

export default function App() {
  console.log("App");

  return (
    <Panel>
      <B />
    </Panel>
  );
}
```

Варіанти відповіді (одна правильна):

- А. App, Panel, B, C
- Б. Panel, B, C
- В. Panel, C
- Г. Panel

#### Завдання 1.4. Той самий вміст, стан у батьківському компоненті

**Довідка:** [Render and Commit](https://react.dev/learn/render-and-commit),
[The mystery of React Element, children, parents and re-renders](https://www.developerway.com/posts/react-elements-children-parents).

У цьому завданні потрібно визначити, які компоненти рендеряться, коли стан
лежить у компоненті, що створює і `Panel`, і її `children`. Дерево таке
саме, як у завданні 1.3, але стан перенесено з `Panel` в `App`. Користувач
натискає на кнопку «+1» один раз.

Виберіть рядки, які з'являться в консолі після натискання.

```jsx
import { useState } from "react";

function B() {
  console.log("B");
  return <p>B</p>;
}

function C() {
  console.log("C");
  return <p>C</p>;
}

function Panel({ children }) {
  console.log("Panel");

  return (
    <section>
      {children}
      <C />
    </section>
  );
}

export default function App() {
  const [count, setCount] = useState(0);
  console.log("App");

  return (
    <>
      <button onClick={() => setCount(count + 1)}>+1</button>
      <span>{count}</span>
      <Panel>
        <B />
      </Panel>
    </>
  );
}
```

Варіанти відповіді (одна правильна):

- А. App, Panel, B, C
- Б. App
- В. App, Panel, C
- Г. App, Panel

#### Завдання 1.5. Кілька викликів `setState` в одному обробнику

**Довідка:** [State as a Snapshot](https://react.dev/learn/state-as-a-snapshot),
[Queueing a Series of State Updates](https://react.dev/learn/queueing-a-series-of-state-updates).

У цьому завданні потрібно визначити, що виведе консоль, коли обробник
кліку тричі викликає функцію оновлення стану. Користувач відкриває
сторінку, натискає на кнопку «Натиснути», а потім натискає на неї ще раз.

Виберіть варіант, у якому правильно подано рядки консолі під час відкриття
сторінки й після кожного натискання.

```jsx
import { useState } from "react";

export default function Counter() {
  const [n, setN] = useState(0);
  console.log("render", n);

  function handleClick() {
    setN(n + 1);
    setN((current) => current * 3);
    setN(n + 2);
  }

  return (
    <>
      <button onClick={handleClick}>Натиснути</button>
      <span>{n}</span>
    </>
  );
}
```

Варіанти відповіді (одна правильна):

- А. Відкриваємо сторінку: render 0\
  Натискаємо на «Натиснути»: render 1, render 3, render 2\
  Натискаємо на «Натиснути» ще раз: render 3, render 9, render 4
- Б. Відкриваємо сторінку: render 0\
  Натискаємо на «Натиснути»: render 5\
  Натискаємо на «Натиснути» ще раз: render 20
- В. Відкриваємо сторінку: render 0\
  Натискаємо на «Натиснути»: render 2\
  Натискаємо на «Натиснути» ще раз: render 4
- Г. Відкриваємо сторінку: render 0\
  Натискаємо на «Натиснути»: render 3\
  Натискаємо на «Натиснути» ще раз: render 12

#### Завдання 1.6. Значення стану в обробнику і в таймері

**Довідка:** [State as a Snapshot](https://react.dev/learn/state-as-a-snapshot).

У цьому завданні потрібно визначити, яке значення стану бачать обробник
кліку й таймер, створений в обробнику. Користувач натискає на кнопку «+1»
один раз і чекає секунду.

Виберіть рядки, які з'являться в консолі після натискання за цю секунду.

```jsx
import { useState } from "react";

export default function ValueInHandlerAndTimer() {
  const [n, setN] = useState(0);
  console.log("render", n);

  function handleClick() {
    setN(n + 1);
    console.log("handler", n);
    setTimeout(() => {
      console.log("timeout", n);
    }, 1000);
  }

  return (
    <>
      <button onClick={handleClick}>+1</button>
      <span>{n}</span>
    </>
  );
}
```

Варіанти відповіді (одна правильна):

- А. handler 1, render 1, timeout 1
- Б. render 1, handler 1, timeout 1
- В. handler 0, render 1, timeout 1
- Г. handler 0, render 1, timeout 0

#### Завдання 1.7. Той самий об'єкт і копія в стані

**Довідка:** [`useState`: setting state to the same value](https://react.dev/reference/react/useState#setstate),
[Updating Objects in State](https://react.dev/learn/updating-objects-in-state).

У цьому завданні потрібно визначити, коли виклик функції оновлення стану з
об'єктом запускає рендеринг. Користувач натискає на кнопку «Те саме», а
потім на кнопку «Копія».

Виберіть рядки, які з'являться в консолі після кожного натискання.

```jsx
import { useState } from "react";

function Badge({ name }) {
  console.log("Badge");
  return <p>{name}</p>;
}

export default function Profile() {
  const [user, setUser] = useState({ name: "Оля" });
  console.log("Profile");

  return (
    <>
      <button onClick={() => setUser(user)}>Те саме</button>
      <button onClick={() => setUser({ ...user })}>Копія</button>
      <Badge name={user.name} />
    </>
  );
}
```

Варіанти відповіді (одна правильна):

- А. Натискаємо на «Те саме»: Profile, Badge\
  Натискаємо на «Копія»: Profile, Badge
- Б. Натискаємо на «Те саме»: нічого\
  Натискаємо на «Копія»: Profile, Badge
- В. Натискаємо на «Те саме»: нічого\
  Натискаємо на «Копія»: Profile
- Г. Натискаємо на «Те саме»: нічого\
  Натискаємо на «Копія»: нічого

#### Завдання 1.8. Строгий режим

**Довідка:** [`StrictMode`](https://react.dev/reference/react/StrictMode).

У цьому завданні потрібно визначити, що змінює `<StrictMode>` у режимі
розробки. На відміну від решти завдань, дерево загорнуте в `<StrictMode>`.
Користувач відкриває сторінку й натискає на кнопку «+1» один раз.

Виберіть варіант, у якому правильно подано рядки консолі під час відкриття
сторінки й після натискання.

```jsx
import { StrictMode, useState } from "react";

function B() {
  console.log("B");
  return <p>B</p>;
}

function A() {
  const [n, setN] = useState(0);
  console.log("A");

  return (
    <>
      <button onClick={() => setN(n + 1)}>+1</button>
      <span>{n}</span>
      <B />
    </>
  );
}

export default function StrictModeTree() {
  return (
    <StrictMode>
      <A />
    </StrictMode>
  );
}
```

Варіанти відповіді (одна правильна):

- А. Відкриваємо сторінку: A, B\
  Натискаємо на «+1»: A, B
- Б. Відкриваємо сторінку: A, A, B, B\
  Натискаємо на «+1»: A, B
- В. Відкриваємо сторінку: A, B, A, B\
  Натискаємо на «+1»: A, B, A, B
- Г. Відкриваємо сторінку: A, A, B, B\
  Натискаємо на «+1»: A, A, B, B

#### Завдання 1.9. Читання `ref` під час рендерингу

**Довідка:** [Referencing Values with Refs](https://react.dev/learn/referencing-values-with-refs),
[Manipulating the DOM with Refs](https://react.dev/learn/manipulating-the-dom-with-refs),
[`react-hooks/refs`](https://react.dev/reference/eslint-plugin-react-hooks/lints/refs).

У цьому завданні потрібно визначити, що бачить код, який читає
`ref.current` під час рендерингу і в ефекті. Правило ESLint
`react-hooks/refs` забороняє читати `ref` під час рендерингу; у цьому коді
це зроблено навмисно. Користувач відкриває сторінку й натискає на кнопку
«Далі» один раз.

Виберіть варіант, у якому правильно подано рядки консолі під час відкриття
сторінки й після натискання.

```jsx
import { useEffect, useRef, useState } from "react";

export default function RefTextInRender() {
  const [step, setStep] = useState(0);
  const pRef = useRef(null);

  console.log("render", pRef.current?.textContent);

  useEffect(() => {
    console.log("effect", pRef.current?.textContent);
  });

  return (
    <>
      <p ref={pRef}>Крок {step}</p>
      <button onClick={() => setStep(step + 1)}>Далі</button>
    </>
  );
}
```

Варіанти відповіді (одна правильна):

- А. Відкриваємо сторінку: render undefined, effect Крок 0\
  Натискаємо на «Далі»: render Крок 0, effect Крок 1
- Б. Відкриваємо сторінку: render Крок 0, effect Крок 0\
  Натискаємо на «Далі»: render Крок 1, effect Крок 1
- В. Відкриваємо сторінку: render undefined, effect Крок 0\
  Натискаємо на «Далі»: render undefined, effect Крок 1
- Г. Відкриваємо сторінку: render undefined, effect undefined\
  Натискаємо на «Далі»: render Крок 0, effect Крок 0

### 4.3. Частина 2: reconciliation і мемоізація

**Reconciliation** — те, як React порівнює новий результат рендерингу зі
старим, щоб вирішити, які компоненти й елементи залишити, оновити чи
створити заново. **Мемоізація** — запам'ятовування результату виклику, щоб
не рахувати його знову з тими самими вхідними даними. **React Compiler** —
інструмент збірки (плагін Babel), який аналізує компоненти й хуки та додає
мемоізацію сам, тож у коді не потрібні `memo`, `useMemo` і `useCallback`.

У цій частині потрібно визначити, коли React зберігає компонент зі станом,
а коли створює його заново (2.1–2.3), вибрати зміну, яка прибирає зайву
роботу (2.4–2.9), і пояснити, що робить React Compiler (2.10–2.11).

#### Завдання 2.1. Індекс як `key` у списку

**Довідка:** [Rendering Lists: Keeping list items in order with `key`](https://react.dev/learn/rendering-lists#keeping-list-items-in-order-with-key),
[React key attribute](https://www.developerway.com/posts/react-key-attribute).

У цьому завданні потрібно визначити, що React робить з елементами списку,
у яких `key` — індекс, коли з початку списку видаляють елемент. `bornAs` —
назва, з якою створено екземпляр компонента: її бачать рядки `mount` і
`unmount`. Користувач вписує «привіт» у поле рядка A, а потім натискає на
кнопку «Видалити перший».

Виберіть варіант, у якому правильно вказано дві речі: які рядки з'являться
в консолі після натискання і в якому полі після цього буде текст «привіт».

```jsx
import { useEffect, useState } from "react";

function Item({ name }) {
  const [bornAs] = useState(name);
  console.log("Item", name);

  useEffect(() => {
    console.log("mount", bornAs);
    return () => console.log("unmount", bornAs);
  }, [bornAs]);

  return (
    <li>
      {name}: <input />
    </li>
  );
}

export default function IndexKeyList() {
  const [names, setNames] = useState(["A", "B", "C"]);

  return (
    <>
      <button onClick={() => setNames(names.slice(1))}>
        Видалити перший
      </button>
      <ul>
        {names.map((name, index) => (
          <Item key={index} name={name} />
        ))}
      </ul>
    </>
  );
}
```

Варіанти відповіді (одна правильна):

- А. Натискаємо на «Видалити перший»: Item B, Item C, unmount A\
  Текст «привіт»: зник разом із рядком A
- Б. Натискаємо на «Видалити перший»: Item B, Item C, unmount A, unmount B, unmount C, mount B, mount C\
  Текст «привіт»: зник, обидва поля порожні
- В. Натискаємо на «Видалити перший»: Item B, Item C, unmount C\
  Текст «привіт»: у полі рядка B
- Г. Натискаємо на «Видалити перший»: Item B, Item C, unmount C\
  Текст «привіт»: зник, обидва поля порожні

#### Завдання 2.2. Той самий компонент в іншій гілці і в іншій обгортці

**Довідка:** [Preserving and Resetting State](https://react.dev/learn/preserving-and-resetting-state),
[React reconciliation](https://www.developerway.com/posts/reconciliation-in-react).

У цьому завданні потрібно визначити, коли React зберігає стан компонента
`Counter`, а коли створює його заново. Користувач натискає на кнопку «+1»
(лічильник показує «Pro: 1»), потім на кнопку «Режим», потім на кнопку
«Рамка».

Виберіть рядки, які з'являться в консолі після натискання на «Режим» і
після натискання на «Рамка».

```jsx
import { useEffect, useState } from "react";

function Counter({ label }) {
  const [count, setCount] = useState(0);
  console.log("Counter", label, count);

  useEffect(() => {
    console.log("mount Counter");
    return () => console.log("unmount Counter");
  }, []);

  return (
    <>
      <button onClick={() => setCount(count + 1)}>+1</button>
      <span>
        {label}: {count}
      </span>
    </>
  );
}

export default function SamePositionOtherWrapper() {
  const [pro, setPro] = useState(true);
  const [framed, setFramed] = useState(false);

  const counter = pro ? (
    <Counter label="Pro" />
  ) : (
    <Counter label="Basic" />
  );

  return (
    <>
      <button onClick={() => setPro(!pro)}>Режим</button>
      <button onClick={() => setFramed(!framed)}>Рамка</button>
      {framed ? <div className="frame">{counter}</div> : counter}
    </>
  );
}
```

Варіанти відповіді (одна правильна):

- А. Натискаємо на «Режим»: Counter Basic 1\
  Натискаємо на «Рамка»: Counter Basic 0, unmount Counter, mount Counter
- Б. Натискаємо на «Режим»: Counter Basic 1\
  Натискаємо на «Рамка»: Counter Basic 1
- В. Натискаємо на «Режим»: Counter Basic 0, unmount Counter, mount Counter\
  Натискаємо на «Рамка»: Counter Basic 0
- Г. Натискаємо на «Режим»: Counter Basic 0, unmount Counter, mount Counter\
  Натискаємо на «Рамка»: Counter Basic 0, unmount Counter, mount Counter

#### Завдання 2.3. Компонент, оголошений усередині компонента

**Довідка:** [Different components at the same position reset state](https://react.dev/learn/preserving-and-resetting-state#different-components-at-the-same-position-reset-state),
[`react-hooks/static-components`](https://react.dev/reference/eslint-plugin-react-hooks/lints/static-components).

У цьому завданні потрібно визначити, що відбувається з компонентом,
оголошеним усередині іншого компонента, коли батьківський рендериться знову.
Правило ESLint `react-hooks/static-components` забороняє так оголошувати
компоненти; у цьому коді це зроблено навмисно. Компонент `Row` показує
поле введення. Користувач вписує в це поле «привіт», а потім натискає на
кнопку «+1».

Виберіть варіант, у якому правильно вказано дві речі: які рядки з'являться
в консолі після натискання і чи залишиться в полі текст «привіт».

```jsx
import { useEffect, useState } from "react";

export default function ComponentInsideComponent() {
  const [n, setN] = useState(0);
  console.log("App", n);

  function Row() {
    console.log("Row");

    useEffect(() => {
      console.log("mount Row");
      return () => console.log("unmount Row");
    }, []);

    return <input placeholder="Впишіть текст" />;
  }

  return (
    <>
      <button onClick={() => setN(n + 1)}>+1</button>
      <Row />
    </>
  );
}
```

Варіанти відповіді (одна правильна):

- А. Натискаємо на «+1»: App 1, Row\
  Текст «привіт»: залишається в полі
- Б. Натискаємо на «+1»: App 1\
  Текст «привіт»: залишається в полі
- В. Натискаємо на «+1»: App 1, Row, unmount Row, mount Row\
  Текст «привіт»: залишається в полі
- Г. Натискаємо на «+1»: App 1, Row, unmount Row, mount Row\
  Текст «привіт»: зникає, поле порожнє

#### Завдання 2.4. Повільний список і поле введення

**Довідка:** [Before You memo()](https://overreacted.io/before-you-memo/),
[Should you add `memo` everywhere?](https://react.dev/reference/react/memo#should-you-add-memo-everywhere).

У цьому завданні потрібно вибрати зміну, яка прибирає зайвий рендеринг без
мемоізації. `SlowList` — повільний список із п'ятисот рядків; він виводить
у консоль `SlowList` під час кожного рендерингу, і його код не змінюється.
Зараз кожен символ, введений у поле «Нотатка», рендерить `SlowList` знову.

Яка зміна компонента `NotePage` робить так, що введення тексту в поле
«Нотатка» не рендерить `SlowList`, а поле далі показує текст і рядок
«Символів: N» — його довжину? Зміна не повинна додавати в код `memo`,
`useMemo` чи `useCallback`.

```jsx
import { useState } from "react";
import SlowList from "./SlowList.jsx";

export default function NotePage() {
  const [note, setNote] = useState("");

  return (
    <main>
      <label>
        Нотатка
        <input value={note} onChange={(e) => setNote(e.target.value)} />
      </label>
      <p>Символів: {note.length}</p>
      <SlowList />
    </main>
  );
}
```

Варіанти відповіді (одна правильна):

- А. Зберігати текст нотатки в useRef замість useState: в onChange записувати e.target.value у ref.current, а в полі й рядку «Символів» показувати ref.current.
- Б. Додати до SlowList проп key="slow-list".
- В. Винести поле «Нотатка», рядок «Символів» і стан note в окремий компонент NoteEditor, а в NotePage рендерити NoteEditor і SlowList поруч.
- Г. Перенести SlowList у JSX вище за поле «Нотатка».

#### Завдання 2.5. Повільний список усередині контейнера з темою

**Довідка:** [Before You memo()](https://overreacted.io/before-you-memo/),
[Passing JSX as children](https://react.dev/learn/passing-props-to-a-component#passing-jsx-as-children).

У цьому завданні потрібно вибрати зміну, яка прибирає зайвий рендеринг,
коли `SlowList` лежить усередині елемента, що залежить від стану. `SlowList`
— той самий, що в завданні 2.4. Кнопка «Тема: світла» змінює атрибут
`data-theme` елемента `div`, у якому лежить `SlowList`, і кожне натискання
на неї рендерить `SlowList` знову.

Яка зміна робить так, що натискання на кнопку теми не рендерить `SlowList`,
а `div` далі має атрибут `data-theme` з поточною темою? Зміна не повинна
додавати в код `memo`, `useMemo` чи `useCallback`.

```jsx
import { useState } from "react";
import SlowList from "./SlowList.jsx";

export default function ThemedPage() {
  const [theme, setTheme] = useState("light");

  return (
    <div className="themed" data-theme={theme}>
      <button
        onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      >
        Тема: {theme === "light" ? "світла" : "темна"}
      </button>
      <SlowList />
    </div>
  );
}
```

Кожен варіант показано діаграмою: дерево компонентів і HTML-елементів після
зміни. Жовтий блок — компонент зі станом, білий — компонент без стану,
сірий — HTML-елемент. Суцільна стрілка веде від компонента чи елемента до
того, що він рендерить усередині себе. «Проп children» у блоці означає, що
компонент отримує вміст через проп `children`; пунктирна стрілка веде до
цього вмісту: елемент, який створив батьківський компонент. Так виглядає
дерево коду вище:

![Дерево коду вище. ThemedPage зі станом theme рендерить div з data-theme={theme}; у div — button «Тема: …» з onClick: setTheme і SlowList.](/uk/react/labs/lab-15/task-2-5-start.svg)

Варіанти відповіді (одна правильна):

- А. Новий компонент ThemedBox:

  ![Дерево варіанта А. ThemedPage без стану рендерить ThemedBox і передає йому children. ThemedBox зі станом theme і пропом children рендерить div з data-theme={theme}; у div — button «Тема: …» з onClick: setTheme і, пунктирною стрілкою, SlowList, отриманий через children.](/uk/react/labs/lab-15/task-2-5-a.svg)

- Б. Новий компонент ThemeButton:

  ![Дерево варіанта Б. ThemedPage без стану рендерить div з data-theme={theme}; у div — ThemeButton зі станом theme, який рендерить button «Тема: …» з onClick: setTheme, і SlowList.](/uk/react/labs/lab-15/task-2-5-b.svg)

- В. Компонент Box, оголошений усередині ThemedPage:

  ![Дерево варіанта В. ThemedPage зі станом theme рендерить Box, оголошений усередині ThemedPage, і передає йому children. Box з пропом children рендерить div з data-theme={theme}; у div — button «Тема: …» з onClick: setTheme і, пунктирною стрілкою, SlowList, отриманий через children.](/uk/react/labs/lab-15/task-2-5-c.svg)

- Г. Тема у змінній модуля замість useState:

  ![Дерево варіанта Г. ThemedPage без стану, theme — змінна модуля. ThemedPage рендерить div з data-theme={theme}; у div — button «Тема: …» з onClick: theme = … і SlowList.](/uk/react/labs/lab-15/task-2-5-d.svg)

#### Завдання 2.6. Рядки в `memo` і новий обробник

**Довідка:** [`memo`: Minimizing props changes](https://react.dev/reference/react/memo#minimizing-props-changes),
[Skipping re-rendering of components with `useCallback`](https://react.dev/reference/react/useCallback#skipping-re-rendering-of-components).

У цьому завданні потрібно визначити, чому `memo` не пропускає рендеринг, і
вибрати виправлення. Компонент `Row` обгорнуто в `memo`, але після
натискання на кнопку будь-якого рядка рендеряться всі п'ять `Row`.

Яка зміна компонента `SelectableList` робить так, що після натискання на
кнопку рядка рендеряться лише ті `Row`, у яких змінився проп `selected`?
`Row` має лишитися обгорнутим у `memo` й отримувати функцію в пропі
`onSelect`.

```jsx
import { memo, useState } from "react";

const items = [
  { id: 1, name: "Еспресо" },
  { id: 2, name: "Американо" },
  { id: 3, name: "Капучино" },
  { id: 4, name: "Лате" },
  { id: 5, name: "Флет-вайт" },
];

const Row = memo(function Row({ item, selected, onSelect }) {
  console.log("Row", item.id);

  return (
    <li>
      <button aria-pressed={selected} onClick={() => onSelect(item.id)}>
        {item.name}
      </button>
    </li>
  );
});

export default function SelectableList() {
  const [selectedId, setSelectedId] = useState(null);

  return (
    <ul>
      {items.map((item) => (
        <Row
          key={item.id}
          item={item}
          selected={item.id === selectedId}
          onSelect={(id) => setSelectedId(id)}
        />
      ))}
    </ul>
  );
}
```

Варіанти відповіді (одна правильна):

- А. Створити обробник через useCallback з порожнім масивом залежностей і передати його в onSelect.
- Б. Обгорнути масив items у useMemo.
- В. Створити обробник через useCallback із залежністю [selectedId] і передати його в onSelect.
- Г. Обгорнути в memo також компонент SelectableList.

#### Завдання 2.7. Підсумок платежів, який рахується знову

**Довідка:** [`useMemo`: Skipping expensive recalculations](https://react.dev/reference/react/useMemo#skipping-expensive-recalculations),
[How to useMemo and useCallback: you can remove most of them](https://www.developerway.com/posts/how-to-use-memo-use-callback).

У цьому завданні потрібно вибрати зміну, яка не дає обчисленню виконуватися
знову, коли його вхідні дані не змінилися. Функція `summarize` рахує
кількість і суму платежів; її код не змінюється. Зараз натискання на кнопку
«Деталі» змінює стан `showDetails`, компонент `PaymentsReport` рендериться
знову й знову викликає функцію `summarize`, хоча прапорець «Тільки
сплачені» не змінився.

Яка зміна робить так, що натискання на кнопку «Деталі» не викликає функцію
`summarize`, а кожна зміна прапорця «Тільки сплачені» викликає її рівно
один раз?

```jsx
import { useState } from "react";
import { payments } from "./payments.js";
import { summarize } from "./summarize.js";

function Details({ list }) {
  return (
    <ul>
      {list.map((p) => (
        <li key={p.id}>
          {p.who}: {p.amount} грн
        </li>
      ))}
    </ul>
  );
}

export default function PaymentsReport() {
  const [onlyPaid, setOnlyPaid] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const summary = summarize(payments, onlyPaid);

  return (
    <section>
      <label>
        <input
          type="checkbox"
          checked={onlyPaid}
          onChange={(e) => setOnlyPaid(e.target.checked)}
        />{" "}
        Тільки сплачені
      </label>
      <p>
        Платежів: {summary.count}, сума: {summary.total} грн
      </p>
      <button onClick={() => setShowDetails(!showDetails)}>Деталі</button>
      {showDetails && <Details list={summary.list} />}
    </section>
  );
}
```

Варіанти відповіді (одна правильна):

- А. Обгорнути Details у memo.
- Б. Обчислювати summary через useMemo(() => summarize(payments, onlyPaid), [onlyPaid]).
- В. Обчислювати summary через useMemo(() => summarize(payments, onlyPaid), []).
- Г. Створити getSummary = useCallback(() => summarize(payments, onlyPaid), [onlyPaid]) і в JSX викликати getSummary().

#### Завдання 2.8. Текст полів, що переходить в інше поле

**Довідка:** [Rules of keys](https://react.dev/learn/rendering-lists#rules-of-keys),
[React key attribute](https://www.developerway.com/posts/react-key-attribute).

У цьому завданні потрібно вибрати `key`, з яким React зберігає стан кожного
елемента списку. Текст, введений у поле, зберігає саме поле: `input` має
лише `defaultValue`, стану для тексту немає. Зараз, якщо вписати текст у
поле «Перше» й натиснути на кнопку «Видалити перший», цей текст
з'являється в полі «Друге».

Яке значення `key` для `Field` робить так, що після натискання на кнопки
«Видалити перший» і «Додати на початок» кожне поле зберігає свій текст, а
нове поле порожнє?

```jsx
import { useState } from "react";

function Field({ title }) {
  return (
    <li>
      <label>
        {title} <input defaultValue="" />
      </label>
    </li>
  );
}

export default function EditableList() {
  const [items, setItems] = useState([
    { id: 1, title: "Перше" },
    { id: 2, title: "Друге" },
    { id: 3, title: "Третє" },
  ]);
  const [nextId, setNextId] = useState(4);

  function addFirst() {
    setItems([{ id: nextId, title: `Нове ${nextId}` }, ...items]);
    setNextId(nextId + 1);
  }

  return (
    <>
      <button onClick={() => setItems(items.slice(1))}>
        Видалити перший
      </button>
      <button onClick={addFirst}>Додати на початок</button>
      <ul>
        {items.map((item, index) => (
          <Field key={index} title={item.title} />
        ))}
      </ul>
    </>
  );
}
```

Варіанти відповіді (одна правильна):

- А. key={item.id}
- Б. key={Math.random()}
- В. key={`${index}-${item.title}`}
- Г. Прибрати key з Field.

#### Завдання 2.9. Чернетка імені після вибору іншого контакту

**Довідка:** [Resetting state with a key](https://react.dev/learn/preserving-and-resetting-state#option-2-resetting-state-with-a-key),
[You Might Not Need an Effect](https://react.dev/learn/you-might-not-need-an-effect#resetting-all-state-when-a-prop-changes).

У цьому завданні потрібно вибрати спосіб скинути стан компонента, коли
змінився проп. Кнопки «Оля», «Ігор» і «Марія» вибирають контакт. Поле
«Ім'я» спочатку показує ім'я вибраного контакту, а потім його можна
змінити. Зараз, якщо натиснути на кнопку «Ігор», поле й далі показує «Оля».

Яка зміна робить так, що після натискання на кнопку іншого контакту поле
показує ім'я цього контакту, а текст, введений для попереднього, до нього
не переходить? Зміна не повинна додавати в код `useEffect`: ефект, який
копіює `contact.name` у стан, спрацьовує вже після рендерингу, тож поле
спочатку показує старе ім'я, а потім рендериться ще раз.

```jsx
import { useState } from "react";

const contacts = [
  { id: 1, name: "Оля" },
  { id: 2, name: "Ігор" },
  { id: 3, name: "Марія" },
];

function NameField({ contact }) {
  const [name, setName] = useState(contact.name);

  return (
    <label>
      Ім'я <input value={name} onChange={(e) => setName(e.target.value)} />
    </label>
  );
}

export default function ContactEditor() {
  const [contactId, setContactId] = useState(1);
  const contact = contacts.find((c) => c.id === contactId);

  return (
    <>
      <div role="group" aria-label="Контакти">
        {contacts.map((c) => (
          <button
            key={c.id}
            aria-pressed={c.id === contactId}
            onClick={() => setContactId(c.id)}
          >
            {c.name}
          </button>
        ))}
      </div>
      <NameField contact={contact} />
    </>
  );
}
```

Варіанти відповіді (одна правильна):

- А. У NameField замінити useState(contact.name) на useState(() => contact.name).
- Б. Рендерити NameField з key={contact.id}.
- В. У полі показувати value={contact.name} замість value={name}.
- Г. Перенести рядок const [name, setName] = useState(contact.name) з NameField у ContactEditor і передавати в NameField name і setName. Обробники кнопок контактів не змінюються.

#### Завдання 2.10. React Compiler і повільний список

**Довідка:** [React Compiler: Introduction](https://react.dev/learn/react-compiler/introduction).

У цьому завданні потрібно визначити, що React Compiler змінює в компоненті.
Для файлу нижче ввімкнено React Compiler; це початковий код компонента
`NotePage` із завдання 2.4, без ручних виправлень.

Що відбувається, коли користувач уводить текст у поле «Нотатка»?

```jsx
import { useState } from "react";
import SlowList from "./SlowList.jsx";

export default function NotePage() {
  const [note, setNote] = useState("");

  return (
    <main>
      <label>
        Нотатка
        <input value={note} onChange={(e) => setNote(e.target.value)} />
      </label>
      <p>Символів: {note.length}</p>
      <SlowList />
    </main>
  );
}
```

Варіанти відповіді (одна правильна):

- А. NotePage не рендериться: компілятор обгортає весь компонент у memo.
- Б. NotePage рендериться, а SlowList — ні: компілятор запам'ятовує елемент SlowList, який не залежить від note.
- В. Компілятор переносить стан note в окремий компонент, як у ручному виправленні завдання 2.4.
- Г. SlowList рендериться після кожного символу, як і без компілятора: компілятор не додає мемоізацію в режимі розробки.

#### Завдання 2.11. Компонент, який компілятор пропускає

**Довідка:** [Rules of React: Props and state are immutable](https://react.dev/reference/rules/components-and-hooks-must-be-pure#props-and-state-are-immutable),
[`react-hooks/immutability`](https://react.dev/reference/eslint-plugin-react-hooks/lints/immutability),
[`'use no memo'`](https://react.dev/reference/react-compiler/directives/use-no-memo).

У цьому завданні потрібно вибрати виправлення порушення правил React, через
яке React Compiler пропускає компонент `PriceList`. Компілятор розраховує,
що код дотримується правил React: наприклад, що компонент не змінює свої
props. Компонент, у якому він знаходить таке порушення, компілятор
пропускає, а ESLint (`eslint-plugin-react-hooks`) показує те саме порушення
як помилку.

React Compiler увімкнено, але компонент `PriceList` він пропускає, а ESLint
показує помилку `react-hooks/immutability`. Компонент `PriceList` отримує
масив `items` від батьківського компонента; функція `priceLabel` повертає
рядок на кшталт «Еспресо: 60 грн».

Яка зміна усуває порушення так, щоб компілятор міг обробити компонент
`PriceList`, а список показував ті самі підписи?

```jsx
import { priceLabel } from "./priceLabel.js";

export default function PriceList({ items }) {
  for (const item of items) {
    item.label = priceLabel(item);
  }

  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>{item.label}</li>
      ))}
    </ul>
  );
}
```

Варіанти відповіді (одна правильна):

- А. Додати на початок функції директиву 'use no memo'.
- Б. Додати над рядком item.label = priceLabel(item) коментар // eslint-disable-next-line react-hooks/immutability.
- В. Перенести цикл у useEffect.
- Г. Не записувати label в елементи items, а в JSX показувати priceLabel(item).

## 5. Усний захист

Робота здається усно на занятті: викладач викликає студента й опитує його.
Звіт не надсилається. Викладач називає завдання, а студент — вибраний
варіант і пояснює, чому правильний саме він і чому не підходять інші. Крім
того, викладач може поставити питання нижче, попросити розібрати новий
невеликий компонент або змінити код завдання й пояснити, що зміниться. AI
під час опитування не використовується.

Питання нижче — типові питання співбесіди frontend-розробника з тем цієї
роботи. Відповідайте на прикладах коду із завдань.

**Питання для підготовки:**

_Що запускає рендеринг_

- Що означає «компонент рендериться»? Що саме React при цьому робить?
- Що запускає рендеринг? Чи рендериться компонент, коли змінився стан його
  дочірнього компонента?
- Коли компонент рендериться, чи рендеряться його дочірні компоненти, якщо їм
  не передали props? Чому?
- Чи завжди рендеринг компонента змінює сторінку? Чим рендеринг відрізняється
  від коміту?
- У якому порядку React викликає компоненти й виконує ефекти? Що виконується
  першим: ефект дочірнього чи батьківського компонента?
- Чому рядок `console.log` у тілі компонента може вивестися, а сторінка не
  змінитися?

_`children` і композиція_

- Чому компонент, що отримує вміст як `children`, не рендерить його знову,
  коли змінюється його власний стан? Коли рендерить?
- Поясніть різницю між завданнями 1.3 і 1.4.
- Як зсунути стан нижче чи передати вміст як `children`, щоб прибрати зайві
  рендеринги? Коли цей спосіб кращий за `memo`?

_Стан: пакетне оновлення, знімки, порівняння_

- Що таке пакетне оновлення стану (batching)? Скільки рендерингів дає
  обробник із трьома викликами `setState`?
- Чим `setN(n + 1)` відрізняється від `setN(n => n + 1)`? Яке значення стану
  бачить код обробника після виклику `setN`? Яке — таймер, створений в
  обробнику?
- Що таке знімок стану (snapshot)? Чому рядок `console.log(n)` після
  `setN(n + 1)` виводить старе значення?
- Чому `setUser(user)` з тим самим об'єктом нічого не рендерить, а
  `setUser({ ...user })` рендерить? Як React порівнює нове значення зі старим
  (`Object.is`)?
- Чому не можна змінювати об'єкт у стані й викликати `setState` з ним?

_`<StrictMode>`_

- Що робить `<StrictMode>` у розробці? Що відбувається в production?
- Чому в розробці компонент викликається двічі? Які помилки це допомагає
  знайти?
- Що ще `<StrictMode>` запускає двічі, крім тіла компонента?

_Читання `ref` під час рендерингу_

- Чому не можна читати `ref.current` під час рендерингу? Що показує такий
  рядок на першому показі й на наступних?
- Чим `ref` відрізняється від стану? Що відбувається, коли змінюється
  `ref.current`?

_Reconciliation і `key`_

- Що таке reconciliation? Як React вирішує, оновити елемент чи створити
  його заново?
- Навіщо `key` у списку? Що станеться зі станом полів, якщо за `key` взяти
  індекс і видалити перший елемент?
- Чому `Math.random()` чи `crypto.randomUUID()` під час рендерингу —
  поганий `key`?
- Коли індекс як `key` безпечний?
- Чи можна використати `key` не в списку? Для чого? Як скинути стан
  компонента, коли змінився пропс?
- Чому для «ім'я контакту змінилося» не підходить `useEffect`, який скидає
  стан? Що цей спосіб робить з рендерингами?

_Позиція й тип компонента_

- Коли компонент зберігає стан, а коли втрачає його? Що важливе для React:
  тип компонента, позиція в дереві чи те, що передано в props?
- Що станеться зі станом лічильника, якщо його загорнути в `<div>`? А якщо
  змінити лише проп `label`?
- Чому не можна оголошувати компонент усередині іншого компонента? Що
  відбувається з його станом і ефектами після кожного рендерингу
  батьківського?

_`memo`, `useMemo`, `useCallback`_

- Що робить `memo`? Як він порівнює props? Чому `memo` не допомагає, якщо в
  пропі нова функція чи новий об'єкт?
- Що робить `useCallback`? Чим він відрізняється від `useMemo`? Коли
  `useCallback` без `memo` взагалі нічого не дає?
- Що таке залежності (`deps`) у `useMemo` і `useCallback`? Що станеться, якщо
  вказати порожній масив, а значення використовується?
- Як перевірити, чи обчислення варто мемоізувати? Що таке «дороге»
  обчислення за React?
- Чому мемоізація — оптимізація, а не гарантія? Що станеться, якщо React
  викине закешоване значення?
- Коли мемоізація шкодить чи не допомагає? Які способи прибрати зайвий
  рендеринг кращі за `memo` і чому?
- Для яких із завдань 2.4–2.9 правильна відповідь використовує `memo`,
  `useMemo` чи `useCallback`, а для яких — ні? Чому?

_React Compiler_

- Що робить React Compiler? Що він додає до вашого коду? Чи потрібні після
  нього `memo`, `useMemo` і `useCallback`?
- Які правила React мають виконуватися, щоб компілятор міг обробити
  компонент? Що було не так у `PriceList`?
- Що відбувається з компонентом, у якому компілятор знаходить порушення
  правил? Як це пов'язано з правилами ESLint?
- Що робить директива `'use no memo'`? Коли її доречно використати, а коли
  — ні?
- Як перевірити, що компілятор обробив компонент? Що показує позначка
  Memo ✨ у React DevTools?
- Як підключити компілятор поступово до великого проєкту?

_Profiler і DevTools_

- Як в React DevTools побачити, які компоненти рендерилися й чому?
- Що показують Highlight updates і Profiler? Що означає сіра смуга у flame
  graph?
- Як переконатися, що оптимізація допомогла? Чому не варто оптимізувати,
  нічого не вимірявши?

_Інші способи зменшити роботу_

- Що таке віртуалізація списків? Яку проблему вона розв'язує, а мемоізація —
  ні?
- Для чого `useTransition` і `useDeferredValue`? Чим вони відрізняються від
  мемоізації?

## 6. Критерії готовності

Лабораторна робота оцінюється в 1 бал після захисту (§5).

| Критерій   | Мінімальна вимога                                                                                            |
| ---------- | ------------------------------------------------------------------------------------------------------------ |
| Завдання   | вибрано відповіді на всі 20 завдань (§4)                                                                     |
| Захист     | для завдань, які обирає викладач, студент називає вибраний варіант, пояснює його й відповідає на питання §5  |
| На занятті | захист на занятті; незавершене — на відпрацюванні, як пропущене заняття                                      |
| AI         | §4.1 дотримано: AI не використовувався ні під час роботи, ні під час опитування                              |
