import React from 'react';
import { UserCheck, Compass, MessageSquare, ShieldCheck } from 'lucide-react';
import { VALUE_PROPOSITIONS } from '../data/portfolioData';

const ICON_MAP = {
  UserCheck,
  Compass,
  MessageSquare,
  ShieldCheck,
};

export default function WhyWorkWithMe() {
  return (
    <section id="why-work-with-me" className="bg-charcoal py-24 text-white lg:py-32">
      <div className="luxury-container">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.22em] text-gold">
            <span className="inline-block h-px w-8 bg-gold" />
            Why Work With Me
            <span className="inline-block h-px w-8 bg-gold" />
          </span>
          <h2 className="mt-4 font-serif text-4xl font-medium text-white sm:text-5xl">
            Your Property Journey, Made Easier
          </h2>
          <p className="mt-4 text-base font-light leading-relaxed text-ivory/75">
            Dedicated, transparent guidance focused on helping you navigate your condominium options
            at your own pace.
          </p>
        </div>

        {/* 4 Value Proposition Cards */}
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VALUE_PROPOSITIONS.map((item) => {
            const IconComponent = ICON_MAP[item.icon] || ShieldCheck;
            return (
              <div
                key={item.number}
                className="group flex flex-col justify-between border border-white/10 bg-charcoal-light/70 p-8 transition-all duration-300 ease-luxury hover:-translate-y-1 hover:border-gold/50"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center border border-gold/30 bg-gold/10 text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-charcoal">
                      <IconComponent className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
                    </div>
                    <span className="font-serif text-2xl font-medium text-white/25 transition-colors group-hover:text-gold/60">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="mt-7 font-serif text-2xl font-medium text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm font-light leading-relaxed text-ivory/75">
                    {item.description}
                  </p>
                </div>

                <div className="mt-8 h-px w-10 bg-gold/40 transition-all duration-300 group-hover:w-full group-hover:bg-gold" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
