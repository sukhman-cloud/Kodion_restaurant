"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUp, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { IMG } from "../data";

export const EASE = [0.16, 1, 0.3, 1] as const;

type WordsProps = {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  delay?: number;
  /** Play at first paint, in CSS, instead of when scrolled into view (hero only). */
  immediate?: boolean;
};

/**
 * Headline that rises word by word from behind a mask.
 * The real text is read from the visually hidden span; the animated
 * copies are hidden from assistive tech.
 */
export function Words({
  text,
  as = "h2",
  className = "",
  delay = 0,
  immediate = false,
}: WordsProps) {
  const words = text.split(" ");

  // The hero must not wait for JavaScript: its intro is a plain CSS animation.
  if (immediate) {
    const Plain = as;
    return (
      <Plain className={className}>
        <span className="sr-only">{text}</span>
        {words.map((word, i) => (
          <span key={i} aria-hidden="true">
            <span className="rst-w">
              <span
                className="rst-wi rst-wi--intro"
                style={{ animationDelay: `${delay + i * 0.055}s` }}
              >
                {word}
              </span>
            </span>
            {i < words.length - 1 ? " " : ""}
          </span>
        ))}
      </Plain>
    );
  }

  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ staggerChildren: 0.055, delayChildren: delay }}
    >
      <span className="sr-only">{text}</span>
      {words.map((word, i) => (
        <span key={i} aria-hidden="true">
          <span className="rst-w">
            <motion.span
              className="rst-wi"
              variants={{
                hidden: { y: "112%" },
                shown: { y: "0%", transition: { duration: 0.9, ease: EASE } },
              }}
            >
              {word}
            </motion.span>
          </span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}

type BtnProps = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "ghost";
  className?: string;
  /** For in-page links: is the target above this button? */
  up?: boolean;
};

export function Btn({ href, children, variant = "solid", className = "", up = false }: BtnProps) {
  const cls = `rst-btn rst-btn--${variant} ${className}`;
  const inner = (
    <>
      <span className="rst-btn__label">{children}</span>
      <span className="rst-btn__icon" aria-hidden="true">
        {up ? (
          <ArrowUp size={18} strokeWidth={1.75} />
        ) : href.startsWith("#") ? (
          <ArrowDown size={18} strokeWidth={1.75} />
        ) : (
          <ArrowUpRight size={18} strokeWidth={1.75} />
        )}
      </span>
    </>
  );
  // Links on this page stay on this page: a plain anchor scrolls to the section.
  if (href.startsWith("#")) {
    return (
      <a href={href} className={cls}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

type PhotoProps = {
  file: string;
  alt: string;
  sizes: string;
  className?: string;
  preload?: boolean;
};

/** Every photo on the page goes through here, so they all get the same overlay. */
export function Photo({ file, alt, sizes, className = "", preload = false }: PhotoProps) {
  return (
    <div className={`rst-photo ${className}`}>
      <Image
        src={`${IMG}/${file}`}
        alt={alt}
        fill
        sizes={sizes}
        preload={preload}
        fetchPriority={preload ? "high" : undefined}
      />
    </div>
  );
}

/** A browser window. Its view is the box a SiteMock scales itself to. */
export function Browser({
  url,
  children,
  className = "",
}: {
  url: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`rst-browser ${className}`}>
      <div className="rst-browser__bar" aria-hidden="true">
        <i />
        <i />
        <i />
        <span className="rst-browser__url">{url}</span>
      </div>
      <div className="rst-browser__view">{children}</div>
    </div>
  );
}

/** Small fade used for supporting copy that follows a headline. */
export function Rise({
  children,
  className = "",
  delay = 0,
  immediate = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}) {
  if (immediate) {
    return (
      <div
        className={`${className} rst-rise-intro`}
        style={{ animationDelay: `${delay}s` }}
      >
        {children}
      </div>
    );
  }
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}
