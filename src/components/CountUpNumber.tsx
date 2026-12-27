import React, { useEffect, useRef, useState } from 'react';

interface CountUpNumberProps {
  end: number;
  durationMs?: number;
  prefix?: string;
  suffix?: string;
  formatLocale?: boolean;
}

export const CountUpNumber: React.FC<CountUpNumberProps> = ({
  end,
  durationMs = 1100,
  prefix = '',
  suffix = '',
  formatLocale = true,
}) => {
  const [display, setDisplay] = useState<number>(0);
  const hasAnimatedRef = useRef(false);
  const spanRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = spanRef.current;
    if (!el || hasAnimatedRef.current) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      hasAnimatedRef.current = true;
      setDisplay(end);
      return;
    }

    const startAnimation = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const t = Math.min(1, elapsed / durationMs);
        // Executive ease-out curve
        const eased = 1 - Math.pow(1 - t, 3);
        setDisplay(Math.round(eased * end));
        if (t < 1) {
          requestAnimationFrame(step);
        } else {
          setDisplay(end);
        }
      };

      requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          startAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [end, durationMs]);

  const formatted = formatLocale ? display.toLocaleString('en-US') : String(display);

  return (
    <span ref={spanRef}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};
