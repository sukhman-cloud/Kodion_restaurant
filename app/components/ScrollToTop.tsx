'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

export default function ScrollToTop() {
  const pathname = usePathname();
  const isFirst = useRef(true);

  useEffect(() => {
    // Don't fight the browser's scroll-restoration on the very first paint.
    // Only force scroll on client-side route changes.
    if (isFirst.current) {
      isFirst.current = false;
      return;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return null;
}
