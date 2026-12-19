import React from 'react';
import { ArrowRight, ChevronDown, MapPin } from 'lucide-react';
import { AGENT_INFO, HERO_CONTENT } from '../data/portfolioData';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-charcoal pt-20"
    >
      {/* Background Architectural Image */}
      <div className="absolute inset-0">
        <img
          src={HERO_CONTENT.image}
          alt={HERO_CONTENT.imageAlt}
          className="h-full w-full object-cover object-center scale-[1.02]"
        />
        {/* Elegant Dark Editorial Overlay for Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/70 to-charcoal/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-transparent to-charcoal/40" />
      </div>

      {/* Main Content */}
      <div className="luxury-container relative z-10 py-20 md:py-28">
        <div className="max-w-3xl animate-fade-up">
          {/* Eyebrow */}
          <a
            href={HERO_CONTENT.eyebrowMapUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Get directions to Kalea Heights on Google Maps"
            aria-label="Get directions to Kalea Heights, Cebu City, Philippines on Google Maps"
            className="mb-6 inline-flex items-center gap-2.5 border border-gold/30 bg-charcoal/50 px-4 py-1.5 backdrop-blur-sm transition-colors hover:border-gold hover:bg-charcoal/75 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold-light">
              {HERO_CONTENT.eyebrow}
            </span>
          </a>

          {/* Headline */}
          <h1 className="font-serif text-5xl font-medium leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">
            {HERO_CONTENT.headline}
          </h1>

          {/* Supporting Text */}
          <p className="mt-6 max-w-xl text-base font-light leading-relaxed text-ivory/85 sm:text-lg">
            {HERO_CONTENT.supportingText}
          </p>

          {/* Agent Attribution */}
          <div className="mt-8 flex items-center gap-4 border-l-2 border-gold pl-5">
            <div>
              <p className="font-serif text-2xl font-medium tracking-wide text-white">
                {AGENT_INFO.fullName}
              </p>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold">
                {AGENT_INFO.position}
              </p>
            </div>
          </div>

          {/* CTAs */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a href="#featured-property" className="btn-gold">
              {HERO_CONTENT.primaryCta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href="#contact" className="btn-outline-light">
              {HERO_CONTENT.secondaryCta}
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar: Scroll Indicator + Placeholder Disclosure */}
      <div className="absolute inset-x-0 bottom-6 z-10">
        <div className="luxury-container flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-ivory/70 transition-colors hover:text-gold"
          >
            <span>Scroll to Explore</span>
            <ChevronDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
          </a>

          <span className="placeholder-badge">
            {HERO_CONTENT.imageNotice}
          </span>
        </div>
      </div>
    </section>
  );
}
