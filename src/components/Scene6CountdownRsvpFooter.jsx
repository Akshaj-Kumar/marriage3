import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, CheckCircle2, ArrowUp, Users, Send, Sparkles } from 'lucide-react';
import { COPY, EVENTS, INITIAL_WISHES, WEDDING_DATE_ISO } from '../data/weddingData';

function getRemainingTime() {
  const diff = Math.max(0, new Date(WEDDING_DATE_ISO).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function Scene6CountdownRsvpFooter({ lang, onSubmitBell }) {
  const t = COPY[lang];
  const isHi = lang === 'hi';

  const [timeLeft, setTimeLeft] = useState(getRemainingTime);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [attending, setAttending] = useState(true);
  const [guests, setGuests] = useState(2);
  const [selectedEvents, setSelectedEvents] = useState(EVENTS.map((e) => e.id));
  const [blessing, setBlessing] = useState('');
  const [submittedRsvp, setSubmittedRsvp] = useState(() => {
    try {
      const saved = localStorage.getItem('raj_simran_rsvp_v1');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [wishes, setWishes] = useState(() => {
    try {
      const saved = localStorage.getItem('raj_simran_wishes_v1');
      return saved ? JSON.parse(saved) : INITIAL_WISHES;
    } catch {
      return INITIAL_WISHES;
    }
  });

  useEffect(() => {
    const timer = window.setInterval(() => setTimeLeft(getRemainingTime()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const toggleEvent = (id) => {
    setSelectedEvents((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    const payload = {
      name: name.trim(),
      phone: phone.trim(),
      attending,
      guests: attending ? guests : 0,
      events: attending ? selectedEvents : [],
      blessing: blessing.trim(),
      submittedAt: new Date().toISOString(),
    };

    try {
      localStorage.setItem('raj_simran_rsvp_v1', JSON.stringify(payload));
    } catch {
      // ignore storage quota errors
    }

    if (blessing.trim()) {
      const nextWishes = [
        {
          id: Date.now(),
          name: name.trim(),
          message: blessing.trim(),
          relation: attending ? t.attendingYes : t.attendingNo,
        },
        ...wishes,
      ];
      setWishes(nextWishes);
      try {
        localStorage.setItem('raj_simran_wishes_v1', JSON.stringify(nextWishes));
      } catch {
        // ignore storage quota errors
      }
    }

    setSubmittedRsvp(payload);
    onSubmitBell?.();

    confetti({
      particleCount: 85,
      spread: 80,
      origin: { y: 0.7 },
      colors: ['#D4AF37', '#FF6B00', '#DC2645', '#FBBF24', '#FFF5D6'],
    });
  };

  return (
    <div className="relative w-full bg-[#37040A] text-[#FFF8E7] overflow-hidden">
      {/* Live Countdown Band */}
      <section className="relative py-14 sm:py-18 px-4 border-t border-[#D4AF37]/25">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-amber-300 text-xs sm:text-sm uppercase tracking-[0.25em] font-cinzel mb-2">
            🪔 15 • 12 • 2026 🪔
          </p>
          <h2
            className={`text-2xl sm:text-4xl font-bold text-[#FBE5A4] ${
              isHi ? 'font-devanagariDisplay' : 'font-cinzel'
            }`}
          >
            {t.countdownTitle}
          </h2>
          <p
            className={`mt-2 text-amber-100/80 text-sm sm:text-base ${
              isHi ? 'font-devanagari' : 'font-cormorant italic text-lg'
            }`}
          >
            {t.countdownSub}
          </p>

          <div className="mt-8 grid grid-cols-4 gap-2.5 sm:gap-5 max-w-2xl mx-auto">
            {[
              { value: timeLeft.days, label: t.days },
              { value: timeLeft.hours, label: t.hours },
              { value: timeLeft.minutes, label: t.minutes },
              { value: timeLeft.seconds, label: t.seconds },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl bg-[#540912]/80 border border-[#D4AF37]/45 py-4 sm:py-6 px-2 shadow-[0_12px_30px_rgba(0,0,0,0.35)]"
              >
                <div className="font-cinzel text-2xl sm:text-5xl font-bold gold-shimmer-text">
                  {String(item.value).padStart(2, '0')}
                </div>
                <div
                  className={`mt-1 text-[11px] sm:text-sm text-amber-100/85 ${
                    isHi ? 'font-devanagari' : 'font-cinzel tracking-wider uppercase'
                  }`}
                >
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive RSVP & Blessings Section */}
      <section id="rsvp-section" className="relative py-12 sm:py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85 }}
            className="parchment-paper rounded-3xl border-[3px] border-[#D4AF37] p-6 sm:p-10 text-[#3B1806] shadow-[0_24px_70px_rgba(0,0,0,0.5)]"
          >
            <div className="text-center mb-7">
              <span className="text-2xl">💌</span>
              <h2
                className={`mt-1 text-2xl sm:text-4xl font-bold text-[#8B1520] ${
                  isHi ? 'font-devanagariDisplay' : 'font-cinzel'
                }`}
              >
                {t.rsvpTitle}
              </h2>
              <p
                className={`mt-1.5 text-sm sm:text-base text-[#6E4826] ${
                  isHi ? 'font-devanagari' : 'font-cormorant italic text-lg'
                }`}
              >
                {t.rsvpSubtitle}
              </p>
            </div>

            {submittedRsvp ? (
              <div className="text-center py-6 space-y-4">
                <CheckCircle2 className="w-14 h-14 text-emerald-700 mx-auto" />
                <h3
                  className={`text-2xl sm:text-3xl font-bold text-[#5E0B15] ${
                    isHi ? 'font-devanagariDisplay' : 'font-playfair'
                  }`}
                >
                  {t.rsvpThanksTitle}
                </h3>
                <p
                  className={`max-w-md mx-auto text-[#5C3A1E] ${
                    isHi ? 'font-devanagari text-sm' : 'font-cormorant text-lg'
                  }`}
                >
                  {t.rsvpThanksBody}
                </p>
                <div className="inline-block rounded-2xl bg-white/75 border border-[#D4AF37]/50 px-5 py-3 text-sm text-[#3B1806]">
                  <strong>{submittedRsvp.name}</strong> •{' '}
                  {submittedRsvp.attending
                    ? `${t.attendingYes} (${submittedRsvp.guests})`
                    : t.attendingNo}
                </div>
                <div>
                  <button
                    onClick={() => setSubmittedRsvp(null)}
                    className="mt-2 px-5 py-2 rounded-full border border-[#8B1520] text-[#8B1520] hover:bg-[#8B1520] hover:text-white text-xs sm:text-sm font-semibold transition-colors"
                  >
                    {t.rsvpAgain}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      className={`block text-xs sm:text-sm font-semibold text-[#5E0B15] mb-1.5 ${
                        isHi ? 'font-devanagari' : 'font-cinzel'
                      }`}
                    >
                      {t.nameLabel} *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.namePlaceholder}
                      className="w-full rounded-xl bg-white/85 border border-[#D4AF37]/60 px-4 py-2.5 text-sm text-[#3B1806] focus:outline-none focus:ring-2 focus:ring-[#8B1520]"
                    />
                  </div>
                  <div>
                    <label
                      className={`block text-xs sm:text-sm font-semibold text-[#5E0B15] mb-1.5 ${
                        isHi ? 'font-devanagari' : 'font-cinzel'
                      }`}
                    >
                      {t.phoneLabel}
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={t.phonePlaceholder}
                      className="w-full rounded-xl bg-white/85 border border-[#D4AF37]/60 px-4 py-2.5 text-sm text-[#3B1806] focus:outline-none focus:ring-2 focus:ring-[#8B1520]"
                    />
                  </div>
                </div>

                {/* Attendance Toggle */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setAttending(true)}
                    className={`py-3 px-4 rounded-xl border-2 text-sm font-semibold flex items-center justify-center gap-2 transition-all ${
                      attending
                        ? 'bg-[#8B1520] text-[#FFF8E7] border-[#D4AF37] shadow-md'
                        : 'bg-white/70 text-[#5C3A1E] border-[#D4AF37]/40 hover:bg-white'
                    }`}
                  >
                    <Heart className="w-4 h-4" />
                    <span className={isHi ? 'font-devanagari' : ''}>{t.attendingYes}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setAttending(false)}
                    className={`py-3 px-4 rounded-xl border-2 text-sm font-semibold flex items-center justify-center gap-2 transition-all ${
                      !attending
                        ? 'bg-[#8B1520] text-[#FFF8E7] border-[#D4AF37] shadow-md'
                        : 'bg-white/70 text-[#5C3A1E] border-[#D4AF37]/40 hover:bg-white'
                    }`}
                  >
                    <Sparkles className="w-4 h-4" />
                    <span className={isHi ? 'font-devanagari' : ''}>{t.attendingNo}</span>
                  </button>
                </div>

                {attending && (
                  <>
                    {/* Guests Count */}
                    <div className="flex items-center justify-between bg-white/65 rounded-xl px-4 py-3 border border-[#D4AF37]/40">
                      <span
                        className={`text-sm font-semibold text-[#5E0B15] flex items-center gap-2 ${
                          isHi ? 'font-devanagari' : 'font-cinzel'
                        }`}
                      >
                        <Users className="w-4 h-4 text-[#B45309]" />
                        {t.guestsLabel}
                      </span>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setGuests((g) => Math.max(1, g - 1))}
                          className="w-8 h-8 rounded-full bg-[#FAF2DF] border border-[#D4AF37] font-bold text-[#5E0B15]"
                        >
                          -
                        </button>
                        <span className="font-cinzel font-bold text-lg w-6 text-center">
                          {guests}
                        </span>
                        <button
                          type="button"
                          onClick={() => setGuests((g) => Math.min(12, g + 1))}
                          className="w-8 h-8 rounded-full bg-[#FAF2DF] border border-[#D4AF37] font-bold text-[#5E0B15]"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Events Selection */}
                    <div>
                      <p
                        className={`text-xs sm:text-sm font-semibold text-[#5E0B15] mb-2 ${
                          isHi ? 'font-devanagari' : 'font-cinzel'
                        }`}
                      >
                        {t.eventsSelectLabel}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {EVENTS.map((ev) => {
                          const checked = selectedEvents.includes(ev.id);
                          return (
                            <button
                              key={ev.id}
                              type="button"
                              onClick={() => toggleEvent(ev.id)}
                              className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm border transition-all ${
                                checked
                                  ? 'bg-[#B45309] text-white border-[#D4AF37] shadow-sm'
                                  : 'bg-white/75 text-[#5C3A1E] border-[#D4AF37]/40'
                              } ${isHi ? 'font-devanagari' : ''}`}
                            >
                              {checked ? '✓ ' : ''}
                              {ev.title[lang]}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </>
                )}

                {/* Blessing Message */}
                <div>
                  <label
                    className={`block text-xs sm:text-sm font-semibold text-[#5E0B15] mb-1.5 ${
                      isHi ? 'font-devanagari' : 'font-cinzel'
                    }`}
                  >
                    {t.blessingLabel}
                  </label>
                  <textarea
                    rows={3}
                    value={blessing}
                    onChange={(e) => setBlessing(e.target.value)}
                    placeholder={t.blessingPlaceholder}
                    className="w-full rounded-xl bg-white/85 border border-[#D4AF37]/60 px-4 py-2.5 text-sm text-[#3B1806] focus:outline-none focus:ring-2 focus:ring-[#8B1520]"
                  />
                </div>

                <button
                  type="submit"
                  className={`w-full py-3.5 rounded-xl bg-gradient-to-r from-[#8B1520] via-[#A91B29] to-[#8B1520] hover:brightness-110 text-[#FFF8E7] font-semibold text-sm sm:text-base border border-[#F5D376] shadow-xl flex items-center justify-center gap-2 transition-transform active:scale-[0.99] ${
                    isHi ? 'font-devanagari' : 'font-cinzel tracking-wider'
                  }`}
                >
                  <Send className="w-4 h-4 text-amber-300" />
                  <span>{t.submitRsvp}</span>
                </button>
              </form>
            )}
          </motion.div>

          {/* Warm Wishes & Blessings Wall */}
          <div className="mt-12">
            <h3
              className={`text-center text-xl sm:text-2xl font-bold text-[#FBE5A4] mb-6 ${
                isHi ? 'font-devanagariDisplay' : 'font-cinzel'
              }`}
            >
              {t.wishesTitle}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {wishes.slice(0, 4).map((w) => (
                <div
                  key={w.id}
                  className="rounded-2xl bg-[#540912]/70 border border-[#D4AF37]/35 p-5 shadow-lg"
                >
                  <p className="text-sm sm:text-base text-amber-50/90 italic font-cormorant leading-relaxed">
                    &ldquo;{w.message}&rdquo;
                  </p>
                  <div className="mt-3 flex items-center justify-between text-xs text-amber-300/90 font-cinzel">
                    <span>— {w.name}</span>
                    <span className="opacity-75">{w.relation}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer with Replay Temple Journey Button (Video 00:30 Loop) */}
      <footer className="border-t border-[#D4AF37]/25 py-10 px-4 text-center">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F3CE71] text-[#3B060D] font-semibold text-xs sm:text-sm shadow-lg hover:scale-105 transition-transform"
        >
          <ArrowUp className="w-4 h-4" />
          <span className={isHi ? 'font-devanagari' : 'font-cinzel tracking-wider'}>
            {t.backToTop}
          </span>
        </button>

        <p
          className={`mt-5 text-amber-200/80 text-sm ${
            isHi ? 'font-devanagari' : 'font-cinzel tracking-widest'
          }`}
        >
          {t.footerText}
        </p>
      </footer>
    </div>
  );
}
