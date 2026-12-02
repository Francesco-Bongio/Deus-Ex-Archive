import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { to: '/', label: 'Mappa' },
  { to: '/characters', label: 'Personaggi' },
  { to: '/timeline', label: 'Cronologia' },
  { to: '/augmentations', label: 'Potenziamenti' },
  { to: '/factions', label: 'Fazioni' },
  { to: '/glossary', label: 'Glossario' },
];

export function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-zinc-950/95 backdrop-blur-md border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <Link
          to="/"
          className="text-xl font-bold tracking-tight text-amber-400 whitespace-nowrap shrink-0"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Deus Ex Archive
        </Link>

        {/* Zone 2: Concise single-line nav links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-zinc-400">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                  isActive
                    ? 'text-zinc-100 border-amber-500'
                    : 'border-transparent hover:text-zinc-100'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/story"
            className="hidden sm:inline-flex items-center px-4 py-2 rounded-lg bg-amber-500 text-zinc-950 text-xs font-semibold hover:bg-amber-400 transition-colors whitespace-nowrap shrink-0"
          >
            Storia Completa
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Chiudi menu' : 'Apri menu'}
            className="lg:hidden p-2 rounded-lg border border-zinc-800 text-zinc-300 hover:text-amber-400 cursor-pointer"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-zinc-800 bg-zinc-950 px-4 py-4 space-y-2">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-amber-500/15 text-amber-300'
                    : 'text-zinc-300 hover:bg-zinc-900'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/story"
            onClick={() => setMobileOpen(false)}
            className="block text-center px-4 py-2.5 rounded-lg bg-amber-500 text-zinc-950 text-sm font-semibold mt-2"
          >
            Storia Completa
          </Link>
        </div>
      )}
    </header>
  );
}
