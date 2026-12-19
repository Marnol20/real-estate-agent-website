import React from 'react';
import { Info } from 'lucide-react';
import { AMENITIES } from '../data/portfolioData';

export default function Amenities() {
  return (
    <section id="amenities" className="bg-white py-24 lg:py-32">
      <div className="luxury-container">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="section-eyebrow">Amenities &amp; Facilities</span>
            <h2 className="mt-4 font-serif text-4xl font-medium text-charcoal sm:text-5xl">
              Experience Comfortable Living
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Modern residential amenities designed to complement contemporary condominium living.
            </p>
          </div>

          <div className="flex max-w-md items-start gap-2.5 border border-dashed border-charcoal/20 bg-ivory px-4 py-3 text-xs leading-relaxed text-muted">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
            <p>
              The amenity cards below use illustrative placeholders until official Kalea Heights
              specifications and photography are supplied.
            </p>
          </div>
        </div>

        {/* Image-based Gallery of Amenities */}
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
          {AMENITIES.map((amenity) => (
            <article
              key={amenity.id}
              className="group overflow-hidden border border-charcoal/10 bg-ivory transition-all duration-500 ease-luxury hover:shadow-lg hover:shadow-charcoal/10"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-charcoal">
                <img
                  src={amenity.image}
                  alt={amenity.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-luxury group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/65 via-transparent to-transparent" />
                <span className="placeholder-badge absolute left-4 top-4">
                  {amenity.imageNotice}
                </span>
              </div>

              <div className="p-7 sm:p-8">
                <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-gold-dark">
                  {amenity.category}
                </span>
                <h3 className="mt-2 font-serif text-2xl font-medium text-charcoal sm:text-3xl">
                  {amenity.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {amenity.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
