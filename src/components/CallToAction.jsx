import React from 'react';
import { ArrowRight, Calendar } from 'lucide-react';
import { HERO_CONTENT } from '../data/portfolioData';

export default function CallToAction({ onScheduleConsultation }) {
  return (
    <section className="relative overflow-hidden bg-charcoal py-24 lg:py-28">
      {/* Subtle Architectural Backdrop */}
      <div className="absolute inset-0">
        <img
          src={HERO_CONTENT.image}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="h-full w-full object-cover object-center opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/95 via-charcoal/85 to-charcoal/95" />
      </div>

      <div className="luxury-container relative z-10 text-center">
        <span className="inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.22em] text-gold">
          <span className="inline-block h-px w-8 bg-gold" />
          Personal Property Consultation
          <span className="inline-block h-px w-8 bg-gold" />
        </span>

        <h2 className="mx-auto mt-5 max-w-3xl font-serif text-4xl font-medium leading-tight text-white sm:text-5xl lg:text-6xl">
          Ready to Explore Your Future Home?
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-base font-light leading-relaxed text-ivory/80">
          Have questions about Kalea Heights? Let&apos;s connect and discuss your property options.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a href="#contact" className="btn-gold">
            Inquire Now
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={onScheduleConsultation}
            className="btn-outline-light"
          >
            <Calendar className="h-4 w-4" aria-hidden="true" />
            Schedule a Consultation
          </button>
        </div>
      </div>
    </section>
  );
}
