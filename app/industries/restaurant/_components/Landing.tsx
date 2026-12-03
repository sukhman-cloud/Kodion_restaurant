"use client";

import { useEffect, useRef } from "react";
import { PRIMARY_EMAIL, PRIMARY_PHONE } from "@/app/data/businessInfo";
import { DEMOS, DEMO_IMAGES, DEMO_KEYS, type DemoKey } from "../demos";
import { createDemoSheet } from "./demo-sheet";
import { createKinetic } from "./kinetic";
import { createCalcStory } from "./calc-story";
import { createDetailMotion } from "./detail-motion";
import { createPhoneMotion } from "./phone-motion";
import { createPricingTabs } from "./pricing-tabs";
import { createSwipeFx } from "./swipe-fx";
import { createDeskCards } from "./desk-cards";
import { createDeskFooter } from "./desk-footer";
import { createDeskHero } from "./desk-hero";
import { createDeskSections } from "./desk-sections";
import { createMobileNav } from "./mobile-nav";
import { createMotion } from "./motion";

/*
 * The page's markup arrives as ready HTML (markup.ts). This component puts it
 * on the page and runs everything that reacts to the visitor: the demo
 * picker, the hero slider, the calculator, the business-type chips, the FAQ,
 * the detail view of a demo and the forms.
 *
 * The markup talks to this script through four attributes:
 *   data-if="key"  the block is shown while `key` is true
 *   data-t="key"   the element's text is the value of `key`
 *   data-on="key"  a click runs the action `key`
 *   data-r="role"  the image shows that screenshot of the chosen demo
 * Colours of selected things are CSS variables on the page root (--tb0 ...).
 *
 * How things move is in motion.ts and landing.css (the design's own motion)
 * and in kinetic.ts and kinetic.css (scroll, reveals and pointer effects).
 */

const WHATSAPP = `https://wa.me/${PRIMARY_PHONE.replace(/\D/g, "")}`;

const FAQ_COUNT = 8;
const SLIDE_COUNT = 3;
const SLIDE_EVERY_MS = 5000;
/** Which of the three levels suits each of the five business types. */
const LEVEL_FOR_BUSINESS = [0, 1, 1, 2, 2];
/** Starting price of level 2, used by the calculator's payback line. */
const LEVEL_TWO_PRICE = 498;

type Value = boolean | string | (() => void);

type Props = {
  className: string;
  landing: string;
  detail: string;
};

export default function Landing({ className, landing, detail }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = rootRef.current;
    if (!host) return;
    let stop = mount(host);
    // React can write the page's markup again (a hot reload in development
    // does), which drops everything added to it after the first render.
    // When the page's own blocks are replaced, set the page up again.
    const watch = new MutationObserver((records) => {
      const replaced = records.some((r) => Array.from(r.removedNodes).some((n) => n instanceof HTMLElement && n.classList.contains("vm")));
      if (!replaced) return;
      stop?.();
      stop = mount(host);
    });
    host.querySelectorAll("#landing, #detail").forEach((main) => watch.observe(main, { childList: true }));
    return () => {
      watch.disconnect();
      stop?.();
    };
  }, []);

  function mount(root: HTMLDivElement): (() => void) | undefined {
    const landingView = root?.querySelector<HTMLElement>("#landing");
    const detailView = root?.querySelector<HTMLElement>("#detail");
    if (!root || !landingView || !detailView) return;

    const motion = createMotion(root, {
      values: () => values,
      next: () => set({ slide: (state.slide + 1) % SLIDE_COUNT }),
    });

    /* ── State and what it means for the page ── */

    const state = { sel: 0, open: 0, slide: 0, biz: 1, o: 20, a: 18, c: 25 };
    let values: Record<string, Value> = {};

    const set = (patch: Partial<typeof state>) => {
      Object.assign(state, patch);
      render();
    };

    function compute() {
      const v: Record<string, Value> = {};

      // Demo picker
      DEMO_KEYS.forEach((_, i) => {
        const on = state.sel === i;
        v[`s${i}`] = on;
        v[`p${i}`] = () => set({ sel: i });
        v[`tb${i}`] = on ? "#F97316" : "#E5E7EB";
        v[`rb${i}`] = on ? "#111827" : "#FFFFFF";
        v[`rf${i}`] = on ? "#FFFFFF" : "#111827";
        v[`rs${i}`] = on ? "#D1D5DB" : "#4B5563";
      });

      // FAQ (one open at a time; clicking the open one closes it)
      for (let i = 0; i < FAQ_COUNT; i++) {
        v[`f${i}`] = state.open === i;
        v[`t${i}`] = () => set({ open: state.open === i ? -1 : i });
      }

      // Hero slider
      for (let i = 0; i < SLIDE_COUNT; i++) {
        v[`h${i}`] = state.slide === i;
        v[`g${i}`] = () => set({ slide: i });
        v[`d${i}`] = state.slide === i ? "#111827" : "#E7B98A";
      }
      v.next = () => set({ slide: (state.slide + 1) % SLIDE_COUNT });
      v.prev = () => set({ slide: (state.slide + SLIDE_COUNT - 1) % SLIDE_COUNT });

      // Business type, and the level it recommends
      const recommended = LEVEL_FOR_BUSINESS[state.biz];
      LEVEL_FOR_BUSINESS.forEach((_, i) => {
        const on = state.biz === i;
        v[`bz${i}`] = on;
        v[`b${i}`] = () => set({ biz: i });
        v[`bb${i}`] = on ? "#111827" : "#FFFFFF";
        v[`bf${i}`] = on ? "#FFFFFF" : "#111827";
      });
      for (let j = 0; j < 3; j++) {
        v[`lr${j}`] = recommended === j;
        v[`lb${j}`] = recommended === j ? "#F97316" : "#E5E7EB";
      }

      // Delivery-app calculator: a month of commission, and the share of it
      // a restaurant keeps when 30% of those orders come direct.
      const fee = Math.round(((state.o * state.a * state.c) / 100) * 30);
      const keep = Math.round(fee * 0.3);
      const weeks = Math.max(1, Math.ceil(LEVEL_TWO_PRICE / (keep / 4.33)));
      const money = (n: number) => `$${n.toLocaleString("en-US")}`;
      v.cOrders = String(state.o);
      v.cAvg = `$${state.a}`;
      v.cComm = `${state.c}%`;
      v.cFee = money(fee);
      v.cKeep = money(keep);
      v.cWeeks = `${weeks} ${weeks === 1 ? "week" : "weeks"}`;
      v.oDec = () => set({ o: Math.max(5, state.o - 5) });
      v.oInc = () => set({ o: Math.min(200, state.o + 5) });
      v.aDec = () => set({ a: Math.max(6, state.a - 2) });
      v.aInc = () => set({ a: Math.min(80, state.a + 2) });
      v.mDec = () => set({ c: Math.max(10, state.c - 5) });
      v.mInc = () => set({ c: Math.min(35, state.c + 5) });

      return v;
    }

    function render() {
      if (!root) return;
      values = compute();

      root.querySelectorAll<HTMLElement>("[data-if]").forEach((el) => {
        el.style.display = values[el.dataset.if ?? ""] ? "contents" : "none";
      });

      for (const [key, value] of Object.entries(values)) {
        if (typeof value === "string" && value.startsWith("#")) {
          root.style.setProperty(`--${key}`, value);
        }
      }

      root.querySelectorAll<HTMLElement>("[data-t]").forEach((el) => {
        const value = values[el.dataset.t ?? ""];
        if (typeof value === "string") motion.text(el, value);
      });

      // Tell assistive technology what is selected or open.
      root.querySelectorAll<HTMLElement>("[data-on]").forEach((el) => {
        const match = /^([ptbg])(\d)$/.exec(el.dataset.on ?? "");
        if (!match) return;
        const i = Number(match[2]);
        if (match[1] === "p") el.setAttribute("aria-pressed", String(state.sel === i));
        if (match[1] === "b") el.setAttribute("aria-pressed", String(state.biz === i));
        if (match[1] === "t") el.setAttribute("aria-expanded", String(state.open === i));
        if (match[1] === "g") {
          if (state.slide === i) el.setAttribute("aria-current", "true");
          else el.removeAttribute("aria-current");
        }
      });

      motion.after(values);
    }

    /* ── Images ── */

    // Images load as they come into view. Ones the visitor is about to see
    // (the next slides, the demo under the pointer) are fetched ahead, so a
    // switch never shows an empty frame.
    const warm = (scope: string) => {
      root.querySelectorAll<HTMLImageElement>(`${scope} img[loading="lazy"]`).forEach((img) => {
        img.loading = "eager";
      });
    };

    const onNear = (event: Event) => {
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-on]") : null;
      const match = /^p(\d)$/.exec(target?.dataset.on ?? "");
      if (match) warm(`[data-if="s${match[1]}"]`);
    };

    /* ── The detail view of one demo ── */

    const baseTitle = document.title;

    function renderDetail(key: DemoKey) {
      if (!root || !detailView) return;
      const demo = DEMOS[key];
      const text: Record<string, string> = {
        dName: demo.name,
        dCat: demo.cat,
        dLine: demo.line,
        dUrl: demo.url,
        dThird: demo.third,
        dThirdDesc: demo.thirdDesc,
        dTapT: demo.tapT,
        dTapD: demo.tapD,
      };
      demo.feats.forEach(([title, description], i) => {
        text[`dF${i}t`] = title;
        text[`dF${i}d`] = description;
      });
      detailView.querySelectorAll<HTMLElement>("[data-t]").forEach((el) => {
        const value = text[el.dataset.t ?? ""];
        if (value !== undefined) el.textContent = value;
      });

      root.style.setProperty("--dTint", demo.tint);
      root.style.setProperty("--dDark", demo.dark);
      root.style.setProperty("--dPop", demo.pop);

      const shots: Record<string, string> = {
        desktop: `${key}-desktop`,
        home: `${key}-m-home`,
        menu: `${key}-m-menu`,
        form: `${key}-m-form`,
      };
      detailView.querySelectorAll<HTMLImageElement>("img[data-r]").forEach((img) => {
        const name = shots[img.dataset.r ?? ""];
        if (!name) return;
        const src = `${DEMO_IMAGES}${name}.jpg`;
        img.loading = "eager";
        if (img.getAttribute("src") !== src) img.src = src;
      });

      document.title = `${demo.name} demo website — Kodion Softwares`;
    }

    // The address decides the view: #demo-<key> shows that demo in detail,
    // anything else shows the landing page.
    function route() {
      if (!root || !landingView || !detailView) return;
      const match = /^#demo-(\w+)$/.exec(window.location.hash);
      const key = DEMO_KEYS.find((k) => k === match?.[1]);

      if (key) {
        landingView.hidden = true;
        detailView.hidden = false;
        state.sel = DEMO_KEYS.indexOf(key);
        render();
        renderDetail(key);
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        return;
      }

      const wasOpen = !detailView.hidden;
      detailView.hidden = true;
      landingView.hidden = false;
      document.title = baseTitle;
      if (!wasOpen) return;

      // Coming back from a demo: go to the section the link named.
      let target: Element | null = null;
      try {
        target = window.location.hash.length > 1 ? root.querySelector(window.location.hash) : null;
      } catch {
        target = null;
      }
      if (target instanceof HTMLElement && target.offsetParent !== null) target.scrollIntoView();
      else window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }

    /* ── Forms ── */

    function say(form: HTMLFormElement, text: string, problem = false) {
      let note = form.nextElementSibling;
      if (!(note instanceof HTMLElement) || !note.classList.contains("pv-note")) {
        note = document.createElement("p");
        note.className = "pv-note";
        form.after(note);
      }
      note.setAttribute("role", problem ? "alert" : "status");
      note.textContent = text;
    }

    async function send(form: HTMLFormElement) {
      if (form.dataset.busy) return;
      const nameInput = form.querySelector<HTMLInputElement>('input[type="text"]');
      const phoneInput = form.querySelector<HTMLInputElement>('input[type="tel"]');
      const restaurant = nameInput?.value.trim() ?? "";

      if (!restaurant) {
        say(form, "Enter your restaurant's name.", true);
        nameInput?.focus();
        return;
      }

      // The phone forms ask for the name only, so the request continues in
      // WhatsApp, where we get a number to reply to.
      if (!phoneInput) {
        const message = `Hi Kodion, please make a free demo homepage for ${restaurant}.`;
        const url = `${WHATSAPP}?text=${encodeURIComponent(message)}`;
        const opened = window.open(url, "_blank");
        if (opened) opened.opener = null;
        else window.location.href = url;
        say(form, "WhatsApp is opening with your request. Send the message there and we'll reply with your demo.");
        return;
      }

      const phone = phoneInput.value.trim();
      if (!/^\+?[\d\s\-()]+$/.test(phone) || phone.replace(/\D/g, "").length < 7) {
        say(form, "Enter your WhatsApp number, with the country code.", true);
        phoneInput.focus();
        return;
      }

      const button = form.querySelector<HTMLButtonElement>("button");
      const label = button?.textContent ?? "";
      form.dataset.busy = "true";
      if (button) {
        button.disabled = true;
        button.textContent = "Sending…";
      }

      try {
        // The site's contact endpoint needs an email address and this form
        // does not ask for one, so the request is filed under our own address.
        const response = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: restaurant,
            company: restaurant,
            phone,
            email: PRIMARY_EMAIL,
            subject: "Free restaurant demo homepage",
            message: [
              "Free demo homepage requested on the restaurant landing page.",
              `Restaurant: ${restaurant}`,
              `WhatsApp: ${phone}`,
              "No email address was collected. Reply on WhatsApp.",
            ].join("\n"),
          }),
        });
        const data = await response.json().catch(() => null);
        if (!response.ok || !data?.success) throw new Error("not sent");
        form.reset();
        say(form, "Request sent. Your demo homepage will reach you on WhatsApp within 48 hours.");
      } catch {
        say(form, "Your request was not sent. Try again, or message us on WhatsApp.", true);
      } finally {
        delete form.dataset.busy;
        if (button) {
          button.disabled = false;
          button.textContent = label;
        }
      }
    }

    /* ── Events ── */

    const onClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      if (!target) return;

      if (target.closest("[data-demo]")) {
        event.preventDefault();
        window.location.hash = `#demo-${DEMO_KEYS[state.sel]}`;
        return;
      }

      // "View demo" on a phone demo card goes straight to that demo's page.
      const go = target.closest(".ds-go")?.closest<HTMLElement>('[data-on^="p"]');
      if (go) {
        const i = Number((go.dataset.on ?? "").slice(1));
        if (DEMO_KEYS[i]) {
          set({ sel: i });
          // Back from the demo returns to the demos, not the top of the page.
          if (go.closest(".vm")?.querySelector("#samples")) history.replaceState(history.state, "", "#samples");
          window.location.hash = `#demo-${DEMO_KEYS[i]}`;
          return;
        }
      }

      const control = target.closest<HTMLElement>("[data-on]");
      const action = control ? values[control.dataset.on ?? ""] : undefined;
      if (typeof action === "function") {
        action();
        if (control) showChosenDemo(control);
        return;
      }

      const form = target.closest("form button")?.closest("form");
      if (form) void send(form);
    };

    // On a phone the demo cards sit under the preview they change, so a tap
    // opens the demo in a sheet of its own (demo-sheet.ts); failing that, the
    // preview is brought into view, unless it already is.
    function showChosenDemo(control: HTMLElement) {
      const match = /^p(\d)$/.exec(control.dataset.on ?? "");
      const phone = control.closest(".vm");
      if (!match || !phone) return;
      if (demoSheet) {
        demoSheet.open(Number(match[1]), control);
        return;
      }
      const block = phone.querySelector<HTMLElement>(`[data-if="s${match[1]}"]`);
      const preview = block?.firstElementChild;
      if (!(preview instanceof HTMLElement)) return;
      const rect = preview.getBoundingClientRect();
      const headerHeight = phone.querySelector("header")?.getBoundingClientRect().height ?? 0;
      if (rect.top >= headerHeight && rect.top < window.innerHeight * 0.35) return;
      preview.scrollIntoView({ behavior: lessMotion.matches ? "auto" : "smooth", block: "start" });
    }

    // Pressing Enter in a field does the same as the button. The forms never
    // submit the browser's way, which would reload the page.
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Enter" || !(event.target instanceof HTMLInputElement)) return;
      const form = event.target.closest("form");
      if (!form) return;
      event.preventDefault();
      void send(form);
    };
    const onSubmit = (event: Event) => {
      event.preventDefault();
    };

    // With motion on, the slider's clock (the filling dot) moves it on; see
    // motion.ts. Otherwise this timer does, unless the pointer is on it, it is
    // not on screen, or the visitor has asked for less motion.
    const slider = root.querySelector<HTMLElement>("#hero-slider");
    const lessMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let hovering = false;
    const onEnter = () => {
      hovering = true;
    };
    const onLeave = () => {
      hovering = false;
    };
    const timer = window.setInterval(() => {
      if (motion.active || hovering || landingView.hidden || document.hidden || lessMotion.matches) return;
      if (!slider || slider.offsetParent === null) return;
      set({ slide: (state.slide + 1) % SLIDE_COUNT });
    }, SLIDE_EVERY_MS);

    slider?.addEventListener("mouseenter", onEnter);
    slider?.addEventListener("mouseleave", onLeave);
    root.addEventListener("click", onClick);
    root.addEventListener("keydown", onKeyDown);
    root.addEventListener("submit", onSubmit);
    root.addEventListener("pointerover", onNear);
    root.addEventListener("focusin", onNear);
    const onHash = () => motion.route(route);
    window.addEventListener("hashchange", onHash);

    render();
    route();
    const kinetic = motion.active ? createKinetic(root) : null;
    const calcStory = createCalcStory(root);
    const phoneMotion = motion.active ? createPhoneMotion(root) : null;
    const detailMotion = motion.active ? createDetailMotion(root) : null;
    const mobileNav = createMobileNav(root);
    const pricingTabs = createPricingTabs(root);
    const demoSheet = createDemoSheet(root, {
      select: (i) => set({ sel: i }),
      names: DEMO_KEYS.map((key) => DEMOS[key].name),
      lines: DEMO_KEYS.map((key) => DEMOS[key].line),
      ratings: DEMO_KEYS.map((key) => (DEMOS[key] as { rating?: { score: number; source: string } }).rating),
    });
    const swipeFx = createSwipeFx(root);
    const deskCards = createDeskCards(root);
    const deskFooter = createDeskFooter(root);
    const deskHero = createDeskHero(root);
    const deskSections = createDeskSections(root);
    if (slider && slider.offsetParent !== null) warm("#hero-slider");

    return () => {
      window.clearInterval(timer);
      slider?.removeEventListener("mouseenter", onEnter);
      slider?.removeEventListener("mouseleave", onLeave);
      root.removeEventListener("click", onClick);
      root.removeEventListener("keydown", onKeyDown);
      root.removeEventListener("submit", onSubmit);
      root.removeEventListener("pointerover", onNear);
      root.removeEventListener("focusin", onNear);
      window.removeEventListener("hashchange", onHash);
      deskSections?.destroy();
      deskHero?.destroy();
      deskFooter?.destroy();
      deskCards?.destroy();
      swipeFx?.destroy();
      demoSheet?.destroy();
      pricingTabs?.destroy();
      mobileNav?.destroy();
      detailMotion?.destroy();
      phoneMotion?.destroy();
      calcStory?.destroy();
      kinetic?.destroy();
      motion.destroy();
      document.title = baseTitle;
    };
  }

  return (
    <div ref={rootRef} id="home" className={className}>
      <main id="landing" dangerouslySetInnerHTML={{ __html: landing }} />
      <main id="detail" hidden dangerouslySetInnerHTML={{ __html: detail }} />
    </div>
  );
}
