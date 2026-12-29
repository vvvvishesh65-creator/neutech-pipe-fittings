import React, { useEffect, useState } from 'react';
import { ChevronUp, MessageCircle } from 'lucide-react';
import { COMPANY } from '../data/siteData';

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 360);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="floating-actions-neutech">
      {showTop && (
        <button
          type="button"
          className="back-to-top-btn"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <ChevronUp size={22} />
        </button>
      )}
      <a
        href={COMPANY.whatsappUrl}
        target="_blank"
        rel="noreferrer"
        className="whatsapp-float-btn"
        aria-label="Chat on WhatsApp"
        title="Instant WhatsApp Quote"
      >
        <MessageCircle size={24} />
      </a>
    </div>
  );
}
