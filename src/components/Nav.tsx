import { NavLink } from 'react-router-dom'

const linkBase =
  'px-3 py-1.5 rounded-full text-sm font-medium transition-colors whitespace-nowrap'
const linkActive = 'bg-accent/15 text-accent'
const linkIdle = 'text-slate-300 hover:text-white hover:bg-white/5'

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-edge/70 bg-void/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <NavLink to="/" className="flex items-center gap-2 shrink-0">
          <svg width="26" height="26" viewBox="0 0 64 64" className="shrink-0">
            <circle cx="32" cy="32" r="4" fill="#7dd3fc" />
            <g fill="none" stroke="#c084fc" strokeWidth="2.5">
              <ellipse cx="32" cy="32" rx="28" ry="11" />
              <ellipse cx="32" cy="32" rx="28" ry="11" transform="rotate(60 32 32)" />
              <ellipse cx="32" cy="32" rx="28" ry="11" transform="rotate(120 32 32)" />
            </g>
            <circle cx="58" cy="32" r="3" fill="#f472b6" />
          </svg>
          <span className="font-semibold tracking-tight text-white">
            Quantum<span className="text-accent">Playground</span>
          </span>
        </NavLink>
        <nav className="flex items-center gap-1 overflow-x-auto">
          <NavLink to="/" end className={({ isActive }) => `${linkBase} ${isActive ? linkActive : linkIdle}`}>
            Home
          </NavLink>
          <NavLink to="/notes" className={({ isActive }) => `${linkBase} ${isActive ? linkActive : linkIdle}`}>
            Lecture Notes
          </NavLink>
          <NavLink to="/simulations" className={({ isActive }) => `${linkBase} ${isActive ? linkActive : linkIdle}`}>
            Simulations
          </NavLink>
          <a
            href="https://github.com/KrAzad0/Kumar-Azad-Workspace-July-2026"
            target="_blank"
            rel="noreferrer"
            className={`${linkBase} ${linkIdle} hidden sm:inline-block`}
          >
            GitHub ↗
          </a>
        </nav>
      </div>
    </header>
  )
}
