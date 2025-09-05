// components/HeroSlider.jsx
"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslation } from "../utils/useTranslation";

export default function HeroSlider({ slides = [] }) {
  const [index, setIndex] = useState(0);
  const timer = useRef(null);
  const { t, locale } = useTranslation();

  const next = () => setIndex((i) => (i + 1) % slides.length);
  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);

  useEffect(() => {
    if (!slides.length) return;
    timer.current = setInterval(next, 6000);
    return () => clearInterval(timer.current);
  }, [slides.length]);

  if (!slides.length) {
    slides = [
      {
        id: 1,
        type: "image",
  src: "/hero/slide1.jpg",
        title: t('hero.welcomeTitle'),
        subtitle: t('hero.welcomeSubtitle'),
  personImage: "/team/ahmed.png"
      },
      {
        id: 2,
        type: "image",
  src: "/hero/slide2.jpg",
        title: t('hero.techExpertsTitle'),
        subtitle: t('hero.techExpertsSubtitle'),
  personImage: "/team/sarah.png"
      }
    ];
  }

  return (
    <section className="relative w-full h-screen bg-gradient-to-r from-brown-900 via-brown-800 to-brown-700 overflow-hidden">
      {/* Background Image/Video Layer */}
      <div className="absolute inset-0">
        {slides.map((slide, i) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
          >
            {slide.type === "video" ? (
              <video
                src={slide.src}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              />
            ) : (
              <img
                src={slide.src}
                alt=""
                className="w-full h-full object-cover opacity-30"
              />
            )}
          </div>
        ))}
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      </div>

      {/* Content Grid */}
      <div className="relative z-10 h-full">
        <div className="container mx-auto px-4 h-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full items-center">

            {/* Left Content */}
            <div className={`flex flex-col justify-center space-y-6 ${locale === 'ar' ? 'text-right' : 'text-left'}`}>
              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                  {slides[index]?.title}
                </h1>
                <p className="text-lg md:text-xl text-gray-200 max-w-lg">
                  {slides[index]?.subtitle}
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-brown-600 hover:bg-brown-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200">
                  {locale === 'ar' ? 'احجز موعد' : 'Book Appointment'}
                </button>
                <button className="border-2 border-white text-white hover:bg-white hover:text-brown-800 px-8 py-3 rounded-lg font-semibold transition-colors duration-200">
                  {locale === 'ar' ? 'تعرف على المزيد' : 'Learn More'}
                </button>
              </div>
            </div>

            {/* Right Content - Person Image */}
            <div className="hidden lg:flex justify-center items-center">
              <div className="relative">
                <div className="w-80 h-80 rounded-full overflow-hidden border-4 border-white shadow-2xl">
                  <img
                    src={slides[index]?.personImage || "/team/avatar-placeholder.png"}
                    alt="Team member"
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Decorative elements */}
                <div className="absolute -top-4 -right-4 w-20 h-20 bg-brown-500 rounded-full opacity-20"></div>
                <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-white rounded-full opacity-30"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Dots */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`w-3 h-3 rounded-full transition-colors duration-200 ${
              i === index ? 'bg-white' : 'bg-white bg-opacity-50'
            }`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Arrow Navigation */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-30 hover:bg-opacity-50 text-white p-3 rounded-full transition-colors duration-200 z-20"
        aria-label="Previous slide"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        onClick={next}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-30 hover:bg-opacity-50 text-white p-3 rounded-full transition-colors duration-200 z-20"
        aria-label="Next slide"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Pause/Play Control */}
      <button
        onClick={() => {
          if (timer.current) {
            clearInterval(timer.current);
            timer.current = null;
          } else {
            timer.current = setInterval(next, 6000);
          }
        }}
        className="absolute bottom-8 right-8 bg-black bg-opacity-30 hover:bg-opacity-50 text-white p-2 rounded-full transition-colors duration-200 z-20"
        aria-label={timer.current ? "Pause slideshow" : "Resume slideshow"}
      >
        {timer.current ? (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/>
          </svg>
        ) : (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z"/>
          </svg>
        )}
      </button>
    </section>
  );
}
