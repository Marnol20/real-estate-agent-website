import React from 'react';
import { AGENT_INFO, CONTACT_CONFIG, NAV_LINKS } from '../data/portfolioData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-charcoal text-ivory/80">
      <div className="luxury-container py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a href="#home" className="inline-flex items-center gap-3">
              <span className="font-serif text-3xl font-semibold tracking-wider text-gold">
                {AGENT_INFO.brandMark}
              </span>
              <span className="h-6 w-px bg-white/15" />
              <div>
                <p className="font-serif text-xl font-medium text-white">
                  {AGENT_INFO.fullName}
                </p>
                <p className="text-[11px] uppercase tracking-[0.18em] text-gold/90">
                  {AGENT_INFO.position}
                </p>
              </div>
            </a>

            <p className="mt-5 max-w-sm text-sm font-light leading-relaxed text-ivory/70">
              Featured Development:{' '}
              <span className="font-normal text-white">Kalea Heights</span> by DMCI Homes,
              Good Shepherd Road, Banawa, Guadalupe, Cebu City, Philippines.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-gold">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-ivory/75 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Links */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-gold">
              Contact Channels
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {CONTACT_CONFIG.channels.map((channel) => (
                <li key={channel.id} className="flex flex-col">
                  <span className="text-[11px] uppercase tracking-[0.14em] text-ivory/50">
                    {channel.label}
                  </span>
                  {channel.href ? (
                    <a
                      href={channel.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-ivory/80 transition-colors hover:text-gold"
                    >
                      {channel.value}
                    </a>
                  ) : (
                    <span className="text-xs italic text-ivory/60">{channel.value}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="mt-14 border-t border-white/10 pt-8">
          <p className="text-xs leading-relaxed text-ivory/60">
            <strong className="font-medium text-ivory/85">Disclaimer:</strong> This website is an
            independent personal real estate property consultant portfolio of{' '}
            {AGENT_INFO.fullName} and is not the official corporate website of DMCI Homes. All
            project names, logos, and trademarks belong to their respective owners. Placeholder
            images and editable specifications shown on this site are for illustrative layout
            purposes only until verified developer materials are provided.
          </p>

          <div className="mt-5 flex flex-col items-start justify-between gap-2 text-xs text-ivory/50 sm:flex-row sm:items-center">
            <p>
              &copy; {currentYear} {AGENT_INFO.fullName}. All rights reserved.
            </p>
            <p>Cebu City, Philippines</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
