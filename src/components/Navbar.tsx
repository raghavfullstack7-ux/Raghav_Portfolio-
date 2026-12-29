import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#projects' },
  { label: 'Reels', href: '#reels' },
  { label: 'Code', href: '#code' },
  { label: 'Techstack', href: '#skills' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 h-16 border-b border-[#26222e]/80 bg-[#0b080c]/95">
      <div className="mx-auto flex h-full max-w-[1360px] items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-wider text-[#eae5ec] whitespace-nowrap shrink-0 transition-colors hover:text-[#5eead4]"
        >
          {PROFILE.name}
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#a7a0ae]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#5eead4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5eead4] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#5eead4] px-4 py-2 text-sm font-semibold text-[#0b080c] whitespace-nowrap shrink-0 transition-colors hover:bg-[#99f6e4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5eead4]"
          >
            Contact
          </a>
          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#26222e] text-[#eae5ec] md:hidden transition-colors hover:bg-[#191620]"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-b border-[#26222e] bg-[#0f0c12] px-6 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex h-11 items-center text-sm font-medium text-[#d4ced9] transition-colors hover:text-[#5eead4]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex h-11 items-center justify-center rounded-lg bg-[#5eead4] px-4 text-sm font-semibold text-[#0b080c]"
            >
              Contact
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
