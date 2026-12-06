import React from 'react';
import { motion } from 'framer-motion';
import { COPY } from '../data/weddingData';

/**
 * Scene 4 (Video 00:24 - 00:27):
 * Grand Temple Mandap Ceremony (Varmala & Pheras) framed by banana leaves,
 * marigold garlands, glowing brass diyas, golden Kalash, and pink lotus pond,
 * melting seamlessly into the Royal Maroon Story Curtain.
 */
export default function Scene4MandapAndLotus({ lang }) {
  const t = COPY[lang];
  const isHi = lang === 'hi';

  return (
    <section className="relative w-full bg-[#F7EFE0] overflow-hidden">
      {/* Top Soft Blend from Event Deck */}
      <div className="h-16 bg-gradient-to-b from-[#F7EFE0] to-transparent relative z-10" />

      {/* Panoramic Mandap Ceremony Scene */}
      <div className="relative w-full min-h-[78vh] sm:min-h-[90vh] flex flex-col justify-between overflow-hidden">
        <motion.img
          initial={{ scale: 1.07 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          viewport={{ once: true, amount: 0.2 }}
          src="./images/mandap-ceremony.jpg"
          alt="Sacred Hindu Temple Mandap Varmala Ceremony"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Top & Bottom Atmospheric Gradients */}
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#F7EFE0] via-[#F7EFE0]/50 to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#3B060D] via-[#5E0B15]/60 to-transparent pointer-events-none" />

        {/* Glowing Diya Flicker Points */}
        <div className="hidden sm:block absolute left-[10%] bottom-[16%] w-20 h-20 rounded-full bg-amber-300/40 blur-2xl animate-diya pointer-events-none" />
        <div className="hidden sm:block absolute right-[10%] bottom-[16%] w-20 h-20 rounded-full bg-amber-300/40 blur-2xl animate-diya pointer-events-none" />

        {/* Sacred Floating Title Banner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.9 }}
          className="relative z-10 pt-10 sm:pt-14 px-4 text-center"
        >
          <div className="inline-block px-6 py-3 rounded-2xl bg-[#3B1806]/65 backdrop-blur-md border border-[#F5D376]/50 shadow-xl">
            <h3
              className={`text-[#FFF6DE] text-xl sm:text-3xl font-bold ${
                isHi ? 'font-devanagariDisplay' : 'font-cinzel tracking-wide'
              }`}
            >
              {t.mandapTitle}
            </h3>
            <p
              className={`text-amber-200/95 text-xs sm:text-sm mt-1 ${
                isHi ? 'font-devanagari' : 'font-cormorant italic text-base'
              }`}
            >
              {t.mandapSub}
            </p>
          </div>
        </motion.div>

        {/* Bottom Sacred Lotus & Maroon Curtain Transition */}
        <div className="relative z-10 mt-auto pt-24 pb-8 flex justify-center">
          <div className="flex items-center gap-3 text-amber-200/90 text-sm sm:text-base">
            <span className="h-[1px] w-16 bg-gradient-to-r from-transparent to-amber-300/80" />
            <span>🪷 🪔 🪷</span>
            <span className="h-[1px] w-16 bg-gradient-to-l from-transparent to-amber-300/80" />
          </div>
        </div>
      </div>
    </section>
  );
}
