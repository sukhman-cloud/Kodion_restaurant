"use client";

// The phone and the mobile-website screens it shows, one per step of a
// guest's visit. Everything is sized in em so a screen scales with the
// font-size of the phone it sits in.

import Image from "next/image";
import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Check, Lock, Search, Star } from "lucide-react";
import { IMG } from "../data";
import { EASE } from "./parts";

/* ───────────────────────────── the phone ───────────────────────────── */

export function Phone({
  children,
  url,
  className = "",
}: {
  children: ReactNode;
  /** Shown in the phone browser's address bar. */
  url: string;
  className?: string;
}) {
  return (
    <div className={`rst-phone ${className}`} aria-hidden="true">
      <div className="rst-phone__notch" />
      <div className="rst-phone__screen">
        <div className="rst-phone__chrome">
          <span className="rst-phone__url">
            <Lock size="0.9em" strokeWidth={2} />
            {url}
          </span>
        </div>
        <div className="rst-phone__page">{children}</div>
      </div>
    </div>
  );
}

/* ───────────────────────────── the screens ───────────────────────────── */

function Stars() {
  return (
    <span className="scr-stars">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} size="1.05em" strokeWidth={0} fill="currentColor" />
      ))}
    </span>
  );
}

function ScreenSearch() {
  return (
    <div className="scr">
      <div className="scr-field">
        <Search size="1.2em" strokeWidth={2} />
        restaurants near me
      </div>
      <motion.div
        className="scr-result"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}
      >
        <span className="scr-result__ph">
          <Image src={`${IMG}/site-fine.webp`} alt="" fill sizes="320px" />
        </span>
        <span className="scr-result__name">Aurelia</span>
        <span className="scr-result__meta">
          <Stars />
          4.8, fine dining
        </span>
        <span className="scr-result__open">Open now, closes 11 pm</span>
        <span className="scr-result__acts">
          <span className="is-on">Website</span>
          <span>Menu</span>
          <span>Call</span>
        </span>
      </motion.div>
      {[0, 1].map((i) => (
        <div className="scr-ghost" key={i}>
          <i />
          <span>
            <i />
            <i />
          </span>
        </div>
      ))}
    </div>
  );
}

const dishes = [
  { name: "Seared salmon, herb salad", price: "18.50", tag: "Gluten-free", img: "hero-service.webp" },
  { name: "Waffles, berries, cream", price: "11.00", tag: "Vegetarian", img: "suite-ordering.webp" },
  { name: "Grilled chicken tacos", price: "13.00", tag: "Chef's pick", img: "suite-loyalty.webp" },
];

function ScreenMenu() {
  return (
    <div className="scr">
      <p className="scr-title">Tonight&apos;s menu</p>
      <div className="scr-chips">
        {["All", "Vegetarian", "Vegan", "Gluten-free"].map((c, i) => (
          <span key={c} className={i === 0 ? "scr-chip is-on" : "scr-chip"}>
            {c}
          </span>
        ))}
      </div>
      <ul className="scr-list">
        {dishes.map((d, i) => (
          <motion.li
            key={d.name}
            className="scr-dish"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.1 + i * 0.08 }}
          >
            <span className="scr-thumb">
              <Image src={`${IMG}/${d.img}`} alt="" fill sizes="96px" />
            </span>
            <span className="scr-dish__body">
              <span className="scr-dish__name">{d.name}</span>
              <span className="scr-dish__tag">{d.tag}</span>
            </span>
            <span className="scr-price">{d.price}</span>
          </motion.li>
        ))}
      </ul>
      <div className="scr-suggest">
        <span className="scr-suggest__label">Popular tonight</span>
        <span>The tasting menu, five courses</span>
      </div>
    </div>
  );
}

function Options({ items, on, cols = 4 }: { items: string[]; on: number; cols?: number }) {
  return (
    <div className="scr-pay" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
      {items.map((item, i) => (
        <span key={item} className={i === on ? "scr-payopt is-on" : "scr-payopt"}>
          {item}
        </span>
      ))}
    </div>
  );
}

function ScreenBook() {
  return (
    <div className="scr">
      <p className="scr-title">Book a table</p>
      <p className="scr-label">Guests</p>
      <Options items={["2", "3", "4", "5+"]} on={0} />
      <p className="scr-label">Day</p>
      <Options items={["Fri", "Sat", "Sun"]} on={1} cols={3} />
      <p className="scr-label">Time</p>
      <Options items={["7:00", "7:30", "8:00", "8:30"]} on={2} />
      <div className="scr-total">
        <span>Table for 2</span>
        <span className="scr-price">Sat, 8:00</span>
      </div>
      <motion.div
        className="scr-cta"
        initial={{ scale: 0.96, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: EASE, delay: 0.3 }}
      >
        Confirm table
      </motion.div>
    </div>
  );
}

function ScreenCart() {
  return (
    <div className="scr">
      <p className="scr-title">Your order</p>
      <ul className="scr-lines">
        <li>
          <span>
            1 × Seared salmon
            <em>No onions</em>
          </span>
          <span className="scr-price">18.50</span>
        </li>
        <li>
          <span>
            2 × Chicken tacos
            <em>Extra salsa</em>
          </span>
          <span className="scr-price">26.00</span>
        </li>
      </ul>
      <div className="scr-promo">
        <span>
          Promo <b>WELCOME10</b>
        </span>
        <span className="scr-price">−4.45</span>
      </div>
      <p className="scr-label">Pay with</p>
      <Options items={["UPI", "Card", "Wallet"]} on={1} cols={3} />
      <div className="scr-total">
        <span>Total</span>
        <span className="scr-price">40.05</span>
      </div>
      <motion.div
        className="scr-cta"
        initial={{ scale: 0.96, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: EASE, delay: 0.3 }}
      >
        Place order
      </motion.div>
    </div>
  );
}

function ScreenDone() {
  const log = [
    ["Now", "Confirmation sent by email"],
    ["Friday", "Reminder the day before"],
    ["Sunday", "Thank-you note with an offer"],
  ];
  return (
    <div className="scr scr--done">
      <motion.span
        className="scr-tick"
        initial={{ scale: 0.6, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}
      >
        <Check size="1.9em" strokeWidth={2} />
      </motion.span>
      <p className="scr-title scr-title--center">Table confirmed</p>
      <p className="scr-sub">Saturday, 8:00 pm, 2 guests</p>
      <ol className="scr-log">
        {log.map(([time, label]) => (
          <li key={time}>
            <span className="scr-log__time">{time}</span>
            <span>{label}</span>
          </li>
        ))}
      </ol>
      <div className="scr-rate">
        <span>See you on Saturday</span>
        <Stars />
      </div>
    </div>
  );
}

const SCREENS = [ScreenSearch, ScreenMenu, ScreenBook, ScreenCart, ScreenDone];

/** The address bar that goes with each step's screen. */
export const STEP_URLS = [
  "restaurants near me",
  "aurelia.preview/menu",
  "aurelia.preview/book",
  "aurelia.preview/order",
  "aurelia.preview/confirmed",
];

export function StepScreen({ index }: { index: number }) {
  const Screen = SCREENS[index];
  return <Screen />;
}
