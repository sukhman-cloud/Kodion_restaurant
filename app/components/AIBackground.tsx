'use client';

export default function AIBackground() {
  return (
    <div
      className="fixed inset-0 overflow-hidden pointer-events-none z-0"
      style={{
        transform: 'translateZ(0)',
        willChange: 'auto',
        contain: 'layout style paint',
      }}
    >
      Base gradient background
      <div className="absolute inset-0 bg-gradient-to-br from-white via-orange-50/20 to-white dark:from-[#0a0a0a] dark:via-[#0f0f0f] dark:to-[#0a0a0a]" />

      {/* Animated gradient orbs - reduced to 3, using CSS for better performance */}
      <div
        className="absolute top-[10%] left-[15%] w-96 h-96 bg-gradient-to-br from-orange-500/15 to-red-500/8 dark:from-orange-500/10 dark:to-red-500/5 rounded-full blur-3xl animate-float-slow"
      />
      <div
        className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] bg-gradient-to-tl from-yellow-500/10 to-orange-500/15 dark:from-yellow-500/8 dark:to-orange-500/10 rounded-full blur-3xl animate-float-slow-reverse"
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-r from-orange-500/8 via-transparent to-red-500/8 dark:from-orange-500/5 dark:to-red-500/5 rounded-full blur-3xl animate-pulse-very-slow"
      />

      {/* Pulsing rings - CSS animation */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full border border-orange-500/10 dark:border-orange-500/5 animate-pulse-very-slow"
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-orange-500/8 dark:border-orange-500/4 animate-pulse-very-slow"
        style={{ animationDelay: '2s' }}
      />

      {/* Static decorative elements - no animation needed */}
      <svg
        className="absolute top-8 left-8 w-16 h-16 opacity-20 dark:opacity-10"
        viewBox="0 0 100 100"
      >
        <path d="M10 50 L30 50 L30 30 L50 30 M50 50 L70 50 L70 70 L90 70" stroke="#f97316" strokeWidth="1" fill="none" />
        <circle cx="50" cy="50" r="3" fill="#f97316" opacity="0.5" />
      </svg>

      <svg
        className="absolute bottom-8 right-8 w-16 h-16 opacity-15 dark:opacity-8 rotate-180"
        viewBox="0 0 100 100"
      >
        <path d="M10 50 L30 50 L30 30 L50 30 M50 50 L70 50 L70 70 L90 70" stroke="#f97316" strokeWidth="1" fill="none" />
        <circle cx="50" cy="50" r="3" fill="#eab308" opacity="0.5" />
      </svg>

      {/* Center decorative circuit - subtle pulse with CSS */}
      <svg
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 opacity-10 dark:opacity-5 animate-pulse-very-slow"
        viewBox="0 0 200 200"
      >
        <circle cx="100" cy="100" r="70" stroke="#f97316" strokeWidth="0.5" fill="none" strokeDasharray="5,5" />
        <circle cx="100" cy="100" r="50" stroke="#eab308" strokeWidth="0.5" fill="none" />
      </svg>

      {/* Neural network connection lines - static with subtle CSS animation */}
      <svg className="absolute inset-0 w-full h-full opacity-20 dark:opacity-10">
        <defs>
          <linearGradient id="lineGradient1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f97316" stopOpacity="0" />
            <stop offset="50%" stopColor="#f97316" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="lineGradient2" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#eab308" stopOpacity="0" />
            <stop offset="50%" stopColor="#eab308" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#eab308" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Horizontal lines */}
        <line x1="0%" y1="25%" x2="100%" y2="25%" stroke="url(#lineGradient1)" strokeWidth="1" />
        <line x1="0%" y1="50%" x2="100%" y2="50%" stroke="url(#lineGradient1)" strokeWidth="1" />
        <line x1="0%" y1="75%" x2="100%" y2="75%" stroke="url(#lineGradient1)" strokeWidth="1" />
        {/* Vertical lines */}
        <line x1="30%" y1="0%" x2="30%" y2="100%" stroke="url(#lineGradient2)" strokeWidth="1" />
        <line x1="70%" y1="0%" x2="70%" y2="100%" stroke="url(#lineGradient2)" strokeWidth="1" />
      </svg>

      {/* Human Brain Neural Structure - static */}
      <svg
        className="absolute w-32 h-32 opacity-15 dark:opacity-8"
        style={{ left: '8%', top: '25%' }}
        viewBox="0 0 100 100"
      >
        <path
          d="M50 10 C25 10 15 30 15 45 C15 55 20 65 25 70 C20 75 18 85 25 90 C35 95 45 90 50 85 C55 90 65 95 75 90 C82 85 80 75 75 70 C80 65 85 55 85 45 C85 30 75 10 50 10"
          stroke="#f97316"
          strokeWidth="1"
          fill="none"
          opacity="0.5"
        />
        <path d="M35 25 Q40 35 35 45" stroke="#f97316" strokeWidth="0.8" fill="none" opacity="0.4" />
        <path d="M65 25 Q60 35 65 45" stroke="#f97316" strokeWidth="0.8" fill="none" opacity="0.4" />
        <path d="M30 50 Q45 55 30 65" stroke="#f97316" strokeWidth="0.8" fill="none" opacity="0.4" />
        <path d="M70 50 Q55 55 70 65" stroke="#f97316" strokeWidth="0.8" fill="none" opacity="0.4" />
        <circle cx="40" cy="40" r="2" fill="#f97316" opacity="0.4" />
        <circle cx="60" cy="40" r="2" fill="#eab308" opacity="0.4" />
        <circle cx="50" cy="55" r="2" fill="#f97316" opacity="0.4" />
      </svg>

      {/* Second Brain */}
      <svg
        className="absolute w-24 h-24 opacity-12 dark:opacity-6"
        style={{ right: '12%', top: '55%' }}
        viewBox="0 0 100 100"
      >
        <path
          d="M50 10 C25 10 15 30 15 45 C15 55 20 65 25 70 C20 75 18 85 25 90 C35 95 45 90 50 85 C55 90 65 95 75 90 C82 85 80 75 75 70 C80 65 85 55 85 45 C85 30 75 10 50 10"
          stroke="#eab308"
          strokeWidth="1"
          fill="none"
          opacity="0.5"
        />
        <circle cx="45" cy="45" r="2" fill="#eab308" opacity="0.4" />
        <circle cx="55" cy="50" r="1.5" fill="#f97316" opacity="0.4" />
      </svg>

      {/* Mini Analytics Graph - static */}
      <svg
        className="absolute w-24 h-16 opacity-20 dark:opacity-10"
        style={{ right: '25%', top: '15%' }}
        viewBox="0 0 100 60"
      >
        <line x1="10" y1="50" x2="90" y2="50" stroke="#f97316" strokeWidth="0.5" opacity="0.5" />
        <line x1="10" y1="35" x2="90" y2="35" stroke="#f97316" strokeWidth="0.3" opacity="0.3" strokeDasharray="2,2" />
        <line x1="10" y1="20" x2="90" y2="20" stroke="#f97316" strokeWidth="0.3" opacity="0.3" strokeDasharray="2,2" />
        <path d="M10 45 L25 38 L40 42 L55 28 L70 32 L85 18" stroke="#f97316" strokeWidth="1.5" fill="none" />
        <circle cx="25" cy="38" r="2" fill="#f97316" opacity="0.6" />
        <circle cx="55" cy="28" r="2" fill="#eab308" opacity="0.6" />
        <circle cx="85" cy="18" r="2" fill="#f97316" opacity="0.6" />
      </svg>

      {/* Bar Graph - static */}
      <svg
        className="absolute w-20 h-14 opacity-15 dark:opacity-8"
        style={{ left: '15%', top: '65%' }}
        viewBox="0 0 80 50"
      >
        <line x1="5" y1="45" x2="75" y2="45" stroke="#f97316" strokeWidth="0.5" opacity="0.5" />
        <rect x="10" y="28" width="8" height="17" fill="#f97316" opacity="0.4" />
        <rect x="23" y="18" width="8" height="27" fill="#eab308" opacity="0.4" />
        <rect x="36" y="23" width="8" height="22" fill="#f97316" opacity="0.4" />
        <rect x="49" y="13" width="8" height="32" fill="#eab308" opacity="0.4" />
        <rect x="62" y="25" width="8" height="20" fill="#f97316" opacity="0.4" />
      </svg>

      {/* Pie Chart - static */}
      <svg
        className="absolute w-16 h-16 opacity-15 dark:opacity-8"
        style={{ right: '8%', top: '35%' }}
        viewBox="0 0 50 50"
      >
        <circle cx="25" cy="25" r="20" fill="none" stroke="#f97316" strokeWidth="8" strokeDasharray="40 86" opacity="0.5" />
        <circle cx="25" cy="25" r="20" fill="none" stroke="#eab308" strokeWidth="8" strokeDasharray="30 96" strokeDashoffset="-40" opacity="0.5" />
        <circle cx="25" cy="25" r="20" fill="none" stroke="#ef4444" strokeWidth="8" strokeDasharray="20 106" strokeDashoffset="-70" opacity="0.4" />
        <circle cx="25" cy="25" r="8" fill="white" opacity="0.1" />
      </svg>

      {/* Hexagonal grid pattern - static */}
      <div
        className="absolute inset-0 opacity-[0.02] dark:opacity-[0.015]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='49' viewBox='0 0 28 49'%3E%3Cg fill-rule='evenodd'%3E%3Cg fill='%23f97316' fill-opacity='1'%3E%3Cpath d='M13.99 9.25l13 7.5v15l-13 7.5L1 31.75v-15l12.99-7.5zM3 17.9v12.7l10.99 6.34 11-6.35V17.9l-11-6.34L3 17.9z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Dot grid pattern - static */}
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.02]"
        style={{
          backgroundImage: `radial-gradient(circle, #f97316 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }}
      />
    </div>
  );
}
