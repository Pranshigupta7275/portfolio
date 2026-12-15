import { useState, useEffect, useRef } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'
import ThemeToggle from '../ui/ThemeToggle.jsx'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/skills', label: 'Skills' },
  { to: '/experience', label: 'Experience' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
]

const linkClass = ({ isActive }) =>
  `text-sm transition-colors hover:text-wave-100 hover:underline ${
    isActive ? 'text-wave-100' : 'text-wave-400'
  }`

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const buttonRef = useRef(null)
  const user = useSelector((s) => s.auth.user)

  // Escape closes the menu and returns focus to the toggle button.
  useEffect(() => {
    if (!open) return
    function onKey(e) {
      if (e.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const accountLink = user ? (
    <Link to="/admin" className={linkClass({ isActive: false })}>Admin</Link>
  ) : (
    <Link to="/login" className={linkClass({ isActive: false })}>Login</Link>
  )

  return (
    <header className="sticky top-0 z-50 border-b border-wave-700 bg-wave-900/80 backdrop-blur">
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="font-display text-lg font-semibold text-wave-100">
          Your<span className="text-wave-400">.</span>Name
        </Link>

        {/* Desktop links: hidden below md */}
        <ul className="hidden items-center gap-4 md:flex">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink to={l.to} end className={linkClass}>{l.label}</NavLink>
            </li>
          ))}
          <li>{accountLink}</li>
          <li>
            <ThemeToggle />
          </li>
        </ul>

        {/* Mobile toggle: hidden at md and above */}
        <button
          ref={buttonRef}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label="Toggle navigation"
          onClick={() => setOpen((v) => !v)}
          className="min-h-11 min-w-11 rounded-lg border border-wave-700 px-3 text-wave-300 hover:border-wave-500 md:hidden"
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </nav>

      {/* Mobile menu: one list, shown only when open */}
      {open && (
        <ul id="mobile-menu" className="border-t border-wave-700 bg-wave-900 md:hidden">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                end
                onClick={() => setOpen(false)}
                className="block px-6 py-3 text-wave-300 hover:bg-wave-800"
              >
                {l.label}
              </NavLink>
            </li>
          ))}
          <li>
            <div className="block px-6 py-3 hover:bg-wave-800">
              {user ? (
                <Link
                  to="/admin"
                  onClick={() => setOpen(false)}
                  className={linkClass({ isActive: false })}
                >
                  Admin
                </Link>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setOpen(false)}
                  className={linkClass({ isActive: false })}
                >
                  Login
                </Link>
              )}
            </div>
          </li>
          <li>
            <div className="block px-6 py-3 hover:bg-wave-800">
              <ThemeToggle />
            </div>
          </li>
        </ul>
      )}
    </header>
  )
}
