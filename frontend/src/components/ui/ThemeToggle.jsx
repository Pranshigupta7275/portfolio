import { useTheme } from '../../hooks/useTheme.js'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      aria-pressed={isDark}
      className="relative inline-flex h-6 w-12 items-center rounded-full border border-wave-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-wave-400 focus:ring-offset-2 focus:ring-offset-wave-900 hover:border-wave-500"
    >
      <span
        className={`pointer-events-none block h-5 w-5 rounded-full bg-wave-100 shadow-sm transition-transform duration-200 ease-out ${
          isDark ? 'translate-x-5' : 'translate-x-1'
        }`}
      />
    </button>
  )
}
