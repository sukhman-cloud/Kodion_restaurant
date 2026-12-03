'use client';

import { useState, useEffect } from 'react';

const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isClicking, setIsClicking] = useState(false);
  const [rippleKey, setRippleKey] = useState(0);
  const [showRipple, setShowRipple] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

      setScrollProgress(scrolled);
      setIsVisible(scrollTop > 300);
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    // Ripple + click animation
    setIsClicking(true);
    setShowRipple(false);
    setTimeout(() => {
      setRippleKey(k => k + 1);
      setShowRipple(true);
    }, 10);
    setTimeout(() => setIsClicking(false), 200);

    // Original working scroll logic
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const SIZE = 60;
  const STROKE = 5;
  const R = (SIZE - STROKE) / 2;
  const C = 2 * Math.PI * R;
  const offset = C * (1 - scrollProgress / 100);

  if (!isVisible) return null;

  return (
    <button
      onClick={scrollToTop}
      aria-label="Back to top"
      className="fixed bottom-6 left-4 lg:bottom-8 lg:left-8 z-40 group p-0 bg-transparent border-none cursor-pointer"
    >
      <style>{`
        @keyframes btt-in {
          from { opacity:0; transform:translateY(16px) scale(0.85); }
          to   { opacity:1; transform:translateY(0) scale(1); }
        }
        @keyframes btt-breathe {
          0%,100% { transform:scale(1); opacity:0.45; }
          50%      { transform:scale(1.22); opacity:0.85; }
        }
        @keyframes btt-ripple {
          0%   { transform:scale(0.75); opacity:0.7; }
          100% { transform:scale(2.5); opacity:0; }
        }
        @keyframes btt-shimmer {
          to { stroke-dashoffset:-44; }
        }
      `}</style>

      <div
        className={`
          relative w-[52px] h-[52px]
          transition-transform duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)]
          group-hover:scale-[1.12]
          ${isClicking ? 'scale-[0.94]' : ''}
        `}
        style={{ animation: 'btt-in 0.55s cubic-bezier(0.22,1,0.36,1) both' }}
      >
        {/* Breathing aura */}
        <span
          className="absolute -inset-[10px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(249,115,22,0.18) 0%, transparent 68%)',
            animation: 'btt-breathe 3s ease-in-out infinite',
          }}
        />

        {/* Click ripple */}
        {showRipple && (
          <span
            key={rippleKey}
            className="absolute -inset-1 rounded-full border border-orange-500/40 dark:border-orange-400/35 pointer-events-none"
            style={{ animation: 'btt-ripple 0.7s cubic-bezier(0.22,1,0.36,1) forwards' }}
          />
        )}

        {/* Progress ring SVG */}
        <svg
          viewBox={`0 0 ${SIZE} ${SIZE}`}
          className="absolute inset-0 w-full h-full"
          style={{ transform: 'rotate(-90deg)' }}
        >
          {/* Faint track */}
          <circle
            cx={SIZE / 2} cy={SIZE / 2} r={R}
            fill="none" strokeWidth={STROKE}
            className="stroke-orange-500/15 dark:stroke-orange-400/12"
          />
          {/* Progress arc */}
          <circle
            cx={SIZE / 2} cy={SIZE / 2} r={R}
            fill="none" strokeWidth={STROKE}
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={offset}
            className="stroke-orange-500 dark:stroke-orange-400"
            style={{ transition: 'stroke-dashoffset 0.08s linear' }}
          />
          {/* Hover shimmer */}
          <circle
            cx={SIZE / 2} cy={SIZE / 2} r={R}
            fill="none" strokeWidth={STROKE}
            stroke="rgba(255,255,255,0.35)"
            strokeDasharray="7 999"
            strokeLinecap="round"
            className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{ animation: 'btt-shimmer 1.6s linear infinite' }}
          />
        </svg>

        {/* Inner disc */}
        <div
          className="absolute rounded-full bg-white dark:bg-[#0f0f0f] flex items-center justify-center"
          style={{
            top: STROKE + 1, right: STROKE + 1, bottom: STROKE + 1, left: STROKE + 1,
            boxShadow: '0 2px 14px rgba(249,115,22,0.08), inset 0 0 0 1px rgba(249,115,22,0.05)',
          }}
        >
          <svg
            viewBox="0 0 24 24" fill="none"
            strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4"
            className="w-5 h-5 stroke-orange-500 dark:stroke-orange-400"
          >
            <path d="M5 14.5L12 8l7 6.5" />
          </svg>
        </div>
      </div>
    </button>
  );
};

export default BackToTop;