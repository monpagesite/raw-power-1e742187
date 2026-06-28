import React from 'react';
import { siteContent } from '../lib/siteContent';

export const HeroSection: React.FC = () => {
  const { hero } = siteContent;

  const handleCtaClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center bg-Background overflow-hidden">
      {/* Noise texture overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative w-full">
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-12 py-20 md:py-0">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
            {/* Left Content - 60% */}
            <div className="lg:col-span-3 space-y-8" data-reveal>
              {/* Badge */}
              <div className="inline-block">
                <span className="text-xs uppercase tracking-[0.15em] text-Text-muted border-2 border-Border px-4 py-2 inline-block font-body font-medium">
                  {hero.badge}
                </span>
              </div>

              {/* Headline */}
              <h1 className="font-heading text-6xl md:text-7xl lg:text-8xl xl:text-9xl text-Text leading-[0.9] tracking-[-0.02em] uppercase">
                {hero.headline}
              </h1>

              {/* Subtext */}
              <p className="font-body text-lg md:text-xl text-Text-muted max-w-xl leading-relaxed">
                {hero.subtext}
              </p>

              {/* CTA Button */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <a
                  href="#contact"
                  onClick={handleCtaClick}
                  className="bg-Primary text-Background px-10 py-4 font-body font-semibold text-base uppercase tracking-wide hover:translate-y-[-2px] hover:shadow-[0_8px_30px_rgba(255,107,0,0.4)] transition-all duration-300"
                >
                  {hero.cta}
                </a>
                <a
                  href={hero.phoneLink}
                  className="font-body text-sm text-Text-muted hover:text-Primary transition-colors underline"
                >
                  Or call us: {hero.phone}
                </a>
              </div>
            </div>

            {/* Right Image - 40% */}
            <div className="lg:col-span-2 relative h-[400px] lg:h-[600px]" data-reveal>
              <div className="absolute inset-0 lg:absolute lg:right-[-20vw] lg:w-[40vw] lg:h-full">
                <img
                  src={hero.image}
                  alt={hero.imageAlt}
                  className="w-full h-full object-cover"
                />
                {/* Gradient overlay for blending on desktop */}
                <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-Background via-Background/60 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
