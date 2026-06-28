import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const ContactSection: React.FC = () => {
  const { contact } = siteContent;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, this would send to an API
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="relative bg-Surface py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-12">
        {/* Heading */}
        <div className="text-center mb-16" data-reveal>
          <h2 className="font-heading text-5xl md:text-6xl text-Text mb-4 uppercase tracking-tight">
            {contact.heading}
          </h2>
          <p className="font-body text-xl text-Text-muted">
            {contact.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Map & Contact Info */}
          <div className="space-y-6" data-reveal>
            {/* Map Image */}
            <div className="relative h-[300px] border-2 border-Border overflow-hidden">
              <img
                src={contact.mapUrl}
                alt="Raw Power location"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Contact Details */}
            <div className="border-2 border-Border bg-Background p-6 space-y-6">
              {/* Address */}
              <div className="flex items-start gap-4">
                <MapPin className="text-Primary flex-shrink-0 mt-1" size={24} strokeWidth={2} />
                <div>
                  <h3 className="font-heading text-xl text-Text uppercase mb-1 tracking-tight">
                    ADDRESS
                  </h3>
                  <p className="font-body text-base text-Text-muted">
                    {contact.address.street}<br />
                    {contact.address.city}, {contact.address.state} {contact.address.zip}
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <Phone className="text-Primary flex-shrink-0 mt-1" size={24} strokeWidth={2} />
                <div>
                  <h3 className="font-heading text-xl text-Text uppercase mb-1 tracking-tight">
                    PHONE
                  </h3>
                  <a
                    href={contact.phoneLink}
                    className="font-body text-base text-Text-muted hover:text-Primary transition-colors"
                  >
                    {contact.phone}
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <Mail className="text-Primary flex-shrink-0 mt-1" size={24} strokeWidth={2} />
                <div>
                  <h3 className="font-heading text-xl text-Text uppercase mb-1 tracking-tight">
                    EMAIL
                  </h3>
                  <a
                    href={contact.emailLink}
                    className="font-body text-base text-Text-muted hover:text-Primary transition-colors"
                  >
                    {contact.email}
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4">
                <Clock className="text-Primary flex-shrink-0 mt-1" size={24} strokeWidth={2} />
                <div>
                  <h3 className="font-heading text-xl text-Text uppercase mb-2 tracking-tight">
                    HOURS
                  </h3>
                  <div className="space-y-1">
                    {contact.hours.map((hour, index) => (
                      <div key={index} className="font-body text-base text-Text-muted">
                        <span className="font-medium text-Text">{hour.days}:</span> {hour.time}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div data-reveal style={{ animationDelay: '0.2s' }}>
            <div className="border-2 border-Border bg-Background p-8">
              <h3 className="font-heading text-3xl text-Text uppercase mb-6 tracking-tight">
                GET IN TOUCH
              </h3>

              {submitted ? (
                <div className="bg-Primary/10 border-2 border-Primary p-6 text-center">
                  <p className="font-body text-lg text-Primary font-semibold">
                    Thanks! We'll be in touch soon.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="name"
                      className="block font-body text-sm font-medium text-Text uppercase tracking-wide mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-Surface border-2 border-Border px-4 py-3 font-body text-base text-Text focus:border-Primary focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block font-body text-sm font-medium text-Text uppercase tracking-wide mb-2"
                    >
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-Surface border-2 border-Border px-4 py-3 font-body text-base text-Text focus:border-Primary focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="phone"
                      className="block font-body text-sm font-medium text-Text uppercase tracking-wide mb-2"
                    >
                      Phone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-Surface border-2 border-Border px-4 py-3 font-body text-base text-Text focus:border-Primary focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="message"
                      className="block font-body text-sm font-medium text-Text uppercase tracking-wide mb-2"
                    >
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full bg-Surface border-2 border-Border px-4 py-3 font-body text-base text-Text focus:border-Primary focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full bg-Primary text-Background py-4 font-body font-semibold text-base uppercase tracking-wide hover:translate-y-[-2px] hover:shadow-[0_8px_30px_rgba(255,107,0,0.4)] transition-all duration-300"
                  >
                    {contact.formCta}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
