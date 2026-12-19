import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutAgent from './components/AboutAgent';
import FeaturedProperty from './components/FeaturedProperty';
import UnitTypes from './components/UnitTypes';
import Amenities from './components/Amenities';
import WhyWorkWithMe from './components/WhyWorkWithMe';
import PropertyGallery from './components/PropertyGallery';
import CallToAction from './components/CallToAction';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  const [preselectedUnit, setPreselectedUnit] = useState('');
  const [prefilledMessage, setPrefilledMessage] = useState('');

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectUnit = (unitName) => {
    setPreselectedUnit(unitName);
    setPrefilledMessage(
      `Hello Jaydel, I would like to inquire about the ${unitName} at Kalea Heights, including current availability, floor area, and payment options.`
    );
    scrollToContact();
  };

  const handleScheduleConsultation = () => {
    setPrefilledMessage(
      'Hello Jaydel, I would like to schedule a consultation and property presentation for Kalea Heights in Cebu City.'
    );
    scrollToContact();
  };

  return (
    <div className="min-h-screen bg-ivory text-charcoal">
      {/* Skip to content link for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-gold focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-widest focus:text-charcoal"
      >
        Skip to main content
      </a>

      <Navbar onInquireClick={scrollToContact} />

      <main id="main-content">
        <Hero />
        <AboutAgent />
        <FeaturedProperty />
        <UnitTypes onSelectUnit={handleSelectUnit} />
        <Amenities />
        <WhyWorkWithMe />
        <PropertyGallery />
        <CallToAction onScheduleConsultation={handleScheduleConsultation} />
        <ContactSection
          preselectedUnit={preselectedUnit}
          prefilledMessage={prefilledMessage}
        />
      </main>

      <Footer />
    </div>
  );
}
