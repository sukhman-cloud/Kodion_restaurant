/*
 * Desktop: motion for the "Six jobs it handles for the owner" cards on a
 * demo's page (#detail).
 *
 *   - the cards rise in one after another when the grid scrolls into view,
 *     their icon tiles pop in and an orange line draws along each top edge;
 *     this replays each time another demo opens
 *   - under the pointer a soft orange light follows the cursor (--dk-x,
 *     --dk-y); the hover lift and icon fill are CSS only
 *   - the closing "Want this style for your restaurant?" card opens as a
 *     circle from its top-right corner, as the phone's dark blocks do, and
 *     its parts rise in after it
 * Nothing is hidden for reduced motion or on phones. The look is in
 * kinetic.css ("Desktop: six jobs cards").
 */

export function createDeskCards(kdl: HTMLElement): { destroy(): void } | null {
  if (!window.matchMedia("(min-width: 900px)").matches) return null;
  const grid = kdl.querySelector<HTMLElement>('#detail .vd div:has(> div > h3 > [data-t="dF0t"])');
  if (!grid) return null;
  const cards = Array.from(grid.children).filter((c): c is HTMLElement => c instanceof HTMLElement);
  if (!cards.length) return null;
  const moving = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;

  grid.classList.add("dk-grid");
  cards.forEach((card, i) => {
    card.classList.add("dk-card");
    card.style.setProperty("--dk-i", String(i));
  });
  if (moving) kdl.classList.add("dk");

  // The closing card. Its row is watched, not the card: a card clipped to
  // nothing never "intersects".
  const cta = kdl.querySelector<HTMLElement>('#detail .vd div:has(> h2):has(> a[href="#d-form"])');
  cta?.classList.add("dk-cta");

  // What is watched, and what then gets "dk-in".
  const targets = new Map<Element, HTMLElement>([[grid, grid]]);
  if (cta?.parentElement) targets.set(cta.parentElement, cta);
  const watch = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && targets.get(e.target)?.classList.add("dk-in")),
    { threshold: 0.15 },
  );
  const observeAll = () => targets.forEach((_, el) => watch.observe(el));
  observeAll();

  // Another demo opened: everything comes in again when it is reached.
  const reset = () => {
    if (!/^#demo-/.test(window.location.hash)) return;
    targets.forEach((target, el) => {
      target.classList.remove("dk-in");
      watch.unobserve(el);
    });
    requestAnimationFrame(observeAll);
  };

  const onMove = (event: PointerEvent) => {
    const card = (event.target as Element | null)?.closest<HTMLElement>(".dk-card");
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--dk-x", `${event.clientX - r.left}px`);
    card.style.setProperty("--dk-y", `${event.clientY - r.top}px`);
  };

  window.addEventListener("hashchange", reset);
  grid.addEventListener("pointermove", onMove);

  return {
    destroy() {
      watch.disconnect();
      window.removeEventListener("hashchange", reset);
      grid.removeEventListener("pointermove", onMove);
      kdl.classList.remove("dk");
      grid.classList.remove("dk-grid", "dk-in");
      cta?.classList.remove("dk-cta", "dk-in");
      cards.forEach((card) => {
        card.classList.remove("dk-card");
        ["--dk-i", "--dk-x", "--dk-y"].forEach((p) => card.style.removeProperty(p));
      });
    },
  };
}
