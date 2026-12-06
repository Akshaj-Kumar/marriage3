import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { COPY, COUPLE } from '../data/weddingData';

/**
 * Scene 1 (Video 00:01 - 00:05):
 * Deep azure blue sky with drifting clouds, glowing "राज और सिमरन" / "Raj & Simran",
 * and as the visitor scrolls, the grand golden-sandstone Hindu Temple rises into view
 * with fluttering saffron flags and lush green foreground trees.
 */
export default function Scene1TempleSkyHero({ lang, onStartExplore }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Scroll-driven transforms replicating the video's smooth descent from sky to temple
  const skyTextY = useTransform(scrollYProgress, [0, 0.45], ['0%', '-35%']);
  const skyTextOpacity = useTransform(scrollYProgress, [0, 0.35, 0.55], [1, 0.85, 0]);

  const templeY = useTransform(scrollYProgress, [0, 0.55, 0.85], ['34%', '2%', '-4%']);
  const templeScale = useTransform(scrollYProgress, [0, 0.65], [0.92, 1.09]);

  const treeLeftX = useTransform(scrollYProgress, [0, 0.7], ['0%', '-10%']);
  const treeRightX = useTransform(scrollYProgress, [0, 0.7], ['0%', '10%']);
  const treeScale = useTransform(scrollYProgress, [0, 0.7], [1, 1.12]);

  const warmOverlayOpacity = useTransform(scrollYProgress, [0.6, 0.95], [0, 0.35]);

  const t = COPY[lang];
  const isHi = lang === 'hi';

  return (
    <section
      ref={containerRef}
      id="temple-sky-hero"
      className="relative h-[185vh] w-full bg-gradient-to-b from-[#0E5AA7] via-[#2782D8] to-[#74BCEF]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Bright Azure Sky Gradient */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #0E57A4 0%, #1D75CA 38%, #54A7EB 75%, #B8E1FA 100%)',
          }}
        />

        {/* Animated Soft Drifting White Clouds */}
        <svg
          className="absolute top-[6%] -left-[8%] w-[52%] max-w-[540px] opacity-80 animate-cloud-slow pointer-events-none"
          viewBox="0 0 400 140"
          fill="none"
        >
          <path
            d="M45 108 C22 108 10 92 18 74 C24 58 46 54 62 62 C72 34 108 20 140 34 C156 14 198 10 226 30 C252 18 294 28 308 54 C332 50 362 64 364 88 C366 104 348 112 326 112 Z"
            fill="url(#cloudGrad1)"
          />
          <defs>
            <linearGradient id="cloudGrad1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#E6F4FF" stopOpacity="0.4" />
            </linearGradient>
          </defs>
        </svg>

        <svg
          className="absolute top-[11%] -right-[6%] w-[48%] max-w-[500px] opacity-75 animate-cloud-reverse pointer-events-none"
          viewBox="0 0 400 140"
          fill="none"
        >
          <path
            d="M35 110 C15 110 8 92 20 76 C30 62 52 58 68 65 C84 36 120 26 154 40 C176 18 218 16 244 38 C272 28 310 38 322 64 C346 62 372 78 368 96 C364 108 346 112 324 112 Z"
            fill="url(#cloudGrad2)"
          />
          <defs>
            <linearGradient id="cloudGrad2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#DFF0FF" stopOpacity="0.35" />
            </linearGradient>
          </defs>
        </svg>

        {/* Sunbeam Halo behind Temple */}
        <div
          className="absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full pointer-events-none opacity-45"
          style={{
            background:
              'radial-gradient(circle, rgba(255,244,200,0.85) 0%, rgba(255,214,120,0.3) 45%, transparent 72%)',
          }}
        />

        {/* Hero Title in the Sky (Raj aur Simran / राज और सिमरन) */}
        <motion.div
          style={{ y: skyTextY, opacity: skyTextOpacity }}
          className="relative z-20 flex flex-col items-center justify-center pt-[14vh] sm:pt-[13vh] px-4 text-center"
        >
          <motion.span
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="text-xs sm:text-sm uppercase tracking-[0.28em] text-amber-100/95 font-cinzel mb-2 drop-shadow"
          >
            {isHi ? '॥ शुभ विवाह आमंत्रण ॥' : '|| Shubh Vivah Invitation ||'}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.0, ease: 'easeOut' }}
            className={`text-white drop-shadow-[0_4px_18px_rgba(10,36,80,0.45)] ${
              isHi
                ? 'font-devanagariDisplay text-5xl sm:text-7xl md:text-8xl leading-tight'
                : 'font-cinzel text-5xl sm:text-7xl md:text-8xl font-bold tracking-wide'
            }`}
          >
            {COUPLE.groom[lang]}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.8 }}
            className={`my-1 sm:my-2 text-amber-200 drop-shadow ${
              isHi ? 'font-devanagari text-2xl sm:text-3xl' : 'font-script text-3xl sm:text-4xl'
            }`}
          >
            {COUPLE.and[lang]}
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.25, duration: 1.0, ease: 'easeOut' }}
            className={`text-white drop-shadow-[0_4px_18px_rgba(10,36,80,0.45)] ${
              isHi
                ? 'font-devanagariDisplay text-5xl sm:text-7xl md:text-8xl leading-tight'
                : 'font-cinzel text-5xl sm:text-7xl md:text-8xl font-bold tracking-wide'
            }`}
          >
            {COUPLE.bride[lang]}
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className={`mt-3 px-4 py-1 rounded-full bg-[#1C0B10]/35 backdrop-blur-sm border border-amber-200/45 text-amber-100 text-xs sm:text-sm shadow ${
              isHi ? 'font-devanagari' : 'font-cinzel tracking-widest uppercase'
            }`}
          >
            {isHi ? '१५ दिसंबर २०२६ • शुभ विवाह' : '15 December 2026 • Shubh Vivah'}
          </motion.div>

          {/* Scroll cue button */}
          <motion.button
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            onClick={onStartExplore}
            className="mt-5 sm:mt-6 group inline-flex flex-col items-center gap-1.5 text-white/95 hover:text-amber-200 transition-colors cursor-pointer"
          >
            <span
              className={`text-xs sm:text-sm px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/30 shadow ${
                isHi ? 'font-devanagari' : 'font-cinzel tracking-wider'
              }`}
            >
              {t.scrollHint}
            </span>
            <ChevronDown className="w-5 h-5 animate-bounce text-amber-200" />
          </motion.button>
        </motion.div>

        {/* Rising Majestic Golden-Sandstone Temple (with fluttering SVG Saffron Flags) */}
        <motion.div
          style={{ y: templeY, scale: templeScale }}
          className="absolute inset-x-0 bottom-0 h-[76vh] sm:h-[82vh] z-10 flex items-end justify-center pointer-events-none"
        >
          <div className="relative w-full h-full max-w-[1440px] mx-auto">
            <img
              src="./images/temple-hero.jpg"
              alt="Grand Golden Sandstone Hindu Temple"
              className="w-full h-full object-cover object-top rounded-t-3xl shadow-[0_-12px_50px_rgba(0,0,0,0.25)]"
              style={{
                maskImage: 'linear-gradient(to bottom, transparent 0%, black 14%, black 100%)',
                WebkitMaskImage:
                  'linear-gradient(to bottom, transparent 0%, black 14%, black 100%)',
              }}
            />

            {/* Animated Saffron Flag Overlay on Main Shikhara (Matches Video 00:02) */}
            <div className="absolute left-[38.5%] top-[6.2%] sm:top-[5.5%] w-16 sm:w-24 pointer-events-none">
              <svg viewBox="0 0 120 70" className="w-full overflow-visible">
                <line x1="6" y1="68" x2="6" y2="8" stroke="#D97706" strokeWidth="3.5" />
                <circle cx="6" cy="7" r="4" fill="#FBBF24" />
                <path
                  d="M 8 10 Q 48 2 98 18 Q 62 28 96 42 Q 48 34 8 38 Z"
                  fill="#FF5A00"
                  className="animate-flag"
                  style={{ filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.28))' }}
                />
              </svg>
            </div>

            {/* Secondary Saffron Flag Overlay */}
            <div className="hidden sm:block absolute left-[61%] top-[16.5%] w-14 pointer-events-none">
              <svg viewBox="0 0 100 60" className="w-full overflow-visible">
                <line x1="6" y1="56" x2="6" y2="8" stroke="#D97706" strokeWidth="3" />
                <path
                  d="M 8 10 Q 42 4 82 16 Q 54 24 80 35 Q 40 28 8 32 Z"
                  fill="#FF6B00"
                  className="animate-flag"
                />
              </svg>
            </div>
          </div>
        </motion.div>

        {/* Foreground Parallax Lush Green Trees Framing Left & Right (Video 00:03-00:04) */}
        <motion.div
          style={{ x: treeLeftX, scale: treeScale }}
          className="absolute -bottom-6 -left-10 w-44 sm:w-72 md:w-96 z-20 pointer-events-none opacity-90"
        >
          <svg viewBox="0 0 260 320" className="w-full h-auto drop-shadow-2xl">
            <path d="M25 320 Q42 220 35 120" stroke="#4A2E14" strokeWidth="14" fill="none" />
            <circle cx="55" cy="140" r="68" fill="#1E6B28" />
            <circle cx="115" cy="175" r="56" fill="#2A8535" />
            <circle cx="38" cy="200" r="62" fill="#185B21" />
            <circle cx="92" cy="110" r="50" fill="#3B9C43" />
            <circle cx="145" cy="225" r="46" fill="#267C30" />
            {/* Tiny marigold blossoms in foliage */}
            <circle cx="88" cy="145" r="5" fill="#F59E0B" />
            <circle cx="122" cy="185" r="4.5" fill="#FBBF24" />
            <circle cx="58" cy="195" r="5" fill="#F97316" />
          </svg>
        </motion.div>

        <motion.div
          style={{ x: treeRightX, scale: treeScale }}
          className="absolute -bottom-6 -right-10 w-44 sm:w-72 md:w-96 z-20 pointer-events-none opacity-90"
        >
          <svg viewBox="0 0 260 320" className="w-full h-auto drop-shadow-2xl">
            <path d="M235 320 Q218 220 225 120" stroke="#4A2E14" strokeWidth="14" fill="none" />
            <circle cx="205" cy="140" r="68" fill="#1E6B28" />
            <circle cx="145" cy="175" r="56" fill="#2A8535" />
            <circle cx="222" cy="200" r="62" fill="#185B21" />
            <circle cx="168" cy="110" r="50" fill="#3B9C43" />
            <circle cx="115" cy="225" r="46" fill="#267C30" />
            <circle cx="172" cy="145" r="5" fill="#F59E0B" />
            <circle cx="138" cy="185" r="4.5" fill="#FBBF24" />
          </svg>
        </motion.div>

        {/* Warm Golden Transition Mist into Courtyard */}
        <motion.div
          style={{ opacity: warmOverlayOpacity }}
          className="absolute inset-0 bg-gradient-to-b from-transparent via-[#E9B15E]/30 to-[#FAF2DF] z-30 pointer-events-none"
        />
      </div>
    </section>
  );
}
