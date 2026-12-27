import React, { useEffect, useState } from 'react';

interface TopicPreloaderProps {
  title: string;
  subtitle?: string;
  durationMs?: number;
}

export const TopicPreloader: React.FC<TopicPreloaderProps> = ({
  title,
  subtitle = 'JD Group India • Belagavi, Karnataka',
  durationMs = 2700,
}) => {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    const fadeTimer = window.setTimeout(() => {
      setFading(true);
    }, durationMs);

    const hideTimer = window.setTimeout(() => {
      setVisible(false);
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    }, durationMs + 450);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [title, durationMs]);

  if (!visible) return null;

  return (
    <>
      <style>{`
        @keyframes topic-ring-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes topic-bar-fill {
          from { width: 0%; }
          to { width: 100%; }
        }
        @keyframes topic-fade-up {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .topic-spin-anim {
          animation: topic-ring-spin 1.05s linear infinite;
        }
        .topic-bar-anim {
          animation: topic-bar-fill ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .topic-fade-anim {
          animation: topic-fade-up 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
      `}</style>
      <div
        role="status"
        aria-label={`Loading ${title}`}
        className={`fixed inset-0 w-screen h-screen z-[99990] bg-[#F7F6F2] flex flex-col items-center justify-center px-6 transition-opacity duration-[450ms] ${
          fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <div
          className="absolute inset-0 pointer-events-none opacity-65"
          style={{
            backgroundSize: '48px 48px',
            backgroundImage:
              'linear-gradient(to right, rgba(13, 36, 30, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(13, 36, 30, 0.04) 1px, transparent 1px)',
          }}
        />

        <div className="relative flex flex-col items-center text-center max-w-lg w-full">
          {/* Circular JD Group Logo Badge inside Thin Spinning Executive Emerald Ring */}
          <div className="relative w-[132px] h-[132px] flex items-center justify-center mb-7">
            <div
              aria-hidden="true"
              className="topic-spin-anim absolute inset-0 rounded-full border-[3px] border-transparent border-t-[#0F5132]"
            />
            <div
              className="relative w-[118px] h-[118px] rounded-full bg-white flex items-center justify-center p-4 border border-[#E2DFD7]"
              style={{ boxShadow: '0 8px 24px rgba(13, 36, 30, 0.08)' }}
            >
              <img
                src="/images/jd-logo.jpg"
                alt="JD Group India Logo"
                className="w-full h-full object-contain block"
              />
            </div>
          </div>

          {/* Bold Uppercase Topic Name in Deep Forest Ink */}
          <h2 className="topic-fade-anim font-display text-xl sm:text-2xl font-bold uppercase tracking-[0.15em] text-[#0D241E]">
            {title}
          </h2>

          <p className="topic-fade-anim text-xs sm:text-sm font-mono-tech text-[#3F4643] mt-2">
            {subtitle}
          </p>

          {/* Thin Horizontal Loading Bar (Emerald + Muted Brass tip glow) */}
          <div className="w-56 sm:w-64 h-[3px] bg-[#E2DFD7] rounded-full overflow-hidden mt-6">
            <div
              className="topic-bar-anim h-full rounded-full"
              style={{
                background: 'linear-gradient(90deg, #0F5132 0%, #0F5132 82%, #B59449 100%)',
                boxShadow: '0 0 8px rgba(181, 148, 73, 0.45)',
              }}
            />
          </div>
        </div>
      </div>
    </>
  );
};
