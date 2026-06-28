import React from 'react';
import { Clock } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const ClassesSection: React.FC = () => {
  const { classes } = siteContent;

  return (
    <section id="classes" className="relative bg-Surface py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-12">
        {/* Heading */}
        <div className="text-center mb-16" data-reveal>
          <h2 className="font-heading text-5xl md:text-6xl text-Text mb-4 uppercase tracking-tight">
            {classes.heading}
          </h2>
          <p className="font-body text-xl text-Text-muted">
            {classes.subheading}
          </p>
        </div>

        {/* Classes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {classes.schedule.map((classItem, index) => (
            <div
              key={index}
              data-reveal
              style={{ animationDelay: `${index * 0.1}s` }}
              className="border-2 border-Border bg-Background overflow-hidden hover:border-Primary transition-all duration-300 group"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={classItem.image}
                  alt={classItem.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-Background via-Background/40 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-heading text-2xl md:text-3xl text-Text uppercase mb-3 tracking-tight">
                  {classItem.name}
                </h3>
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="text-Primary" size={18} strokeWidth={2} />
                  <span className="font-body text-sm text-Text-muted uppercase tracking-wide">
                    {classItem.times}
                  </span>
                </div>
                <p className="font-body text-base text-Text-muted leading-relaxed">
                  {classItem.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
