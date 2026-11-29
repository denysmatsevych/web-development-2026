import { useSyncExternalStore } from 'react'

// Вкладки панелі над сторінкою: якими засобами сайт надсилає запити до
// сервера. Сторінки у вкладках однакові, різняться лише хуки даних
// (useApi.js). Обрана вкладка зберігається в localStorage під ключем
// api-tab, тож лишається після перезавантаження сторінки, а тести, які
// очищають localStorage, починають з першої вкладки.
export const tabs = [
  { id: 'fetch', label: 'fetch' },
  { id: 'axios', label: 'Axios' },
  { id: 'query', label: 'TanStack Query' },
]

const KEY = 'api-tab'
const listeners = new Set()

export function getTab() {
  const saved = localStorage.getItem(KEY)
  return tabs.some((tab) => tab.id === saved) ? saved : tabs[0].id
}

export function setTab(id) {
  localStorage.setItem(KEY, id)
  listeners.forEach((listener) => listener())
}

function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

// Хук для компонентів: id обраної вкладки; компонент рендериться знову,
// коли вкладку змінюють.
export function useTab() {
  return useSyncExternalStore(subscribe, getTab)
}
