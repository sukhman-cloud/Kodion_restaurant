'use client';

import { useEffect, useState } from 'react';
import { GoogleAnalytics } from '@next/third-parties/google';

/*
 * Defer GA so it doesn't compete with the hero/LCP for main-thread time.
 * Trigger: first user interaction (scroll, click, key, touch, mouse move) OR
 * a 5s idle fallback so analytics still fires for users who never interact.
 */
export default function GoogleAnalyticsLazy({ gaId }: { gaId: string }) {
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    if (shouldLoad) return;

    const trigger = () => setShouldLoad(true);
    const events: Array<keyof WindowEventMap> = [
      'scroll',
      'click',
      'keydown',
      'touchstart',
      'mousemove',
    ];
    const opts: AddEventListenerOptions = { once: true, passive: true };
    events.forEach((e) => window.addEventListener(e, trigger, opts));

    const idleHandle = window.setTimeout(trigger, 5000);

    return () => {
      events.forEach((e) => window.removeEventListener(e, trigger, opts));
      window.clearTimeout(idleHandle);
    };
  }, [shouldLoad]);

  if (!shouldLoad) return null;
  return <GoogleAnalytics gaId={gaId} />;
}
