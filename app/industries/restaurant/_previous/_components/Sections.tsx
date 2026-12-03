"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowDown, Check, Mail, Minus, Pencil, Phone as PhoneIcon } from "lucide-react";
import { PRIMARY_EMAIL, PRIMARY_PHONE } from "@/app/data/businessInfo";
import {
  contact,
  edge,
  extras,
  faqItems,
  hero,
  included,
  intro,
  packages,
  pages,
  process,
  steps,
  suite,
} from "../data";
import { sites } from "../sites";
import { Browser, Btn, EASE, Photo, Rise, Words } from "./parts";
import { EnquiryForm } from "./EnquiryForm";
import { usePackage } from "./package";
import { Phone, STEP_URLS, StepScreen } from "./Screens";
import { SiteMock } from "./SiteMock";

const DESKTOP = "(min-width: 1024px)";

/* ─────────────────────────────── 1. Hero ─────────────────────────────── */

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  // Scrolling the page scrolls the website inside the browser window.
  const pan = useTransform(scrollYProgress, [0, 1], ["0%", "-26%"]);
  const lift = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);

  return (
    <section ref={ref} className="rst-hero">
      <div className="rst-wrap rst-hero__grid">
        <div className="rst-hero__copy">
          <Words
            as="h1"
            text={hero.title}
            className="rst-display rst-hero__title"
            immediate
            delay={0.1}
          />
          <Rise immediate delay={0.5} className="rst-hero__sub">
            <p>{hero.description}</p>
            <div className="rst-actions">
              <Btn href="#portfolio">See the websites</Btn>
              <Btn href="#packages" variant="ghost">
                Pick your website
              </Btn>
            </div>
            <dl className="rst-hero__facts">
              {hero.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd className="rst-display">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Rise>
        </div>

        {/* What we make, shown straight away: a website on desktop and phone. */}
        <div className="rst-hero__devices" aria-hidden="true">
          <div className="rst-hero__desk rst-rise-intro" style={{ animationDelay: "0.3s" }}>
            <Browser url={sites[0].url}>
              <motion.div style={{ y: pan }}>
                <SiteMock site={sites[0]} scale="full" eager />
              </motion.div>
            </Browser>
          </div>
          <motion.div className="rst-hero__phone" style={{ y: lift }}>
            <div className="rst-rise-intro" style={{ animationDelay: "0.48s" }}>
              <Phone url={sites[2].url}>
                <SiteMock site={sites[2]} mobile />
              </Phone>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────── 2. Intro ─────────────────────────────── */

function LitWord({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span style={{ opacity }} aria-hidden="true">
      {word}{" "}
    </motion.span>
  );
}

export function Intro() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.5"],
  });
  const words = intro.lead.split(" ");

  return (
    <section className="rst-sec rst-intro">
      <div className="rst-wrap">
        <p ref={ref} className="rst-display rst-intro__lead">
          <span className="sr-only">{intro.lead}</span>
          {words.map((word, i) => (
            <LitWord
              key={i}
              word={word}
              progress={scrollYProgress}
              range={[i / words.length, (i + 1) / words.length]}
            />
          ))}
        </p>

        <div className="rst-intro__grid">
          <Rise>
            <p className="rst-lede">{intro.body}</p>
          </Rise>
          <Rise delay={0.1}>
            <h2 className="rst-minor">Who we build for</h2>
            <ul className="rst-aud">
              {intro.audiences.map((a) => (
                <li key={a.who}>
                  <span className="rst-aud__who">{a.who}</span>
                  <span className="rst-aud__need">{a.need}</span>
                </li>
              ))}
            </ul>
          </Rise>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────── 3. A guest's visit (pinned) ───────────────────── */

export function Journey() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const [active, setActive] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const i = Math.max(0, Math.min(steps.length - 1, Math.floor(v * steps.length)));
    setActive((prev) => (prev === i ? prev : i));
  });

  return (
    <section ref={ref} className="rst-journey">
      <div className="rst-journey__pin">
        <div className="rst-wrap rst-journey__grid">
          <div className="rst-journey__copy">
            <Words
              text="From search to seated"
              className="rst-display rst-h2 rst-journey__title"
            />
            <ol className="rst-steps">
              {steps.map((step, i) => (
                <li
                  key={step.title}
                  className={`rst-step${i === active ? " is-active" : ""}`}
                >
                  <span className="rst-step__num" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="rst-step__body">
                    <h3 className="rst-step__title">{step.title}</h3>
                    <div className="rst-step__more">
                      <p>{step.desc}</p>
                    </div>
                    {/* Shown only where the section is not pinned. */}
                    <div className="rst-step__screen">
                      <Phone url={STEP_URLS[i]}>
                        <StepScreen index={i} />
                      </Phone>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Shown only where the section is pinned. */}
          <div className="rst-journey__stage">
            <Phone url={STEP_URLS[active]}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active}
                  className="rst-phone__swap"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.3, ease: EASE }}
                >
                  <StepScreen index={active} />
                </motion.div>
              </AnimatePresence>
            </Phone>
          </div>
        </div>
        <motion.div
          className="rst-journey__progress"
          style={{ scaleX: scrollYProgress }}
          aria-hidden="true"
        />
      </div>
    </section>
  );
}

/* ──────────────────── 4. What goes into the website ──────────────────── */

export function Suite() {
  const [active, setActive] = useState(0);
  const layers = useRef<(HTMLDivElement | null)[]>([]);
  const z = useRef(1);

  // Wipe the newly active photo in over whatever is showing.
  useEffect(() => {
    const el = layers.current[active];
    if (!el) return;
    z.current += 1;
    el.style.zIndex = String(z.current);
    animate(
      el,
      { clipPath: ["inset(100% 0% 0% 0%)", "inset(0% 0% 0% 0%)"] },
      { duration: 0.85, ease: EASE },
    );
    const img = el.querySelector("img");
    if (img) animate(img, { scale: [1.16, 1] }, { duration: 1.2, ease: EASE });
  }, [active]);

  const activateOnDesktop = (i: number) => {
    if (window.matchMedia(DESKTOP).matches) setActive(i);
  };

  return (
    <section className="rst-sec rst-suite">
      <div className="rst-wrap">
        <Words
          text="What a restaurant website can do for you"
          className="rst-display rst-h2 rst-suite__title"
        />

        <div className="rst-suite__grid">
          <div className="rst-suite__sticky" aria-hidden="true">
            <div className="rst-suite__fig">
              <div className="rst-suite__frame">
                {suite.map((item, i) => (
                  <div
                    key={item.title}
                    ref={(el) => {
                      layers.current[i] = el;
                    }}
                    className="rst-suite__layer"
                  >
                    <Photo
                      file={item.img}
                      alt=""
                      sizes="(min-width: 1024px) 36vw, 1px"
                      className="rst-photo--fill"
                    />
                  </div>
                ))}
              </div>
              <p className="rst-suite__count">
                <span>{String(active + 1).padStart(2, "0")}</span> of{" "}
                {String(suite.length).padStart(2, "0")}
              </p>
            </div>
          </div>

          <ul className="rst-suite__list">
            {suite.map((item, i) => (
              <motion.li
                key={item.title}
                className={`rst-suite__item${i === active ? " is-open" : ""}`}
                onMouseEnter={() => activateOnDesktop(i)}
                onViewportEnter={() => activateOnDesktop(i)}
                viewport={{ margin: "-48% 0px -48% 0px" }}
              >
                <h3>
                  <button
                    type="button"
                    className="rst-suite__btn"
                    aria-expanded={i === active}
                    aria-controls={`rst-suite-${i}`}
                    onClick={() => setActive(i)}
                    onFocus={() => activateOnDesktop(i)}
                  >
                    <span className="rst-display rst-suite__name">{item.title}</span>
                    <span className="rst-sign" aria-hidden="true" />
                  </button>
                </h3>
                <div id={`rst-suite-${i}`} className="rst-suite__panel">
                  <div>
                    <p>{item.desc}</p>
                    <Photo
                      file={item.img}
                      alt={item.alt}
                      sizes="(min-width: 1024px) 1px, 92vw"
                      className="rst-photo--tall rst-suite__inline"
                    />
                  </div>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────── 5. Full-bleed photo + page types ───────────────────── */

export function Rush() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <>
      <section ref={ref} className="rst-rush">
        <motion.div className="rst-rush__media" style={{ y }}>
          <Photo
            file="rush-kitchen-fire.webp"
            alt="A chef working a flaming pan on the line in a busy restaurant kitchen"
            sizes="(max-aspect-ratio: 16/9) 205vh, 125vw"
            className="rst-photo--fill"
          />
        </motion.div>
        <div className="rst-rush__shade" />
        <div className="rst-wrap rst-rush__copy">
          <Words
            text="Hungry people do not wait for a slow website."
            className="rst-display rst-rush__title"
          />
          <Rise delay={0.2}>
            <p>
              Most guests arrive on a phone, a few minutes before they decide
              where to eat. We build for that moment: fast pages, a clear menu
              and one obvious button.
            </p>
          </Rise>
        </div>
      </section>

      <div className="rst-band">
        <div className="rst-wrap">
          <p className="rst-band__label">Pages we build for restaurants</p>
        </div>
        <span className="sr-only">{pages.join(", ")}</span>
        <div className="rst-marquee" aria-hidden="true">
          <div className="rst-marquee__track">
            {[0, 1].map((copy) => (
              <div className="rst-marquee__group" key={copy}>
                {pages.map((name) => (
                  <span key={name} className="rst-display rst-marquee__item">
                    {name}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

/* ───────────────────────── 6. How we build it ───────────────────────── */

export function Process() {
  return (
    <section id="process" className="rst-sec rst-proc">
      <div className="rst-wrap">
        <div className="rst-proc__head">
          <Words text="How we build your website" className="rst-display rst-h2" />
          <Rise delay={0.15}>
            <p className="rst-lede">
              Five steps and one team. You see the work at every stage, and
              nothing goes live until you have approved it.
            </p>
          </Rise>
        </div>

        <ol className="rst-proc__list">
          {process.map((p, i) => (
            <motion.li
              key={p.title}
              className="rst-proc__step"
              style={{ ["--i" as string]: i }}
              initial="hidden"
              whileInView="shown"
              viewport={{ once: true, margin: "0px 0px -12% 0px" }}
            >
              <motion.span
                className="rst-proc__rule"
                aria-hidden="true"
                variants={{
                  hidden: { scaleX: 0 },
                  shown: {
                    scaleX: 1,
                    transition: { duration: 0.9, ease: EASE, delay: i * 0.1 },
                  },
                }}
              />
              <motion.div
                className="rst-proc__body"
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  shown: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.7, ease: EASE, delay: 0.1 + i * 0.1 },
                  },
                }}
              >
                <span className="rst-proc__num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="rst-display rst-proc__title">{p.title}</h3>
                <p className="rst-proc__desc">{p.desc}</p>
                <p className="rst-proc__get">
                  <Check size={18} strokeWidth={2} aria-hidden="true" />
                  <span>
                    <span className="rst-proc__getl">You get </span>
                    {p.get}
                  </span>
                </p>
              </motion.div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ─────────────────── 7. What every website includes ─────────────────── */

// Set like a page from a menu, where every price reads "Included".
export function Includes() {
  return (
    <section id="included" className="rst-sec rst-inc">
      <div className="rst-wrap">
        <div className="rst-inc__head">
          <Words text="What every website includes" className="rst-display rst-h2" />
          <Rise delay={0.15}>
            <p className="rst-lede">
              Built in, every time. Whichever website you pick, all eight are
              part of the price.
            </p>
          </Rise>
        </div>

        <ul className="rst-inc__list">
          {included.map((item, i) => (
            <motion.li
              key={item.title}
              className="rst-inc__item"
              initial="hidden"
              whileInView="shown"
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            >
              <div className="rst-inc__row">
                <h3 className="rst-display rst-inc__name">{item.title}</h3>
                <motion.span
                  className="rst-inc__dots"
                  aria-hidden="true"
                  variants={{
                    hidden: { scaleX: 0 },
                    shown: {
                      scaleX: 1,
                      transition: { duration: 0.9, ease: EASE, delay: (i % 2) * 0.12 },
                    },
                  }}
                />
                <motion.span
                  className="rst-inc__tag"
                  variants={{
                    hidden: { opacity: 0 },
                    shown: {
                      opacity: 1,
                      transition: { duration: 0.5, delay: 0.55 + (i % 2) * 0.12 },
                    },
                  }}
                >
                  Included
                </motion.span>
              </div>
              <p className="rst-inc__desc">{item.desc}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ─────────────────── 8. Pick the website you need ─────────────────── */

function Mark({ yes }: { yes: boolean }) {
  return yes ? (
    <>
      <Check size={18} strokeWidth={2.25} aria-hidden="true" />
      <span className="sr-only">Included</span>
    </>
  ) : (
    <>
      <Minus size={16} strokeWidth={1.75} aria-hidden="true" className="rst-cmp__no" />
      <span className="sr-only">Not included</span>
    </>
  );
}

function Compare() {
  const { pkg } = usePackage();
  const on = (id: string) => (pkg === id ? "is-on" : undefined);
  const span = packages.length + 1;
  // the figures that differ from one website to the next
  const figures: [string, (p: (typeof packages)[number]) => string][] = [
    ["Price", (p) => p.price],
    ["Live in", (p) => p.live],
    ["Pages", (p) => p.pages.replace(/ pages?$/, "")],
    ["Revision rounds", (p) => String(parseInt(p.rounds, 10))],
  ];

  return (
    <div className="rst-cmp">
      <div className="rst-cmp__head">
        <h3 className="rst-display rst-cmp__title">Side by side</h3>
        <p>Every line, and which of the three websites it comes with.</p>
      </div>

      <table className="rst-cmp__table">
        <caption className="sr-only">What each website costs and includes</caption>
        <thead>
          <tr>
            <th scope="col">
              <span className="sr-only">What you get</span>
            </th>
            {packages.map((p) => (
              <th scope="col" key={p.id} className={on(p.id)}>
                {p.short}
                <span className="sr-only"> Site</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {figures.map(([label, value], row) => (
            <tr key={label} className={row === 0 ? "rst-cmp__price" : "rst-cmp__fig"}>
              <th scope="row">{label}</th>
              {packages.map((p) => (
                <td key={p.id} className={on(p.id)}>
                  {value(p)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
        <tbody>
          <tr className="rst-cmp__group">
            <th scope="colgroup" colSpan={span}>
              In every website
            </th>
          </tr>
          <tr>
            <th scope="row">
              Everything in <a href="#included">what every website includes</a>
            </th>
            {packages.map((p) => (
              <td key={p.id} className={on(p.id)}>
                <Mark yes />
              </td>
            ))}
          </tr>
        </tbody>
        {packages.map((group, g) => (
          <tbody key={group.id}>
            <tr className="rst-cmp__group">
              <th scope="colgroup" colSpan={span}>
                {g === 0 ? `From ${group.name}` : `${group.name} adds`}
              </th>
            </tr>
            {group.items.map((item) => (
              <tr key={item}>
                <th scope="row">{item}</th>
                {packages.map((p, c) => (
                  <td key={p.id} className={on(p.id)}>
                    <Mark yes={c >= g} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </div>
  );
}

export function Packages() {
  const { pkg, setPkg } = usePackage();

  return (
    <section id="packages" className="rst-sec rst-pkg">
      <div className="rst-wrap">
        <div className="rst-pkg__head">
          <Words text="Pick the website you need" className="rst-display rst-h2" />
          <Rise delay={0.15}>
            <p className="rst-lede">
              All three are custom-designed for your restaurant. The only
              difference is what the website can do. One price, paid once, and
              everything on the ticket is yours.
            </p>
          </Rise>
        </div>

        {/* Three order tickets on the kitchen rail, one for each website. */}
        <ol className="rst-rail">
          {packages.map((p, i) => {
            const before = packages[i - 1];
            const chosen = pkg === p.id;
            return (
              <motion.li
                key={p.id}
                className={`rst-ticket${chosen ? " is-on" : ""}`}
                style={{ ["--i" as string]: i }}
                initial="hidden"
                whileInView="shown"
                viewport={{ once: true, margin: "0px 0px -12% 0px" }}
                variants={{
                  hidden: { rotate: -2.5 },
                  shown: {
                    rotate: [-2.5, 1.3, -0.5, 0],
                    transition: { duration: 1.5, ease: "easeInOut", delay: 0.45 + i * 0.14 },
                  },
                }}
              >
                <span className="rst-ticket__bar" aria-hidden="true" />
                <div className="rst-slot">
                  <motion.article
                    className="rst-receipt"
                    variants={{
                      hidden: { y: "-101%" },
                      shown: {
                        y: "0%",
                        transition: { duration: 0.9, ease: EASE, delay: i * 0.14 },
                      },
                    }}
                  >
                    <p className="rst-receipt__meta">
                      <span>Kodion Softwares</span>
                      <span>
                        Ticket {i + 1} of {packages.length}
                      </span>
                    </p>
                    <h3 className="rst-display rst-receipt__name">{p.name}</h3>
                    <p className="rst-receipt__line">{p.line}</p>
                    <p className="rst-receipt__for">For {p.forWho}</p>

                    <p className="rst-receipt__price">
                      <span className="rst-display rst-receipt__amount">{p.price}</span>
                      <span className="rst-receipt__terms">
                        <span>{p.terms}</span>
                        <span>Live in {p.live}</span>
                      </span>
                    </p>
                    {p.tag && <p className="rst-receipt__tag">{p.tag}</p>}

                    <ul className="rst-receipt__lines rst-receipt__lines--base">
                      <li>
                        <span className="rst-receipt__qty">1 ×</span>
                        <span>Everything every website includes</span>
                      </li>
                      {before && (
                        <li>
                          <span className="rst-receipt__qty">1 ×</span>
                          <span>Everything in {before.name}</span>
                        </li>
                      )}
                      <li>
                        <span className="rst-receipt__qty">1 ×</span>
                        <span>{p.pages}</span>
                      </li>
                    </ul>
                    <ul className="rst-receipt__lines">
                      {[...p.items, p.rounds].map((item) => (
                        <li key={item}>
                          <span className="rst-receipt__qty">1 ×</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="rst-receipt__total">
                      <span>Total, {p.terms}</span>
                      <span className="rst-receipt__dots" aria-hidden="true" />
                      <span>{p.price}</span>
                    </p>
                    <a
                      href="#contact"
                      className="rst-receipt__pick"
                      aria-current={chosen ? "true" : undefined}
                      onClick={() => setPkg(p.id)}
                    >
                      <span>
                        {chosen ? "Chosen. Tell us about your restaurant" : "Choose this website"}
                        <span className="sr-only">
                          : {p.name}, {p.price}
                        </span>
                      </span>
                      <ArrowDown size={18} strokeWidth={1.75} aria-hidden="true" />
                    </a>
                  </motion.article>
                </div>
              </motion.li>
            );
          })}
        </ol>
        <p className="rst-pkg__note">
          Prices are in US dollars and paid once, for the finished website.
        </p>

        <Compare />

        <div className="rst-pkg__extras">
          <h3 className="rst-minor">Add to any website, quoted separately</h3>
          <ul className="rst-tech">
            {extras.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────────── 9. Why Kodion ───────────────────────────── */

function Vitals() {
  const rows = ["Loading", "Interaction", "Visual stability"];
  return (
    <ul className="rst-vitals" aria-hidden="true">
      {rows.map((row, i) => (
        <li key={row}>
          <span>{row}</span>
          <span className="rst-vitals__track">
            <motion.span
              initial={{ scaleX: 0.04 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "0px 0px -15% 0px" }}
              transition={{ duration: 1.1, ease: EASE, delay: 0.15 + i * 0.12 }}
            />
          </span>
          <b>Good</b>
        </li>
      ))}
    </ul>
  );
}

function EditChip() {
  const [saved, setSaved] = useState(false);
  useEffect(() => {
    const id = setInterval(() => setSaved((v) => !v), 3200);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="rst-sync" aria-hidden="true">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={saved ? "on" : "off"}
          className={saved ? "rst-sync__chip is-on" : "rst-sync__chip"}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: EASE }}
        >
          {saved ? <Check size={16} /> : <Pencil size={16} />}
          {saved ? "Saved, live on your website" : "Truffle pasta, new price 18.50"}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

export function Edge() {
  const p = edge.points;
  return (
    <section className="rst-sec rst-edge">
      <div className="rst-wrap">
        <div className="rst-edge__head">
          <Words text={edge.title} className="rst-display rst-h2" />
          <Rise delay={0.15}>
            <p className="rst-lede">{edge.body}</p>
          </Rise>
        </div>

        <ul className="rst-bento">
          <li className="rst-tile rst-tile--photo" aria-hidden="true">
            <Photo
              file="edge-the-pass.webp"
              alt=""
              sizes="(min-width: 1280px) 30vw, (min-width: 768px) 46vw, 92vw"
              className="rst-photo--tall"
            />
          </li>
          <li className="rst-tile rst-tile--speed">
            <p>{p.speed}</p>
            <Vitals />
          </li>
          <li className="rst-tile rst-tile--domain">
            <p>{p.domain}</p>
          </li>
          <li className="rst-tile rst-tile--tools">
            <p>{p.tools}</p>
            <ul className="rst-tech">
              {edge.tools.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </li>
          <li className="rst-tile rst-tile--google">
            <p>{p.google}</p>
            <div className="rst-relay" aria-hidden="true">
              <span>Search</span>
              <i />
              <span>Website</span>
              <i />
              <span>Table</span>
            </div>
          </li>
          <li className="rst-tile rst-tile--team">
            <p>{p.team}</p>
          </li>
          <li className="rst-tile rst-tile--edit">
            <p>{p.edit}</p>
            <EditChip />
          </li>
        </ul>
      </div>
    </section>
  );
}

/* ──────────────────────────────── 10. FAQ ──────────────────────────────── */

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="rst-sec rst-faq">
      <div className="rst-wrap rst-faq__grid">
        <div className="rst-faq__head">
          <Words text="Questions restaurant owners ask" className="rst-display rst-h2" />
        </div>
        <ul className="rst-faq__list">
          {faqItems.map((faq, i) => (
            <li key={faq.question} className={`rst-faq__item${open === i ? " is-open" : ""}`}>
              <h3>
                <button
                  type="button"
                  className="rst-faq__btn"
                  aria-expanded={open === i}
                  aria-controls={`rst-faq-${i}`}
                  onClick={() => setOpen(open === i ? -1 : i)}
                >
                  <span>{faq.question}</span>
                  <span className="rst-sign" aria-hidden="true" />
                </button>
              </h3>
              <div id={`rst-faq-${i}`} className="rst-faq__panel">
                <div>
                  <p>{faq.answer}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ─────────────────────────────── 11. Contact ─────────────────────────────── */

export function Closing() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1.14, 1]);

  return (
    <section ref={ref} id="contact" className="rst-cta">
      <motion.div className="rst-cta__media" style={{ scale }}>
        <Photo
          file="cta-terrace-night.webp"
          alt="A full restaurant terrace under lit umbrellas at night"
          sizes="(max-aspect-ratio: 16/9) 180vh, 115vw"
          className="rst-photo--fill"
        />
      </motion.div>
      <div className="rst-cta__shade" />
      <div className="rst-wrap rst-cta__grid">
        <div className="rst-cta__copy">
          <Words text={contact.title} className="rst-display rst-cta__title" />
          <Rise delay={0.2}>
            <p>{contact.text}</p>
            <ul className="rst-cta__direct">
              <li>
                <a href={`mailto:${PRIMARY_EMAIL}`}>
                  <Mail size={18} strokeWidth={1.75} aria-hidden="true" />
                  {PRIMARY_EMAIL}
                </a>
              </li>
              <li>
                <a href={`tel:${PRIMARY_PHONE.replace(/[^+\d]/g, "")}`}>
                  <PhoneIcon size={18} strokeWidth={1.75} aria-hidden="true" />
                  {PRIMARY_PHONE}
                </a>
              </li>
            </ul>
            <div className="rst-actions">
              <Btn href="#portfolio" variant="ghost" up>
                See the websites again
              </Btn>
            </div>
          </Rise>
        </div>
        <Rise delay={0.1} className="rst-cta__form">
          <EnquiryForm />
        </Rise>
      </div>
    </section>
  );
}
