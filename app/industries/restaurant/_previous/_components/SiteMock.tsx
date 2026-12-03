"use client";

// A restaurant website, drawn in HTML and CSS from one entry in ../sites.
// Everything is sized in em and the root font-size follows the width of the
// frame it sits in (cqw), so the same site renders as a thumbnail, a full
// desktop preview or a phone screen. It is a picture of a website: nothing in
// it is a link, and it is hidden from assistive tech.
//
// Each site has its own opening screen, menu and lower section, so no two of
// them share a layout. The look of each one lives in restaurant.css.

import { useId } from "react";
import Image from "next/image";
import { ArrowUpRight, Plus } from "lucide-react";
import { IMG } from "../data";
import type { Site } from "../sites";

type Scale = "thumb" | "full";
type Sizes = { wide: string; tall: string };

const SIZES: Record<Scale | "phone", Sizes> = {
  thumb: { wide: "(min-width: 1024px) 56vw, 100vw", tall: "(min-width: 1024px) 26vw, 50vw" },
  full: { wide: "(min-width: 1000px) 70vw, 100vw", tall: "(min-width: 1000px) 34vw, 60vw" },
  phone: { wide: "(min-width: 700px) 640px, 100vw", tall: "(min-width: 700px) 420px, 100vw" },
};

const ROMAN = ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii"];

function Ph({
  file,
  sizes,
  className = "",
  pos,
  eager = false,
}: {
  file: string;
  sizes: string;
  className?: string;
  pos?: string;
  eager?: boolean;
}) {
  return (
    <div className={`site-ph ${className}`}>
      <Image
        src={`${IMG}/${file}`}
        alt=""
        fill
        sizes={sizes}
        preload={eager}
        fetchPriority={eager ? "high" : undefined}
        style={pos ? { objectPosition: pos, transformOrigin: pos } : undefined}
      />
    </div>
  );
}

/** Words set around a circle that turns slowly. */
function Badge({ text }: { text: string }) {
  const id = useId();
  return (
    <span className="site-badge">
      <svg viewBox="0 0 100 100">
        <defs>
          <path id={id} d="M50 50m-37 0a37 37 0 1 1 74 0a37 37 0 1 1-74 0" />
        </defs>
        <text>
          <textPath href={`#${id}`} textLength="230" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <i>
        <ArrowUpRight size="1.5em" strokeWidth={1.6} />
      </i>
    </span>
  );
}

function Title({ site }: { site: Site }) {
  return (
    <span className="site-title">
      <span className="site-title__a">{site.title}</span>
      <span className="site-title__b">{site.title2}</span>
    </span>
  );
}

function Actions({ site }: { site: Site }) {
  return (
    <span className="site-hero__cta">
      <span className="site-btn">{site.cta}</span>
      {site.cta2 && <span className="site-btn site-btn--ghost">{site.cta2}</span>}
    </span>
  );
}

function Chip({ text }: { text: string }) {
  return (
    <span className="site-chip">
      <i />
      {text}
    </span>
  );
}

/* ─────────────────────────────── nav ─────────────────────────────── */

function Nav({ site }: { site: Site }) {
  const links = (list: string[]) => (
    <span className="site-links">
      {list.map((n) => (
        <span key={n}>{n}</span>
      ))}
    </span>
  );
  const burger = (
    <span className="site-burger">
      <i />
      <i />
    </span>
  );

  if (site.nav === "split") {
    return (
      <div className="site-nav site-nav--split">
        {links(site.links.slice(0, 2))}
        <span className="site-brand">{site.name}</span>
        <span className="site-nav__end">
          {links(site.links.slice(2))}
          <span className="site-btn site-btn--sm site-btn--ghost">{site.cta}</span>
          {burger}
        </span>
      </div>
    );
  }
  return (
    <div className={`site-nav site-nav--${site.nav}`}>
      <span className="site-brand">{site.name}</span>
      {links(site.links)}
      <span className="site-nav__end">
        <span className="site-btn site-btn--sm">{site.cta}</span>
        {burger}
      </span>
    </div>
  );
}

/* ─────────────────────────────── hero ─────────────────────────────── */

function Hero({ site, s, eager }: { site: Site; s: Sizes; eager: boolean }) {
  const photo = (
    <Ph file={site.photos.hero} sizes={s.wide} className="site-hero__ph" eager={eager} />
  );

  switch (site.hero) {
    // a full-screen photograph in a thin frame, with the booking bar on it
    case "frame":
      return (
        <div className="site-hero site-hero--frame">
          {photo}
          <span className="site-hero__frame" />
          <span className="site-kicker">{site.kind}</span>
          <Title site={site} />
          <span className="site-hero__text">{site.text}</span>
          <div className="site-bookbar">
            <span>
              <em>Guests</em>2 guests
            </span>
            <span>
              <em>Day</em>Saturday
            </span>
            <span>
              <em>Time</em>8:00 pm
            </span>
            <span className="site-btn">Find a table</span>
          </div>
          {site.badge && <Badge text={site.badge} />}
        </div>
      );

    // poster type over the photograph, second line drawn in outline
    case "poster":
      return (
        <div className="site-hero site-hero--poster">
          {photo}
          {site.chip && <Chip text={site.chip} />}
          <Title site={site} />
          <div className="site-hero__row">
            <span className="site-hero__text">{site.text}</span>
            <Actions site={site} />
          </div>
        </div>
      );

    // glass over a night photograph
    case "outline":
      return (
        <div className="site-hero site-hero--outline">
          {photo}
          <span className="site-side">{site.facts[0][1]}</span>
          <div className="site-hero__copy">
            <Title site={site} />
            <span className="site-hero__text">{site.text}</span>
            <Actions site={site} />
          </div>
          {site.float && (
            <span className="site-float">
              <em>{site.float[0]}</em>
              {site.float[1]}
              <span className="site-link">{site.cta}</span>
            </span>
          )}
        </div>
      );

    // copy on one side, the photograph on the other, each cut its own way
    default:
      return (
        <div className={`site-hero site-hero--${site.hero}`}>
          <div className="site-hero__copy">
            {site.chip && <Chip text={site.chip} />}
            <Title site={site} />
            <span className="site-hero__text">{site.text}</span>
            <Actions site={site} />
          </div>
          <div className="site-hero__art">
            {photo}
            {site.hero === "collage" && (
              <Ph file={site.photos.room} sizes={s.tall} className="site-hero__ph2" />
            )}
            {site.badge && <Badge text={site.badge} />}
            {site.sticker && <span className="site-sticker">{site.sticker}</span>}
            {site.float && (
              <span className="site-float">
                <em>{site.float[0]}</em>
                {site.float[1]}
              </span>
            )}
          </div>
        </div>
      );
  }
}

/** A strip of words that never stops moving. */
function Ticker({ words }: { words: string[] }) {
  return (
    <div className="site-tick">
      <div className="site-tick__track">
        {[0, 1].map((copy) => (
          <span className="site-tick__group" key={copy}>
            {[...words, ...words].map((w, i) => (
              <span key={i}>{w}</span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────── menu ─────────────────────────────── */

function Menu({ site, s }: { site: Site; s: Sizes }) {
  const { menu } = site;
  return (
    <div className={`site-menu site-menu--${menu.style}`}>
      <div className="site-menu__head">
        <span className="site-h">{menu.heading}</span>
        <span className="site-menu__note">{menu.note}</span>
        <span className="site-link">Full menu</span>
      </div>

      {menu.style === "cards" && (
        <div className="site-cards">
          {menu.items.map((d) => (
            <div className="site-card" key={d.name}>
              <Ph file={site.photos.hero} sizes={s.wide} className="site-card__ph" pos={d.pos} />
              <span className="site-card__name">{d.name}</span>
              <span className="site-card__row">
                <span className="site-price">{d.price}</span>
                <span className="site-add">
                  <Plus size="1em" strokeWidth={2.2} />
                  Add
                </span>
              </span>
            </div>
          ))}
        </div>
      )}

      {menu.style === "rows" && (
        <div className="site-rows">
          {menu.items.map((d) => (
            <div className={`site-row${d.pos ? " is-hot" : ""}`} key={d.name}>
              <span className="site-row__name">{d.name}</span>
              {d.pos && (
                <Ph file={site.photos.hero} sizes={s.tall} className="site-row__ph" pos={d.pos} />
              )}
              <span className="site-price">{d.price}</span>
              <span className="site-row__add">
                <Plus size="1.2em" strokeWidth={1.8} />
              </span>
            </div>
          ))}
        </div>
      )}

      {menu.style === "courses" && (
        <div className="site-courses">
          {menu.items.map((d, i) => (
            <div className="site-course" key={d.name}>
              <span className="site-course__n">{ROMAN[i]}</span>
              <span className="site-course__name">{d.name}</span>
              <i />
              <span className="site-price">{d.price}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ───────────────────────── the lower section ───────────────────────── */

function Widget({ site }: { site: Site }) {
  const { items } = site.menu;
  switch (site.lower.kind) {
    case "rooms":
      return (
        <div className="site-w site-w--rooms">
          {[
            ["The Cellar", "Up to 12 guests"],
            ["The Kitchen Table", "Up to 6 guests"],
            ["The Salon", "Up to 20 guests"],
          ].map(([room, seats]) => (
            <div className="site-room" key={room}>
              <b>{room}</b>
              <span>{seats}</span>
              <span className="site-link">Enquire</span>
            </div>
          ))}
        </div>
      );
    case "ordering":
      return (
        <div className="site-w site-w--cart">
          <div className="site-slots">
            <em>Pickup</em>
            <span className="is-on">As soon as possible</span>
            <span>7:30 pm</span>
            <span>8:00 pm</span>
          </div>
          <div className="site-line">
            <span>2 × {items[0].name}</span>
            <span>{Number(items[0].price) * 2}</span>
          </div>
          <div className="site-line">
            <span>1 × {items[1].name}</span>
            <span>{items[1].price}</span>
          </div>
          <div className="site-line site-line--total">
            <span>Total</span>
            <span>{Number(items[0].price) * 2 + Number(items[1].price)}</span>
          </div>
          <span className="site-btn site-btn--wide">Checkout</span>
        </div>
      );
    case "booking":
      return (
        <div className="site-w site-w--book">
          <div className="site-slots">
            <span className="is-on">Terrace</span>
            <span>Dining room</span>
          </div>
          <div className="site-fields">
            <span>
              <em>Guests</em>2 people
            </span>
            <span>
              <em>Day</em>Saturday
            </span>
            <span>
              <em>Time</em>1:30 pm
            </span>
          </div>
          <span className="site-btn site-btn--wide">Find a table</span>
        </div>
      );
    default:
      return (
        <div className="site-w site-w--hours">
          {[
            ["Monday to Friday", "8 am to 4 pm"],
            ["Saturday", "8 am to 5 pm"],
            ["Sunday", "9 am to 4 pm"],
          ].map(([day, hours]) => (
            <div className="site-line" key={day}>
              <span>{day}</span>
              <span>{hours}</span>
            </div>
          ))}
          <span className="site-btn site-btn--wide">Get directions</span>
        </div>
      );
  }
}

function Lower({ site, s }: { site: Site; s: Sizes }) {
  const { lower } = site;

  if (lower.style === "bento") {
    return (
      <div className="site-low site-low--bento">
        <div className="site-tile site-tile--text">
          <span className="site-h">{lower.heading}</span>
          <span className="site-low__text">{lower.text}</span>
          <Widget site={site} />
        </div>
        <div className="site-tile site-tile--photo">
          <Ph file={site.photos.room} sizes={s.tall} />
        </div>
        <div className="site-tile site-tile--big">
          <em>{site.facts[0][0]}</em>
          <span className="site-tile__big">{lower.big}</span>
          <span>{site.facts[0][1]}</span>
        </div>
        <div className="site-tile site-tile--map">
          <i className="site-pin" />
          <span>
            <em>{site.facts[1][0]}</em>
            {site.facts[1][1]}
          </span>
        </div>
      </div>
    );
  }

  if (lower.style === "events") {
    return (
      <div className="site-low site-low--events">
        <Ph file={site.photos.room} sizes={s.wide} />
        <div className="site-low__head">
          <span className="site-h">{lower.heading}</span>
          <span className="site-low__text">{lower.text}</span>
        </div>
        <div className="site-events">
          {[
            ["Thu", "Vinyl night", "From 8 pm"],
            ["Fri", "Guest bartender", "From 9 pm"],
            ["Sat", "House DJ", "Until 2 am"],
          ].map(([day, name, time]) => (
            <div className="site-event" key={day}>
              <span className="site-event__day">{day}</span>
              <span className="site-event__name">{name}</span>
              <span className="site-event__time">{time}</span>
              <span className="site-btn site-btn--sm">{site.cta}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={`site-low site-low--split site-low--${lower.kind}`}>
      <Ph file={site.photos.room} sizes={s.tall} className="site-low__ph" />
      <div className="site-low__body">
        <span className="site-h">{lower.heading}</span>
        <span className="site-low__text">{lower.text}</span>
        <Widget site={site} />
      </div>
    </div>
  );
}

/* ─────────────────────────────── the site ─────────────────────────────── */

export function SiteMock({
  site,
  mobile = false,
  scale = "thumb",
  eager = false,
}: {
  site: Site;
  mobile?: boolean;
  scale?: Scale;
  /** Load the first photo straight away (only for a mock above the fold). */
  eager?: boolean;
}) {
  const s = mobile ? SIZES.phone : SIZES[scale];
  const over = site.hero === "frame" || site.hero === "poster" || site.hero === "outline";

  return (
    <div
      className={`site site--${site.theme}${over ? " site--over" : ""}${mobile ? " site--m" : ""}`}
      aria-hidden="true"
    >
      <Nav site={site} />
      <Hero site={site} s={s} eager={eager} />
      {site.ticker && <Ticker words={site.ticker} />}

      <div className="site-strip">
        {site.facts.map(([k, v]) => (
          <span key={k}>
            <em>{k}</em>
            {v}
          </span>
        ))}
      </div>

      <Menu site={site} s={s} />
      <Lower site={site} s={s} />

      <div className="site-foot">
        <div className="site-foot__cols">
          <span>
            <em>{site.facts[1][0]}</em>
            {site.facts[1][1]}
          </span>
          <span>
            <em>{site.facts[0][0]}</em>
            {site.facts[0][1]}
          </span>
          <span className="site-foot__nav">
            {site.links.map((n) => (
              <span key={n}>{n}</span>
            ))}
          </span>
          <span className="site-btn site-btn--sm">{site.cta}</span>
        </div>
        <span className="site-foot__mark">{site.name}</span>
      </div>
    </div>
  );
}
