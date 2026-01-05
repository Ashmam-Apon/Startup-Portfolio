import React, { useState, useEffect } from 'react';
import { useContent } from '../context/ContentContext';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

export const Hero: React.FC = () => {
  const { data } = useContent();
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % data.heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [data.heroSlides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % data.heroSlides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + data.heroSlides.length) % data.heroSlides.length);

  if (data.heroSlides.length === 0) return null;

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-gray-900">
      {/* Background Images */}
      {data.heroSlides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-60' : 'opacity-0'
          }`}
        >
          <img 
            src={slide.imageUrl} 
            alt={slide.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <div className="space-y-6 animate-fade-in-up">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white drop-shadow-lg">
            {data.heroSlides[currentSlide].title}
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-2xl mx-auto drop-shadow-md">
            {data.heroSlides[currentSlide].subtitle}
          </p>
          <div className="pt-4">
            <a
              href={data.heroSlides[currentSlide].ctaLink}
              className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-full text-white bg-primary-600 hover:bg-primary-700 md:text-lg transition-transform hover:scale-105 shadow-lg"
            >
              {data.heroSlides[currentSlide].ctaText}
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Controls */}
      <button 
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-colors text-white z-20"
        title="Previous slide"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-8 h-8" />
      </button>
      <button 
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-colors text-white z-20"
        title="Next slide"
        aria-label="Next slide"
      >
        <ChevronRight className="w-8 h-8" />
      </button>
      
      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-2 z-20">
        {data.heroSlides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              idx === currentSlide ? 'bg-primary-500 w-8' : 'bg-white/50 hover:bg-white'
            }`}
            title={`Go to slide ${idx + 1}`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
};
