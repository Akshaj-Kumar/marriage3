import React, { useMemo } from 'react';

export default function PetalOverlay({ count = 16, mode = 'mixed' }) {
  const petals = useMemo(() => {
    return Array.from({ length: count }).map((_, idx) => {
      const left = ((idx * 17 + 7) % 96) + 2;
      const delay = ((idx * 1.37) % 10).toFixed(2);
      const duration = (11 + (idx % 6) * 2.1).toFixed(2);
      const size = 10 + (idx % 4) * 3;
      const isMarigold = mode === 'marigold' || (mode === 'mixed' && idx % 3 === 0);
      const isGold = idx % 5 === 0;

      return {
        id: idx,
        left,
        delay,
        duration,
        size,
        color: isGold ? '#F6D36B' : isMarigold ? '#F59E0B' : '#DC2645',
      };
    });
  }, [count, mode]);

  return (
    <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden" aria-hidden="true">
      {petals.map((p) => (
        <span
          key={p.id}
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${Math.round(p.size * 0.72)}px`,
            backgroundColor: p.color,
            borderRadius: '75% 25% 75% 25%',
            animation: `petalDrift ${p.duration}s linear ${p.delay}s infinite`,
            boxShadow: '0 2px 6px rgba(0,0,0,0.12)',
          }}
          className="absolute -top-10 opacity-0"
        />
      ))}
    </div>
  );
}
