import { useEffect, useState } from 'react'

// Keep in sync with the inline script in index.html, which sets the theme before first paint.
// Light / dark mode. Remembers the visitor's choice; first visit follows their OS setting.
function initialTheme() {
  try {
    const saved = localStorage.getItem('theme')
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    // storage unavailable — fall through to OS preference
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export default function useTheme() {
  const [theme, setTheme] = useState(initialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  // Save only an explicit choice, so other visitors keep following their OS setting
  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    try {
      localStorage.setItem('theme', next)
    } catch {
      // ignore
    }
  }
  return { theme, toggle }
}
