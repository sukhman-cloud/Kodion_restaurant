"use client";

// Restaurant websites, shown inside this page. A website opens as a full,
// scrollable preview in a dialog here; nothing links out to another page.

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Plus, X } from "lucide-react";
import { packages } from "../data";
import { sites, type Site } from "../sites";
import { Browser, EASE, Rise, Words } from "./parts";
import { usePackage } from "./package";
import { goTo, lockScroll } from "./scroll";
import { SiteMock } from "./SiteMock";

function useMedia(query: string) {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/* ─────────────────────────────── dialog ─────────────────────────────── */

function SiteDialog({
  site,
  onClose,
  onStep,
  onStart,
}: {
  site: Site;
  onClose: () => void;
  onStep: (dir: 1 | -1) => void;
  onStart: () => void;
}) {
  const root = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  // A desktop layout squeezed into a small window is unreadable, so phones
  // only get the mobile website and tablets start on it.
  const phone = useMedia("(max-width: 699px)");
  const tablet = useMedia("(max-width: 999px)");
  const [picked, setDevice] = useState<"desktop" | "mobile" | null>(null);
  const device = phone ? "mobile" : (picked ?? (tablet ? "mobile" : "desktop"));
  const mobile = device === "mobile";
  const pkg = packages.find((p) => p.id === site.pkg);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    lockScroll(true);
    closeBtn.current?.focus();
    return () => {
      lockScroll(false);
      opener?.focus?.({ preventScroll: true });
    };
  }, []);

  // A new website, or a new size, starts from its top.
  useEffect(() => {
    // the preview scrolls on wide screens, the whole panel on narrow ones
    view.current?.scrollTo({ top: 0 });
    view.current?.parentElement?.scrollTo({ top: 0 });
  }, [site.id, mobile]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") onStep(1);
      else if (e.key === "ArrowLeft") onStep(-1);
      else if (e.key === "Tab") {
        // keep focus inside the dialog
        const items = [
          ...(root.current?.querySelectorAll<HTMLElement>("button, a[href]") ?? []),
        ].filter((el) => el.offsetParent !== null);
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, onStep]);

  return (
    <motion.div
      ref={root}
      className="rst-dialog"
      role="dialog"
      aria-modal="true"
      aria-label={`${site.name}, ${site.kind} website`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="rst-dialog__backdrop" onClick={onClose} />
      <motion.div
        className="rst-dialog__panel"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 24, opacity: 0 }}
        transition={{ duration: 0.55, ease: EASE }}
      >
        <div className="rst-dialog__bar">
          <div className="rst-dialog__name">
            <h3 className="rst-display rst-dialog__title">{site.name}</h3>
            <p className="rst-dialog__kind">
              {site.kind}
              {site.concept ? ", concept design" : ""}
            </p>
          </div>
          <div className="rst-seg" role="group" aria-label="Preview size">
            {(["desktop", "mobile"] as const).map((d) => (
              <button
                key={d}
                type="button"
                aria-pressed={device === d}
                onClick={() => setDevice(d)}
              >
                {d === "desktop" ? "Desktop" : "Mobile"}
              </button>
            ))}
          </div>
          <button
            ref={closeBtn}
            type="button"
            className="rst-dialog__close"
            onClick={onClose}
            aria-label="Close website preview"
          >
            <X size={20} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        <div className="rst-dialog__main" data-lenis-prevent>
          <div ref={view} className="rst-dialog__view">
            <Browser
              key={`${site.id}-${mobile}`}
              url={site.url}
              className={mobile ? "rst-browser--phone" : "rst-browser--desk"}
            >
              <SiteMock site={site} mobile={mobile} scale="full" />
            </Browser>
          </div>

          <aside className="rst-dialog__info">
            <p className="rst-dialog__brief">{site.brief}</p>
            <h4 className="rst-minor">Built into this website</h4>
            <ul className="rst-dialog__built">
              {site.built.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            {pkg && (
              <p className="rst-dialog__pkg">
                Starts from <b>{pkg.name}</b>
              </p>
            )}
          </aside>
        </div>

        <div className="rst-dialog__foot">
          <div className="rst-dialog__nav">
            <button type="button" onClick={() => onStep(-1)} aria-label="Previous website">
              <ArrowLeft size={18} strokeWidth={1.75} aria-hidden="true" />
              <span>Previous</span>
            </button>
            <button type="button" onClick={() => onStep(1)} aria-label="Next website">
              <span>Next</span>
              <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
          <a
            href="#contact"
            className="rst-btn rst-btn--solid rst-dialog__start"
            onClick={(e) => {
              e.preventDefault();
              onStart();
            }}
          >
            <span className="rst-btn__label">Start a website like this</span>
            <span className="rst-btn__icon" aria-hidden="true">
              <ArrowUpRight size={18} strokeWidth={1.75} />
            </span>
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ─────────────────────────────── section ─────────────────────────────── */

export function Portfolio() {
  const [openId, setOpenId] = useState<string | null>(null);
  const { setPkg } = usePackage();
  const open = sites.find((s) => s.id === openId) ?? null;

  const close = useCallback(() => setOpenId(null), []);
  const step = useCallback((dir: 1 | -1) => {
    setOpenId((id) => {
      const i = sites.findIndex((s) => s.id === id);
      if (i < 0) return id;
      return sites[(i + dir + sites.length) % sites.length].id;
    });
  }, []);

  // "Start a website like this": remember the package, close, go to the form.
  const start = useCallback(() => {
    if (open) setPkg(open.pkg);
    setOpenId(null);
    goTo("contact");
  }, [open, setPkg]);

  return (
    <section id="portfolio" className="rst-sec rst-folio">
      <div className="rst-wrap">
        <div className="rst-folio__head">
          <Words text="Restaurant websites we design" className="rst-display rst-h2" />
          <Rise delay={0.15}>
            <p className="rst-lede">
              Six restaurants, six different websites. Open one to scroll
              through the whole site, on desktop or mobile, right here on this
              page.
            </p>
            <p className="rst-folio__note">
              Shown as concept designs. Yours is designed around your own
              brand, menu and photos.
            </p>
          </Rise>
        </div>

        <ul className="rst-folio__grid">
          {sites.map((site, i) => (
            <motion.li
              key={site.id}
              className="rst-piece"
              initial="hidden"
              whileInView="shown"
              viewport={{ once: true, margin: "0px 0px -12% 0px" }}
            >
              <motion.div
                className="rst-shot"
                aria-hidden="true"
                variants={{
                  hidden: { clipPath: "inset(0% 0% 100% 0%)" },
                  shown: {
                    clipPath: "inset(0% 0% 0% 0%)",
                    transition: { duration: 1, ease: EASE, delay: (i % 2) * 0.12 },
                  },
                }}
              >
                <Browser url={site.url}>
                  <div className="rst-shot__pan">
                    <SiteMock site={site} scale="thumb" />
                  </div>
                </Browser>
              </motion.div>
              <div className="rst-piece__meta">
                <div>
                  <h3 className="rst-display rst-piece__title">{site.name}</h3>
                  <p className="rst-piece__kind">{site.kind}</p>
                </div>
                <button
                  type="button"
                  className="rst-piece__btn"
                  aria-haspopup="dialog"
                  onClick={() => setOpenId(site.id)}
                >
                  <span>
                    Open website<span className="sr-only">: {site.name}</span>
                  </span>
                  <span className="rst-piece__open" aria-hidden="true">
                    <Plus size={20} strokeWidth={1.75} />
                  </span>
                </button>
              </div>
            </motion.li>
          ))}
        </ul>

        <a href="#contact" className="rst-textlink">
          <span>Want one for your restaurant? Tell us about it</span>
          <ArrowDown size={20} strokeWidth={1.75} aria-hidden="true" />
        </a>
      </div>

      <AnimatePresence>
        {open && (
          <SiteDialog key="dialog" site={open} onClose={close} onStep={step} onStart={start} />
        )}
      </AnimatePresence>
    </section>
  );
}
