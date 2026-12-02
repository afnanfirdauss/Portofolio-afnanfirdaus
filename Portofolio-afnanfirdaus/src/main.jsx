import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const loader = document.getElementById('site-loader')
const numberEl = document.getElementById('site-loader-number')
const barFillEl = document.getElementById('site-loader-bar-fill')

const hideLoader = () => {
  document.documentElement.classList.add('page-loaded')
  if (!loader) return
  loader.classList.add('is-hidden')
  loader.addEventListener('transitionend', () => loader.remove(), { once: true })
  // Fallback if transition is disabled or doesn't fire.
  setTimeout(() => loader.remove(), 600)
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

const MIN_LOADER_TIME = 900
const start = performance.now()
let current = 0
let rafId

const setNumber = (value) => {
  current = value
  if (numberEl) numberEl.textContent = String(value)
  if (barFillEl) barFillEl.style.width = `${value}%`
}

const animateNumber = () => {
  const elapsed = performance.now() - start
  const progress = Math.min(elapsed / MIN_LOADER_TIME, 1)
  const next = Math.round(progress * 100)
  if (next !== current) setNumber(next)
  if (progress < 1) {
    rafId = requestAnimationFrame(animateNumber)
  }
}

rafId = requestAnimationFrame(animateNumber)

const finish = () => {
  const elapsed = performance.now() - start
  const remaining = Math.max(0, MIN_LOADER_TIME - elapsed)
  setTimeout(() => {
    cancelAnimationFrame(rafId)
    setNumber(100)
    setTimeout(hideLoader, 120)
  }, remaining)
}

if (document.readyState === 'complete') {
  finish()
} else {
  window.addEventListener('load', finish, { once: true })
}
