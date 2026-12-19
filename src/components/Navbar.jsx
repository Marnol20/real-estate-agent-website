import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { AGENT_INFO, NAV_LINKS } from '../data/portfolioData';

export default function Navbar({ onInquireClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-luxury ${
        scrolled || mobileOpen
          ? 'bg-charcoal/95 shadow-lg shadow-black/15 backdrop-blur-md border-b border-white/10'
          : 'bg-gradient-to-b from-charcoal/80 via-charcoal/40 to-transparent'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="luxury-container flex h-20 items-center justify-between"
      >
        {/* Personal Branding */}
        <a
          href="#home"
          className="group flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-sm"
        >
          <span className="font-serif text-2xl font-semibold tracking-wider text-gold transition-colors group-hover:text-gold-light">
            {AGENT_INFO.brandMark}
          </span>
          <span className="hidden h-5 w-px bg-white/20 sm:inline-block" />
          <div className="hidden flex-col sm:flex">
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-white">
              {AGENT_INFO.brandName}
            </span>
            <span className="text-[10px] tracking-[0.14em] text-ivory/60 uppercase">
              {AGENT_INFO.position}
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="relative py-2 text-xs font-medium uppercase tracking-[0.16em] text-ivory/85 transition-colors duration-300 hover:text-gold after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden lg:block">
          <a
            href="#contact"
            onClick={(e) => {
              if (onInquireClick) {
                e.preventDefault();
                onInquireClick();
              }
            }}
            className="btn-gold px-6 py-2.5 text-[11px]"
          >
            Inquire Now
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center border border-white/20 text-white transition-colors hover:border-gold hover:text-gold lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <div
        id="mobile-navigation"
        className={`overflow-hidden border-t border-white/10 bg-charcoal transition-all duration-300 ease-luxury lg:hidden ${
          mobileOpen ? 'max-h-[420px] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="luxury-container flex flex-col gap-1 py-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleLinkClick}
              className="border-b border-white/5 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-ivory/90 transition-colors hover:text-gold"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => {
              setMobileOpen(false);
              if (onInquireClick) {
                e.preventDefault();
                onInquireClick();
              }
            }}
            className="btn-gold mt-5 w-full"
          >
            Inquire Now
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}
