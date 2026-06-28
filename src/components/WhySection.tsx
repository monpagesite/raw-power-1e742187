import React from 'react';
import { Dumbbell, Users, TrendingUp, LucideIcon } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap: Record<string, LucideIcon> = {
  Dumbbell,
  Users,
  TrendingUp,
};

export const WhySection: React.FC = () => {
  const { why } = siteContent;

  return (
    <section id="why" className="relative bg-Surface py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-12">
        {/* Heading */}
        <div className="text-center mb-16" data-reveal>
          <h2 className="font-heading text-5xl md:text-6xl text-Text mb-4 uppercase tracking-tight">
            {why.heading}
          </h2>
          <p className="font-body text-xl text-Text-muted">
            {why.subheading}
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {why.cards.map((card, index) => {
            const Icon = iconMap[card.icon];
            return (
              <div
                key={index}
                data-reveal
                style={{ animationDelay: `${index * 0.1}s` }}
                className="border-2 border-Border bg-Background p-8 hover:border-Primary transition-all duration-300 group"
              >
                <Icon
                  className="text-Primary mb-6"
                  size={48}
                  strokeWidth={1.5}
                />
                <div className="font-heading text-5xl text-Primary mb-4 uppercase">
                  {card.stat}
                </div>
                <h3 className="font-heading text-2xl text-Text uppercase mb-3 tracking-tight">
                  {card.title}
                </h3>
                <p className="font-body text-base text-Text-muted leading-relaxed">
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
