import React, { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import WhyInvest from './components/WhyInvest.jsx';
import Services from './components/Services.jsx';
import Projects from './components/Projects.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import Maintenance from './components/Maintenance.jsx';
import About from './components/About.jsx';
import CallToAction from './components/CallToAction.jsx';
import Footer from './components/Footer.jsx';
import ContactModal from './components/ContactModal.jsx';

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [contactContext, setContactContext] = useState<string | null>(null);

  const handleOpenContact = (context: string | null = null) => {
    setContactContext(context);
    setIsContactOpen(true);
  };
  const handleCloseContact = () => {
    setIsContactOpen(false);
    setContactContext(null);
  };

  return (
    <div id="topo" className="min-h-screen bg-base text-ink">
      <Navbar onOpenContact={handleOpenContact} />
      <main id="main-content">
        <Hero onOpenContact={handleOpenContact} />
        <WhyInvest />
        <Services onOpenContact={handleOpenContact} />
        <Projects onOpenContact={handleOpenContact} />
        <HowItWorks onOpenContact={handleOpenContact} />
        <Maintenance onOpenContact={handleOpenContact} />
        <About />
        <CallToAction onOpenContact={handleOpenContact} />
      </main>
      <Footer onOpenContact={handleOpenContact} />
      <ContactModal isOpen={isContactOpen} onClose={handleCloseContact} initialContext={contactContext} />
    </div>
  );
}
