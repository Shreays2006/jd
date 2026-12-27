import React, { useEffect, useState } from 'react';

export const ScrollProgressBar: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const [topOffset, setTopOffset] = useState(0);

  useEffect(() => {
    const updateHeaderOffset = () => {
      const header = document.querySelector('header');
      if (header) {
        setTopOffset(header.getBoundingClientRect().height);
      }
    };

    updateHeaderOffset();
    const header = document.querySelector('header');
    let resizeObserver: ResizeObserver | null = null;
    if (header && typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(updateHeaderOffset);
      resizeObserver.observe(header);
    }
    window.addEventListener('resize', updateHeaderOffset, { passive: true });

    const onScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      const pct = Math.min(1, Math.max(0, scrollTop / docHeight));
      setProgress(pct);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updateHeaderOffset);
      resizeObserver?.disconnect();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed left-0 right-0 h-[2.5px] z-[49] bg-transparent pointer-events-none"
      style={{ top: `${topOffset}px` }}
    >
      <div
        className="h-full bg-[#B91C1C] origin-left transition-transform duration-75 ease-out"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
};
