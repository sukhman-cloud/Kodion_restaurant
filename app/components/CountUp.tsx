'use client';

import { useEffect, useRef, useState } from 'react';

interface CountUpProps {
  value: string;
  duration?: number;
  className?: string;
}

function parseValue(value: string): { end: number; suffix: string; prefix: string } | null {
  const match = value.match(/^(\D*)(\d+)(.*)$/);
  if (!match) return null;
  return { prefix: match[1], end: parseInt(match[2], 10), suffix: match[3] };
}

const CountUp = ({ value, duration = 1500, className }: CountUpProps) => {
  const parsed = parseValue(value);
  const [count, setCount] = useState(parsed ? parsed.end : 0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!parsed || hasAnimated) return;

    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCount(parsed.end);
      setHasAnimated(true);
      return;
    }

    const prefersReducedMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setCount(parsed.end);
      setHasAnimated(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    setCount(0);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasAnimated) return;
        setHasAnimated(true);

        const end = parsed.end;
        const startTime = performance.now();
        let raf = 0;

        const animate = (now: number) => {
          const elapsed = now - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(Math.floor(eased * end));
          if (progress < 1) {
            raf = requestAnimationFrame(animate);
          } else {
            setCount(end);
          }
        };

        raf = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(raf);
      },
      { threshold: 0.3 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [parsed, duration, hasAnimated]);

  if (!parsed) {
    return <span className={className}>{value}</span>;
  }

  return (
    <span ref={ref} className={className} aria-label={value}>
      {parsed.prefix}
      {count}
      {parsed.suffix}
    </span>
  );
};

export default CountUp;
