/*
 * Phones: motion for a demo's own page (#detail).
 *
 * The page is reused for every demo, so its motion replays each time one
 * opens:
 *   - the showcase arrives: the desktop screen rises, the phone slides in
 *   - dark sections open as a circle from their top-right corner, as the
 *     landing page's dark blocks and the menu do
 *   - section headings, the facts, the phone screens, the feature cards,
 *     the "we found / so we built" pairs, the checklist and the closing
 *     call to action rise in, staggered, as they scroll into view
 * Elements are revealed by position, checked once a frame while scrolling
 * (an element clipped to nothing never "intersects" for an observer).
 * Nothing is hidden unless this runs; it does not run for reduced motion.
 * The look is in kinetic.css ("Phones: demo page").
 */

const isDark = (el: Element) => {
  const m = /rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(getComputedStyle(el).backgroundColor);
  if (!m) return false;
  return 0.2126 * Number(m[1]) + 0.7152 * Number(m[2]) + 0.0722 * Number(m[3]) < 70;
};

export function createDetailMotion(kdl: HTMLElement): { destroy(): void } | null {
  const page = kdl.querySelector<HTMLElement>("#detail .vm");
  if (!page) return null;
  if (!window.matchMedia("(max-width: 899px)").matches) return null;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return null;

  const sections = Array.from(page.querySelectorAll<HTMLElement>(":scope > div > section"));
  if (sections.length < 3) return null;
  const [hero, showcase, ...rest] = sections;
  void hero;

  // Items that rise in, in groups that stagger.
  const items: HTMLElement[] = [];
  const add = (els: Iterable<Element>) => {
    let i = 0;
    for (const el of els) {
      if (!(el instanceof HTMLElement) || el.classList.contains("rv")) continue;
      el.classList.add("dm-i");
      el.style.setProperty("--dm-i", String(Math.min(i++, 6)));
      items.push(el);
    }
  };
  const circles: HTMLElement[] = [];

  showcase.classList.add("dm-show");
  rest.forEach((section) => {
    // Heading block: the label, the heading and a line under it.
    const headBlock = section.querySelector(":scope > div:first-child:has(h2)");
    if (headBlock) add(headBlock.children);
    else add(section.querySelectorAll(":scope > span, :scope > h2, :scope > p"));
    // Grids and lists of cards.
    section.querySelectorAll<HTMLElement>(":scope > div").forEach((group) => {
      if (group === headBlock) return;
      if (group.children.length > 1) add(group.children);
      else add([group]);
    });
    if (isDark(section) && section !== sections[sections.length - 1]) circles.push(section);
  });
  // The closing call to action: its parts rise in after the circle.
  const last = sections[sections.length - 1];
  if (isDark(last)) circles.push(last);
  circles.forEach((c) => c.classList.add("dm-circle"));

  const all = [...items, ...circles, showcase];
  kdl.classList.add("dm");

  // Reveal by position.
  let frame = 0;
  const check = () => {
    frame = 0;
    if (page.offsetParent === null && !page.getClientRects().length) return;
    const line = window.innerHeight * 0.9;
    all.forEach((el) => {
      if (el.classList.contains("dm-in")) return;
      const r = el.getBoundingClientRect();
      if (r.height && r.top < line) el.classList.add("dm-in");
    });
  };
  const onScroll = () => {
    if (!frame) frame = requestAnimationFrame(check);
  };

  // A demo opened (or another one): start every reveal over.
  const reset = () => {
    if (!/^#demo-/.test(window.location.hash)) return;
    all.forEach((el) => el.classList.remove("dm-in"));
    void page.offsetWidth;
    requestAnimationFrame(() => requestAnimationFrame(check));
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("hashchange", reset);
  reset();

  return {
    destroy() {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", reset);
      cancelAnimationFrame(frame);
      kdl.classList.remove("dm");
      items.forEach((el) => {
        el.classList.remove("dm-i", "dm-in");
        el.style.removeProperty("--dm-i");
      });
      circles.forEach((el) => el.classList.remove("dm-circle", "dm-in"));
      showcase.classList.remove("dm-show", "dm-in");
    },
  };
}
