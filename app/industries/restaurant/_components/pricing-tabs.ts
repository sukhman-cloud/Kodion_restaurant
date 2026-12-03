/*
 * Phones: the three levels as tabs instead of three cards in a column.
 *
 * A segmented control with a sliding pill above the cards; one card shows at
 * a time and slides in from the side it was picked from. A sideways swipe on
 * the card moves to the next or previous level. The level that is right for
 * the chosen kind of business carries a dot, and picking a kind of business
 * moves the tabs to that level. In this mode every level shows its features,
 * not only the recommended one. The look is in kinetic.css ("Phones:
 * pricing tabs").
 */

const LABELS = ["Presence", "Ordering", "Full system"];

export function createPricingTabs(kdl: HTMLElement): { destroy(): void } | null {
  const view = kdl.querySelector<HTMLElement>("#landing .vm");
  const section = Array.from(view?.querySelectorAll<HTMLElement>("section") ?? []).find((s) =>
    /three levels/i.test(s.querySelector("h2")?.textContent ?? ""),
  );
  if (!section) return null;
  const cards = Array.from(section.children).filter((c): c is HTMLElement =>
    c instanceof HTMLElement && !!c.querySelector(":scope > div > h3"),
  );
  if (cards.length < 2) return null;

  const tabs = document.createElement("div");
  tabs.className = "pt-tabs";
  tabs.setAttribute("role", "tablist");
  tabs.setAttribute("aria-label", "Levels");
  const pill = document.createElement("span");
  pill.className = "pt-pill";
  pill.setAttribute("aria-hidden", "true");
  tabs.append(pill);
  tabs.style.setProperty("--pt-n", String(cards.length));

  const buttons = cards.map((card, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "pt-tab";
    b.setAttribute("role", "tab");
    b.id = `pt-tab-${i}`;
    b.textContent = LABELS[i] ?? `Level ${i + 1}`;
    card.id ||= `pt-panel-${i}`;
    card.setAttribute("role", "tabpanel");
    card.setAttribute("aria-labelledby", b.id);
    b.setAttribute("aria-controls", card.id);
    card.classList.add("pt-card");
    tabs.append(b);
    return b;
  });
  cards[0].before(tabs);
  section.classList.add("pt");

  let current = -1;
  const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function show(i: number, animate = true) {
    const n = (i + cards.length) % cards.length;
    if (n === current) return;
    const dir = current < 0 ? 0 : n > current ? 1 : -1;
    current = n;
    tabs.style.setProperty("--pt-i", String(n));
    buttons.forEach((b, j) => {
      b.setAttribute("aria-selected", String(j === n));
      b.tabIndex = j === n ? 0 : -1;
    });
    cards.forEach((c, j) => c.classList.toggle("pt-on", j === n));
    const card = cards[n];
    card.classList.remove("pt-from-left", "pt-from-right", "pt-enter");
    if (animate && dir !== 0 && !still()) {
      void card.offsetWidth;
      card.classList.add("pt-enter", dir > 0 ? "pt-from-right" : "pt-from-left");
    }
  }

  // The recommended level, as the page marks it.
  const recommended = () => cards.findIndex((c) => c.classList.contains("mo-rec"));
  const markRec = () => {
    const r = recommended();
    buttons.forEach((b, j) => b.classList.toggle("pt-rec", j === r));
    return r;
  };
  show(Math.max(0, markRec()), false);

  // A new kind of business picked: go to its level.
  let lastRec = recommended();
  const mo = new MutationObserver(() => {
    const r = markRec();
    if (r !== lastRec && r >= 0) show(r);
    lastRec = r;
  });
  cards.forEach((c) => mo.observe(c, { attributes: true, attributeFilter: ["class"] }));

  const onClick = (event: MouseEvent) => {
    const b = event.target instanceof Element ? event.target.closest<HTMLButtonElement>(".pt-tab") : null;
    if (b) show(buttons.indexOf(b));
  };
  const onKey = (event: KeyboardEvent) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    show(current + (event.key === "ArrowRight" ? 1 : -1));
    buttons[current].focus();
  };

  let startX = 0;
  let startY = 0;
  const onTouchStart = (event: TouchEvent) => {
    startX = event.touches[0].clientX;
    startY = event.touches[0].clientY;
  };
  const onTouchEnd = (event: TouchEvent) => {
    const dx = event.changedTouches[0].clientX - startX;
    const dy = event.changedTouches[0].clientY - startY;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      const next = current + (dx < 0 ? 1 : -1);
      if (next >= 0 && next < cards.length) show(next);
    }
  };

  tabs.addEventListener("click", onClick);
  tabs.addEventListener("keydown", onKey);
  cards.forEach((c) => {
    c.addEventListener("touchstart", onTouchStart, { passive: true });
    c.addEventListener("touchend", onTouchEnd, { passive: true });
  });

  return {
    destroy() {
      mo.disconnect();
      tabs.removeEventListener("click", onClick);
      tabs.removeEventListener("keydown", onKey);
      cards.forEach((c) => {
        c.removeEventListener("touchstart", onTouchStart);
        c.removeEventListener("touchend", onTouchEnd);
        c.classList.remove("pt-card", "pt-on", "pt-enter", "pt-from-left", "pt-from-right");
        c.removeAttribute("role");
        c.removeAttribute("aria-labelledby");
        if (c.id.startsWith("pt-panel-")) c.removeAttribute("id");
      });
      tabs.remove();
      section.classList.remove("pt");
    },
  };
}
