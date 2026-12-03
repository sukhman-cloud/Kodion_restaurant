/*
 * The phone layout's navigation, which the design file leaves out.
 *
 *   - a menu button in the phone header opens a sheet with the page's
 *     sections, the free-demo button and WhatsApp
 *   - the phone header stays at the top while scrolling
 *   - the bottom "Get mine" bar steps aside while a form is on screen (the
 *     first screen, the closing form) and while the menu is open
 *
 * The look is in kinetic.css ("Phones: navigation"). Sections are found by
 * their headings because the phone markup carries few ids; a link whose
 * section is not found is left out.
 */

type Link = { label: string; id: string; heading?: RegExp };

const LINKS: Link[] = [
  { label: "Demos", id: "samples" },
  { label: "How it works", id: "m-process", heading: /plan for your business/i },
  { label: "Why us", id: "m-why", heading: /why use a company/i },
  { label: "Levels & pricing", id: "m-pricing", heading: /three levels/i },
  { label: "FAQ", id: "m-faq", heading: /questions/i },
];

const ICON_MENU =
  '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 8h16M4 16h16"/></svg>';

export function createMobileNav(kdl: HTMLElement): { destroy(): void } | null {
  const view = kdl.querySelector<HTMLElement>("#landing .vm");
  const header = view?.querySelector<HTMLElement>(":scope > div > header");
  if (!view || !header || header.querySelector(".mn-toggle")) return null;

  const cleanup: (() => void)[] = [];

  /* ── Sections ── */

  const sections = Array.from(view.querySelectorAll<HTMLElement>("section"));
  const found = LINKS.filter((link) => {
    if (view.querySelector(`#${link.id}`)) return true;
    const section = sections.find((s) => link.heading?.test(s.querySelector("h2")?.textContent ?? ""));
    if (!section || section.id) return false;
    section.id = link.id;
    cleanup.push(() => section.removeAttribute("id"));
    return true;
  });

  /* ── Header: WhatsApp and the menu button side by side ── */

  const whatsapp = header.querySelector<HTMLAnchorElement>('a[href*="wa.me"]');
  const group = document.createElement("div");
  group.className = "mn-group";
  if (whatsapp) {
    // On the smallest phones the button shows only its icon (kinetic.css).
    if (!whatsapp.hasAttribute("aria-label")) {
      whatsapp.setAttribute("aria-label", "WhatsApp us");
      cleanup.push(() => whatsapp.removeAttribute("aria-label"));
    }
    group.append(whatsapp);
  }

  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "mn-toggle";
  toggle.setAttribute("aria-label", "Open menu");
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-controls", "mn-sheet");
  toggle.innerHTML = ICON_MENU;
  group.append(toggle);
  header.append(group);
  header.classList.add("mn-header");

  cleanup.push(() => {
    if (whatsapp) header.append(whatsapp);
    group.remove();
    header.classList.remove("mn-header");
  });

  /* ── The sheet ── */

  const sheet = document.createElement("div");
  sheet.id = "mn-sheet";
  sheet.className = "mn-sheet";
  sheet.setAttribute("role", "dialog");
  sheet.setAttribute("aria-modal", "true");
  sheet.setAttribute("aria-label", "Menu");
  sheet.hidden = true;

  // Top row: the name, and a close button whose two lines cross as it opens.
  const top = document.createElement("div");
  top.className = "mn-top";
  // The logo, in its version for dark backgrounds.
  const name = document.createElement("img");
  name.className = "mn-logo";
  name.src = "/images/restaurant/landing/logo-on-dark.png";
  name.alt = "Kodion Softwares Pvt. Ltd.";
  name.width = 747;
  name.height = 168;
  name.decoding = "async";
  const close = document.createElement("button");
  close.type = "button";
  close.className = "mn-close";
  close.setAttribute("aria-label", "Close menu");
  close.innerHTML = '<span aria-hidden="true"></span><span aria-hidden="true"></span>';
  top.append(name, close);

  // The sections, numbered, each with an arrow; the one in view is marked.
  const list = document.createElement("nav");
  list.className = "mn-links";
  list.setAttribute("aria-label", "Sections");
  const linkFor = new Map<Element, HTMLAnchorElement>();
  found.forEach((link, i) => {
    const a = document.createElement("a");
    a.href = `#${link.id}`;
    a.style.setProperty("--mi", String(i));
    a.innerHTML =
      `<span class="mn-num" aria-hidden="true">0${i + 1}</span>` +
      `<span class="mn-mask"><span class="mn-label"></span></span>` +
      '<svg class="mn-arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>';
    a.querySelector(".mn-label")!.textContent = link.label;
    list.append(a);
    const section = view.querySelector(`#${link.id}`);
    if (section) linkFor.set(section, a);
  });

  // The offer, in a card at the foot of the sheet.
  const actions = document.createElement("div");
  actions.className = "mn-actions";
  actions.style.setProperty("--mi", String(found.length));
  const pitch = document.createElement("p");
  pitch.className = "mn-pitch";
  pitch.innerHTML = "<strong>Free demo homepage</strong><span>Ready on your WhatsApp in 48 hours. No card, no contract.</span>";
  actions.append(pitch);
  const buttons = document.createElement("div");
  buttons.className = "mn-buttons";
  if (view.querySelector("#get-sample")) {
    const cta = document.createElement("a");
    cta.href = "#get-sample";
    cta.className = "mn-cta";
    cta.textContent = "Get my free demo";
    buttons.append(cta);
  }
  if (whatsapp) {
    const wa = document.createElement("a");
    wa.href = whatsapp.href;
    wa.target = "_blank";
    wa.rel = "noopener noreferrer";
    wa.className = "mn-wa";
    wa.setAttribute("aria-label", "Message us on WhatsApp");
    wa.textContent = "WhatsApp";
    buttons.append(wa);
  }
  actions.append(buttons);

  sheet.append(top, list, actions);
  view.append(sheet);
  cleanup.push(() => sheet.remove());

  // Mark the section under the middle of the screen, when the sheet opens.
  function markCurrent() {
    const line = window.innerHeight * 0.4;
    linkFor.forEach((a, section) => {
      const r = section.getBoundingClientRect();
      if (r.top <= line && r.bottom > line) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
  }

  /* ── Open and close ── */

  let lastFocus: HTMLElement | null = null;

  function open() {
    lastFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    markCurrent();
    // The sheet opens out of the menu button.
    const r = toggle.getBoundingClientRect();
    sheet.style.setProperty("--ox", `${Math.round(r.left + r.width / 2)}px`);
    sheet.style.setProperty("--oy", `${Math.round(r.top + r.height / 2)}px`);
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const reach = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    sheet.style.setProperty("--or", `${Math.ceil(reach) + 8}px`);
    sheet.hidden = false;
    void sheet.offsetWidth;
    kdl.classList.add("mn-open");
    toggle.setAttribute("aria-expanded", "true");
    document.documentElement.classList.add("mn-lock");
    // No focus ring for a tap; keyboard users still land on the button.
    close.focus({ preventScroll: true, focusVisible: false } as FocusOptions);
  }

  function shut(restoreFocus = true) {
    if (sheet.hidden) return;
    kdl.classList.remove("mn-open");
    toggle.setAttribute("aria-expanded", "false");
    document.documentElement.classList.remove("mn-lock");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(() => {
      if (!kdl.classList.contains("mn-open")) sheet.hidden = true;
    }, still ? 0 : 520);
    if (restoreFocus) lastFocus?.focus();
  }

  const onToggle = () => (sheet.hidden ? open() : shut());
  const onClose = () => shut();
  const onSheetClick = (event: MouseEvent) => {
    const a = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a") : null;
    if (!a) return;
    const href = a.getAttribute("href") ?? "";
    if (!href.startsWith("#")) {
      shut(false);
      return;
    }
    event.preventDefault();
    shut(false);
    const target = view.querySelector<HTMLElement>(href);
    if (!target) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Wait for the page to be scrollable again, then go there.
    requestAnimationFrame(() => {
      target.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" });
      history.replaceState(history.state, "", href);
    });
  };
  const onKey = (event: KeyboardEvent) => {
    if (sheet.hidden) return;
    if (event.key === "Escape") {
      shut();
      return;
    }
    if (event.key !== "Tab") return;
    // Keep focus inside the open sheet.
    const items = Array.from(sheet.querySelectorAll<HTMLElement>("a, button"));
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };
  // Growing to a wide screen with the menu open closes it.
  const wide = window.matchMedia("(min-width: 900px)");
  const onWide = () => {
    if (wide.matches) shut(false);
  };

  toggle.addEventListener("click", onToggle);
  close.addEventListener("click", onClose);
  sheet.addEventListener("click", onSheetClick);
  document.addEventListener("keydown", onKey);
  wide.addEventListener("change", onWide);
  cleanup.push(() => {
    toggle.removeEventListener("click", onToggle);
    close.removeEventListener("click", onClose);
    sheet.removeEventListener("click", onSheetClick);
    document.removeEventListener("keydown", onKey);
    wide.removeEventListener("change", onWide);
    kdl.classList.remove("mn-open");
    document.documentElement.classList.remove("mn-lock");
  });

  /* ── Header line once scrolled ── */

  const onScroll = () => kdl.classList.toggle("mn-scrolled", window.scrollY > 4);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  cleanup.push(() => {
    window.removeEventListener("scroll", onScroll);
    kdl.classList.remove("mn-scrolled");
  });

  /* ── The bottom bar steps aside while a form is on screen ── */

  if ("IntersectionObserver" in window) {
    const forms = Array.from(view.querySelectorAll<HTMLElement>("form"));
    const showing = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? showing.add(e.target) : showing.delete(e.target)));
        kdl.classList.toggle("mn-bar-off", showing.size > 0);
      },
      { threshold: 0.15 },
    );
    forms.forEach((f) => io.observe(f));
    cleanup.push(() => {
      io.disconnect();
      kdl.classList.remove("mn-bar-off");
    });
  }

  return {
    destroy() {
      cleanup.splice(0).reverse().forEach((fn) => fn());
    },
  };
}
