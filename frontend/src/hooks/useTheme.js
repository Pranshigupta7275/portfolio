import { useState, useEffect } from 'react'
import { applyTheme } from '../theme/applyTheme.js'

function getSavedTheme() {
  try {
    const saved = localStorage.getItem('theme')
    if (saved === 'light' || saved === 'dark') {
      return saved
    }
  } catch (e) {
    // localStorage unavailable; fall through to default
  }
  return 'light'
}

export function useTheme() {
  const [theme, setThemeState] = useState(getSavedTheme)

  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  function setTheme(name) {
    if (name !== 'light' && name !== 'dark') {
      return
    }
    setThemeState(name)
    try {
      localStorage.setItem('theme', name)
    } catch (e) {
      // localStorage unavailable; theme still applies in memory
    }
  }

  function toggleTheme() {
    setTheme(theme === 'light' ? 'dark' : 'light')
  }

  return { theme, toggleTheme, setTheme }
}

export function applySavedTheme() {
  applyTheme(getSavedTheme())
}
