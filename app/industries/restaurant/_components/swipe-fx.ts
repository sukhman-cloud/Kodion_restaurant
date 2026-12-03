/*
 * Phones: motion for the sideways rows (the demo carousel on the landing
 * page, the phone screens on a demo's page).
 *
 *   - as a row is swiped, each card reports how far it sits from the
 *     row's resting point (--sx: 0 there, 1 a card away); kinetic.css
 *     scales and dims the cards around it ("Phones: swipe rows")
 *   - a line of dots under the row follows the card in view; a dot can
 *     be tapped to go to its card
 *   - the row's cards slide in, one after another, the first time the row
 *     scrolls into view
 * The dots are added always; the motion only without reduced motion.
 */

type Row = { el: HTMLElement; dots: HTMLElement; frame: number; onScroll: () => void };

const ROWS = ["#landing .vm .ds-rich", '#detail .vm section:has([data-t="dTapT"]) > div:nth-child(2)'];

export function createSwipeFx(kdl: HTMLElement): { destroy(): void } | null {
  if (!window.matchMedia("(max-width: 899px)").matches) return null;
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rows: Row[] = [];
  const moved: [HTMLElement, HTMLElement][] = [];

  ROWS.forEach((selector) => {
    const el = kdl.querySelector<HTMLElement>(selector);
    if (!el) return;
    el.classList.add("sx-row");
    // The demo page's screens row ends with a short text ("Order in three
    // taps"); in a sideways row it moves up, above the screens.
    const note = el.querySelector<HTMLElement>(':scope > div:has([data-t="dTapT"])');
    if (note) {
      note.classList.add("sx-note");
      el.before(note);
      moved.push([note, el]);
    }
    const cards = () => Array.from(el.children).filter((c): c is HTMLElement => c instanceof HTMLElement);

    const dots = document.createElement("div");
    dots.className = "sx-dots";
    dots.setAttribute("aria-hidden", "true");
    cards().forEach((card, i) => {
      const dot = document.createElement("span");
      dot.addEventListener("click", () => {
        el.scrollTo({ left: card.offsetLeft - el.offsetLeft - parseFloat(getComputedStyle(el).scrollPaddingLeft || "0"), behavior: still ? "auto" : "smooth" });
      });
      dot.style.setProperty("--sx-i", String(i));
      dots.append(dot);
    });
    el.after(dots);

    const row: Row = { el, dots, frame: 0, onScroll: () => {} };
    const measure = () => {
      row.frame = 0;
      const box = el.getBoundingClientRect();
      const start = box.left + parseFloat(getComputedStyle(el).scrollPaddingLeft || "0");
      let best = 0;
      let bestD = Infinity;
      cards().forEach((card, i) => {
        const r = card.getBoundingClientRect();
        const d = Math.min(Math.abs(r.left - start) / (r.width || 1), 1);
        if (!still) card.style.setProperty("--sx", d.toFixed(3));
        if (d < bestD) {
          bestD = d;
          best = i;
        }
      });
      // At the row's end the last card cannot reach the start.
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) best = cards().length - 1;
      Array.from(dots.children).forEach((dot, i) => dot.classList.toggle("sx-on", i === best));
    };
    row.onScroll = () => {
      if (!row.frame) row.frame = requestAnimationFrame(measure);
    };
    el.addEventListener("scroll", row.onScroll, { passive: true });
    measure();
    rows.push(row);
  });
  if (!rows.length) return null;

  // Cards slide in the first time their row comes into view.
  let frame = 0;
  const check = () => {
    frame = 0;
    rows.forEach(({ el }) => {
      if (el.classList.contains("sx-in")) return;
      const r = el.getBoundingClientRect();
      if (r.height && r.top < window.innerHeight * 0.85 && r.bottom > 0) el.classList.add("sx-in");
    });
  };
  const onScroll = () => {
    if (!frame) frame = requestAnimationFrame(check);
    rows.forEach((row) => row.onScroll());
  };
  // A demo opened: its screens slide in again, from the first one.
  const reset = () => {
    if (!/^#demo-/.test(window.location.hash)) return;
    rows.forEach(({ el }) => {
      if (!el.closest("#detail")) return;
      el.classList.remove("sx-in");
      el.scrollLeft = 0;
    });
    requestAnimationFrame(() => requestAnimationFrame(check));
  };
  if (!still) kdl.classList.add("sx");
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("hashchange", reset);
  check();

  return {
    destroy() {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", reset);
      cancelAnimationFrame(frame);
      kdl.classList.remove("sx");
      rows.forEach((row) => {
        cancelAnimationFrame(row.frame);
        row.el.removeEventListener("scroll", row.onScroll);
        row.el.classList.remove("sx-row", "sx-in");
        Array.from(row.el.children).forEach((c) => (c as HTMLElement).style.removeProperty("--sx"));
        row.dots.remove();
      });
      moved.forEach(([note, el]) => {
        note.classList.remove("sx-note");
        el.append(note);
      });
    },
  };
}
