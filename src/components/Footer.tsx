import React from 'react';
import { Instagram, Facebook, Twitter, Youtube, LucideIcon } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap: Record<string, LucideIcon> = {
  Instagram,
  Facebook,
  Twitter,
  Youtube,
};

export const Footer: React.FC = () => {
  const { footer, contact } = siteContent;

  const handleNavClick = (href: string) => {
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="relative bg-Background border-t-2 border-Border py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div>
            <h3 className="font-heading text-3xl text-Primary mb-4 uppercase tracking-tight">
              {siteContent.brand.name}
            </h3>
            <p className="font-body text-base text-Text-muted mb-6 leading-relaxed">
              {footer.tagline}
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-4">
              {footer.social.map((social) => {
                const Icon = iconMap[social.icon];
                return (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-Text-muted hover:text-Primary transition-colors"
                    aria-label={social.platform}
                  >
                    <Icon size={24} strokeWidth={2} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-xl text-Text uppercase mb-4 tracking-tight">
              QUICK LINKS
            </h4>
            <ul className="space-y-2">
              {footer.quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="font-body text-base text-Text-muted hover:text-Primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-xl text-Text uppercase mb-4 tracking-tight">
              CONTACT
            </h4>
            <ul className="space-y-2 font-body text-base text-Text-muted">
              <li>
                {contact.address.street}<br />
                {contact.address.city}, {contact.address.state} {contact.address.zip}
              </li>
              <li>
                <a
                  href={contact.phoneLink}
                  className="hover:text-Primary transition-colors"
                >
                  {contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={contact.emailLink}
                  className="hover:text-Primary transition-colors"
                >
                  {contact.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-heading text-xl text-Text uppercase mb-4 tracking-tight">
              HOURS
            </h4>
            <ul className="space-y-2 font-body text-base text-Text-muted">
              {contact.hours.map((hour, index) => (
                <li key={index}>
                  <span className="font-medium text-Text">{hour.days}</span><br />
                  {hour.time}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-Border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="font-body text-sm text-Text-muted">
              {footer.copyright}
            </p>
            <div className="flex items-center gap-6">
              {footer.legal.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="font-body text-sm text-Text-muted hover:text-Primary transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
