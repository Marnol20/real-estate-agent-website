import React from 'react';
import { Building2, MapPin, Check, ArrowRight, Info } from 'lucide-react';
import { FEATURED_PROPERTY } from '../data/portfolioData';

export default function FeaturedProperty() {
  return (
    <section id="featured-property" className="bg-white py-24 lg:py-32">
      <div className="luxury-container">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="section-eyebrow">{FEATURED_PROPERTY.eyebrow}</span>
            <h2 className="mt-4 font-serif text-4xl font-medium leading-tight text-charcoal sm:text-5xl">
              {FEATURED_PROPERTY.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              {FEATURED_PROPERTY.summary}
            </p>
          </div>

          <div className="flex flex-col items-start gap-2 border-l-2 border-gold pl-5 lg:items-end lg:border-l-0 lg:border-r-2 lg:pl-0 lg:pr-5 lg:text-right">
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-gold-dark">
              Developer
            </span>
            <span className="font-serif text-2xl font-semibold text-charcoal">
              {FEATURED_PROPERTY.developer}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-muted">
              <MapPin className="h-3.5 w-3.5 text-gold-dark shrink-0" aria-hidden="true" />
              {FEATURED_PROPERTY.location}
            </span>
          </div>
        </div>

        {/* Main Showcase Split */}
        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          {/* Architectural Showcase Image */}
          <div className="lg:col-span-7">
            <div className="group relative h-full min-h-[340px] overflow-hidden bg-charcoal">
              <img
                src={FEATURED_PROPERTY.featureImage}
                alt={FEATURED_PROPERTY.featureImageAlt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-luxury group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="font-serif text-2xl text-white">{FEATURED_PROPERTY.name}</p>
                  <p className="text-xs text-ivory/80">{FEATURED_PROPERTY.location}</p>
                </div>
                <span className="placeholder-badge">
                  {FEATURED_PROPERTY.featureImageNotice}
                </span>
              </div>
            </div>
          </div>

          {/* Property Overview Highlights */}
          <div className="flex flex-col justify-between bg-ivory p-8 sm:p-10 lg:col-span-5">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-gold-dark">
                <Building2 className="h-4 w-4" aria-hidden="true" />
                <span>Property Overview</span>
              </div>

              <h3 className="mt-3 font-serif text-3xl font-medium text-charcoal">
                Contemporary Condominium Living in Cebu City
              </h3>

              <ul className="mt-6 space-y-3.5">
                {FEATURED_PROPERTY.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-charcoal/85">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/20 text-gold-dark">
                      <Check className="h-3 w-3 stroke-[2.5]" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border-t border-charcoal/10 pt-6">
              <div className="flex items-start gap-2.5 text-xs leading-relaxed text-muted">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                <p>
                  Exact unit pricing, floor areas, availability, and payment terms are subject to
                  official developer confirmation and updated upon inquiry.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#unit-types" className="btn-primary">
                  View Unit Types
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a href="#gallery" className="btn-outline-dark">
                  View Gallery
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Elegant Property Info Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_PROPERTY.overviewCards.map((card) => (
            <div
              key={card.title}
              className={`border p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md ${
                card.isPlaceholder
                  ? 'border-dashed border-charcoal/20 bg-ivory/60'
                  : 'border-charcoal/10 bg-ivory'
              }`}
            >
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-gold-dark">
                {card.title}
              </p>
              <p className="mt-2 font-serif text-2xl font-medium text-charcoal">
                {card.value}
              </p>
              <p className={`mt-2 text-xs ${card.isPlaceholder ? 'italic text-muted' : 'text-muted'}`}>
                {card.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
