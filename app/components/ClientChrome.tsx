'use client';

import dynamic from 'next/dynamic';

// `ssr: false` is only legal inside Client Components in the App Router,
// so the dynamic() calls live here rather than in layout.tsx.
const CustomCursor = dynamic(() => import('./CustomCursor'), { ssr: false });
const BackToTop = dynamic(() => import('./BackToTop'), { ssr: false });

export default function ClientChrome() {
  return (
    <>
      <CustomCursor />
      <BackToTop />
    </>
  );
}
