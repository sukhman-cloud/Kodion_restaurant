/*
 * Phones only: the menu's way of opening, used down the page.
 *
 * Every dark block below the first screen (the figures strip, the
 * "honest question" section, the calculator's result, the closing chat ...)
 * opens as a circle growing from its top corner the first time it scrolls
 * into view, with the same curve as the menu sheet. The look is in
 * kinetic.css ("Phones: circle reveals"). Nothing is hidden unless this runs,
 * and it does not run when reduced motion is asked for.
 */

const isDark = (el: Element) => {
  const m = /rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/.exec(getComputedStyle(el).backgroundColor);
  if (!m || (m[4] !== undefined && Number(m[4]) < 0.5)) return false;
  const [r, g, b] = [m[1], m[2], m[3]].map(Number);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 60;
};

export function createPhoneMotion(kdl: HTMLElement): { destroy(): void } | null {
  const view = kdl.querySelector<HTMLElement>("#landing .vm");
  if (!view) return null;
  if (!window.matchMedia("(max-width: 899px)").matches) return null;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return null;

  const sections = Array.from(view.querySelectorAll<HTMLElement>(":scope > div > section")).slice(1);
  const picked: HTMLElement[] = [];
  for (const section of sections) {
    if (isDark(section)) {
      picked.push(section);
      continue;
    }
    // Dark cards inside a light section; the outermost one only.
    section.querySelectorAll<HTMLElement>("div").forEach((el) => {
      if (el.offsetHeight < 60 || !isDark(el)) return;
      if (picked.some((p) => p.contains(el))) return;
      const pos = getComputedStyle(el).position;
      if (pos === "absolute" || pos === "fixed") return;
      // Phone mock-ups and screenshots are dark frames, not cards.
      if (el.querySelector(":scope > img") || el.closest("[data-if^='s'], button")) return;
      picked.push(el);
    });
  }
  if (!picked.length) return null;

  // A block clipped to nothing never "intersects" for an observer, so the
  // check is done by position, once per frame while scrolling.
  const waiting = new Set<HTMLElement>();
  picked.forEach((el) => {
    el.classList.add("pm-circle");
    waiting.add(el);
  });
  kdl.classList.add("pm");

  let frame = 0;
  const check = () => {
    frame = 0;
    const line = window.innerHeight * 0.88;
    waiting.forEach((el) => {
      if (el.getBoundingClientRect().top < line) {
        el.classList.add("pm-in");
        waiting.delete(el);
      }
    });
    if (!waiting.size) window.removeEventListener("scroll", onScroll);
  };
  const onScroll = () => {
    if (!frame) frame = requestAnimationFrame(check);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  check();

  return {
    destroy() {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      kdl.classList.remove("pm");
      picked.forEach((el) => el.classList.remove("pm-circle", "pm-in"));
    },
  };
}
