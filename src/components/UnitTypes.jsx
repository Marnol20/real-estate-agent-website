import React from 'react';
import { Maximize2, Tag, CalendarCheck, ArrowRight } from 'lucide-react';
import { UNIT_TYPES } from '../data/portfolioData';

export default function UnitTypes({ onSelectUnit }) {
  return (
    <section id="unit-types" className="bg-ivory py-24 lg:py-32">
      <div className="luxury-container">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow justify-center">Residences</span>
          <h2 className="mt-4 font-serif text-4xl font-medium text-charcoal sm:text-5xl">
            Unit Configurations
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Explore the residential unit types at Kalea Heights. All floor areas, prices, and
            availability placeholders below are editable and can be confirmed directly upon inquiry.
          </p>
        </div>

        {/* 3 Property Cards */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {UNIT_TYPES.map((unit) => (
            <article
              key={unit.id}
              className="group flex flex-col overflow-hidden border border-charcoal/10 bg-white transition-all duration-500 ease-luxury hover:-translate-y-1.5 hover:shadow-xl hover:shadow-charcoal/10"
            >
              {/* Unit Image Placeholder */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-charcoal">
                <img
                  src={unit.image}
                  alt={unit.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-luxury group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />
                <span className="placeholder-badge absolute left-4 top-4">
                  {unit.imageNotice}
                </span>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                <div>
                  <h3 className="font-serif text-3xl font-medium text-charcoal">
                    {unit.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {unit.tagline}
                  </p>

                  {/* Editable Specifications */}
                  <dl className="mt-6 space-y-3 border-t border-charcoal/10 pt-5 text-sm">
                    <div className="flex items-start justify-between gap-4">
                      <dt className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-muted">
                        <Maximize2 className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
                        Floor Area
                      </dt>
                      <dd className="text-right text-xs font-medium italic text-charcoal/80">
                        {unit.floorArea}
                      </dd>
                    </div>

                    <div className="flex items-start justify-between gap-4">
                      <dt className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-muted">
                        <Tag className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
                        Price
                      </dt>
                      <dd className="text-right text-xs font-medium italic text-charcoal/80">
                        {unit.price}
                      </dd>
                    </div>

                    <div className="flex items-start justify-between gap-4">
                      <dt className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-muted">
                        <CalendarCheck className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
                        Availability
                      </dt>
                      <dd className="text-right text-xs font-medium italic text-charcoal/80">
                        {unit.availability}
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* CTA */}
                <button
                  type="button"
                  onClick={() => onSelectUnit(unit.selectValue)}
                  className="btn-primary mt-8 w-full"
                >
                  Inquire About This Unit
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
