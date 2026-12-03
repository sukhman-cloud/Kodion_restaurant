/*
 * Phones: tapping a card under "Tap another demo to view it" opens that demo
 * in a full-screen sheet, the same way the menu opens: a circle growing out
 * of the card that was tapped. Inside, the demo's preview (the same block the
 * page shows above the cards), a counter, and Previous / Next to move through
 * the demos without closing. Closing folds the sheet back into the card.
 *
 * The page's own state still changes with each pick (the preview above the
 * cards follows), so "See this demo in detail" works from the sheet as it
 * does on the page. The look is in kinetic.css ("Phones: demo sheet").
 */

type Options = {
  /** Make demo i the chosen one (updates the page). */
  select(i: number): void;
  /** The demos' names, in order. */
  names: string[];
  /** One line on what each demo does, in order. */
  lines?: string[];
  /** Each demo's real rating, if it has one: [score out of 5, source]. */
  ratings?: ({ score: number; source: string } | undefined)[];
};

export type DemoSheet = {
  open(i: number, from: HTMLElement): void;
  destroy(): void;
};

const ARROW_LEFT =
  '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>';
const ARROW_RIGHT =
  '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>';

const ARROW_FORWARD =
  '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

const STAR =
  '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z"/></svg>';

const pad = (n: number) => String(n).padStart(2, "0");

export function createDemoSheet(kdl: HTMLElement, options: Options): DemoSheet | null {
  const view = kdl.querySelector<HTMLElement>("#landing .vm");
  if (!view) return null;
  const count = options.names.length;
  const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ── Build ── */

  const sheet = document.createElement("div");
  sheet.className = "ds-sheet";
  sheet.setAttribute("role", "dialog");
  sheet.setAttribute("aria-modal", "true");
  sheet.hidden = true;

  const top = document.createElement("div");
  top.className = "ds-top";
  const heading = document.createElement("div");
  heading.className = "ds-heading";
  const counter = document.createElement("span");
  counter.className = "ds-count";
  const title = document.createElement("span");
  title.className = "ds-title";
  heading.append(counter, title);
  const close = document.createElement("button");
  close.type = "button";
  close.className = "ds-close";
  close.setAttribute("aria-label", "Close demo");
  close.innerHTML = '<span aria-hidden="true"></span><span aria-hidden="true"></span>';
  top.append(heading, close);

  const body = document.createElement("div");
  body.className = "ds-body";
  const stage = document.createElement("div");
  stage.className = "ds-stage";

  // Above the buttons: every demo as a small thumbnail, to jump straight to
  // one. It stays in view while the preview scrolls.
  const strip = document.createElement("div");
  strip.className = "ds-more";
  const stripLabel = document.createElement("p");
  stripLabel.className = "ds-more-label";
  stripLabel.innerHTML = `<span>All demos</span><span class="ds-more-n">${count}</span>`;
  const thumbs = document.createElement("div");
  thumbs.className = "ds-thumbs";
  const thumbButtons: HTMLButtonElement[] = options.names.map((name, i) => {
    const source = view.querySelector<HTMLElement>(`button[data-on="p${i}"]`);
    const frame = source?.querySelector<HTMLElement>(":scope > span");
    const img = frame?.querySelector("img");
    const b = document.createElement("button");
    b.type = "button";
    b.className = "ds-thumb";
    b.dataset.i = String(i);
    b.setAttribute("aria-label", `Show ${name} demo`);
    const pic = document.createElement("span");
    pic.className = "ds-thumb-pic";
    if (frame?.style.background) pic.style.background = frame.style.background;
    if (img) {
      const copy = document.createElement("img");
      copy.src = img.getAttribute("src") ?? "";
      copy.alt = "";
      copy.decoding = "async";
      pic.append(copy);
    }
    const label = document.createElement("span");
    label.className = "ds-thumb-name";
    label.textContent = name;
    b.append(pic, label);
    thumbs.append(b);
    return b;
  });
  strip.append(stripLabel, thumbs);
  body.append(stage);

  const nav = document.createElement("div");
  nav.className = "ds-nav";
  const prev = document.createElement("button");
  prev.type = "button";
  prev.className = "ds-step ds-prev";
  const next = document.createElement("button");
  next.type = "button";
  next.className = "ds-step ds-next";
  nav.append(prev, next);

  sheet.append(top, body, strip, nav);
  view.append(sheet);

  /* ── The cards under "Tap another demo": a swipeable row of large cards ──
     Each card gets its demo's desktop screen behind the phone screen, the
     demo's feature tags and a "View demo" line, all taken from the demo's
     own preview block. The look is in kinetic.css ("Phones: demo carousel"). */

  const grid = view.querySelector<HTMLElement>('div:has(> button[data-on="p0"])');
  const added: Element[] = [];
  if (grid) {
    grid.classList.add("ds-rich");
    grid.querySelectorAll<HTMLButtonElement>('button[data-on^="p"]').forEach((button) => {
      const i = Number((button.dataset.on ?? "").slice(1));
      const article = view.querySelector<HTMLElement>(`[data-if="s${i}"] article`);
      const frame = button.querySelector<HTMLElement>(":scope > span");
      const desktop = article?.querySelector<HTMLImageElement>(":scope > div:first-child > div:first-child img");
      if (frame && desktop) {
        const img = document.createElement("img");
        img.className = "ds-desk";
        img.src = desktop.getAttribute("src") ?? "";
        img.alt = "";
        img.loading = "lazy";
        img.decoding = "async";
        frame.prepend(img);
        added.push(img);
      }
      const tags = article?.querySelectorAll<HTMLElement>(":scope > div:last-child > div > span");
      const chips = document.createElement("span");
      chips.className = "ds-tags";
      Array.from(tags ?? [])
        .filter((t) => t.parentElement?.children.length && t.parentElement.children.length > 1 && !t.parentElement.querySelector("h3"))
        .slice(0, 3)
        .forEach((t) => {
          const chip = document.createElement("span");
          chip.textContent = t.textContent;
          chips.append(chip);
        });
      // What the demo does, and its address, under the name.
      const caption = button.querySelector<HTMLElement>(":scope > span:nth-child(2)");
      const line = options.lines?.[i];
      if (caption && line) {
        const p = document.createElement("span");
        p.className = "ds-line";
        p.textContent = line;
        caption.after(p);
        added.push(p);
      }
      const go = document.createElement("span");
      go.className = "ds-go";
      go.setAttribute("aria-hidden", "true");
      go.innerHTML = `<span>View live demo</span><span class="ds-go-arrow">${ARROW_FORWARD}</span>`;
      button.append(chips);
      const rated = options.ratings?.[i];
      if (rated && rated.score > 0 && rated.score <= 5) {
        const row = document.createElement("span");
        row.className = "ds-rate";
        const fill = `${(rated.score / 5) * 100}%`;
        row.innerHTML =
          `<span class="ds-stars" aria-hidden="true" style="--ds-fill:${fill}"><span>${STAR.repeat(5)}</span><span>${STAR.repeat(5)}</span></span>` +
          `<strong>${rated.score.toFixed(1)}</strong><span class="ds-rate-note"></span>`;
        row.querySelector(".ds-rate-note")!.textContent = `· ${rated.source}`;
        row.setAttribute("aria-label", `${rated.score.toFixed(1)} out of 5, ${rated.source}`);
        button.append(row);
        added.push(row);
      }
      button.append(go);
      added.push(chips, go);
    });
  }

  /* ── Content ── */

  let current = 0;
  let origin: HTMLElement | null = null;

  // A copy of the page's preview block for demo i, without the page's
  // reveal markers (it should simply be there).
  function preview(i: number) {
    const block = view?.querySelector<HTMLElement>(`[data-if="s${i}"] > *`);
    if (!block) return null;
    const copy = block.cloneNode(true) as HTMLElement;
    for (const el of [copy, ...Array.from(copy.querySelectorAll<HTMLElement>("*"))]) {
      el.removeAttribute("id");
      if (typeof el.className === "string") {
        el.className = el.className
          .split(" ")
          .filter((c) => c && !/^(mx-|rv$|in$|done$|q$|c$|t$|w$)/.test(c))
          .join(" ");
      }
    }
    copy.querySelectorAll("img").forEach((img) => (img.loading = "eager"));
    copy.classList.add("ds-card");
    return copy;
  }

  // Keep the chosen demo's thumbnail in the middle of the strip.
  function centerThumb(behavior: ScrollBehavior) {
    const chosen = thumbButtons[current];
    if (!chosen || sheet.hidden) return;
    const left = chosen.offsetLeft - (thumbs.clientWidth - chosen.offsetWidth) / 2;
    thumbs.scrollTo({ left, behavior: still() ? "auto" : behavior });
  }

  function fill(i: number, direction: 0 | 1 | -1) {
    current = (i + count) % count;
    options.select(current);
    const card = preview(current);
    counter.textContent = `${pad(current + 1)} / ${pad(count)}`;
    title.textContent = options.names[current] ?? "";
    sheet.setAttribute("aria-label", `${options.names[current]} demo`);
    const p = (current + count - 1) % count;
    const n = (current + 1) % count;
    prev.innerHTML = `${ARROW_LEFT}<span>Previous</span>`;
    next.innerHTML = `<span>Next</span>${ARROW_RIGHT}`;
    prev.setAttribute("aria-label", `Previous demo: ${options.names[p]}`);
    next.setAttribute("aria-label", `Next demo: ${options.names[n]}`);
    stage.replaceChildren(...(card ? [card] : []));
    thumbButtons.forEach((b, j) => {
      if (j === current) b.setAttribute("aria-current", "true");
      else b.removeAttribute("aria-current");
    });
    centerThumb(direction === 0 ? "auto" : "smooth");
    // Fetch the neighbours' pictures now, so Previous / Next never show a gap.
    for (const j of [p, n]) {
      view?.querySelectorAll<HTMLImageElement>(`[data-if="s${j}"] img`).forEach((img) => {
        img.loading = "eager";
      });
    }
    body.scrollTop = 0;
    sheet.dataset.dir = direction === 1 ? "next" : direction === -1 ? "prev" : "open";
    // Restart the entrance of the new content.
    sheet.classList.remove("ds-in");
    void sheet.offsetWidth;
    sheet.classList.add("ds-in");
  }

  /* ── Open and close ── */

  // The circle starts at the card's centre and ends just past the screen's
  // farthest corner, so the whole opening is visible, not just its start.
  const setOrigin = (el: HTMLElement | null) => {
    const r = el?.getBoundingClientRect();
    const x = r ? r.left + r.width / 2 : window.innerWidth / 2;
    const y = r ? r.top + r.height / 2 : window.innerHeight / 2;
    const reach = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    sheet.style.setProperty("--ox", `${Math.round(x)}px`);
    sheet.style.setProperty("--oy", `${Math.round(y)}px`);
    sheet.style.setProperty("--or", `${Math.ceil(reach) + 8}px`);
  };

  function open(i: number, from: HTMLElement) {
    origin = from;
    fill(i, 0);
    setOrigin(from);
    sheet.hidden = false;
    centerThumb("auto");
    void sheet.offsetWidth;
    kdl.classList.add("ds-open");
    document.documentElement.classList.add("mn-lock");
    // No focus ring for a tap; keyboard users still land on the button.
    close.focus({ preventScroll: true, focusVisible: false } as FocusOptions);
  }

  function shut(immediately = false) {
    if (sheet.hidden) return;
    // Fold back into the card of the demo now chosen, if it is on screen.
    const card = view?.querySelector<HTMLElement>(`button[data-on="p${current}"]`) ?? origin;
    setOrigin(card);
    kdl.classList.remove("ds-open");
    document.documentElement.classList.remove("mn-lock");
    const done = () => {
      if (!kdl.classList.contains("ds-open")) {
        sheet.hidden = true;
        sheet.classList.remove("ds-in");
      }
    };
    if (immediately || still()) done();
    else window.setTimeout(done, 520);
    if (!immediately) card?.focus({ preventScroll: true });
  }

  /* ── Events ── */

  const onClose = () => shut();
  const onPrev = () => fill(current - 1, -1);
  const onNext = () => fill(current + 1, 1);
  const onThumb = (event: MouseEvent) => {
    const b = event.target instanceof Element ? event.target.closest<HTMLElement>(".ds-thumb") : null;
    if (!b) return;
    const j = Number(b.dataset.i);
    if (j !== current) fill(j, j > current ? 1 : -1);
  };
  const onKey = (event: KeyboardEvent) => {
    if (sheet.hidden) return;
    if (event.key === "Escape") shut();
    else if (event.key === "ArrowRight") onNext();
    else if (event.key === "ArrowLeft") onPrev();
    else if (event.key === "Tab") {
      const items = Array.from(sheet.querySelectorAll<HTMLElement>("a[href], button"));
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  };

  // A sideways swipe on the preview moves to the next or previous demo.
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
      if (dx < 0) onNext();
      else onPrev();
    }
  };

  // "See this demo in detail" changes the address: get out of the way.
  const onHash = () => shut(true);
  const wide = window.matchMedia("(min-width: 900px)");
  const onWide = () => {
    if (wide.matches) shut(true);
  };

  close.addEventListener("click", onClose);
  prev.addEventListener("click", onPrev);
  next.addEventListener("click", onNext);
  thumbs.addEventListener("click", onThumb);
  stage.addEventListener("touchstart", onTouchStart, { passive: true });
  stage.addEventListener("touchend", onTouchEnd, { passive: true });
  document.addEventListener("keydown", onKey);
  window.addEventListener("hashchange", onHash);
  wide.addEventListener("change", onWide);

  return {
    open,
    destroy() {
      close.removeEventListener("click", onClose);
      prev.removeEventListener("click", onPrev);
      next.removeEventListener("click", onNext);
      thumbs.removeEventListener("click", onThumb);
      stage.removeEventListener("touchstart", onTouchStart);
      stage.removeEventListener("touchend", onTouchEnd);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("hashchange", onHash);
      wide.removeEventListener("change", onWide);
      kdl.classList.remove("ds-open");
      document.documentElement.classList.remove("mn-lock");
      sheet.remove();
      added.forEach((el) => el.remove());
      grid?.classList.remove("ds-rich");
    },
  };
}
