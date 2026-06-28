import React, { useEffect } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { WhySection } from './components/WhySection';
import { PricingSection } from './components/PricingSection';
import { ClassesSection } from './components/ClassesSection';
import { FacilitySection } from './components/FacilitySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

function App() {
  useEffect(() => {
    // Scroll reveal animation setup
    const revealElements = document.querySelectorAll('[data-reveal]');

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    revealElements.forEach((el) => {
      revealObserver.observe(el);
    });

    return () => {
      revealElements.forEach((el) => {
        revealObserver.unobserve(el);
      });
    };
  }, []);

  return (
    <div className="min-h-screen bg-Background text-Text">
      <Header />
      <main>
        <HeroSection />
        <WhySection />
        <PricingSection />
        <ClassesSection />
        <FacilitySection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
