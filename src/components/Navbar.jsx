import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND } from '../data/bouquets';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Catalog', href: '#catalog' },
  { label: 'Custom Budget', href: '#custom-budget' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#9E9B5B]/25 bg-[#FAF5EE]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Left: Logo */}
        <a
          href="#home"
          className="flex items-center gap-3 group focus:outline-none"
          aria-label="A Little Bouquet Home"
        >
          <div className="h-11 w-11 overflow-hidden rounded-full border border-[#9E9B5B]/50 bg-[#FFFDF9] p-0.5 shadow-sm transition-transform duration-200 group-hover:scale-105">
            <img
              src="/images/logo.jpeg"
              alt="A Little Bouquet Logo"
              className="h-full w-full rounded-full object-cover"
            />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-serif text-lg font-semibold tracking-tight text-[#5C4534]">
              {BRAND.name}
            </span>
            <span className="text-[11px] font-medium tracking-wider text-[#9E9B5B] uppercase">
              {BRAND.tagline}
            </span>
          </div>
        </a>

        {/* Center: Desktop Links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#5C4534]/85 transition-colors hover:text-[#5C4534] hover:underline hover:decoration-[#F2B5C4] hover:decoration-2 hover:underline-offset-4"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Order Now + Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5">
          <a
            href={BRAND.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-[#5C4534] px-5 py-2 text-xs sm:text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#493628]"
          >
            Order Now
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-full border border-[#5C4534]/20 bg-[#FFFDF9] p-2 text-[#5C4534] md:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#9E9B5B]/20 bg-[#FFFDF9] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-medium text-[#5C4534] transition-colors hover:bg-[#F7D1DA]/40"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
