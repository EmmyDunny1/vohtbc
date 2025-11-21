"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";

const slides = [
  {
    title: "Welcome To Voice Of His Coming Theological Bible College",
    subtitle: "Equipping Leaders for Kingdom Expansion",
    image:
      "https://images.unsplash.com/photo-1529655683826-aba9b3e77383?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Deep Theological Training Rooted in Scripture",
    subtitle: "Grow in Knowledge, Character & Ministry Grace",
    image:
      "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Raising Faithful Servants of Christ",
    subtitle: "Discover Your Calling & Spiritual Purpose",
    image:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);

  const nextSlide = () => {
    setIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  return (
    <section className="relative w-full h-[85vh] overflow-hidden rounded-b-3xl">
      {/* SLIDES */}
      <div
        className="flex w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.55,0.06,0.68,0.19)]"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {slides.map((slide, i) => (
          <div
            key={i}
            className="w-full h-full shrink-0 relative bg-center bg-cover"
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            {/* GRAY OVERLAY (soft adaptive tone) */}
            <div className="absolute inset-0 bg-linear-to-b from-black/50 via-gray-900/80 to-black/70"></div>

            {/* TEXT CONTENT */}
            <div className="relative z-20 flex flex-col items-center justify-center h-full text-center px-6">
              <h1 className="text-white font-extrabold text-3xl sm:text-4xl md:text-6xl drop-shadow-xl">
                {slide.title}
              </h1>
              <p className="text-gray-200 mt-4 text-lg sm:text-xl md:text-2xl max-w-2xl">
                {slide.subtitle}
              </p>
        <Link href="/programs">
              <button className="mt-6 bg-white/20 backdrop-blur-md text-white border border-white/30 py-3 px-6 rounded-full hover:bg-white/30 transition">
                Explore Programs
              </button>
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* LEFT BUTTON */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white p-3 rounded-full transition"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      {/* RIGHT BUTTON */}
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white p-3 rounded-full transition"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* DOTS */}
      <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-3">
        {slides.map((_, i) => (
          <div
            key={i}
            onClick={() => setIndex(i)}
            className={`w-3 h-3 rounded-full cursor-pointer transition-all ${
              index === i ? "bg-white" : "bg-white/40"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
