/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useSuperMarketStore } from '../store';

interface BannerSliderProps {
  onCategorySelect: (categoryId: string) => void;
}

export default function BannerSlider({ onCategorySelect }: BannerSliderProps) {
  const { banners } = useSuperMarketStore();
  const activeBanners = banners.filter(b => b.isActive);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    if (activeBanners.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % activeBanners.length);
    }, 5000); // Auto rotate every 5s
    return () => clearInterval(interval);
  }, [activeBanners.length]);

  if (activeBanners.length === 0) return null;

  const nextSlide = () => {
    setCurrentSlide(prev => (prev + 1) % activeBanners.length);
  };

  const prevSlide = () => {
    setCurrentSlide(prev => (prev - 1 + activeBanners.length) % activeBanners.length);
  };

  const banner = activeBanners[currentSlide];

  return (
    <div className="relative w-full bg-indigo-900 overflow-hidden rounded-2xl shadow-sm border border-slate-200" id="promo-banner-slider">
      {/* Slide Image / Background */}
      <div className="w-full h-40 sm:h-48 md:h-52 relative flex items-center justify-between px-6 sm:px-12">
        <img
          src={banner.imageUrl}
          alt={banner.title}
          className="absolute right-0 top-0 bottom-0 w-1/2 h-full object-cover opacity-80 mix-blend-luminosity select-none pointer-events-none hidden md:block"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-950 via-indigo-900/95 to-indigo-850/60 z-0"></div>

        {/* Slide Content */}
        <div className="relative z-10 max-w-xl text-left flex flex-col justify-center h-full">
          <div>
            <span className="bg-indigo-500/80 text-white text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md mb-2 inline-block">
              Monthly Staples Offer
            </span>
            <h2 className="text-lg sm:text-2xl md:text-3xl font-sans font-black text-white leading-tight tracking-tight">
              {banner.title}
            </h2>
            <p className="text-slate-200 text-[11px] sm:text-xs mt-1 line-clamp-1 max-w-lg">
              {banner.subtitle}
            </p>
            {banner.linkCategoryId ? (
              <button
                onClick={() => onCategorySelect(banner.linkCategoryId!)}
                className="mt-3 px-4 py-1.5 bg-white text-indigo-700 hover:bg-slate-100 text-[11px] font-extrabold rounded-full transition-all cursor-pointer shadow-xs"
              >
                Shop Now
              </button>
            ) : (
              <button
                onClick={() => onCategorySelect('')}
                className="mt-3 px-4 py-1.5 bg-white text-indigo-700 hover:bg-slate-100 text-[11px] font-extrabold rounded-full transition-all cursor-pointer shadow-xs"
              >
                Shop Now
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      {activeBanners.length > 1 && (
        <>
          <button
            onClick={prevSlide}
            className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer z-20"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer z-20"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>

          {/* Dots Indicator */}
          <div className="absolute bottom-3 right-6 flex gap-1 z-20">
            {activeBanners.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`w-1.5 h-1.5 rounded-full transition-all cursor-pointer ${
                  currentSlide === idx ? 'bg-indigo-400 w-4' : 'bg-white/30'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
