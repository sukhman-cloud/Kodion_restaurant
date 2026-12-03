/*
 * The running part of the design file's motion layer ("Motion + style layer,
 * v2: restrained").
 *
 * The design file's script did two things. It tagged the page's structure
 * with class names (rv for a block that reveals, mo-... for the rest); that
 * tagging is already done in markup.ts, by running the file's own script over
 * its markup. What is left runs here:
 *
 *   - reveal blocks as they are scrolled to, and count headline figures up
 *   - shadow under the header once the page scrolls; underline the section
 *     in view in the navigation
 *   - the hero slider's clock: when the current dot has filled, move on
 *   - calculator figures count or slide to their new value
 *   - an FAQ answer folds open and shut
 *   - opening or closing a demo cross-fades, and replays the demo's entrance
 *
 * The look of all of it is in landing.css. If the visitor asks for less
 * motion, or the browser lacks what this needs, nothing is hidden and nothing
 * moves: the page script works the same without this.
 */
import { DEMOS, DEMO_KEYS } from "../demos";

type Values = Record<string, unknown>;

export type Motion = {
  /** True when motion runs (and the slider's clock drives the slides). */
  active: boolean;
  /** Set the text of a [data-t] element. */
  text(el: HTMLElement, value: string): void;
  /** Called after each render of the page state. */
  after(values: Values): void;
  /** Change view (landing or a demo), with a cross-fade where supported. */
  route(go: () => void): void;
  destroy(): void;
};

type Hooks = {
  /** The page state as it is now. */
  values(): Values;
  /** Move the hero slider on by one slide. */
  next(): void;
};

const EASE = "cubic-bezier(.22,1,.36,1)";

export function createMotion(kdl: HTMLElement, hooks: Hooks): Motion {
  const $$ = <T extends Element = HTMLElement>(selector: string, scope: ParentNode = kdl) =>
    Array.from(scope.querySelectorAll<T & Element>(selector)) as T[];

  const active =
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    "IntersectionObserver" in window &&
    typeof CSS !== "undefined" &&
    CSS.supports("translate", "0 1px");

  const timers = new Set<number>();
  const frames = new Map<Element, number>();
  const cleanup: (() => void)[] = [];

  const later = (fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      timers.delete(id);
      fn();
    }, ms);
    timers.add(id);
    return id;
  };

  const frame = (el: Element, fn: FrameRequestCallback) => {
    const pending = frames.get(el);
    if (pending !== undefined) cancelAnimationFrame(pending);
    frames.set(
      el,
      requestAnimationFrame((now) => {
        frames.delete(el);
        fn(now);
      }),
    );
  };

  /* ── Header shadow ── */

  const onScroll = () => kdl.classList.toggle("mo-scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  cleanup.push(() => window.removeEventListener("scroll", onScroll));

  /* ── Navigation: underline the section currently in view ── */

  if ("IntersectionObserver" in window) {
    const links = new Map<Element, HTMLElement>();
    for (const a of $$<HTMLAnchorElement>('.nav a[href^="#"]')) {
      const section = kdl.querySelector(a.getAttribute("href") ?? "");
      if (section) links.set(section, a);
    }
    const spy = new IntersectionObserver(
      (entries) => entries.forEach((e) => links.get(e.target)?.classList.toggle("cur", e.isIntersecting)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    links.forEach((_, section) => spy.observe(section));
    cleanup.push(() => spy.disconnect());
  }

  /* ── The recommended level card, for each "Right for you" marker ── */

  const recCards: [HTMLElement, string][] = [];
  for (const marker of $$('[data-if^="lr"]')) {
    const card = marker.closest<HTMLElement>('[style*="var(--lb"]');
    if (card && !recCards.some(([c]) => c === card)) recCards.push([card, marker.dataset.if ?? ""]);
  }

  /* ── Reveals ── */

  const items = $$(".rv");
  const order = new Map(items.map((el, i) => [el, i]));
  const doneTimers = new Map<HTMLElement, number>();
  let io: IntersectionObserver | null = null;

  // A headline figure ("800+", "4.9/5") counts up from zero, once.
  const counted = new WeakSet<HTMLElement>();
  function countUp(el: HTMLElement, delay: number) {
    if (counted.has(el)) return;
    counted.add(el);
    const final = el.textContent ?? "";
    const match = /^(\d+(?:\.\d+)?)(.*)$/.exec(final.trim());
    if (!match) return;
    const to = parseFloat(match[1]);
    const decimals = (match[1].split(".")[1] ?? "").length;
    const suffix = match[2];
    el.style.display = "inline-block";
    el.style.minWidth = `${el.offsetWidth}px`;
    el.style.fontVariantNumeric = "tabular-nums";
    const start = performance.now() + delay + 150;
    const duration = 1500;
    const tick = (now: number) => {
      const p = Math.min(1, Math.max(0, (now - start) / duration));
      el.textContent = p === 1 ? final : (to * (1 - Math.pow(1 - p, 4))).toFixed(decimals) + suffix;
      if (p < 1) frame(el, tick);
    };
    tick(performance.now());
    cleanup.push(() => {
      el.textContent = final;
    });
  }

  // Once a block has arrived its transitions are switched off, so nothing
  // lingers on later interaction.
  function settle(el: HTMLElement, delay: number) {
    const previous = doneTimers.get(el);
    if (previous !== undefined) window.clearTimeout(previous);
    doneTimers.set(
      el,
      later(() => {
        doneTimers.delete(el);
        el.classList.add("done");
        el.style.setProperty("--d", "0ms");
      }, delay + 1600 + el.querySelectorAll(".wd").length * 45),
    );
  }

  function reveal(el: HTMLElement, delay: number) {
    io?.unobserve(el);
    el.style.setProperty("--d", `${delay}ms`);
    el.classList.add("in");
    if (el.classList.contains("mo-num")) countUp(el, delay);
    $$(".mo-num", el).forEach((n) => countUp(n, delay));
    settle(el, delay);
  }

  if (active) {
    // The slider's clock restarts with the script, so a slow load can't
    // leave it finished and the slider stopped.
    $$(".mo-on").forEach((el) => el.classList.remove("mo-on"));
    void kdl.offsetWidth;

    io = new IntersectionObserver(
      (entries) => {
        entries
          .filter((e) => e.isIntersecting)
          .map((e) => e.target as HTMLElement)
          .sort((a, b) => (order.get(a) ?? 0) - (order.get(b) ?? 0))
          .forEach((el, i) => reveal(el, Math.min(i, 8) * 80));
      },
      { rootMargin: "0px 0px -40px 0px", threshold: 0.01 },
    );

    for (const el of items) {
      // The first screen arrived with the page (see landing.css).
      if (el.classList.contains("in")) {
        const delay = parseFloat(el.style.getPropertyValue("--d")) || 0;
        settle(el, delay);
      } else {
        io.observe(el);
      }
    }
    kdl.classList.add("mo-live");

    // The current dot of the hero slider fills over five seconds; when it is
    // full, the next slide comes.
    const onClock = (event: AnimationEvent) => {
      if (event.animationName === "rst-mo-prog") hooks.next();
    };
    kdl.addEventListener("animationend", onClock);
    cleanup.push(() => kdl.removeEventListener("animationend", onClock));
    cleanup.push(() => io?.disconnect());
  }

  /* ── Calculator figures ── */

  const targets = new WeakMap<HTMLElement, string>();
  const number = (s: string) => parseFloat(s.replace(/[^\d.]/g, "")) || 0;

  function text(el: HTMLElement, value: string) {
    const old = el.textContent ?? "";
    const key = el.dataset.t ?? "";
    const target = targets.get(el);
    if (target === value || (target === undefined && old === value)) return;
    const pending = frames.get(el);
    if (pending !== undefined) cancelAnimationFrame(pending);
    frames.delete(el);
    targets.set(el, value);

    if (!active || !old || el.offsetParent === null || key[0] !== "c") {
      el.textContent = value;
      return;
    }
    if (key === "cFee" || key === "cKeep") {
      const a = number(old);
      const b = number(value);
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / 550);
        const x = a + (b - a) * (1 - Math.pow(1 - p, 3));
        el.textContent = p === 1 ? value : `$${Math.round(x).toLocaleString("en-US")}`;
        if (p < 1) frame(el, tick);
      };
      frame(el, tick);
      return;
    }
    const up = number(value) >= number(old);
    el.textContent = value;
    el.animate(
      [
        { translate: up ? "0 .45em" : "0 -.45em", opacity: 0 },
        { translate: "0 0", opacity: 1 },
      ],
      { duration: 320, easing: EASE },
    );
  }

  /* ── After each render ── */

  function fold(p: HTMLElement, opening: boolean, done?: () => void) {
    const paddingBottom = getComputedStyle(p).paddingBottom;
    const height = p.offsetHeight - parseFloat(paddingBottom);
    const shut = { height: "0px", paddingBottom: "0px", opacity: 0 };
    const open = { height: `${height}px`, paddingBottom, opacity: 1 };
    p.style.overflow = "hidden";
    const animation = p.animate(opening ? [shut, open] : [open, shut], {
      duration: opening ? 460 : 340,
      easing: EASE,
      fill: "forwards",
    });
    animation.onfinish = () => {
      done?.();
      p.style.overflow = "";
      animation.cancel();
    };
  }

  const first = (v: Values, key: string, n: number) => {
    for (let i = 0; i < n; i++) if (v[key + i]) return i;
    return -1;
  };

  const prev: { sel?: number; open?: number } = {};

  function after(v: Values) {
    $$(".mo-g").forEach((b) => b.classList.toggle("mo-on", !!v[`h${(b.dataset.on ?? "").slice(1)}`]));
    $$(".mo-faq").forEach((b) => b.setAttribute("aria-expanded", String(!!v[`f${(b.dataset.on ?? "").slice(1)}`])));
    recCards.forEach(([card, key]) => card.classList.toggle("mo-rec", !!v[key]));

    const sel = first(v, "s", DEMO_KEYS.length);
    const open = first(v, "f", 8);
    if (prev.sel !== undefined && prev.sel >= 0 && prev.sel !== sel) {
      kdl.style.setProperty("--mo-prev-tint", DEMOS[DEMO_KEYS[prev.sel]].tint);
    }
    if (active && prev.open !== undefined && prev.open !== open) {
      if (prev.open >= 0) {
        const was = prev.open;
        $$(`[data-if="f${was}"]`).forEach((block) => {
          const p = block.firstElementChild as HTMLElement | null;
          if (!p) return;
          block.style.display = "contents";
          const hide = () => {
            if (!hooks.values()[`f${was}`]) block.style.display = "none";
          };
          if (p.offsetParent === null) hide();
          else fold(p, false, hide);
        });
      }
      if (open >= 0) {
        $$(`[data-if="f${open}"]`).forEach((block) => {
          const p = block.firstElementChild as HTMLElement | null;
          if (p && p.offsetParent !== null) fold(p, true);
        });
      }
    }
    prev.sel = sel;
    prev.open = open;
  }

  /* ── Changing view ── */

  function route(go: () => void) {
    const detail = kdl.querySelector<HTMLElement>("#detail");
    if (!detail) return go();
    const to = /^#demo-\w+$/.test(window.location.hash);
    const from = !detail.hidden;

    const run = () => {
      go();
      if (!active || detail.hidden) return;
      // Replay the demo page's entrance each time it opens.
      const inside = items.filter((el) => detail.contains(el));
      detail.classList.add("mo-reset");
      inside.forEach((el) => {
        const pending = doneTimers.get(el);
        if (pending !== undefined) window.clearTimeout(pending);
        doneTimers.delete(el);
        el.classList.remove("in", "done");
        el.style.removeProperty("--d");
        io?.unobserve(el);
      });
      void detail.offsetWidth;
      detail.classList.remove("mo-reset");
      inside.forEach((el) => io?.observe(el));
    };

    type Shift = { ready?: Promise<unknown>; finished?: Promise<unknown>; updateCallbackDone?: Promise<unknown> };
    const doc = document as Document & { startViewTransition?: (cb: () => void) => Shift | undefined };
    if (active && (to || from) && typeof doc.startViewTransition === "function") {
      // A phone can abort the transition (its address bar resizes the
      // viewport); the page has changed by then, so the abort is harmless.
      const shift = doc.startViewTransition(run);
      const ignore = () => {};
      shift?.ready?.catch(ignore);
      shift?.finished?.catch(ignore);
      shift?.updateCallbackDone?.catch(ignore);
    } else run();
  }

  function destroy() {
    cleanup.splice(0).forEach((fn) => fn());
    timers.forEach((id) => window.clearTimeout(id));
    timers.clear();
    frames.forEach((id) => cancelAnimationFrame(id));
    frames.clear();
    kdl.classList.remove("mo-live", "mo-scrolled");
  }

  return { active, text, after, route, destroy };
}
