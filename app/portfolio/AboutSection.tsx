"use client";

import { motion } from "framer-motion";
import { yearsSinceFounding } from "@/app/utils/companyAge";

// ─── Floating decoration elements (left panel) ────────────────────────────────
function FloatingEl({
  children,
  className,
  delay = 0,
  amplitude = 8,
}: {
  children: React.ReactNode;
  className: string;
  delay?: number;
  amplitude?: number;
}) {
  return (
    <motion.div
      className={`absolute ${className}`}
      animate={{ y: [0, -amplitude, 0] }}
      transition={{
        repeat: Infinity,
        duration: 3 + delay,
        delay,
        ease: "easeInOut",
      }}
    >
      {children}
    </motion.div>
  );
}

// ─── Sparkle SVG ──────────────────────────────────────────────────────────────
function Sparkle({
  size = 16,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
    >
      <path d="M12 2 L13.5 10.5 L22 12 L13.5 13.5 L12 22 L10.5 13.5 L2 12 L10.5 10.5 Z" />
    </svg>
  );
}

// ─── Browser mock icon ────────────────────────────────────────────────────────
function BrowserIcon() {
  return (
    <div className="w-28 h-20 rounded-xl bg-white/70 dark:bg-black/40 backdrop-blur-lg border border-gray-200/50 dark:border-gray-700/50 overflow-hidden shadow-lg">
      <div className="flex items-center gap-1 px-2 py-1.5 border-b border-gray-200/50 dark:border-gray-700/50 bg-gray-100 dark:bg-gray-900">
        <span className="w-1.5 h-1.5 rounded-full bg-[#FF5F57]" />
        <span className="w-1.5 h-1.5 rounded-full bg-[#FEBC2E]" />
        <span className="w-1.5 h-1.5 rounded-full bg-[#28C840]" />
      </div>
      <div className="p-2 space-y-1">
        <div className="h-1.5 w-full rounded-full bg-gradient-to-r from-primary-500 to-secondary-500" />
        <div className="h-1 w-3/4 rounded-full bg-gray-200 dark:bg-gray-700" />
        <div className="h-1 w-1/2 rounded-full bg-gray-200 dark:bg-gray-700" />
        <div className="flex gap-1 mt-1.5">
          <div className="h-4 w-7 rounded bg-primary-500/30" />
          <div className="h-4 w-7 rounded bg-secondary-500/30" />
        </div>
      </div>
    </div>
  );
}

// ─── Chat bubble ──────────────────────────────────────────────────────────────
function ChatBubble() {
  return (
    <div className="relative bg-white/70 dark:bg-black/50 backdrop-blur-lg border border-gray-200/50 dark:border-gray-700/50 rounded-2xl rounded-bl-none px-4 py-3 shadow-lg">
      <div className="flex gap-1.5 items-center">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="w-2 h-2 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500"
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 1.2, delay: i * 0.2 }}
          />
        ))}
      </div>
      <div className="absolute -bottom-2 left-0 w-3 h-3 bg-white/70 dark:bg-black/50 clip-path-triangle border-l border-b border-gray-200/50 dark:border-gray-700/50" />
    </div>
  );
}

// ─── Sticky note ─────────────────────────────────────────────────────────────
function StickyNote({ rotate = "-rotate-3" }: { rotate?: string }) {
  return (
    <div
      className={`w-16 h-16 bg-primary-500/20 dark:bg-primary-500/30 border border-primary-500/30 rounded-lg p-2 shadow-sm ${rotate}`}
    >
      <div className="space-y-1">
        <div className="h-1 w-full rounded bg-primary-500/40" />
        <div className="h-1 w-3/4 rounded bg-primary-500/30" />
        <div className="h-1 w-full rounded bg-primary-500/40" />
        <div className="h-1 w-1/2 rounded bg-primary-500/30" />
      </div>
    </div>
  );
}

// ─── Sparkle positions ────────────────────────────────────────────────────────
const sparkles = [
  { className: "top-1/5 left-[30%]", size: 18, delay: 0 },
  { className: "top-[65%] left-[55%]", size: 14, delay: 0.4 },
  { className: "top-[30%] right-[28%]", size: 22, delay: 0.8 },
  { className: "bottom-1/5 right-[12%]", size: 12, delay: 0.2 },
];

// ─── Main section ─────────────────────────────────────────────────────────────
export default function AboutSection() {
  return (
    <section className="relative min-h-[85vh] overflow-hidden">
      {/* ── Full-width split backgrounds ── */}
      <div className="absolute inset-0 flex pointer-events-none">
        {/* Left half — hidden on mobile, shown md+ */}
        <div className="hidden md:block w-1/2 bg-gray-100 dark:bg-gray-900" />
        {/* Right half — full width on mobile */}
        <div className="w-full md:w-1/2 bg-gray-50 dark:bg-gray-950" />
      </div>

      {/* ── Full-width decorative glows ── */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 via-transparent to-secondary-500/10" />
        <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-primary-500/10 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.05] dark:opacity-[0.08]"
          style={{
            backgroundImage:
              "radial-gradient(circle, currentColor 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
      </div>

      {/* ── Container ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 min-h-[85vh] grid grid-cols-1 md:grid-cols-2">
        {/* ── LEFT — visual / illustration panel ── */}
        {/* Mobile: shorter, centered strip. md+: unchanged */}
        <div className="relative flex items-center justify-center border-[#ccc]  border-b md:border-b-0 min-h-[280px] md:min-h-0 overflow-hidden">
          {/* Central avatar circle */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-28 h-28 md:w-44 md:h-44 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center shadow-xl"
          >
            <span className="text-5xl md:text-7xl select-none">👨‍💻</span>
          </motion.div>

          {/* Browser icon — bottom left */}
          <FloatingEl
            className="bottom-6 left-0 z-20 md:bottom-12"
            delay={0.3}
            amplitude={6}
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              <BrowserIcon />
            </motion.div>
          </FloatingEl>

          {/* Chat bubble — right */}
          <FloatingEl
            className="top-1/3 right-0 z-20"
            delay={0.6}
            amplitude={10}
          >
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
            >
              <ChatBubble />
            </motion.div>
          </FloatingEl>

          {/* Sticky note — top left. Hidden on mobile to reduce clutter */}
          <FloatingEl
            className="hidden md:block top-16 left-8 z-20"
            delay={0.2}
            amplitude={7}
          >
            <motion.div
              initial={{ opacity: 0, rotate: -10 }}
              animate={{ opacity: 1, rotate: -3 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <StickyNote rotate="-rotate-[4deg]" />
            </motion.div>
          </FloatingEl>

          {/* Sticky note 2 — top right. Hidden on mobile to reduce clutter */}
          <FloatingEl
            className="hidden md:block top-16 right-8 z-20"
            delay={0.8}
            amplitude={9}
          >
            <motion.div
              initial={{ opacity: 0, rotate: 10 }}
              animate={{ opacity: 1, rotate: 5 }}
              transition={{ delay: 0.6, duration: 0.5 }}
            >
              <StickyNote rotate="rotate-[5deg]" />
            </motion.div>
          </FloatingEl>

          {/* Sparkles */}
          {sparkles.map((s, i) => (
            <FloatingEl
              key={i}
              className={`z-10 text-primary-500 ${s.className}`}
              delay={s.delay}
              amplitude={5}
            >
              <motion.div
                animate={{ rotate: [0, 30, 0], scale: [1, 1.2, 1] }}
                transition={{
                  repeat: Infinity,
                  duration: 4 + i,
                  delay: s.delay,
                }}
              >
                <Sparkle size={s.size} className="text-primary-500" />
              </motion.div>
            </FloatingEl>
          ))}

          {/* Colored accent blobs */}
          <FloatingEl
            className="bottom-16 right-12 z-10"
            delay={1}
            amplitude={6}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="w-4 h-4 rounded bg-secondary-500 rotate-12"
            />
          </FloatingEl>
          <FloatingEl className="top-1/2 left-2 z-10" delay={0.5} amplitude={8}>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="w-3 h-3 rounded-sm bg-primary-500 -rotate-12"
            />
          </FloatingEl>
        </div>

        {/* ── RIGHT — content panel ── */}
        <div className="relative flex sm:items-center pt-5 sm:pt-0 overflow-hidden">
          {/* Mobile: px-0 pb-12, md+: pl-12 py-0 — original preserved */}
          <div className="relative z-10 md:py-0 px-0 md:pl-12 max-w-xl w-full sm:text-left text-center">
            {/* eyebrow */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex sm:items-center sm:gap-3 sm:mb-6"
            ></motion.div>

            {/* headline */}
            <div className="mb-6">
              <motion.div
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-gray-900 dark:text-white">
                  About Kodion{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-secondary-500">
                    Softwares.
                  </span>
                </h2>
              </motion.div>
            </div>

            {/* body */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-gray-600 dark:text-gray-400 text-sm md:text-base leading-relaxed mb-8 max-w-md"
            >
              At Kodion Softwares, we&apos;ve delivered 800+ projects across web
              development, mobile apps, e-commerce, and AI solutions for clients
              in the US, Germany, Israel, and beyond. With {yearsSinceFounding}+ years of
              experience and a 5-star average rating on Upwork, our team of
              developers, designers, and project managers builds software that
              drives real business results.
            </motion.p>

            {/* stats row */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="grid grid-cols-3 gap-3 md:flex md:gap-8 mb-10"
            >
              {[
                { val: "800+", label: "Projects" },
                { val: `${yearsSinceFounding}+yrs`, label: "Experience" },
                { val: "4.9/5", label: "Upwork Rating" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="flex flex-col items-center md:items-start text-center md:text-left
                bg-white/60 dark:bg-white/5 md:bg-transparent md:dark:bg-transparent
                rounded-xl md:rounded-none px-3 py-3 md:p-0
                border border-gray-200/80 dark:border-white/10 md:border-0"
                >
                  <div className="text-xl md:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-secondary-500">
                    {s.val}
                  </div>
                  <div className="text-[10px] md:text-xs text-gray-500 dark:text-gray-500 uppercase tracking-widest mt-0.5">
                    {s.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
