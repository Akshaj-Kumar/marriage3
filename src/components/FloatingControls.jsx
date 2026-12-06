import React from 'react';
import { Volume2, VolumeX, Languages, Sparkles } from 'lucide-react';
import { COPY, COUPLE } from '../data/weddingData';

export default function FloatingControls({ lang, onToggleLang, isPlaying, onToggleMusic }) {
  const t = COPY[lang];
  const isHi = lang === 'hi';

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none px-3 sm:px-6 pt-3 sm:pt-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
        {/* Left Couple Crest */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="pointer-events-auto group flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#1C0B10]/55 hover:bg-[#1C0B10]/75 backdrop-blur-md border border-[#F5D376]/35 text-[#FFF8E7] shadow-lg transition-all duration-300"
          aria-label="Scroll to top"
        >
          <span className="text-amber-300 text-sm">🪔</span>
          <span className={`text-sm sm:text-base font-semibold tracking-wide ${isHi ? 'font-devanagari' : 'font-cinzel'}`}>
            {COUPLE.groom[lang]} <span className="text-amber-300">&amp;</span> {COUPLE.bride[lang]}
          </span>
        </button>

        {/* Center Quick Links (Desktop) */}
        <nav className="hidden md:flex pointer-events-auto items-center gap-1 px-2 py-1.5 rounded-full bg-[#1C0B10]/50 backdrop-blur-md border border-[#F5D376]/30 shadow-lg">
          {[
            { id: 'invitation-scroll', en: 'Invitation', hi: 'निमंत्रण' },
            { id: 'wedding-events', en: 'Events', hi: 'कार्यक्रम' },
            { id: 'our-story', en: 'Our Story', hi: 'हमारी कहानी' },
            { id: 'rsvp-section', en: 'RSVP', hi: 'निमंत्रण उत्तर' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`px-3.5 py-1 rounded-full text-xs lg:text-sm text-[#FFF6DE]/90 hover:text-amber-200 hover:bg-white/10 transition-colors ${
                isHi ? 'font-devanagari' : 'font-cinzel tracking-wider'
              }`}
            >
              {isHi ? item.hi : item.en}
            </button>
          ))}
        </nav>

        {/* Right Controls: Bilingual Toggle + Music Toggle */}
        <div className="pointer-events-auto flex items-center gap-2">
          {/* English / Hindi Toggle (Signature feature from video!) */}
          <button
            onClick={onToggleLang}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-gradient-to-r from-[#8B1520]/90 to-[#5E0B15]/90 hover:from-[#A81A28] hover:to-[#700D19] backdrop-blur-md border border-[#F5D376]/60 text-[#FFF8E7] shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
            title="Switch between English and Hindi"
          >
            <Languages className="w-4 h-4 text-[#F6D36B]" />
            <span className="text-xs sm:text-sm font-semibold tracking-wide font-devanagari">
              {lang === 'en' ? 'EN → हिं' : 'हिं → EN'}
            </span>
          </button>

          {/* Sacred Melody Audio Button */}
          <button
            onClick={onToggleMusic}
            className={`relative flex items-center gap-1.5 px-3 py-2 rounded-full backdrop-blur-md border shadow-lg transition-all duration-300 hover:scale-105 active:scale-95 ${
              isPlaying
                ? 'bg-[#D4AF37]/90 border-[#FFF3C4] text-[#3B060D]'
                : 'bg-[#1C0B10]/60 border-[#F5D376]/40 text-[#FFF8E7] hover:bg-[#1C0B10]/80'
            }`}
            title={isPlaying ? t.musicOn : t.musicOff}
            aria-label={isPlaying ? t.musicOn : t.musicOff}
          >
            {isPlaying ? (
              <>
                <Volume2 className="w-4 h-4 animate-pulse" />
                <span className="hidden sm:inline text-xs font-semibold font-cinzel">{t.musicOn}</span>
                <Sparkles className="w-3 h-3 text-[#7D111E]" />
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4 text-[#F5D376]" />
                <span className="hidden sm:inline text-xs font-medium">{t.musicOff}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
