
import React, { useState, useEffect } from 'react';

const slides = [
  {
    image: '/slid1.jpg',
    title: 'Your Health, Perfectly Managed.',
    subtitle: 'Experience healthcare everywhere you go. Professional consultations at your fingertips.'
  },
  {
    image: '/slid2.jpg',
    title: 'Expert Doctors, Anytime.',
    subtitle: 'Connect with specialized healthcare professionals from the comfort of your home.'
  },
  {
    image: '/slid3.jpg',
    title: 'Wellness & Prevention.',
    subtitle: 'Stay ahead of your health with AI-powered triage and proactive wellness tools.'
  }
];

const HeroSlideshow: React.FC<{ onAppointmentsClick: () => void }> = ({ onAppointmentsClick }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleServicesScroll = () => {
    const target = document.getElementById('services-section');
    if (target) {
        const offset = 80; // Account for fixed header
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = target.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-[340px] overflow-hidden bg-[#1d382d] sm:h-[500px] md:h-[560px]">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {/* Image Overlay */}
          <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#102b20]/85 via-[#102b20]/55 to-[#102b20]/10" />
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover transition-transform duration-[10s] ease-linear transform scale-110 active-slide-zoom"
            style={{ transform: index === currentSlide ? 'scale(1.0)' : 'scale(1.1)' }}
          />
          
          <div className="absolute inset-0 z-20 flex items-center pt-10 sm:pt-0">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-left">
              <div className={`max-w-2xl transition-all duration-700 delay-300 transform ${
                index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}>
                <h1 className="mb-4 font-serif text-4xl leading-[1.02] tracking-[-.045em] text-white sm:mb-6 sm:text-5xl md:text-6xl">
                  {slide.title.split(',').map((part, i, parts) => (
                    <span key={i}>
                      {part}{i < parts.length - 1 ? ',' : ''}
                      {i < parts.length - 1 && <br className="hidden md:block" />}
                    </span>
                  ))}
                </h1>
                <p className="mb-6 max-w-lg text-base font-medium leading-relaxed text-white/85 sm:mb-8 sm:text-lg md:text-xl">
                  {slide.subtitle}
                </p>
                <div className="flex flex-wrap gap-3 sm:gap-4">
                  <button
                    onClick={onAppointmentsClick}
                    className="rounded-full bg-[#c4d69d] px-6 py-3 text-sm font-bold text-[#19372d] shadow-lg shadow-black/10 transition-all hover:bg-[#d4e2b6] active:scale-95 sm:px-8 sm:py-4 sm:text-base"
                  >
                    My Appointments
                  </button>
                  <button
                    onClick={handleServicesScroll}
                    className="hidden rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition-all hover:bg-white/20 active:scale-95 sm:flex sm:px-8 sm:py-4 sm:text-base"
                  >
                    Explore Services
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Slide Indicators - Hidden on small mobile */}
      <div className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 z-30 hidden xs:flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2 transition-all duration-300 rounded-full ${
              index === currentSlide ? 'w-10 bg-[#c4d69d]' : 'w-2 bg-white/35 hover:bg-white/60'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlideshow;
