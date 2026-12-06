import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, AnimatePresence } from 'framer-motion';
import { MapPin, Clock, Sparkles, ChevronLeft, ChevronRight, X, Calendar, Shirt, Languages } from 'lucide-react';
import { EVENTS, COPY } from '../data/weddingData';

/**
 * Scene 3 (Video 00:09 - 00:23):
 * Scroll-driven 3D stacked wedding ceremony cards + interactive navigation & detail modal.
 * Ceremonies: Roka (रोका), Haldi (हल्दी), Mehndi (मेहंदी), Sangeet (संगीत), Baraat (बारात), Wedding (शुभ विवाह).
 */
export default function Scene3EventCardsDeck({ lang, onToggleLang, onCardChange }) {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [manualLockUntil, setManualLockUntil] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  // Sync scroll progress to active card index (unless user just clicked a pill/arrow)
  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (val) => {
      if (Date.now() < manualLockUntil) return;
      const idx = Math.min(
        EVENTS.length - 1,
        Math.max(0, Math.floor(val * EVENTS.length * 0.999))
      );
      setActiveIndex((prev) => {
        if (prev !== idx) {
          onCardChange?.();
        }
        return idx;
      });
    });
    return () => unsubscribe();
  }, [scrollYProgress, manualLockUntil, onCardChange]);

  const selectIndex = (idx) => {
    const clamped = (idx + EVENTS.length) % EVENTS.length;
    setManualLockUntil(Date.now() + 900);
    setActiveIndex(clamped);
    onCardChange?.();
  };

  const t = COPY[lang];
  const isHi = lang === 'hi';
  const activeEvent = EVENTS[activeIndex];

  return (
    <section
      ref={sectionRef}
      id="wedding-events"
      className="relative w-full h-[310vh] bg-[#F7EFE0]"
    >
      {/* Sticky Viewport Stage */}
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center px-3 sm:px-6 pt-16 pb-6 overflow-hidden">
        {/* Subtle Warm Radial Backdrop */}
        <div
          className="absolute inset-0 pointer-events-none transition-colors duration-700"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(255,250,238,0.95) 0%, rgba(244,230,202,0.9) 65%, rgba(235,216,182,1) 100%)',
          }}
        />

        {/* Top Ceremony Selector Pills */}
        <div className="relative z-20 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mb-3 sm:mb-4 max-w-2xl">
          {EVENTS.map((ev, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={ev.id}
                onClick={() => selectIndex(idx)}
                className={`px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-xs sm:text-sm transition-all duration-300 border ${
                  active
                    ? 'bg-[#8B1520] text-[#FFF8E7] border-[#D4AF37] shadow-md scale-105'
                    : 'bg-white/75 text-[#5C3A1E] border-[#D4AF37]/35 hover:bg-white'
                } ${isHi ? 'font-devanagari' : 'font-cinzel font-semibold'}`}
              >
                {ev.title[lang]}
              </button>
            );
          })}
        </div>

        {/* Stacked Card Deck Stage */}
        <div className="relative z-20 w-full max-w-[440px] sm:max-w-[500px] h-[64vh] sm:h-[67vh] max-h-[600px] flex items-center justify-center">
          {/* Background Stacked Peek Cards (like 00:14 - 00:22 in the video) */}
          {EVENTS.map((ev, idx) => {
            const offset = idx - activeIndex;
            if (Math.abs(offset) > 2) return null;

            const isCurrent = offset === 0;
            const translateY = offset < 0 ? -42 : offset * 14;
            const scale = isCurrent ? 1 : Math.max(0.88, 1 - Math.abs(offset) * 0.055);
            const rotate = offset === 0 ? 0 : offset < 0 ? -3 : offset * 2.2;
            const zIndex = 20 - Math.abs(offset) * 5 + (offset < 0 ? -1 : 0);
            const opacity = isCurrent ? 1 : offset < 0 ? 0 : Math.max(0.45, 1 - offset * 0.25);

            return (
              <motion.div
                key={ev.id}
                animate={{
                  y: translateY,
                  scale,
                  rotate,
                  opacity,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 180,
                  damping: 22,
                }}
                style={{
                  zIndex,
                  borderColor: ev.borderTone,
                }}
                className={`absolute inset-0 rounded-[28px] border-[6px] sm:border-[8px] shadow-[0_24px_60px_rgba(62,28,8,0.22)] overflow-hidden bg-gradient-to-b ${ev.accentBg} ${
                  isCurrent ? 'pointer-events-auto' : 'pointer-events-none'
                }`}
              >
                {/* Watercolor Illustration Fill */}
                <div className="relative w-full h-full">
                  <img
                    src={ev.image}
                    alt={ev.title[lang]}
                    className={`w-full h-full object-cover object-center transition-all duration-500 ${
                      ev.id === 'haldi'
                        ? 'saturate-125 brightness-105 sepia-[0.12]'
                        : ev.id === 'roka'
                        ? 'contrast-[1.03]'
                        : ''
                    }`}
                  />

                  {/* Subtle Turmeric Glow for Haldi */}
                  {ev.id === 'haldi' && (
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          'radial-gradient(circle at 60% 35%, rgba(251, 191, 36, 0.22) 0%, transparent 65%)',
                      }}
                    />
                  )}

                  {/* Soft Cream Bottom Vignette for Clean Title Contrast (Matches Video 00:10-00:23) */}
                  <div
                    className="absolute inset-x-0 bottom-0 h-[44%] pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(to top, rgba(252,245,232,0.97) 0%, rgba(252,245,232,0.82) 55%, rgba(252,245,232,0) 100%)',
                    }}
                  />

                  {/* Extra Falling Crimson Rose Petals on Wedding Card (Video 00:22-00:23) */}
                  {ev.id === 'wedding' && isCurrent && (
                    <div className="absolute inset-0 pointer-events-none overflow-hidden">
                      {Array.from({ length: 14 }).map((_, pIdx) => (
                        <span
                          key={pIdx}
                          style={{
                            left: `${(pIdx * 19 + 8) % 92}%`,
                            width: `${10 + (pIdx % 3) * 4}px`,
                            height: `${7 + (pIdx % 3) * 3}px`,
                            backgroundColor: pIdx % 2 === 0 ? '#D91E36' : '#B91C1C',
                            borderRadius: '80% 20% 80% 20%',
                            animation: `petalDrift ${4.5 + (pIdx % 4)}s linear ${(pIdx * 0.4).toFixed(
                              1
                            )}s infinite`,
                          }}
                          className="absolute -top-6 opacity-80"
                        />
                      ))}
                    </div>
                  )}

                  {/* Top-Right Bilingual Badge Inside Card */}
                  <button
                    onClick={onToggleLang}
                    className="absolute top-3.5 right-3.5 z-20 flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/85 hover:bg-white text-[#5E0B15] border border-[#D4AF37]/50 shadow-sm text-[11px] font-semibold transition-transform hover:scale-105"
                    title="Toggle English / Hindi"
                  >
                    <Languages className="w-3.5 h-3.5 text-[#B45309]" />
                    <span>{lang === 'en' ? 'हिन्दी' : 'English'}</span>
                  </button>

                  {/* Top-Left Card Index */}
                  <div className="absolute top-3.5 left-4 z-20 px-2.5 py-1 rounded-full bg-[#3B1806]/65 backdrop-blur-sm text-[#FFF6DE] text-[11px] font-cinzel tracking-widest">
                    0{idx + 1} / 0{EVENTS.length}
                  </div>

                  {/* Bottom-Left Typography Overlay (Exact Video Layout 00:10-00:23) */}
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 z-20 text-left">
                    <div className="flex items-end justify-between gap-2">
                      <div>
                        <h3
                          style={{ color: ev.titleColor }}
                          className={`leading-none mb-2 drop-shadow-sm ${
                            isHi
                              ? 'font-devanagariDisplay text-4xl sm:text-5xl'
                              : 'font-playfair text-4xl sm:text-5xl font-bold'
                          }`}
                        >
                          {ev.title[lang]}
                        </h3>
                        <p
                          className={`text-[#4A2D12] text-xs sm:text-sm font-semibold flex items-center gap-1.5 ${
                            isHi ? 'font-devanagari' : 'font-cormorant text-base'
                          }`}
                        >
                          <Calendar className="w-3.5 h-3.5 text-[#B45309] shrink-0" />
                          <span>
                            {ev.date[lang]} • {ev.time}
                          </span>
                        </p>
                        <p
                          className={`text-[#6E4826] text-xs sm:text-sm mt-0.5 flex items-center gap-1.5 ${
                            isHi ? 'font-devanagari' : 'font-cormorant text-base'
                          }`}
                        >
                          <MapPin className="w-3.5 h-3.5 text-[#8B1520] shrink-0" />
                          <span className="truncate max-w-[240px] sm:max-w-[300px]">
                            {ev.venue[lang]}
                          </span>
                        </p>
                      </div>

                      {/* Details Trigger */}
                      <button
                        onClick={() => setSelectedEvent(ev)}
                        className={`shrink-0 px-3.5 py-2 rounded-xl bg-[#8B1520] hover:bg-[#6E0E17] text-[#FFF8E7] text-xs font-semibold shadow-md transition-all hover:scale-105 ${
                          isHi ? 'font-devanagari' : 'font-cinzel tracking-wider'
                        }`}
                      >
                        {t.viewDetails}
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Prev / Dots / Next Controls */}
        <div className="relative z-20 mt-4 flex items-center gap-4">
          <button
            onClick={() => selectIndex(activeIndex - 1)}
            className="p-2.5 rounded-full bg-white/85 hover:bg-white text-[#5E0B15] border border-[#D4AF37]/50 shadow-md transition-transform hover:scale-105"
            aria-label="Previous event"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2">
            {EVENTS.map((ev, idx) => (
              <button
                key={ev.id}
                onClick={() => selectIndex(idx)}
                aria-label={ev.title[lang]}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  idx === activeIndex ? 'w-8 bg-[#8B1520]' : 'w-2.5 bg-[#D4AF37]/50 hover:bg-[#D4AF37]'
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => selectIndex(activeIndex + 1)}
            className="p-2.5 rounded-full bg-white/85 hover:bg-white text-[#5E0B15] border border-[#D4AF37]/50 shadow-md transition-transform hover:scale-105"
            aria-label="Next event"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <p className="relative z-20 mt-2 text-[11px] sm:text-xs text-[#7A5230]/85 font-cinzel tracking-wider">
          {activeEvent.title.en} • {activeEvent.title.hi}
        </p>
      </div>

      {/* Ceremony Details Modal */}
      <AnimatePresence>
        {selectedEvent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedEvent(null)}
            className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="parchment-paper relative w-full max-w-lg rounded-3xl border-[3px] border-[#D4AF37] shadow-2xl overflow-hidden"
            >
              <button
                onClick={() => setSelectedEvent(null)}
                className="absolute top-3.5 right-3.5 z-20 p-2 rounded-full bg-white/90 text-[#5E0B15] hover:bg-white shadow"
                aria-label={t.closeModal}
              >
                <X className="w-5 h-5" />
              </button>

              <div className="h-52 w-full overflow-hidden relative">
                <img
                  src={selectedEvent.image}
                  alt={selectedEvent.title[lang]}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#FAF2DF] via-transparent to-transparent" />
              </div>

              <div className="px-6 sm:px-8 pb-7 pt-2">
                <div className="flex items-baseline justify-between gap-2 mb-2">
                  <h3
                    style={{ color: selectedEvent.titleColor }}
                    className={`text-3xl sm:text-4xl font-bold ${
                      isHi ? 'font-devanagariDisplay' : 'font-playfair'
                    }`}
                  >
                    {selectedEvent.title[lang]}
                  </h3>
                  <span className="text-sm text-[#8B1520] font-devanagari font-semibold">
                    {lang === 'en' ? selectedEvent.title.hi : selectedEvent.title.en}
                  </span>
                </div>

                <p
                  className={`text-[#5C3A1E] text-sm sm:text-base leading-relaxed mb-4 ${
                    isHi ? 'font-devanagari' : 'font-cormorant text-lg'
                  }`}
                >
                  {selectedEvent.description[lang]}
                </p>

                <div className="space-y-2.5 text-sm text-[#3B1806] bg-white/60 rounded-2xl p-4 border border-[#D4AF37]/40">
                  <div className="flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-[#B45309] mt-0.5 shrink-0" />
                    <div>
                      <span className="font-semibold">{selectedEvent.date[lang]}</span> •{' '}
                      {selectedEvent.time}
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#8B1520] mt-0.5 shrink-0" />
                    <div>
                      <div className="font-semibold">{selectedEvent.venue[lang]}</div>
                      <div className="text-xs text-[#6E4826]">{selectedEvent.address[lang]}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Shirt className="w-4 h-4 text-[#B45309] mt-0.5 shrink-0" />
                    <div>
                      <span className="font-semibold">{t.dressPrefix}</span>{' '}
                      {selectedEvent.dressCode[lang]}
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-end gap-3">
                  <a
                    href={selectedEvent.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#8B1520] hover:bg-[#6E0E17] text-[#FFF8E7] text-xs sm:text-sm font-semibold shadow transition-colors"
                  >
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    <span>{t.openMap}</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
