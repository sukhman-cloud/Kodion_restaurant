import type Lenis from "lenis";

/** The page's Lenis instance, while the page is mounted. */
export const scroll: { lenis: Lenis | null } = { lenis: null };

/** Freeze the page behind an overlay without the content shifting sideways. */
export function lockScroll(locked: boolean) {
  const root = document.documentElement;
  if (locked) {
    root.style.scrollbarGutter = "stable";
    root.style.overflow = "hidden";
    scroll.lenis?.stop();
  } else {
    root.style.overflow = "";
    root.style.scrollbarGutter = "";
    scroll.lenis?.start();
  }
}

/** Scroll to a section of this page (it never navigates away). */
export function goTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  lockScroll(false);
  if (scroll.lenis) scroll.lenis.scrollTo(el, { force: true });
  else el.scrollIntoView();
}
