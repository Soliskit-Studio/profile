// Applies a saved theme before first paint so the page does not flash the
// system theme.
try {
  const saved = localStorage.getItem('theme')
  if (saved === 'light' || saved === 'dark') {
    document.documentElement.setAttribute('data-theme', saved)
  }
} catch {
  // Storage can be denied (private browsing); the system theme applies.
}

document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement
  const toggle = document.getElementById('theme-toggle')
  const year = document.getElementById('year')

  // The page ships with a year; the visitor's current year replaces it.
  if (year) year.textContent = String(new Date().getFullYear())

  if (!(toggle instanceof HTMLButtonElement)) return

  const query = window.matchMedia('(prefers-color-scheme: dark)')

  function show(theme) {
    toggle.textContent = theme === 'dark' ? '☀️' : '🌙'
    toggle.setAttribute(
      'aria-label',
      theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
    )
    toggle.hidden = false
  }

  // Without a saved choice, CSS follows the system setting; mirror it for
  // the icon.
  function currentTheme() {
    return root.getAttribute('data-theme') ?? (query.matches ? 'dark' : 'light')
  }

  show(currentTheme())
  query.addEventListener('change', () => {
    if (!root.hasAttribute('data-theme')) show(currentTheme())
  })

  toggle.addEventListener('click', () => {
    const next = currentTheme() === 'dark' ? 'light' : 'dark'
    root.setAttribute('data-theme', next)
    show(next)
    try {
      localStorage.setItem('theme', next)
    } catch {
      // Storage can be denied (private browsing); the chosen theme still
      // applies to this page, it just may not persist.
    }
  })
})
