/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowRight, Sparkles, PartyPopper, Palette, Cake } from 'lucide-react';
import { motion } from 'motion/react';

interface FeaturesProps {
  onNavigate: (sectionId: string) => void;
}

export default function Features({ onNavigate }: FeaturesProps) {
  const offerings = [
    {
      id: 'telpas',
      targetId: 'cenas',
      index: '01',
      title: 'Svinību Telpas',
      description: 'Skaistas, gaišas un mājīgas 120m² telpas Taviem svētkiem, bērnu ballītei vai radošai meistarklasei.',
      accentText: 'Apskatīt telpas',
      Icon: PartyPopper
    },
    {
      id: 'dekoracijas',
      targetId: 'piedavajums',
      index: '02',
      title: 'Svētku Dekorācijas',
      description: 'Krāšņi hēlija baloni, balonu virtenes, elegants fotostūris un bērnu vai pieaugušo galdu noformējums tematiskā stilā.',
      accentText: 'Skatīt dekorācijas',
      Icon: Sparkles
    },
    {
      id: 'meistarklases',
      targetId: 'piedavajums',
      index: '03',
      title: 'Radošas Meistarklases',
      description: 'Aizraujošas un izglītojošas nodarbības bērniem, pusaudžiem un pieaugušajiem no SPA ballītēm līdz sapņu ķērājiem.',
      accentText: 'Skatīt tēmas',
      Icon: Palette
    },
    {
      id: 'pankucinas',
      targetId: 'piedavajums',
      index: '04',
      title: 'Super Gardas Pankūciņas',
      description: 'Mini pankūciņu cepšanas stacija Jūsu pasākumā — karstas, pūkainas un ar visgardākajām mērcēm un ogām.',
      accentText: 'Uzzināt vairāk',
      Icon: Cake
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-brand-bg relative border-y border-brand-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-6 border-b border-brand-border">
          <div className="max-w-2xl">
            <span className="inline-block text-brand-dark-soft font-medium text-xs uppercase tracking-[0.22em] mb-3">
              Mūsu svētku pasaule
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium font-display text-brand-dark tracking-tight leading-tight">
              Piešķir <span className="text-brand-lilac-dark">saldumu</span> savai ikdienai
            </h2>
          </div>
          <p className="text-brand-dark/75 text-sm sm:text-base max-w-md leading-relaxed md:mb-1">
            Piedāvājam pilnu svētku pakalpojumu klāstu — no mājīgu, gaišu telpu nomas līdz pilnīgai ballītes organizēšanai, radošām nodarbībām un gardām pankūciņām.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {offerings.map((item, index) => {
            const IconComponent = item.Icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.06 }}
                onClick={() => onNavigate(item.targetId)}
                className={`group flex flex-col justify-between p-6 sm:p-7 ${index % 2 === 0 ? 'bg-brand-lilac-soft/75' : 'bg-brand-blush/85'} border border-brand-border hover:border-brand-lilac rounded-3xl shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-300 cursor-pointer`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-11 h-11 rounded-2xl bg-white text-brand-lilac flex items-center justify-center border border-brand-border group-hover:scale-105 group-hover:border-brand-lilac-light transition-all duration-200">
                      <IconComponent className="w-5 h-5 text-brand-lilac" strokeWidth={1.5} />
                    </div>
                    <span className="text-[11px] tracking-[0.16em] uppercase font-medium text-brand-dark-soft">
                      {item.index}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-medium font-display text-brand-dark mb-2 group-hover:text-brand-lilac-dark transition-colors duration-200">
                    {item.title}
                  </h3>
                  
                  <p className="text-brand-dark/75 text-xs sm:text-sm leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-brand-lilac-border/60 flex items-center justify-between text-xs font-medium uppercase tracking-[0.12em] text-brand-dark group-hover:text-brand-lilac-dark transition-colors duration-200 mt-auto">
                  <span>{item.accentText}</span>
                  <div className="p-1.5 rounded-full bg-brand-primary text-white group-hover:bg-brand-primary-hover transition-all duration-300 transform group-hover:translate-x-1">
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.7} />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
