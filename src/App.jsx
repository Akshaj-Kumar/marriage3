import React, { useState, useEffect, useCallback } from 'react';
import FloatingControls from './components/FloatingControls';
import PetalOverlay from './components/PetalOverlay';
import Scene1TempleSkyHero from './components/Scene1TempleSkyHero';
import Scene2CourtyardInvitation from './components/Scene2CourtyardInvitation';
import Scene3EventCardsDeck from './components/Scene3EventCardsDeck';
import Scene4MandapAndLotus from './components/Scene4MandapAndLotus';
import Scene5OurStoryAndFrame from './components/Scene5OurStoryAndFrame';
import Scene6CountdownRsvpFooter from './components/Scene6CountdownRsvpFooter';
import { soundEngine } from './utils/soundEngine';

export default function App() {
  // Default to Hindi opening sky just like the video ("राज और सिमरन"), with 1-click toggle to English anytime!
  const [lang, setLang] = useState('hi');
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const unsub = soundEngine.subscribe(setIsPlaying);
    return unsub;
  }, []);

  const handleToggleLang = useCallback(() => {
    setLang((prev) => (prev === 'hi' ? 'en' : 'hi'));
    soundEngine.playTempleBell();
  }, []);

  const handleToggleMusic = useCallback(() => {
    soundEngine.toggle();
  }, []);

  const handleStartExplore = useCallback(() => {
    if (!soundEngine.isPlaying) {
      soundEngine.start();
    }
    const target = document.getElementById('invitation-scroll');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-x-clip">
      <FloatingControls
        lang={lang}
        onToggleLang={handleToggleLang}
        isPlaying={isPlaying}
        onToggleMusic={handleToggleMusic}
      />

      {/* Ambient Falling Marigold & Rose Petals */}
      <PetalOverlay count={14} mode="mixed" />

      <main>
        {/* 00:01 - 00:05: Sky & Rising Golden Sandstone Temple */}
        <Scene1TempleSkyHero lang={lang} onStartExplore={handleStartExplore} />

        {/* 00:05 - 00:08: Ganesha Archway, Patrika Scroll & Lotus Kalash Pool */}
        <Scene2CourtyardInvitation lang={lang} />

        {/* 00:09 - 00:23: Scroll-Driven Bilingual Ceremony Cards Deck */}
        <Scene3EventCardsDeck
          lang={lang}
          onToggleLang={handleToggleLang}
          onCardChange={() => {}}
        />

        {/* 00:24 - 00:27: Grand Mandap Ceremony & Lotus Transition */}
        <Scene4MandapAndLotus lang={lang} />

        {/* 00:27 - 00:29: Royal Maroon Meet The Bride & Groom / Our Story + Vintage Frame */}
        <Scene5OurStoryAndFrame lang={lang} />

        {/* Live Countdown, RSVP Form, Wishes Wall & Replay Footer */}
        <Scene6CountdownRsvpFooter
          lang={lang}
          onSubmitBell={() => soundEngine.playTempleBell()}
        />
      </main>
    </div>
  );
}
