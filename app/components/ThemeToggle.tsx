'use client';

import { useEffect, useState } from 'react';
import { HiSun, HiMoon } from 'react-icons/hi';

export default function ThemeToggle() {
  const [darkMode, setDarkMode] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    setDarkMode(document.documentElement.classList.contains('dark'));
  }, []);

  const toggleDarkMode = () => {
    const next = !darkMode;
    setDarkMode(next);
    try {
      localStorage.setItem('darkMode', String(next));
    } catch {}
    document.documentElement.classList.toggle('dark', next);
    document.documentElement.style.colorScheme = next ? 'dark' : 'light';
  };

  return (
    <button
      type="button"
      onClick={toggleDarkMode}
      role="switch"
      aria-checked={darkMode}
      aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
      className="relative w-14 h-7 rounded-full bg-gray-300 dark:bg-gray-700 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
    >
      <span
        className={`absolute top-1 left-1 w-5 h-5 rounded-full bg-white dark:bg-gray-900 shadow-md transition-transform duration-300 flex items-center justify-center ${
          mounted && darkMode ? 'translate-x-7' : 'translate-x-0'
        }`}
      >
        {mounted && darkMode ? (
          <HiMoon className="w-3 h-3 text-primary-400" aria-hidden="true" />
        ) : (
          <HiSun className="w-3 h-3 text-yellow-600" aria-hidden="true" />
        )}
      </span>
    </button>
  );
}
