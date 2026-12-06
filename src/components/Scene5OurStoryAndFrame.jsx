import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Expand } from 'lucide-react';
import { COPY, COUPLE, GALLERY_PICS } from '../data/weddingData';

/**
 * Scene 5 (Video 00:27 - 00:29):
 * Deep royal maroon backdrop with golden bow & arrow filigree on left,
 * glowing ornate lantern on right, "Meet The / Bride & Groom / Our Story" header,
 * scalloped cream Mughal arch card with poetic story, and ornate golden vintage
 * picture frame displaying Raj & Simran's royal portrait.
 */
export default function Scene5OurStoryAndFrame({ lang }) {
  const t = COPY[lang];
  const isHi = lang === 'hi';
  const [lightboxPic, setLightboxPic] = useState(null);

  return (
    <section
      id="our-story"
      className="relative w-full royal-maroon-bg py-16 sm:py-24 px-4 sm:px-8 overflow-hidden"
    >
      {/* Subtle Mandala Watermark */}
      <div
        className="absolute left-1/2 top-24 -translate-x-1/2 w-[780px] h-[780px] rounded-full border border-[#D4AF37]/10 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(212,175,55,0.08) 0%, transparent 65%)',
        }}
      />

      {/* Left Golden Bow & Arrow + Floral Filigree (Matches Video 00:27 - 00:28) */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 0.92, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1 }}
        className="hidden lg:block absolute left-4 xl:left-12 top-20 w-52 xl:w-64 pointer-events-none"
      >
        <svg viewBox="0 0 240 420" className="w-full h-auto drop-shadow-[0_8px_20px_rgba(0,0,0,0.45)]">
          <defs>
            <linearGradient id="bowGold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F9DF8B" />
              <stop offset="50%" stopColor="#C88E26" />
              <stop offset="100%" stopColor="#FCE9A6" />
            </linearGradient>
          </defs>
          {/* Ornate Dhanush (Golden Bow) */}
          <path
            d="M 55 55 C 165 95 170 285 55 345"
            fill="none"
            stroke="url(#bowGold)"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M 55 55 C 145 100 150 280 55 345"
            fill="none"
            stroke="#FFF2BF"
            strokeWidth="2"
            opacity="0.7"
          />
          {/* Bowstring */}
          <line x1="55" y1="55" x2="55" y2="345" stroke="#F6D87B" strokeWidth="2" opacity="0.8" />
          {/* Arrow */}
          <line x1="25" y1="200" x2="210" y2="165" stroke="url(#bowGold)" strokeWidth="4" />
          <polygon points="222,163 200,154 205,175" fill="#FBE18D" />
          {/* Floral Filigree Swirls */}
          <circle cx="132" cy="198" r="14" fill="none" stroke="url(#bowGold)" strokeWidth="3" />
          <path d="M 35 120 Q 75 110 92 140 Q 60 152 35 120 Z" fill="#D99B30" opacity="0.55" />
          <path d="M 38 280 Q 78 292 95 262 Q 62 248 38 280 Z" fill="#D99B30" opacity="0.55" />
        </svg>
      </motion.div>

      {/* Right Ornate Glowing Lantern (Matches Video 00:28) */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1 }}
        className="hidden lg:block absolute right-6 xl:right-14 top-16 w-40 xl:w-48 pointer-events-none animate-sway"
      >
        <div className="relative">
          <div className="absolute left-1/2 top-[58%] -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full bg-amber-300/35 blur-2xl animate-diya" />
          <svg viewBox="0 0 180 340" className="w-full h-auto drop-shadow-[0_10px_24px_rgba(0,0,0,0.5)]">
            <line x1="90" y1="0" x2="90" y2="75" stroke="#D4AF37" strokeWidth="3" />
            <path d="M 62 95 Q 90 62 118 95 Z" fill="#B88222" stroke="#F6D87B" strokeWidth="2" />
            <polygon points="48,95 132,95 120,230 60,230" fill="#FFF1BD" fillOpacity="0.24" stroke="#E5BA53" strokeWidth="4" />
            <line x1="72" y1="95" x2="76" y2="230" stroke="#D4AF37" strokeWidth="2.5" />
            <line x1="108" y1="95" x2="104" y2="230" stroke="#D4AF37" strokeWidth="2.5" />
            <ellipse cx="90" cy="165" rx="22" ry="34" fill="#FFE680" opacity="0.85" />
            <ellipse cx="90" cy="168" rx="9" ry="18" fill="#FFFFFF" opacity="0.95" />
            <path d="M 60 230 L 120 230 L 90 265 Z" fill="#B88222" stroke="#F6D87B" strokeWidth="2" />
          </svg>
        </div>
      </motion.div>

      {/* Top Section Heading ("Meet The / Bride & Groom / Our Story") */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.85 }}
        className="relative z-10 text-center mb-10 sm:mb-12"
      >
        <p
          className={`text-amber-200/90 text-xs sm:text-sm uppercase tracking-[0.3em] mb-1 ${
            isHi ? 'font-devanagari' : 'font-cinzel'
          }`}
        >
          {t.meetLabel}
        </p>
        <h2
          className={`text-[#F8E2A6] text-3xl sm:text-5xl font-semibold mb-1 ${
            isHi ? 'font-devanagariDisplay' : 'font-playfair italic'
          }`}
        >
          {t.brideGroomLabel}
        </h2>
        <h3
          className={`text-white drop-shadow-[0_3px_12px_rgba(0,0,0,0.45)] ${
            isHi
              ? 'font-devanagariDisplay text-4xl sm:text-5xl mt-1'
              : 'font-script text-5xl sm:text-7xl'
          }`}
        >
          {t.ourStoryLabel}
        </h3>
      </motion.div>

      {/* Scalloped Mughal Cream Arch Card (Matches Video 00:28 - 00:29) */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.95 }}
        className="relative z-10 max-w-2xl mx-auto"
      >
        <div
          className="parchment-paper relative pt-16 sm:pt-20 pb-12 sm:pb-16 px-6 sm:px-14 text-center shadow-[0_28px_80px_rgba(0,0,0,0.55)] border-[3px] border-[#D4AF37]"
          style={{
            borderTopLeftRadius: '999px',
            borderTopRightRadius: '999px',
            borderBottomLeftRadius: '28px',
            borderBottomRightRadius: '28px',
          }}
        >
          {/* Inner Double Golden Arch Border */}
          <div
            className="absolute inset-3 sm:inset-4 border-2 border-[#C6922C]/55 pointer-events-none"
            style={{
              borderTopLeftRadius: '999px',
              borderTopRightRadius: '999px',
              borderBottomLeftRadius: '20px',
              borderBottomRightRadius: '20px',
            }}
          />

          {/* Top Decorative Lotus Finial inside Arch */}
          <div className="relative z-10 mb-5 flex justify-center">
            <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#8B1520]/10 border border-[#D4AF37]/60 text-xl">
              🪷
            </span>
          </div>

          {/* Poetic Story Stanza */}
          <blockquote
            className={`relative z-10 text-[#4A1C12] leading-relaxed sm:leading-loose space-y-1.5 max-w-lg mx-auto mb-10 ${
              isHi ? 'font-devanagari text-base sm:text-lg' : 'font-cormorant italic text-lg sm:text-2xl'
            }`}
          >
            {t.storyPoem.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </blockquote>

          {/* Ornate Vintage Golden Picture Frame Holding Couple Portrait (Video 00:29) */}
          <motion.div
            whileHover={{ scale: 1.025, rotate: -0.5 }}
            transition={{ type: 'spring', stiffness: 220, damping: 18 }}
            className="relative z-10 mx-auto w-[250px] sm:w-[310px]"
          >
            {/* Outer Carved Gold Frame */}
            <div
              className="relative p-3 sm:p-4 rounded-xl shadow-[0_20px_50px_rgba(45,10,10,0.45)]"
              style={{
                background:
                  'linear-gradient(135deg, #F5D77F 0%, #B37B1D 28%, #FCE9A6 52%, #9B6412 78%, #F2CE6E 100%)',
              }}
            >
              {/* Inner Bevel */}
              <div className="p-1.5 bg-[#4A0810] rounded-lg shadow-inner">
                <div className="relative aspect-[3/4] overflow-hidden rounded-md border border-[#F5D77F]/60">
                  <img
                    src="./images/couple-portrait.jpg"
                    alt="Raj and Simran Royal Wedding Portrait"
                    className="w-full h-full object-cover object-top"
                  />
                  {/* Warm Vintage Corner Vignette */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      boxShadow: 'inset 0 0 28px rgba(40,8,8,0.4)',
                    }}
                  />
                </div>
              </div>

              {/* Frame Corner Rosettes */}
              <span className="absolute -top-2 -left-2 w-6 h-6 rounded-full bg-gradient-to-br from-[#FFF2B2] to-[#B07716] border border-[#5E0B15] flex items-center justify-center text-[10px] shadow">
                ✦
              </span>
              <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-gradient-to-br from-[#FFF2B2] to-[#B07716] border border-[#5E0B15] flex items-center justify-center text-[10px] shadow">
                ✦
              </span>
              <span className="absolute -bottom-2 -left-2 w-6 h-6 rounded-full bg-gradient-to-br from-[#FFF2B2] to-[#B07716] border border-[#5E0B15] flex items-center justify-center text-[10px] shadow">
                ✦
              </span>
              <span className="absolute -bottom-2 -right-2 w-6 h-6 rounded-full bg-gradient-to-br from-[#FFF2B2] to-[#B07716] border border-[#5E0B15] flex items-center justify-center text-[10px] shadow">
                ✦
              </span>
            </div>

            <p
              className={`mt-4 text-[#8B1520] font-bold text-lg sm:text-xl ${
                isHi ? 'font-devanagariDisplay' : 'font-cinzel tracking-wider'
              }`}
            >
              {COUPLE.groom[lang]} &amp; {COUPLE.bride[lang]}
            </p>
            <p
              className={`mt-0.5 text-xs sm:text-sm text-[#7A5230] ${
                isHi ? 'font-devanagari' : 'font-cormorant italic text-base'
              }`}
            >
              {isHi ? '१५ दिसंबर २०२६ • अयोध्या' : '15 December 2026 • Ayodhya'}
            </p>
          </motion.div>
        </div>
      </motion.div>

      {/* Sacred Moments & Royal Picture Gallery */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.85 }}
        className="relative z-10 max-w-5xl mx-auto mt-16 sm:mt-20"
      >
        <div className="text-center mb-8">
          <p className="text-amber-300 text-xs uppercase tracking-[0.28em] font-cinzel mb-1">
            ✦ {isHi ? 'शुभ झलकियाँ' : 'Sacred Glimpses'} ✦
          </p>
          <h3
            className={`text-2xl sm:text-4xl font-bold text-[#FBE5A4] ${
              isHi ? 'font-devanagariDisplay' : 'font-cinzel'
            }`}
          >
            {isHi ? 'मंदिर एवं विवाह के पावन दृश्य' : 'Royal Temple & Wedding Gallery'}
          </h3>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 sm:gap-5">
          {GALLERY_PICS.map((pic) => (
            <motion.button
              key={pic.id}
              type="button"
              whileHover={{ y: -4, scale: 1.02 }}
              onClick={() => setLightboxPic(pic)}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden border-2 border-[#D4AF37]/60 bg-[#2C050A] shadow-[0_12px_32px_rgba(0,0,0,0.45)] text-left"
            >
              <img
                src={pic.src}
                alt={pic.title[lang]}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#240307]/90 via-transparent to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />
              <span className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-black/45 text-amber-200 opacity-0 group-hover:opacity-100 transition-opacity">
                <Expand className="w-3.5 h-3.5" />
              </span>
              <div className="absolute inset-x-0 bottom-0 p-3">
                <p
                  className={`text-xs sm:text-sm font-semibold text-[#FFF4D2] drop-shadow ${
                    isHi ? 'font-devanagari' : 'font-cinzel'
                  }`}
                >
                  {pic.title[lang]}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Gallery Lightbox Modal */}
      <AnimatePresence>
        {lightboxPic && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxPic(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full rounded-3xl overflow-hidden border-[3px] border-[#D4AF37] bg-[#2B0408] shadow-2xl"
            >
              <button
                onClick={() => setLightboxPic(null)}
                className="absolute top-3 right-3 z-20 p-2 rounded-full bg-black/60 text-amber-200 hover:bg-black/85"
                aria-label="Close gallery preview"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={lightboxPic.src}
                alt={lightboxPic.title[lang]}
                className="w-full max-h-[76vh] object-contain bg-[#1B0205]"
              />
              <div className="px-6 py-3.5 text-center border-t border-[#D4AF37]/30">
                <p
                  className={`text-base sm:text-lg text-[#FBE5A4] font-semibold ${
                    isHi ? 'font-devanagari' : 'font-cinzel'
                  }`}
                >
                  {lightboxPic.title[lang]}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
