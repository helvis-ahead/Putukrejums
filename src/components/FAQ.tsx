/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQItem } from '../types';

const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'f-1',
    question: 'Cik plašas ir telpas un kas tajās ietilpst?',
    answer: 'Mēs piedāvājam trīs mājīgas telpu zonas ar kopējo platību virs 120+ m². Cenā ietilpst: bērnu spēļu istaba (aprīkota ar tematiskajiem namiņiem, rotaļlietām, slidkalniņu un mīksto bumbu baseinu), plaša svinību telpa bērnu svētku galdam un animatoru priekšnesumiem, lieliska atpūtas zona vecākiem, pilnībā aprīkota virtuve, kā arī tualete ar pārtinamo galdiņu un bezmaksas autostāvvieta blakus svinību vietai.'
  },
  {
    id: 'f-2',
    question: 'Cik viesus telpas var uzņemt?',
    answer: 'Spēļu istabā un bērnu stūrītī aizraujoši laiku pavadīs līdz 15 bērniem vienlaicīgi. Pārējās telpas ar lielāko prieku uzņems bērnu vecākus un pārējos viesus — kopā komfortabli jutīsies līdz 35-40 viesiem. Vecāku ērtībām un sēdvietām ir sagatavota mājīga atpūtas zona. Tāpat ir padomāts par rotaļu stūrīti pašiem mazākajiem zīdaiņiem un pārtinamo galdiņu viņu aprūpei.'
  },
  {
    id: 'f-3',
    question: 'Kā notiek telpu rezervācija?',
    answer: 'Sev vēlamo datumu un laiku var ātri rezervēt, zvanot vai rakstot uz tālruni +371 20205440, sūtot e-pastu uz info@putukrejums.lv, vai arī izmantojot mūsu mājaslapā pieejamo interaktīvo rezervācijas pieteikumu. Pēc pieprasījuma saņemšanas un saskaņošanas, mēs sagatavosim un nosūtīsim avansa rēķinu 50 Eur apmērā. Rezervācija tiek pilnībā apstiprināta un nostiprināta uzreiz pēc avansa maksājuma saņemšanas.'
  },
  {
    id: 'f-4',
    question: 'Ko tieši mēs piedāvājam pasākumos?',
    answer: 'Papildus 120 m² mājīgu telpu nomai piedāvājam plašus dekorēšanas pakalpojumus (hēlija balonus, balonu virtenes un arkas, fotostūra noformējumu, bērnu un pieaugušo galdu tematisku dekorēšanu, kāzu dekorēšanu), daudzveidīgas meistarklases bērniem un pusaudžiem, mini pankūciņu cepšanas staciju tieši Jūsu pasākumā, kā arī palīdzam piesaistīt labākos animatorus, kūku cepējus un ēdinātājus.'
  },
  {
    id: 'f-5',
    question: 'Kas ir iekļauts telpu nomas cenā?',
    answer: 'Telpu nomas cenā ir iekļauts: 3 stundu ekskluzīva telpu noma, papildu 30 minūtes pirms pasākuma sagatavošanai un 20 minūtes pēc pasākuma lietu salikšanai. Tēja, kafija, Venden dzeramais ūdens, 1 litrs piena kafijai, mikroviļņu krāsns, cepeškrāsns, ledusskapis, trauku mazgājamā mašīna. Visi galda trauki, servējamie šķīvji un piederumi līdz 35 cilvēkiem, kūku lāpstiņa, vāzes, līdzņemšanas trauciņi cienasta iesaiņošanai, bezmaksas Happy autiņbiksītes mazulīšiem, bezmaksas autostāvvieta, BT tumbiņa un Samsung 55" viedtelevizors.'
  },
  {
    id: 'f-6',
    question: 'Vai ir pieejama bezmaksas autostāvvieta?',
    answer: 'Jā, klientu un svētku viesu ērtībām tieši blakus svinību vietai (Rīgas ielā 2A, Piņķos) ir pieejama plaša, bezmaksas autostāvvieta.'
  },
  {
    id: 'f-7',
    question: 'Vai uz vietas ir pieejami trauki galda klāšanai?',
    answer: 'Jā, uz vietas ir pilnīgi visi nepieciešamie trauki un servēšanas piederumi. Tie pietiks līdz 35 cilvēkiem. Mūsu krājumos ietilpst dažāda lieluma šķīvji, krūzes, glāzes, dakšas, karotes, naži, dēlīši, kūkas lāpstiņa, vairāku stāvu un izmēru kūku statīvi, lielas un mazas salātu bļodas, krūkas dzērieniem, vāzes ziediem un ērti līdzņemšanas trauciņi. Ja vēlaties, lai mēs galdu saklājam ar vienādiem saskaņotiem traukiem pēc Jūsu pasākuma tēmas, lūdzu, sazinieties ar mums iepriekš!'
  },
  {
    id: 'f-8',
    question: 'Vai uz vietas ir pieejama mūzika un TV?',
    answer: 'Jā, telpās ir pieejama pārnēsājamā IKEA Eneby 30 skaņas tumbiņa, ko var ērti savienot ar tālruni caur Bluetooth. Tāpat ir pieejams Samsung 55" viedtelevizors, kurā varat ieslēgt YouTube bērnu dziesmas, JustDance deju spēles vai savu iecienīto Spotify mūzikas sarakstu.'
  },
  {
    id: 'f-9',
    question: 'Kas jādara, kad ballīte ir beigusies?',
    answer: 'Mēs vēlamies, lai Jūs justos bezrūpīgi, tomēr pēc pasākuma lūdzam veikt pāris vienkāršas lietas: 1) Salasīt bumbas atpakaļ bumbu baseinā, ja tās ir izmētātas; 2) Izmantotos traukus salikt trauku mazgājamajā mašīnā (pašiem tie nav jāmazgā!); 3) Sagaidīt kādu no "Putukrējuma" personāla, lai nodotu telpas atpakaļ; 4) Pārliecināties, vai esat paņēmuši visas savas personīgās mantas un atlikušos cienastus.'
  }
];

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>('f-1');

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="buj" className="py-16 md:py-20 bg-brand-lilac-soft/65 relative border-b border-brand-border">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Accordions */}
        <div className="space-y-3 sm:space-y-4">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openId === item.id;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.04 }}
                className={`bg-white rounded-2xl border ${isOpen ? 'border-brand-lilac-border ring-2 ring-brand-lilac-soft/60' : 'border-brand-border'} shadow-xs overflow-hidden transition-all`}
              >
                <button
                  onClick={() => toggleAccordion(item.id)}
                  className="w-full flex justify-between items-center p-5 sm:p-6 text-left focus:outline-none cursor-pointer group"
                >
                  <div className="flex items-start pr-4">
                    <span className="font-sans font-semibold text-sm sm:text-base text-brand-dark group-hover:text-brand-lilac-dark transition-colors">
                      {item.question}
                    </span>
                  </div>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className={`p-1.5 rounded-full ${isOpen ? 'bg-brand-primary text-white' : 'bg-brand-lilac-soft text-brand-lilac-dark border border-brand-border'} shrink-0 transition-colors`}
                  >
                    <ChevronDown className="w-4 h-4" strokeWidth={1.7} />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-3 text-xs sm:text-sm text-brand-dark/80 leading-relaxed border-t border-brand-border/70">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA for FAQ */}
        <div className="mt-10 sm:mt-12 p-6 sm:p-8 bg-brand-blush rounded-3xl border border-brand-border flex flex-col sm:flex-row items-center justify-between gap-5 shadow-xs">
          <div className="flex items-center space-x-3.5 text-left">
            <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-brand-lilac shrink-0 border border-brand-border">
              <MessageCircle className="w-6 h-6 text-brand-lilac" strokeWidth={1.5} />
            </div>
            <div>
              <p className="font-display font-medium text-lg text-brand-dark">Neatradi atbildi uz savu jautājumu?</p>
              <p className="text-xs sm:text-sm text-brand-dark/75">Zvani mums vai uzraksti ziņu, mēs ar lielāko prieku palīdzēsim!</p>
            </div>
          </div>
          <a
            href="tel:+37120205440"
            className="bg-brand-primary hover:bg-brand-primary-hover text-white text-xs uppercase tracking-[0.14em] font-medium px-7 py-3.5 rounded-full shadow-xs hover:shadow-md transition-all duration-200 cursor-pointer inline-block shrink-0"
          >
            Sazināties tūlīt
          </a>
        </div>

      </div>
    </section>
  );
}
