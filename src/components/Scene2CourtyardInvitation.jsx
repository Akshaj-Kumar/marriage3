import React from 'react';
import { motion } from 'framer-motion';
import { COPY, COUPLE } from '../data/weddingData';

/**
 * Scene 2 (Video 00:05 - 00:08):
 * Ornate Hindu temple courtyard archway with sculpted Lord Ganesha pillars,
 * swaying marigold & mango-leaf torans, glowing brass diyas, and the central
 * Patrika scroll ("॥ श्री गणेशाय नमः ॥ / निमंत्रण / राज और सिमरन / हमारे शुभ विवाह के कार्यक्रम"),
 * flowing into the Sacred Kalash & Lotus Courtyard panoramic transition.
 */
export default function Scene2CourtyardInvitation({ lang }) {
  const t = COPY[lang];
  const isHi = lang === 'hi';

  return (
    <section id="invitation-scroll" className="relative w-full bg-[#FAF2DF] overflow-hidden">
      {/* Upper Temple Archway + Invitation Scroll */}
      <div className="relative min-h-[105vh] w-full flex items-center justify-center py-14 sm:py-20 px-3 sm:px-6">
        {/* Background Courtyard Arch Image */}
        <div className="absolute inset-0">
          <img
            src="./images/courtyard-arch.jpg"
            alt="Ornate Ganesha Temple Archway with Marigold Torans"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#2A1405]/25 via-transparent to-[#FAF2DF]" />
        </div>

        {/* Swaying Top Marigold Toran Garland Accent */}
        <div className="absolute top-0 left-0 right-0 flex justify-center pointer-events-none z-10 overflow-hidden">
          <svg viewBox="0 0 1200 90" className="w-full max-w-6xl h-16 sm:h-24 animate-sway">
            <path
              d="M0,10 Q150,72 300,14 Q450,72 600,14 Q750,72 900,14 Q1050,72 1200,10"
              fill="none"
              stroke="#EA580C"
              strokeWidth="8"
              strokeDasharray="1 18"
              strokeLinecap="round"
            />
            <path
              d="M0,16 Q150,78 300,20 Q450,78 600,20 Q750,78 900,20 Q1050,78 1200,16"
              fill="none"
              stroke="#FBBF24"
              strokeWidth="6"
              strokeDasharray="1 22"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Flickering Golden Diya Glows on Left & Right Pillars */}
        <div className="hidden md:block absolute left-[12%] bottom-[22%] w-16 h-16 rounded-full bg-amber-400/35 blur-xl animate-diya pointer-events-none" />
        <div className="hidden md:block absolute right-[12%] bottom-[22%] w-16 h-16 rounded-full bg-amber-400/35 blur-xl animate-diya pointer-events-none" />

        {/* Central Ivory Parchment Patrika Scroll (Matches Video 00:06 - 00:07) */}
        <motion.div
          initial={{ opacity: 0, y: 45, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="relative z-20 w-full max-w-xl mx-auto"
        >
          {/* Auspicious Top Banner Badge ("जय श्री राम" / "Jai Shri Ram") */}
          <div className="flex justify-center -mb-4 relative z-30">
            <div className="px-6 py-1.5 rounded-full bg-gradient-to-r from-[#8B1520] via-[#B91C1C] to-[#8B1520] border-2 border-[#F3CE71] shadow-xl text-[#FFF7D6]">
              <span
                className={`text-sm sm:text-base font-bold tracking-wider ${
                  isHi ? 'font-devanagari' : 'font-cinzel uppercase'
                }`}
              >
                🚩 {t.jaiBanner}
              </span>
            </div>
          </div>

          {/* Parchment Card */}
          <div className="parchment-paper relative rounded-3xl border-[3px] border-[#D4AF37] shadow-[0_24px_70px_rgba(45,20,4,0.35)] px-6 sm:px-12 pt-10 pb-11 text-center overflow-hidden">
            {/* Inner filigree frame */}
            <div className="absolute inset-3 rounded-2xl border border-[#C6922C]/45 pointer-events-none" />

            {/* Top Ganesha Invocation */}
            <div className="relative z-10">
              <div className="mx-auto mb-2 w-12 h-12 rounded-full bg-amber-100/80 border border-[#D4AF37]/60 flex items-center justify-center shadow-inner">
                <span className="text-2xl" role="img" aria-label="Om">
                  🕉️
                </span>
              </div>
              <p
                className={`text-[#B45309] font-semibold text-sm sm:text-base tracking-wide ${
                  isHi ? 'font-devanagari' : 'font-cinzel'
                }`}
              >
                {t.ganeshInvocation}
              </p>

              {/* Ornate Divider */}
              <div className="my-3 flex items-center justify-center gap-3">
                <span className="h-[1px] w-14 sm:w-20 bg-gradient-to-r from-transparent to-[#C6922C]" />
                <span className="text-[#C6922C] text-sm">✦ ✿ ✦</span>
                <span className="h-[1px] w-14 sm:w-20 bg-gradient-to-l from-transparent to-[#C6922C]" />
              </div>

              {/* Invitation Heading ("निमंत्रण" / "Invitation") */}
              <h2
                className={`text-[#1B3B6F] mb-3 ${
                  isHi
                    ? 'font-devanagariDisplay text-4xl sm:text-5xl'
                    : 'font-cinzel text-3xl sm:text-4xl font-bold tracking-wide'
                }`}
              >
                {t.invitationTitle}
              </h2>

              <p
                className={`text-[#5C3A1E] text-sm sm:text-base leading-relaxed max-w-md mx-auto mb-6 ${
                  isHi ? 'font-devanagari' : 'font-cormorant text-lg'
                }`}
              >
                {t.invitationLead}
              </p>

              {/* Groom Name & Parents */}
              <div className="mb-2">
                <h3
                  className={`text-[#3B1806] ${
                    isHi
                      ? 'font-devanagariDisplay text-5xl sm:text-6xl'
                      : 'font-playfair text-4xl sm:text-5xl font-bold'
                  }`}
                >
                  {COUPLE.groom[lang]}
                </h3>
                <p
                  className={`mt-1 text-xs sm:text-sm text-[#7A5230] ${
                    isHi ? 'font-devanagari' : 'font-cormorant italic text-base'
                  }`}
                >
                  {isHi ? COUPLE.groom.parentsHi : COUPLE.groom.parentsEn}
                </p>
              </div>

              {/* "और" / "and" */}
              <div
                className={`my-2 text-[#B45309] ${
                  isHi ? 'font-devanagari text-xl font-bold' : 'font-script text-3xl'
                }`}
              >
                {COUPLE.and[lang]}
              </div>

              {/* Bride Name & Parents */}
              <div className="mb-5">
                <h3
                  className={`text-[#3B1806] ${
                    isHi
                      ? 'font-devanagariDisplay text-5xl sm:text-6xl'
                      : 'font-playfair text-4xl sm:text-5xl font-bold'
                  }`}
                >
                  {COUPLE.bride[lang]}
                </h3>
                <p
                  className={`mt-1 text-xs sm:text-sm text-[#7A5230] ${
                    isHi ? 'font-devanagari' : 'font-cormorant italic text-base'
                  }`}
                >
                  {isHi ? COUPLE.bride.parentsHi : COUPLE.bride.parentsEn}
                </p>
              </div>

              {/* Auspicious Shubh Vivah Date Badge */}
              <div className="mb-5 inline-flex items-center gap-2 px-5 py-1.5 rounded-full bg-[#8B1520]/10 border border-[#D4AF37]/70 text-[#8B1520] shadow-sm">
                <span className="text-sm">🗓️</span>
                <span
                  className={`text-xs sm:text-sm font-bold tracking-wide ${
                    isHi ? 'font-devanagari' : 'font-cinzel'
                  }`}
                >
                  {isHi ? 'शुभ विवाह: 15 दिसंबर 2026' : 'Shubh Vivah: 15 December 2026'}
                </span>
              </div>

              {/* Ornate Golden Separator */}
              <div className="my-5 flex items-center justify-center gap-2">
                <span className="h-[1.5px] flex-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
                <span className="text-[#B45309] text-lg">🪷</span>
                <span className="h-[1.5px] flex-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
              </div>

              {/* "हमारे शुभ विवाह के कार्यक्रम" / "Our Auspicious Wedding Events" */}
              <h4
                className={`text-[#8B1520] font-bold ${
                  isHi
                    ? 'font-devanagariDisplay text-2xl sm:text-3xl'
                    : 'font-cinzel text-xl sm:text-2xl tracking-wide'
                }`}
              >
                {t.eventsBanner}
              </h4>
              <p
                className={`mt-1.5 text-xs sm:text-sm text-[#7A5230] ${
                  isHi ? 'font-devanagari' : 'font-cormorant italic text-base'
                }`}
              >
                {t.eventsSub}
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Panoramic Sacred Kalash & Lotus Pool Divider (Matches Video 00:08) */}
      <div className="relative w-full h-[46vh] sm:h-[58vh] overflow-hidden">
        <motion.img
          initial={{ scale: 1.08 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
          viewport={{ once: true, amount: 0.2 }}
          src="./images/lotus-kalash.jpg"
          alt="Sacred Golden Kalash, Glowing Brass Diyas and Blooming Pink Lotus Pool"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#FAF2DF] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#F7EFE0] to-transparent" />
      </div>
    </section>
  );
}
