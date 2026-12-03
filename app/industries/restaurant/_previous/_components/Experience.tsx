"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { MotionConfig } from "framer-motion";
import {
  Closing,
  Edge,
  Faq,
  Hero,
  Includes,
  Intro,
  Journey,
  Packages,
  Process,
  Rush,
  Suite,
} from "./Sections";
import { PackageProvider } from "./package";
import { Portfolio } from "./Portfolio";
import { scroll } from "./scroll";

/**
 * Smooth scrolling is mounted here, not in the root layout, so it only
 * exists while this page is open and is torn down on navigation.
 */
function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.11,
      anchors: true,
      // Leave the site header (and its mobile menu) on native scrolling.
      prevent: (node) => Boolean(node.closest("header")),
    });
    scroll.lenis = lenis;
    return () => {
      scroll.lenis = null;
      lenis.destroy();
    };
  }, []);
}

export default function Experience() {
  useSmoothScroll();
  return (
    <MotionConfig reducedMotion="user">
      <PackageProvider>
        <Hero />
        <Intro />
        <Portfolio />
        <Journey />
        <Suite />
        <Rush />
        <Process />
        <Includes />
        <Packages />
        <Edge />
        <Faq />
        <Closing />
      </PackageProvider>
    </MotionConfig>
  );
}
