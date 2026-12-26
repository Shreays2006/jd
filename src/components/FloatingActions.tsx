import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

const WHATSAPP_URL =
  'https://wa.me/919611808001?text=Hello%2C%20I%20would%20like%20to%20know%20more%20about%20JD%20Ferrocast%20%2F%20JD%20Group%27s%20Grey%20Iron%2C%20Ductile%20Iron%20(S.G.%20Iron)%2C%20CNC%20Machining%2C%20and%20Elevator%20Traction%20solutions.%20Please%20share%20details%20regarding%20your%20products%20and%20capabilities.';

export const FloatingActions: React.FC = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY >= 300);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Floating Scroll-to-Top Button (stacked above WhatsApp on the same vertical axis) */}
      <div
        className={`fixed bottom-[82px] right-[16px] sm:bottom-[88px] sm:right-[24px] w-[52px] flex justify-center z-[9998] transition-all duration-300 ${
          showScrollTop
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        <button
          type="button"
          onClick={handleScrollTop}
          aria-label="Scroll to top"
          title="Back to top"
          className="w-[44px] h-[44px] rounded-full flex items-center justify-center bg-white/95 backdrop-blur-md border border-[#B91C1C] text-[#111827] hover:bg-[#B91C1C] hover:text-white shadow-lg shadow-[#111827]/15 transition-all duration-300 hover:scale-105 cursor-pointer"
        >
          <ArrowUp className="w-4 h-4 stroke-[2.25]" />
        </button>
      </div>

      {/* Floating WhatsApp Button (bottom-right) */}
      <div className="fixed bottom-[18px] right-[16px] sm:bottom-[24px] sm:right-[24px] z-[9999] group flex items-center">
        {/* Desktop Hover Tooltip */}
        <span className="hidden md:block mr-3 px-3 py-1.5 rounded-lg bg-[#111827] text-xs font-medium text-white shadow-xl whitespace-nowrap opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 pointer-events-none">
          Chat on WhatsApp
        </span>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="w-[52px] h-[52px] rounded-full flex items-center justify-center bg-[#25D366] text-white transition-transform duration-300 hover:scale-[1.08]"
          style={{ boxShadow: '0 6px 20px rgba(37, 211, 102, 0.35)' }}
        >
          <svg
            viewBox="0 0 32 32"
            fill="currentColor"
            aria-hidden="true"
            className="w-7 h-7"
          >
            <path d="M16.004 3.2c-7.06 0-12.804 5.744-12.804 12.804 0 2.257.59 4.46 1.71 6.4L3.09 29.05l6.81-1.787a12.75 12.75 0 0 0 6.104 1.553h.005c7.058 0 12.802-5.744 12.802-12.804S23.063 3.2 16.004 3.2Zm7.456 18.234c-.315.886-1.835 1.694-2.548 1.8-.65.097-1.474.138-2.38-.15-.55-.175-1.254-.408-2.155-.797-3.792-1.637-6.269-5.46-6.458-5.713-.19-.253-1.542-2.05-1.542-3.912 0-1.862.976-2.778 1.322-3.156.346-.378.756-.472 1.008-.472.252 0 .504.002.725.013.233.012.545-.089.853.65.315.756 1.071 2.616 1.165 2.805.095.189.158.41.032.662-.126.252-.189.41-.378.63-.189.22-.397.492-.567.66-.189.189-.386.394-.166.772.22.378.978 1.613 2.101 2.614 1.443 1.287 2.66 1.686 3.038 1.875.378.189.598.157.819-.095.22-.252.945-1.102 1.197-1.48.252-.378.504-.315.85-.189.346.126 2.205 1.04 2.583 1.229.378.189.63.284.725.441.094.158.094.914-.221 1.8Z" />
          </svg>
        </a>
      </div>
    </>
  );
};
