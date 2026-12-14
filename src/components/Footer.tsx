/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Mail, Phone, MapPin, Facebook, Instagram, ShieldAlert, RotateCcw, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Footer() {
  const [activeModal, setActiveModal] = useState<'privacy' | 'returns' | null>(null);

  const handleOpenModal = (type: 'privacy' | 'returns') => {
    setActiveModal(type);
  };

  const handleCloseModal = () => {
    setActiveModal(null);
  };

  return (
    <>
      <footer className="bg-brand-dark text-white pt-16 pb-8 relative overflow-hidden border-t border-brand-border">
        {/* Top accent bar */}
        <div className="absolute top-0 inset-x-0 h-1 bg-brand-lilac" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 mb-12 items-start">
            
            {/* Logo and Description Column */}
            <div className="lg:col-span-4 space-y-4 text-center md:text-left">
              <span className="font-display text-2xl font-medium tracking-wide text-white block">
                Putukrējums
              </span>
              <p className="text-xs sm:text-sm text-white/75 leading-relaxed max-w-sm">
                Mājīgas un plašas 120m² svinību telpas bērnu ballītēm, meistarklasēm un semināriem Piņķos. Mēs palīdzēsim uzburt visskaistākos un saldākos svētkus Jūsu ģimenei!
              </p>
              
              {/* Social icons */}
              <div className="flex justify-center md:justify-start space-x-3 pt-2">
                <a
                  href="https://facebook.com/putukrejums.svetki"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-white/10 hover:bg-brand-lilac text-white transition-all hover:scale-105 shadow-xs"
                  title="Facebook lapa"
                >
                  <Facebook className="w-5 h-5 fill-current" />
                </a>
                <a
                  href="https://instagram.com/putukrejums.lv"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-white/10 hover:bg-brand-lilac text-white transition-all hover:scale-105 shadow-xs"
                  title="Instagram konts"
                >
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Direct Contacts Info Column */}
            <div className="lg:col-span-4 space-y-4">
              <h4 className="font-sans font-bold text-base text-white border-b border-white/10 pb-2 text-center md:text-left">
                Kontakti
              </h4>
              <ul className="space-y-3.5 text-xs sm:text-sm text-white/90">
                <li className="flex items-start space-x-3 justify-center md:justify-start">
                  <div className="p-1.5 rounded-xl bg-white/10 text-brand-lilac-light shrink-0 mt-0.5">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-white/60 font-semibold uppercase tracking-wider">Tālrunis:</span>
                    <a href="tel:+37120205440" className="hover:text-brand-lilac-light font-semibold transition-colors text-white">
                      +371 20205440
                    </a>
                  </div>
                </li>
                
                <li className="flex items-start space-x-3 justify-center md:justify-start">
                  <div className="p-1.5 rounded-xl bg-white/10 text-brand-lilac-light shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-white/60 font-semibold uppercase tracking-wider">E-pasts:</span>
                    <a href="mailto:info@putukrejums.lv" className="hover:text-brand-lilac-light font-semibold transition-colors text-white">
                      info@putukrejums.lv
                    </a>
                  </div>
                </li>

                <li className="flex items-start space-x-3 justify-center md:justify-start">
                  <div className="p-1.5 rounded-xl bg-white/10 text-brand-lilac-light shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-white/60 font-semibold uppercase tracking-wider">Adrese:</span>
                    <span className="font-normal text-white/85">
                      Rīgas iela 2A, Piņķi, Babītes pagasts, Mārupes novads, LV-2107
                    </span>
                  </div>
                </li>
              </ul>
            </div>

            {/* Google Map Embedded Column */}
            <div className="lg:col-span-4 space-y-4">
              <h4 className="font-sans font-bold text-base text-white border-b border-white/10 pb-2 text-center md:text-left">
                Kā mūs atrast?
              </h4>
              <div className="rounded-2xl overflow-hidden border border-white/10 shadow-sm aspect-video sm:aspect-auto h-40 bg-white/5 relative">
                <iframe
                  title="Putukrējums atrašanās vieta"
                  src="https://maps.google.com/maps?q=R%C4%ABgas%20iela%202A%2C%20Pi%C5%86%C4%B7i%2C%20Bab%C4%ABtes%20pagasts%2C%20M%C4%81rupes%20novads%2C%20LV-2107&t=&z=14&ie=UTF8&iwloc=&output=embed"
                  className="absolute inset-0 w-full h-full border-none"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

          </div>

          {/* Bottom Policy list & Copyright terms */}
          <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/60">
            <p className="text-center sm:text-left">
              &copy; {new Date().getFullYear()} SIA "Putukrējums". Visas tiesības aizsargātas.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <button
                onClick={() => handleOpenModal('privacy')}
                className="hover:text-brand-lilac-light transition-colors cursor-pointer flex items-center space-x-1 font-medium text-white/80"
              >
                <ShieldAlert className="w-3.5 h-3.5 text-brand-lilac-light" />
                <span>Privātuma politika</span>
              </button>
              
              <button
                onClick={() => handleOpenModal('returns')}
                className="hover:text-brand-lilac-light transition-colors cursor-pointer flex items-center space-x-1 font-medium text-white/80"
              >
                <RotateCcw className="w-3.5 h-3.5 text-brand-lilac-light" />
                <span>Piegāde un preču atgriešana</span>
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Legals / Policy Overlay Modals */}
      <AnimatePresence>
        {activeModal !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-brand-dark/70 z-50 flex items-center justify-center p-4 backdrop-blur-xs"
            onClick={handleCloseModal}
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-white rounded-3xl max-w-2xl w-full max-h-[80vh] overflow-y-auto p-6 sm:p-8 text-brand-dark shadow-2xl relative border border-brand-border"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={handleCloseModal}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-brand-bg text-brand-dark/70 hover:text-brand-dark transition-colors cursor-pointer"
                title="Aizvērt"
              >
                <X className="w-5 h-5" />
              </button>

              {activeModal === 'privacy' ? (
                <div className="space-y-4">
                  <h3 className="font-display text-2xl font-medium text-brand-dark border-b border-brand-border pb-3">
                    Privātuma politika
                  </h3>
                  <div className="space-y-3.5 text-xs sm:text-sm text-brand-dark/80 leading-relaxed">
                    <p>
                      Mēs, SIA "Putukrējums", augstu vērtējam mūsu apmeklētāju privātumu un rūpējamies par to, lai Jūsu nodotie dati būtu drošībā un apstrādāti saskaņā ar spēkā esošajiem likumiem un Vispārīgo datu aizsardzības regulu (GDPR).
                    </p>
                    <p className="font-bold text-brand-dark">1. Kādu informāciju mēs apstrādājam?</p>
                    <p>
                      Saziņas un tiešsaistes rezervācijas procesā mēs varam lūgt norādīt Jūsu vārdu, uzvārdu, e-pasta adresi, kontakttālruni, kā arī bērna vecumu un vēlmes saistībā ar svētku norisi. Šie dati tiek izmantoti tikai, lai sazinātos un sagatavotu priekšlikumus, saskaņotu brīvos laikus un noformētu grāmatvedības avansa rēķinu.
                    </p>
                    <p className="font-bold text-brand-dark">2. Datu uzglabāšana un aizsardzība</p>
                    <p>
                      Mēs nekad nenododam Jūsu personisko informāciju trešajām personām bez Jūsu piekrišanas, izņemot gadījumus, kad to stingri nosaka Latvijas Republikas likumdošana. Jūsu dati tiek uzglabāti drošos serveros un tiek dzēsti uzreiz pēc tam, kad zudis to izmantošanas mērķis (piemēram, pēc svētku norises un norēķinu pabeigšanas).
                    </p>
                    <p className="font-bold text-brand-dark">3. Jūsu tiesības</p>
                    <p>
                      Jums ir pilnas tiesības jebkurā laikā pieprasīt informāciju par to, kādi Jūsu dati ir mūsu rīcībā, lūgt to labošanu vai pilnīgu dzēšanu no mūsu sistēmām, nosūtot pieprasījumu uz mūsu e-pastu: <strong>info@putukrejums.lv</strong>.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <h3 className="font-display text-2xl font-medium text-brand-dark border-b border-brand-border pb-3">
                    Piegāde un preču atgriešana
                  </h3>
                  <div className="space-y-3.5 text-xs sm:text-sm text-brand-dark/80 leading-relaxed">
                    <p>
                      Šie noteikumi nosaka kārtību, kādā tiek veikti pakalpojumu pasūtījumi, maksājumi un rezervāciju atcelšana SIA "Putukrējums" klientiem.
                    </p>
                    <p className="font-bold text-brand-dark">1. Pakalpojumu apmaksa un avansa rēķins</p>
                    <p>
                      Pēc tiešsaistes vai telefoniskas rezervācijas saņemšanas un saskaņošanas, klientam tiek nosūtīts avansa rēķins 50 Eur apmērā. Datums un laiks tiek garantēti rezervēti tikai pēc šī avansa maksājuma saņemšanas SIA "Putukrējums" bankas kontā. Atlikusī svētku summa tiek apmaksāta pirms pasākuma norises vai tās laikā ar bankas pārskaitījumu vai saskaņā ar noslēgto vienošanos.
                    </p>
                    <p className="font-bold text-brand-dark">2. Rezervācijas atcelšanas un pārcelšanas noteikumi</p>
                    <p>
                      Ja klients vēlas atcelt vai pārcelt rezervēto datumu bērna slimības vai citu neparedzētu iemeslu dēļ:
                    </p>
                    <ul className="list-disc list-inside space-y-1 pl-2">
                      <li>Sazinoties vismaz 7 dienas pirms pasākuma — iemaksāto avansu ir iespējams pilnībā pārcelt uz jebkuru citu brīvu datumu nākamo 6 mēnešu laikā;</li>
                      <li>Sazinoties vēlāk par 7 dienām — iemaksātais avanss 50 Eur apmērā netiek atgriezts, jo uzņēmumam rodas izdevumi par bloķēto laiku, dekorāciju un meistarklašu materiālu rezervāciju, bet tiek piedāvāts individuāls pārcelšanas risinājums.</li>
                    </ul>
                    <p className="font-bold text-brand-dark">3. Strīdu risināšana</p>
                    <p>
                      Visi jautājumi un neskaidrības tiek risinātas abpusēju pārrunu ceļā, lai nodrošinātu maksimāli atsaucīgu un mīļu sadarbību bērnu priekam un mierīgiem vecāku svētkiem.
                    </p>
                  </div>
                </div>
              )}

              <div className="mt-8 pt-4 border-t border-brand-border text-right">
                <button
                  onClick={handleCloseModal}
                  className="bg-brand-primary hover:bg-brand-primary-hover text-white text-xs uppercase tracking-[0.14em] font-medium px-6 py-3 rounded-full transition-all cursor-pointer"
                >
                  Saprasts, aizvērt
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
