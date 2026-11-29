import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Спершу запускається навчальний сервер (server/browser.js): без нього на
// запити сайту до /api не було б кому відповісти. Потім <App />
// рендериться в елемент #root, як у попередніх роботах.
async function start() {
  const { startServer } = await import('../../server/browser.js')
  await startServer()
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}

start()
