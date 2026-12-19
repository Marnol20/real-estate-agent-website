import React from 'react';
import { Building2, MapPin, User, ArrowRight } from 'lucide-react';
import { AGENT_INFO } from '../data/portfolioData';

export default function AboutAgent() {
  return (
    <section id="about" className="bg-ivory py-24 lg:py-32">
      <div className="luxury-container">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Portrait Placeholder / Profile Frame */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Subtle Gold Offset Frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-4 -right-4 hidden h-full w-full border border-gold/40 sm:block"
              />

              <div className="relative aspect-[5/4] w-full overflow-hidden bg-charcoal shadow-xl shadow-charcoal/10">
                {AGENT_INFO.profileImage ? (
                  <img
                    src={AGENT_INFO.profileImage}
                    alt={AGENT_INFO.profileImageAlt}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  /* Editorial Portrait Placeholder — does not fabricate a photo */
                  <div className="flex h-full w-full flex-col items-center justify-between p-8 text-center">
                    <div className="flex w-full items-center justify-between text-[10px] uppercase tracking-[0.2em] text-gold/70">
                      <span>Portrait Placeholder</span>
                      <span>4 : 5</span>
                    </div>

                    <div className="flex flex-col items-center">
                      <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full border border-gold/40 bg-charcoal-light">
                        <User className="h-10 w-10 text-gold/80 stroke-[1.25]" aria-hidden="true" />
                      </div>
                      <span className="font-serif text-5xl font-medium tracking-wider text-gold">
                        {AGENT_INFO.brandMark}
                      </span>
                      <p className="mt-3 text-sm font-medium tracking-wide text-white">
                        {AGENT_INFO.fullName}
                      </p>
                      <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-ivory/60">
                        {AGENT_INFO.position}
                      </p>
                    </div>

                    <div className="w-full border-t border-white/10 pt-4">
                      <p className="text-[11px] leading-relaxed text-ivory/60">
                        Editable Profile Image Placeholder — Replace with official portrait in{' '}
                        <code className="text-gold/90">portfolioData.js</code>
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Agent Bio & Details */}
          <div className="lg:col-span-7">
            <span className="section-eyebrow">About the Consultant</span>

            <h2 className="mt-4 font-serif text-4xl font-medium leading-tight text-charcoal sm:text-5xl">
              {AGENT_INFO.introHeadline}
            </h2>

            {/* Identity Strip */}
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-charcoal/10 py-4 text-sm">
              <div className="font-serif text-xl font-semibold text-charcoal">
                {AGENT_INFO.fullName}
              </div>
              <span className="hidden h-4 w-px bg-charcoal/20 sm:inline-block" />
              <div className="text-xs font-medium uppercase tracking-[0.16em] text-gold-dark">
                {AGENT_INFO.position}
              </div>
              <span className="hidden h-4 w-px bg-charcoal/20 sm:inline-block" />
              <div className="inline-flex items-center gap-1.5 text-xs text-muted">
                <Building2 className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
                <span>{AGENT_INFO.featuredDevelopment}</span>
              </div>
            </div>

            {/* Bio Paragraphs */}
            <div className="mt-6 space-y-4 text-base leading-relaxed text-charcoal/80">
              {AGENT_INFO.bioParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Editable Profile Details Grid */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {AGENT_INFO.editableDetails.map((detail) => (
                <div
                  key={detail.label}
                  className={`border p-4 transition-colors ${
                    detail.isPlaceholder
                      ? 'border-dashed border-charcoal/20 bg-white/60'
                      : 'border-charcoal/10 bg-white'
                  }`}
                >
                  <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
                    {detail.label}
                  </p>
                  <p
                    className={`mt-1.5 text-sm font-medium ${
                      detail.isPlaceholder ? 'italic text-muted' : 'text-charcoal'
                    }`}
                  >
                    {detail.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <a href="#contact" className="btn-primary">
                Request a Consultation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <span className="inline-flex items-center gap-2 text-xs text-muted">
                <MapPin className="h-4 w-4 text-gold-dark" aria-hidden="true" />
                Serving clients exploring {AGENT_INFO.location}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
