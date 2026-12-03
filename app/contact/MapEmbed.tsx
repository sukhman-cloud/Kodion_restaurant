'use client';

import { useState } from 'react';

const MAP_SRC =
  'https://www.google.com/maps?q=Bestech+Business+Tower,+Mohali,+Punjab&output=embed';

/*
 * Click-to-load map facade.
 *
 * The Google Maps embed pulls well over 1MB of scripts, tiles, and fonts and
 * runs a large amount of JavaScript. Loading it on every visit dominates the
 * page's network payload and main-thread work. Instead we render a lightweight
 * server-styled placeholder and only mount the real <iframe> when the visitor
 * asks for it — keeping the map entirely off the critical path.
 */
export default function MapEmbed() {
  const [show, setShow] = useState(false);

  if (show) {
    return (
      <iframe
        title="Kodion Softwares Office Location - Bestech Business Tower, Mohali, India"
        src={MAP_SRC}
        className="w-full h-full"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setShow(true)}
      aria-label="Load the interactive Google Map of the Kodion Softwares office"
      className="group flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-primary-50 to-secondary-50 px-6 text-center transition-colors hover:from-primary-100 hover:to-secondary-100 dark:from-gray-900 dark:to-black dark:hover:from-gray-800"
    >
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 shadow-lg transition-transform duration-300 group-hover:scale-110">
        <svg viewBox="0 0 384 512" width="24" height="24" fill="#fff" aria-hidden="true">
          <path d="M172.3 501.7C26.97 291 0 269.4 0 192 0 85.96 85.96 0 192 0s192 85.96 192 192c0 77.4-27 99-172.3 309.7-9.5 13.8-29.9 13.8-39.4 0zM192 272a80 80 0 100-160 80 80 0 000 160z" />
        </svg>
      </span>
      <span className="text-lg font-bold text-gray-900 dark:text-white">
        View Interactive Map
      </span>
      <span className="max-w-xs text-sm text-gray-600 dark:text-gray-400">
        A-614, Bestech Business Tower, Sector 66, Mohali, Punjab — 160055, India
      </span>
      <span className="mt-1 text-xs font-semibold uppercase tracking-wider text-primary-600 dark:text-primary-400">
        Tap to load Google Maps
      </span>
    </button>
  );
}
