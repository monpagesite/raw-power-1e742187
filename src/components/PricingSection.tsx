import React from 'react';
import { Check } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const PricingSection: React.FC = () => {
  const { pricing } = siteContent;

  const handleCtaClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="pricing" className="relative bg-Background py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-12">
        {/* Heading */}
        <div className="text-center mb-16" data-reveal>
          <h2 className="font-heading text-5xl md:text-6xl text-Text mb-4 uppercase tracking-tight">
            {pricing.heading}
          </h2>
          <p className="font-body text-xl text-Text-muted">
            {pricing.subheading}
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {pricing.plans.map((plan, index) => (
            <div
              key={index}
              data-reveal
              style={{ animationDelay: `${index * 0.1}s` }}
              className={`border-2 bg-Surface p-8 transition-all duration-300 ${
                plan.featured
                  ? 'border-Primary shadow-[0_8px_30px_rgba(255,107,0,0.12)] md:scale-105'
                  : 'border-Border hover:border-Primary hover:shadow-[0_8px_30px_rgba(255,107,0,0.12)]'
              }`}
            >
              {/* Plan Name */}
              <h3 className="font-heading text-3xl text-Text uppercase mb-2 tracking-tight">
                {plan.name}
              </h3>

              {/* Price */}
              <div className="mb-6">
                <div className="font-heading text-6xl text-Primary mb-1">
                  {plan.price}
                </div>
                <div className="font-body text-sm text-Text-muted uppercase tracking-wide">
                  {plan.period}
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li
                    key={featureIndex}
                    className="flex items-start gap-3 font-body text-base text-Text-muted"
                  >
                    <Check
                      className="text-Primary flex-shrink-0 mt-0.5"
                      size={20}
                      strokeWidth={2.5}
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <a
                href="#contact"
                onClick={handleCtaClick}
                className={`block w-full py-3 text-center font-body font-semibold text-sm uppercase tracking-wide transition-all duration-300 ${
                  plan.featured
                    ? 'bg-Primary text-Background hover:translate-y-[-2px] hover:shadow-[0_8px_20px_rgba(255,107,0,0.3)]'
                    : 'border-2 border-Primary text-Primary hover:bg-Primary hover:text-Background'
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
