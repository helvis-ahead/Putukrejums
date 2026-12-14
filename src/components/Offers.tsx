/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  ArrowRight, 
  Sparkles, 
  Clock, 
  Tag, 
  Check, 
  Filter,
  CalendarCheck2
} from 'lucide-react';
import { OFFERS_DATA } from '../data/offersData';

interface OffersProps {
  onNavigate: (sectionId: string) => void;
  hideHeader?: boolean;
}

export default function Offers({ onNavigate, hideHeader = false }: OffersProps) {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  const filterOptions = [
    { id: 'all', label: 'Visi pakalpojumi' },
    { id: 'svētkiem', label: 'Svētkiem & Bērniem' },
    { id: 'ēdināšana', label: 'Gardi cienasti' },
    { id: 'pieaugušajiem', label: 'Pieaugušajiem & Firmām' }
  ];

  const filteredOffers = OFFERS_DATA.filter((offer) => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'svētkiem') {
      return ['dekoracijas', 'meistarklases', 'partneri', 'noma'].includes(offer.id);
    }
    if (selectedFilter === 'ēdināšana') {
      return ['pankucinas'].includes(offer.id);
    }
    if (selectedFilter === 'pieaugušajiem') {
      return ['gleznosana', 'tavai-izaugsmei', 'uznemumiem'].includes(offer.id);
    }
    return true;
  });

  return (
    <section id="piedavajums" className="py-16 md:py-20 bg-brand-bg relative border-y border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title Header (used on home page or when not in standalone /piedavajums tab) */}
        {!hideHeader && (
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
            <span className="inline-block text-brand-dark-soft font-medium text-xs uppercase tracking-[0.22em] mb-3">
              Mūsu Piedāvājums
            </span>
            <h2 className="text-3xl sm:text-4xl font-medium font-display text-brand-dark tracking-tight">
              Aizraujoši pakalpojumi <span className="text-brand-lilac-dark">Jūsu svētkiem</span>
            </h2>
            <p className="mt-3 text-brand-dark/75 text-sm sm:text-base leading-relaxed">
              Izvēlieties sev piemērotāko aktivitāti un uzziniet vairāk par programmu, cenām un detaļām. Visi pakalpojumi ir ērti kombinējami!
            </p>
          </div>
        )}

        {/* Filter Pills - Clean, easy category selector */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          <div className="hidden sm:flex items-center text-xs font-semibold text-brand-dark/50 mr-1">
            <Filter className="w-3.5 h-3.5 mr-1 text-brand-lilac-medium" />
            <span>Atlasīt:</span>
          </div>
          {filterOptions.map((opt) => {
            const isActive = selectedFilter === opt.id;
            return (
              <button
                key={opt.id}
                onClick={() => setSelectedFilter(opt.id)}
                className={`px-4 py-2 rounded-full text-xs font-medium tracking-wide transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-brand-primary text-white shadow-xs border border-brand-primary'
                    : 'bg-white text-brand-dark/75 hover:text-brand-dark hover:bg-brand-lilac-soft border border-brand-lilac-light'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {/* 8 Offers Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-6 lg:gap-7">
          {filteredOffers.map((offer) => {
            const previewFeatures = offer.features.slice(0, 2);

            return (
              <article
                key={offer.id}
                onClick={() => onNavigate(`piedavajums/${offer.id}`)}
                className="group cursor-pointer select-none bg-white rounded-3xl border border-brand-border hover:border-brand-lilac-border transition-all duration-300 hover:shadow-lg hover:-translate-y-1 flex flex-col overflow-hidden"
              >
                {/* Visual Image Header */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-brand-lilac-soft">
                  <img
                    src={offer.image}
                    alt={offer.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  
                  {/* Subtle top shadow gradient for badge legibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/25 pointer-events-none" />

                  {/* Category badge */}
                  <div className="absolute top-3 left-3 z-10">
                    <span className="text-[11px] font-bold px-3 py-1 rounded-full border shadow-xs backdrop-blur-md bg-white/95 text-brand-dark border-white/80">
                      {offer.badge}
                    </span>
                  </div>

                  {/* Quick price tag pill */}
                  <div className="absolute bottom-3 right-3 z-10">
                    <span className="text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-brand-dark/85 backdrop-blur-xs text-white border border-white/20 shadow-xs flex items-center gap-1">
                      <Tag className="w-3 h-3 text-brand-lilac-light" />
                      <span>{offer.price}</span>
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 sm:p-5 flex flex-col flex-1 justify-between bg-white">
                  <div>
                    {/* Duration helper */}
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-brand-dark mb-2">
                      <Clock className="w-3.5 h-3.5 text-brand-lilac-medium shrink-0" />
                      <span className="truncate">{offer.duration}</span>
                    </div>

                    {/* Card Title */}
                    <h3 className="font-display text-lg font-medium text-brand-dark group-hover:text-brand-lilac-dark transition-colors leading-snug tracking-tight mb-2">
                      {offer.title}
                    </h3>

                    {/* Short Description */}
                    <p className="text-xs text-brand-dark/75 leading-relaxed line-clamp-2 mb-4">
                      {offer.shortDescription}
                    </p>

                    {/* 2 quick highlights/features */}
                    <div className="space-y-1.5 pt-3 border-t border-brand-border/70 mb-4">
                      {previewFeatures.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-1.5 text-[11px] text-brand-dark/80">
                          <Check className="w-3.5 h-3.5 text-brand-lilac shrink-0 mt-0.5" strokeWidth={2} />
                          <span className="line-clamp-1">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Card Footer: Interactive CTA Button */}
                  <div className="pt-2">
                    <div className="w-full py-2.5 px-4 rounded-full bg-brand-lilac-soft group-hover:bg-brand-primary text-brand-dark group-hover:text-white border border-brand-lilac-light group-hover:border-brand-primary font-medium text-xs tracking-wide flex items-center justify-between transition-all duration-200">
                      <span>Skatīt programmu</span>
                      <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" strokeWidth={1.6} />
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Banner with Quick Reservation Action */}
        <div className="mt-14 bg-brand-blush rounded-3xl border border-brand-border shadow-xs p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 max-w-5xl mx-auto">
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-brand-lilac shrink-0 mx-auto md:mx-0 border border-brand-border">
              <CalendarCheck2 className="w-6 h-6 text-brand-lilac" strokeWidth={1.5} />
            </div>
            <div>
              <h4 className="font-display font-medium text-lg sm:text-xl text-brand-dark">
                Vēlaties apvienot vairākus pakalpojumus?
              </h4>
              <p className="text-xs sm:text-sm text-brand-dark/75 mt-0.5">
                Visi šie pakalpojumi ir ērti pielāgojami Jūsu svinību telpu rezervācijai vai izbraukumam.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => onNavigate('rezervacija')}
              className="bg-brand-primary hover:bg-brand-primary-hover text-white font-medium px-6 py-3 rounded-full text-xs uppercase tracking-[0.14em] shadow-xs hover:shadow-md transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>Rezervēt svētku laiku</span>
              <ArrowRight className="w-4 h-4 text-white" strokeWidth={1.6} />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
