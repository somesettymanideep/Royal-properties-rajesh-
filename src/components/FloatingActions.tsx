import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function FloatingActions() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-center gap-3 sm:bottom-6 sm:right-6">
      {/* Scroll to Top */}
      <button
        type="button"
        onClick={handleScrollTop}
        aria-label="Scroll to top"
        className={`flex h-11 w-11 items-center justify-center rounded-full border border-gold/50 bg-[#00234B] text-gold-soft shadow-luxury transition-all duration-300 hover:bg-gold hover:text-navy hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
          showScrollTop
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : 'translate-y-3 opacity-0 pointer-events-none'
        }`}
      >
        <ArrowUp className="h-5 w-5" />
      </button>

      {/* WhatsApp */}
      <a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp (+91 98765 43210)"
        title="Chat with us on WhatsApp"
        className="flex h-14 w-14 items-center justify-center rounded-full shadow-luxury transition-transform duration-300 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
      >
        <img
          src="./images/WhatsApp-Icon.png"
          alt="WhatsApp"
          decoding="async"
          className="h-14 w-14 object-contain"
        />
      </a>
    </div>
  );
}
