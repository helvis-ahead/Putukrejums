/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Check, Info, ArrowRight, Home } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SpacesAndPricesProps {
  onNavigate: (sectionId: string) => void;
  hideHeader?: boolean;
}

export default function SpacesAndPrices({ onNavigate, hideHeader = false }: SpacesAndPricesProps) {
  const [selectedDayType, setSelectedDayType] = useState<'workday' | 'weekend'>('weekend');

  const inclusions = [
    'Visa 120m² plašā telpa tikai Jūsu pasākumam un viesiem',
    'Divstāvu rotaļu labirints ar slidkalniņu un šķēršļiem',
    'Liels, tīrs bumbu baseins ar mīkstajiem elementiem',
    'Mazuļu rotaļu zona ar drošām, attīstošām koka rotaļlietām',
    'Aprīkota virtuves zona (ledusskapis, tējkanna, mikroviļņu krāsns)',
    'Kvalitatīvs kafijas automāts (iekļauta kafija un tēja)',
    'Trauku mazgājamā mašīna (trauku mazgāšana pēc svētkiem iekļauta)',
    'Visi nepieciešamie svētku trauki (šķīvīši, krūzes, glāzes, bļodas, piederumi)',
    'Pārnēsājama mūzikas tumbiņa ar Bluetooth savienojumu',
    '55" Smart TV bērnu dziesmām, multenēm vai JustDance dejām',
    'Ērts pārtinamais galdiņš un bērnu podiņš labierīcībās',
    'Bezmaksas stāvvieta tieši pie telpu ieejas durvīm'
  ];

  const featuresList = [
    { title: 'Aktīvā spēļu zona', desc: 'Bumbu baseins, šķēršļu labirints un slidkalniņš nebeidzamai jautrībai.' },
    { title: 'Ērts svētku galds', desc: 'Sēdvietas un galdi līdz 20 pieaugušajiem un atsevišķi bērniem.' },
    { title: 'Mazuļu stūrītis', desc: 'Īpaši maiga un droša zona pašiem mazākajiem svinētājiem.' },
    { title: 'Virtuves ērtības', desc: 'Pilns trauku komplekts, kafijas automāts, tēja un trauku mazgājamā mašīna.' }
  ];

  return (
    <section id="cenas" className="py-16 md:py-20 bg-brand-lilac-soft/70 relative border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        
        {/* Section Heading */}
        {!hideHeader && (
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-block text-brand-dark-soft font-medium uppercase tracking-[0.22em] text-xs mb-3">
              Telpas & Cenas
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-medium text-brand-dark tracking-tight">
              Pārskatāmas <span className="text-brand-lilac-dark">svinību izmaksas</span>
            </h2>
            <p className="mt-2 text-sm sm:text-base text-brand-dark/75">
              Viss nepieciešamais vienuviet — no plašām telpām un rotaļu aprīkojuma līdz traukiem un kafijai.
            </p>
          </div>
        )}

        {/* Top Row: Description & Interior Zones (Left) + Pricing Card (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          
          {/* Left Column: Description and Layout features */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-brand-border shadow-xs flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-11 h-11 rounded-2xl bg-brand-lilac-soft flex items-center justify-center text-brand-lilac border border-brand-border">
                    <Home className="w-5 h-5 text-brand-lilac" strokeWidth={1.5} />
                  </div>
                  <span className="text-xl sm:text-2xl font-display font-medium text-brand-dark">120+ m² mājīguma un prieka</span>
                </div>
                <p className="text-brand-dark/80 leading-relaxed text-sm sm:text-base">
                  Spēļu istabā aizraujoši un ērti laiku pavadīs <strong className="text-brand-dark font-semibold">līdz 15 bērniem</strong>, savukārt pārējās telpas ar lielāko prieku uzņems bērnu vecākus un viesus, <strong className="text-brand-dark font-semibold">kopā līdz 40 ciemiņiem</strong> (ērtas sēdvietas nodrošinātas līdz 20 pieaugušajiem). 
                  <br /><br />
                  Esam parūpējušies arī par rotaļu stūrīti pašiem mazākajiem "Putukrējuma" apmeklētājiem, ērtu WC un pārtinamo galdiņu viņu aprūpei. Atmiņas par šeit pavadīto laiku būs tikpat siltas, saldas un gaisīgas kā deserts darbadienas vidū!
                </p>
              </div>

              {/* Sub-grid of interior zones */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-6 pt-6 border-t border-brand-border/80">
                {featuresList.map((f, i) => (
                  <div key={i} className={`p-4 rounded-2xl ${i % 2 === 0 ? 'bg-brand-lilac-soft' : 'bg-brand-blush'} border border-brand-border`}>
                    <h4 className="font-semibold text-sm text-brand-dark flex items-center space-x-2">
                      <span className="inline-block w-2 h-2 bg-brand-lilac rounded-full shrink-0" />
                      <span>{f.title}</span>
                    </h4>
                    <p className="text-xs text-brand-dark/75 mt-1.5 leading-relaxed">{f.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Dynamic Pricing Box */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-brand-lilac-border shadow-sm p-6 sm:p-8 relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 right-0 left-0 h-1 bg-brand-lilac" />
            <div>
              <h3 className="text-2xl font-display font-medium text-brand-dark mb-1.5">Svinību Nomas Maksa</h3>
              <p className="text-xs text-brand-dark/70 mb-6">
                *Cenrādis stājas spēkā no 1. septembra. Norādītās cenas ir indikatīvas.
              </p>

              {/* Toggle buttons */}
              <div className="flex bg-brand-lilac-soft p-1.5 rounded-full mb-6 border border-brand-border">
                <button
                  onClick={() => setSelectedDayType('workday')}
                  className={`flex-1 text-center py-2.5 rounded-full font-medium text-xs uppercase tracking-[0.12em] transition-all duration-200 cursor-pointer ${
                    selectedDayType === 'workday'
                      ? 'bg-brand-primary text-white shadow-xs'
                      : 'text-brand-dark/70 hover:text-brand-dark'
                  }`}
                >
                  Darba dienās
                </button>
                <button
                  onClick={() => setSelectedDayType('weekend')}
                  className={`flex-1 text-center py-2.5 rounded-full font-medium text-xs uppercase tracking-[0.12em] transition-all duration-200 cursor-pointer ${
                    selectedDayType === 'weekend'
                      ? 'bg-brand-primary text-white shadow-xs'
                      : 'text-brand-dark/70 hover:text-brand-dark'
                  }`}
                >
                  Nedēļas nogalēs
                </button>
              </div>

              {/* Dynamic Price Render */}
              <AnimatePresence mode="wait">
                {selectedDayType === 'workday' ? (
                  <motion.div
                    key="workday"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4"
                  >
                    <div className="flex justify-between items-baseline border-b border-brand-border/80 pb-3">
                      <span className="text-xs sm:text-sm uppercase tracking-wider text-brand-dark font-bold">3 stundu pasākums</span>
                      <span className="text-3xl sm:text-4xl font-extrabold text-brand-dark">€130*</span>
                    </div>
                    <div className="p-4 rounded-2xl bg-brand-lilac-soft/70 border border-brand-lilac-border/60 space-y-1">
                      <p className="text-[11px] font-bold text-brand-dark uppercase tracking-wider">Laika sadalījums</p>
                      <p className="text-xs sm:text-sm text-brand-dark/85 leading-relaxed">
                        Darba dienās (Pirmdiena - Ceturtdiena) piedāvājam <strong className="font-bold text-brand-dark">elastīgāku laika sadalījumu</strong> un pielāgojamies Jūsu plāniem.
                      </p>
                    </div>
                    <div className="text-xs text-brand-dark/75 space-y-1.5 bg-brand-lilac-soft/60 p-4 rounded-2xl border border-brand-lilac-border/60">
                      <p className="font-medium text-brand-dark">• Iespējams pagarināt: €35 / stundā</p>
                      <p>• Lielisks laiks meistarklasēm vai pēcpusdienas ballītēm</p>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="weekend"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4"
                  >
                    <div className="flex justify-between items-baseline border-b border-brand-border/80 pb-3">
                      <span className="text-xs sm:text-sm uppercase tracking-wider text-brand-dark font-bold">3 stundu pasākums</span>
                      <span className="text-3xl sm:text-4xl font-extrabold text-brand-dark">€180*</span>
                    </div>
                    <div className="p-4 rounded-2xl bg-brand-lilac-soft/70 border border-brand-lilac-border/60 space-y-1">
                      <p className="text-[11px] font-bold text-brand-dark uppercase tracking-wider">Fiksētie laika bloki</p>
                      <p className="text-xs sm:text-sm text-brand-dark/85">
                        Brīvdienās un svētku dienās laiks tiek dalīts divās daļās:
                      </p>
                      <div className="grid grid-cols-2 gap-2 mt-2">
                        <span className="bg-white text-center py-2 px-2 rounded-xl text-xs font-bold border border-brand-lilac-border text-brand-dark shadow-xs">
                          11:00 - 14:00
                        </span>
                        <span className="bg-white text-center py-2 px-2 rounded-xl text-xs font-bold border border-brand-lilac-border text-brand-dark shadow-xs">
                          16:00 - 19:00
                        </span>
                      </div>
                    </div>
                    <div className="text-xs text-brand-dark/75 space-y-1.5 bg-brand-lilac-soft/50 p-4 rounded-2xl border border-brand-lilac-border/60">
                      <p className="font-medium text-brand-dark">• Piektdienās, sestdienās, svētdienās un svētku dienās</p>
                      <p>• Laiks starp ballītēm tiek izmantots rūpīgai dezinfekcijai un uzkopšanai</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Call to action & booking note */}
            <div className="mt-6 pt-5 border-t border-brand-border space-y-3">
              <button
                onClick={() => onNavigate('rezervacija')}
                className="w-full bg-brand-primary hover:bg-brand-primary-hover text-white font-medium py-3.5 rounded-full text-xs uppercase tracking-[0.14em] shadow-xs hover:shadow-md transition-all flex items-center justify-center space-x-2 cursor-pointer"
              >
                <span>Apskatīt brīvos laikus</span>
                <ArrowRight className="w-4 h-4 text-white" strokeWidth={1.6} />
              </button>

              <div className="flex items-start space-x-2.5 bg-brand-blush p-3.5 rounded-2xl border border-brand-border">
                <Info className="w-4 h-4 text-brand-lilac shrink-0 mt-0.5" strokeWidth={1.6} />
                <p className="text-[11px] text-brand-dark/80 leading-relaxed">
                  <strong className="font-semibold text-brand-dark">Rezervācijas noteikumi:</strong> pēc pieteikuma saņemšanas tiks sagatavots avansa rēķins 50 Eur apmērā, pēc kura apmaksas laiks tiek nostiprināts.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Full-Width Section: Kas vienmēr ir iekļauts cenā? */}
        <div className="bg-white p-6 sm:p-8 lg:p-10 rounded-3xl border border-brand-border shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-5 mb-6 border-b border-brand-border gap-3">
            <h3 className="text-xl sm:text-2xl font-display font-medium text-brand-dark flex items-center space-x-3">
              <span className="p-2.5 rounded-2xl bg-brand-lilac-soft text-brand-lilac-dark inline-flex items-center justify-center border border-brand-border">
                <Check className="w-5 h-5 text-brand-lilac" strokeWidth={1.8} />
              </span>
              <span>Kas vienmēr ir iekļauts cenā?</span>
            </h3>
            <span className="text-xs text-brand-dark-soft font-medium tracking-wide">
              Viss nepieciešamais bezrūpīgām svinībām
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-3.5">
            {inclusions.map((item, index) => (
              <div key={index} className="flex items-start space-x-2.5 text-xs sm:text-sm text-brand-dark/80 p-2 rounded-xl hover:bg-brand-lilac-soft/70 transition-colors">
                <div className="bg-brand-lilac-soft p-1 rounded-full mt-0.5 shrink-0 border border-brand-lilac-border/70">
                  <Check className="w-3.5 h-3.5 text-brand-lilac-dark" strokeWidth={2} />
                </div>
                <span className="leading-snug">{item}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
