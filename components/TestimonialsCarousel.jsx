// components/TestimonialsCarousel.jsx
"use client";

import { useRef } from "react";
import { useTranslation } from '../utils/useTranslation';

export default function TestimonialsCarousel({ items = [] }) {
  const trackRef = useRef(null);
  const { t } = useTranslation();

  if (!items.length) {
    items = [
      {
        id: 1,
        name: "Mohammed Saif",
        role: "CEO/Company",
        quote: "testimonials.quote1",
        avatar: "/avatar-placeholder.png",
        logo: null
      }
    ];
  }

  const scrollByCard = (dir = 1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector("[data-card]");
    const w = card ? card.clientWidth + 24 : 320;
    el.scrollBy({ left: dir * w, behavior: "smooth" });
  };

  return (
    <section className="text-white min-h-[500px] relative" style={{ backgroundColor: '#8B614A' }}>
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-16">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            {t('testimonials.title')}
          </h2>
          <p className="text-white/80 text-lg max-w-4xl leading-relaxed">
            {t('testimonials.subtitle')}
          </p>
        </div>

        <div className="relative">
          <div
            ref={trackRef}
            className="flex gap-8 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4"
            role="region"
            aria-label="Client testimonials"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {items.map((c) => (
              <article
                key={c.id}
                data-card
                className="snap-start min-w-full flex-shrink-0 flex items-center gap-8 lg:gap-12"
              >
                <div className="flex-shrink-0">
                  <img
                    src={c.avatar || "/avatar-placeholder.png"}
                    alt={c.name}
                    className="w-64 h-96 lg:w-80 lg:h-[28rem] rounded-2xl object-cover shadow-2xl"
                  />
                </div>
                <div className="flex-1 max-w-2xl">
                  <p className="text-white text-xl lg:text-2xl leading-relaxed mb-8 font-light">
                    "{typeof c.quote === 'string' && c.quote.includes('.') ? t(c.quote) : c.quote}"
                  </p>
                  <div className="border-t border-white/20 pt-6">
                    <h3 className="text-2xl lg:text-3xl font-bold text-white mb-2">{c.name}</h3>
                    <p className="text-white/70 text-lg">{c.role}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="absolute bottom-8 right-0 flex gap-3">
            <button
              aria-label="Previous testimonial"
              onClick={() => scrollByCard(-1)}
              className="w-12 h-12 rounded-full bg-white/20 hover:bg-white/30 transition-all duration-200 flex items-center justify-center backdrop-blur-sm"
            >
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              aria-label="Next testimonial"
              onClick={() => scrollByCard(1)}
              className="w-12 h-12 rounded-full bg-white hover:bg-white/90 transition-all duration-200 flex items-center justify-center backdrop-blur-sm"
            >
              <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
