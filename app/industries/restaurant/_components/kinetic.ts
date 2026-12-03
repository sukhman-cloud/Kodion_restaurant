/*
 * The page's second motion layer, on top of motion.ts.
 *
 * motion.ts carries the design file's own motion, which below the first
 * screen only "explains" (ticks draw, figures count). This layer adds the
 * motion a visitor expects from a current, well-made site:
 *
 *   - smooth scrolling with inertia (Lenis, mouse and trackpad only)
 *   - the header fades in at first paint (its look is all in kinetic.css)
 *   - section headings rise word by word out of a mask
 *   - section labels, intros, cards, rows and buttons arrive in a stagger,
 *     sharpening out of a light blur
 *   - photos inside cards settle from a slight zoom
 *   - review stars light up one after another
 *   - "what customers do" rows: the arrow slides in, then the answer
 *   - cards take a soft spotlight that follows the pointer
 *   - buttons lean toward the pointer (magnetic), with a shine on hover
 *   - a slow glow drifts behind the closing call to action
 *
 * What is tagged is worked out from the markup (markup.ts is regenerated from
 * the design file, so nothing here depends on hand-edited class names). The
 * look is in kinetic.css, scoped to .kdl.mx. Nothing runs if the visitor asks
 * for less motion; without this script every block simply shows.
 */
import Lenis from "lenis";

export type Kinetic = { destroy(): void };

const BLOCK = new Set(["DIV", "ARTICLE", "BUTTON", "A", "LI", "FORM", "LABEL"]);

export function createKinetic(kdl: HTMLElement): Kinetic | null {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return null;
  if (!("IntersectionObserver" in window)) return null;

  const landing = kdl.querySelector<HTMLElement>("#landing");
  if (!landing) return null;

  const cleanup: (() => void)[] = [];
  const timers = new Set<number>();
  const later = (fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      timers.delete(id);
      fn();
    }, ms);
    timers.add(id);
  };

  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ── Smooth scrolling ── */

  // Only for a mouse or trackpad: phones keep their own native scrolling.
  if (fine) {
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.11,
      wheelMultiplier: 1,
      stopInertiaOnNavigate: true,
    });
    cleanup.push(() => lenis.destroy());

    // Links to a section of this page glide there instead of jumping. Links
    // that change the view (a demo, or back from one) are left to the page.
    const onAnchor = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey) return;
      const a = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href^="#"]') : null;
      const href = a?.getAttribute("href") ?? "";
      if (!a || href.length < 2 || a.hasAttribute("data-demo") || landing.hidden) return;
      let target: HTMLElement | null = null;
      try {
        target = landing.querySelector<HTMLElement>(href);
      } catch {
        return;
      }
      if (!target || target.offsetParent === null) return;
      event.preventDefault();
      // The address still names the section (without a hashchange, so the
      // page does not re-route), and Back from a demo returns to it.
      if (window.location.hash !== href) history.pushState(history.state, "", href);
      // Lenis keeps the page's scroll-padding-top, which clears the header.
      lenis.scrollTo(target, { duration: 1.4 });
    };
    kdl.addEventListener("click", onAnchor);
    cleanup.push(() => kdl.removeEventListener("click", onAnchor));

    // Opening or closing a demo scrolls the page itself; stop any glide first.
    const onHash = () => lenis.reset();
    window.addEventListener("hashchange", onHash, true);
    cleanup.push(() => window.removeEventListener("hashchange", onHash, true));
  }

  /* ── What moves ── */

  const tagged: HTMLElement[] = [];
  const tag = (el: HTMLElement, ...names: string[]) => {
    el.classList.add(...names);
    tagged.push(el);
  };

  const isCard = (el: Element) => {
    const s = getComputedStyle(el);
    const radius = parseFloat(s.borderTopLeftRadius) || 0;
    const filled = s.backgroundColor !== "rgba(0, 0, 0, 0)" && s.backgroundColor !== "transparent";
    const bordered = (parseFloat(s.borderTopWidth) || 0) > 0;
    return radius >= 8 && (filled || bordered);
  };

  const isDark = (el: Element) => {
    const m = /rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(getComputedStyle(el).backgroundColor);
    if (!m) return false;
    const [r, g, b] = m.slice(1).map(Number);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b < 90;
  };

  const blockKids = (el: Element) =>
    Array.from(el.children).filter(
      (k): k is HTMLElement =>
        k instanceof HTMLElement && !k.hasAttribute("data-if") && getComputedStyle(k).display !== "none",
    );

  const skip = (el: Element) =>
    el.matches("svg, form, h1, h2, .mo-mq, [data-if], .mx-h") ||
    (el.classList.contains("rv") && !el.classList.contains("q"));

  // A list: three or more blocks of one kind, or two cards side by side.
  const isList = (kids: HTMLElement[]) => {
    if (kids.length < 2 || !kids.every((k) => BLOCK.has(k.tagName))) return false;
    if (kids.length === 2) return kids.every(isCard);
    const counts = new Map<string, number>();
    kids.forEach((k) => counts.set(k.tagName, (counts.get(k.tagName) ?? 0) + 1));
    const most = Math.max(...counts.values());
    return most >= 3 && most / kids.length >= 0.6;
  };

  const item = (el: HTMLElement) => {
    if (el.classList.contains("mx-i") || el.closest(".mx-h")) return;
    // Decorations that already move (the report's scan line, floating phones)
    // and anything laid over a block are not blocks of their own.
    if (el.matches(".kds, .kdf, .kdp") || /^(absolute|fixed)$/.test(getComputedStyle(el).position)) return;
    tag(el, "mx-i");
    if (isCard(el)) {
      tag(el, "mx-spot");
      if (isDark(el)) el.classList.add("mx-spot-d");
      if (getComputedStyle(el).position === "static") el.classList.add("mx-rel");
    }
    // A row that answers something: icon, question, arrow, answer.
    const kids = Array.from(el.children);
    if (kids.some((k) => k.tagName === "svg") && kids.filter((k) => k.tagName === "SPAN").length >= 3) {
      el.classList.add("mx-row");
    }
  };

  // Returns whether anything in el was tagged. Blocks next to a tagged
  // branch arrive on their own.
  function scan(el: HTMLElement): boolean {
    if (skip(el)) return el.classList.contains("rv");
    const kids = blockKids(el);
    if (isList(kids)) {
      kids.forEach(item);
      kids.forEach((k) => k.querySelectorAll<HTMLElement>(".mo-tab").forEach(item));
      return true;
    }
    const plain: HTMLElement[] = [];
    let any = false;
    for (const k of kids) {
      if (scan(k)) any = true;
      else plain.push(k);
    }
    if (any) {
      plain
        .filter((k) => !k.querySelector("h1, h2") && !k.classList.contains("mx-hd") && k.offsetHeight > 0)
        .forEach(item);
    }
    return any;
  }

  function splitWords(h: HTMLElement) {
    if (h.querySelector(".mx-w")) return h.querySelectorAll(".mx-w").length;
    let i = 0;
    const walk = (node: Node) => {
      for (const child of Array.from(node.childNodes)) {
        if (child.nodeType === Node.TEXT_NODE) {
          const frag = document.createDocumentFragment();
          for (const part of (child.textContent ?? "").split(/(\s+)/)) {
            if (!part) continue;
            if (/^\s+$/.test(part)) {
              frag.append(part);
              continue;
            }
            const mask = document.createElement("span");
            mask.className = "mx-wm";
            const word = document.createElement("span");
            word.className = "mx-w";
            word.style.setProperty("--wi", String(i++));
            word.textContent = part;
            mask.append(word);
            frag.append(mask);
          }
          child.replaceWith(frag);
        } else if (child instanceof HTMLElement && !child.matches("br")) {
          walk(child);
        }
      }
    };
    walk(h);
    return i;
  }

  const sections = Array.from(landing.querySelectorAll<HTMLElement>("section"));
  const firstSections = new Set(
    Array.from(landing.querySelectorAll<HTMLElement>(".vd, .vm"))
      .map((view) => view.querySelector<HTMLElement>("section"))
      .filter((s): s is HTMLElement => !!s),
  );
  const words = new Map<HTMLElement, number>();

  for (const section of sections) {
    if (firstSections.has(section)) continue;

    // Headings, with the label above and the lines under them.
    section.querySelectorAll<HTMLElement>("h2").forEach((h) => {
      words.set(h, splitWords(h));
      tag(h, "mx-h");
      const label = h.previousElementSibling;
      if (label instanceof HTMLElement && /^(SPAN|P|DIV)$/.test(label.tagName) && !label.querySelector("h2")) {
        tag(label, "mx-hd");
      }
      let next = h.nextElementSibling;
      while (next instanceof HTMLElement && next.tagName === "P") {
        tag(next, "mx-hd");
        next = next.nextElementSibling;
      }
    });

    scan(section);

    // The closing call to action gets a slow glow behind it.
    if (section === section.parentElement?.lastElementChild || section.nextElementSibling?.tagName === "FOOTER") {
      if (isDark(section)) tag(section, "mx-glow");
    }
  }

  // Photos inside revealed blocks settle from a slight zoom.
  landing.querySelectorAll<HTMLImageElement>(".mx-i img").forEach((img) => {
    const parent = img.parentElement;
    if (parent && getComputedStyle(parent).overflow !== "visible") tag(img, "mx-zoom");
  });

  // Rows of five stars.
  landing.querySelectorAll<HTMLElement>(".mx-i span").forEach((s) => {
    const kids = Array.from(s.children);
    if (kids.length === 5 && kids.every((k) => k.tagName === "svg")) {
      tag(s, "mx-stars");
      kids.forEach((k, i) => (k as SVGElement).style.setProperty("--si", String(i)));
    }
  });

  /* ── Reveal on scroll ── */

  const units = Array.from(landing.querySelectorAll<HTMLElement>(".mx-i, .mx-h, .mx-hd"));
  const order = new Map(units.map((el, i) => [el, i]));

  const reveal = (el: HTMLElement, delay: number) => {
    io.unobserve(el);
    el.style.setProperty("--md", `${delay}ms`);
    el.classList.add("mx-in");
    const extra = (words.get(el) ?? 0) * 45;
    later(() => el.classList.add("mx-done"), delay + 1500 + extra);
  };

  const io = new IntersectionObserver(
    (entries) => {
      entries
        .filter((e) => e.isIntersecting)
        .map((e) => e.target as HTMLElement)
        .sort((a, b) => (order.get(a) ?? 0) - (order.get(b) ?? 0))
        .forEach((el, i) => reveal(el, Math.min(i, 7) * 90));
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0 },
  );
  cleanup.push(() => io.disconnect());

  // Whatever is on screen already stays as it is; the rest waits.
  const vh = window.innerHeight;
  for (const el of units) {
    const r = el.getBoundingClientRect();
    if (r.height > 0 && r.top < vh && r.bottom > 0) el.classList.add("mx-in", "mx-done");
    else io.observe(el);
  }
  kdl.classList.add("mx");

  /* ── Pointer: spotlight on cards, buttons that lean in ── */

  if (fine) {
    const onMove = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      const spot = target?.closest<HTMLElement>(".mx-spot");
      if (spot) {
        const r = spot.getBoundingClientRect();
        spot.style.setProperty("--sx", `${event.clientX - r.left}px`);
        spot.style.setProperty("--sy", `${event.clientY - r.top}px`);
      }
      const btn = target?.closest<HTMLElement>(".mo-btn");
      if (btn && !btn.matches(":disabled") && !btn.closest("header")) {
        const r = btn.getBoundingClientRect();
        const dx = (event.clientX - (r.left + r.width / 2)) / (r.width / 2);
        const dy = (event.clientY - (r.top + r.height / 2)) / (r.height / 2);
        btn.style.transform = `translate(${(dx * 5).toFixed(2)}px, ${(dy * 4).toFixed(2)}px)`;
      }
    };
    const onOut = (event: PointerEvent) => {
      const btn = event.target instanceof Element ? event.target.closest<HTMLElement>(".mo-btn") : null;
      if (btn && !(event.relatedTarget instanceof Node && btn.contains(event.relatedTarget))) {
        btn.style.transform = "";
      }
    };
    kdl.addEventListener("pointermove", onMove, { passive: true });
    kdl.addEventListener("pointerout", onOut, { passive: true });
    cleanup.push(() => {
      kdl.removeEventListener("pointermove", onMove);
      kdl.removeEventListener("pointerout", onOut);
      kdl.querySelectorAll<HTMLElement>(".mo-btn").forEach((b) => (b.style.transform = ""));
    });
  }

  function destroy() {
    cleanup.splice(0).forEach((fn) => fn());
    timers.forEach((id) => window.clearTimeout(id));
    timers.clear();
    kdl.classList.remove("mx");
    for (const el of tagged) {
      el.classList.remove(
        "mx-i",
        "mx-h",
        "mx-hd",
        "mx-in",
        "mx-done",
        "mx-spot",
        "mx-spot-d",
        "mx-rel",
        "mx-row",
        "mx-zoom",
        "mx-stars",
        "mx-glow",
      );
      el.style.removeProperty("--md");
    }
  }

  return { destroy };
}
