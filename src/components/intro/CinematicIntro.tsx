import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PROFILE } from '../../data/profile';

interface CinematicIntroProps {
  onComplete: () => void;
}

const PARTICLES = Array.from({ length: 24 }, (_, idx) => ({
  id: idx,
  left: `${(idx * 37 + 11) % 94 + 3}%`,
  top: `${(idx * 53 + 7) % 88 + 6}%`,
  size: (idx % 3) + 2,
  delay: `${(idx % 6) * 0.12}s`,
}));

export const CinematicIntro: React.FC<CinematicIntroProps> = ({
  onComplete,
}) => {
  const [stage, setStage] = useState(1);
  const [exiting, setExiting] = useState(false);

  const finishIntro = () => {
    if (exiting) return;
    setExiting(true);
    window.setTimeout(() => {
      onComplete();
    }, 340);
  };

  useEffect(() => {
    const timers = [
      window.setTimeout(() => setStage(2), 260),
      window.setTimeout(() => setStage(3), 650),
      window.setTimeout(() => setStage(4), 1080),
      window.setTimeout(() => setStage(5), 1560),
      window.setTimeout(() => setStage(6), 2100),
      window.setTimeout(() => finishIntro(), 3200),
    ];

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        finishIntro();
      }
    };
    window.addEventListener('keydown', onKey);

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Cinematic introduction for Joshua Wellington"
      className={`fixed inset-0 z-[95] flex flex-col items-center justify-center overflow-hidden bg-[#030712] text-[#F0F8FF] transition-opacity duration-300 ${
        exiting ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Stage 3: Futuristic Digital Grid */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 cyber-grid-bg transition-opacity duration-700 ${
          stage >= 3 ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Ambient radial illumination */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(0,140,255,0.22)_0%,rgba(0,200,255,0.06)_45%,transparent_72%)] transition-all duration-1000 ${
          stage >= 4 ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
        }`}
      />

      {/* Stage 2: Blue Energy Particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {PARTICLES.map((p) => (
          <span
            key={p.id}
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              transitionDelay: p.delay,
            }}
            className={`absolute rounded-full bg-[#00F0FF] shadow-[0_0_12px_#00C8FF] transition-all duration-700 ${
              stage >= 2 ? 'opacity-80 scale-100' : 'opacity-0 scale-0'
            }`}
          />
        ))}
      </div>

      {/* Stage 4: Animated AI Core Emergence */}
      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <div
          className={`relative mb-8 flex h-36 w-36 items-center justify-center transition-all duration-700 ${
            stage >= 4 ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
          }`}
        >
          <svg
            viewBox="0 0 180 180"
            className="h-full w-full"
            aria-hidden="true"
          >
            <circle
              cx="90"
              cy="90"
              r="76"
              fill="none"
              stroke="rgba(0,200,255,0.28)"
              strokeWidth="1.5"
              strokeDasharray="6 6"
              className="animate-orbit-slow origin-center"
            />
            <ellipse
              cx="90"
              cy="90"
              rx="68"
              ry="28"
              fill="none"
              stroke="#00C8FF"
              strokeWidth="1.5"
              transform="rotate(-28 90 90)"
              opacity="0.7"
            />
            <ellipse
              cx="90"
              cy="90"
              rx="68"
              ry="28"
              fill="none"
              stroke="#008CFF"
              strokeWidth="1.5"
              transform="rotate(28 90 90)"
              opacity="0.7"
            />
            <polygon
              points="90,42 132,66 132,114 90,138 48,114 48,66"
              fill="#071426"
              stroke="#00F0FF"
              strokeWidth="2.5"
            />
            <circle cx="90" cy="90" r="16" fill="#00C8FF" opacity="0.9" />
            <circle cx="90" cy="90" r="7" fill="#F0F8FF" />
          </svg>
        </div>

        {/* Stage 5: Name Cinematic Reveal */}
        <h1
          className={`font-orbitron text-2xl font-bold tracking-[0.22em] text-[#F0F8FF] transition-all duration-700 sm:text-4xl md:text-5xl ${
            stage >= 5
              ? 'translate-y-0 opacity-100'
              : 'translate-y-4 opacity-0'
          }`}
        >
          {PROFILE.brandName}
        </h1>

        {/* Stage 6: Tagline Fade-in */}
        <p
          className={`mt-4 max-w-xl font-display text-xs tracking-[0.26em] text-[#00C8FF] transition-all duration-700 sm:text-sm ${
            stage >= 6
              ? 'translate-y-0 opacity-100'
              : 'translate-y-3 opacity-0'
          }`}
        >
          {PROFILE.tagline}
        </p>
      </div>

      {/* Skip Intro Button */}
      <button
        type="button"
        onClick={finishIntro}
        className="absolute right-6 bottom-6 z-20 inline-flex items-center gap-2 rounded-lg border border-[#00C8FF]/35 bg-[#071426]/90 px-4 py-2 text-xs font-medium text-[#F0F8FF] transition-colors hover:border-[#00F0FF] hover:bg-[#008CFF]/20"
      >
        <span>Skip Intro</span>
        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
};
