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
import { MessageCircle } from 'lucide-react';

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [contactContext, setContactContext] = useState(null);

  const handleOpenContact = (context = null) => {
    setContactContext(context);
    setIsContactOpen(true);
  };

  const handleCloseContact = () => {
    setIsContactOpen(false);
    setContactContext(null);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-[#F27A1A] selection:text-white">
      {/* 1. Fixed Top Navbar */}
      <Navbar onOpenContact={handleOpenContact} />

      <main id="main-content">
        {/* 2. Hero Section (Dark) */}
        <Hero onOpenContact={handleOpenContact} />

        {/* 3. Por Que Investir (Light Section) */}
        <WhyInvest onOpenContact={handleOpenContact} />

        {/* 4. Serviços (Dark Section) */}
        <Services onOpenContact={handleOpenContact} />

        {/* 5. Projetos / Portfólio (Light Section) */}
        <Projects onOpenContact={handleOpenContact} />

        {/* 6. Como Funciona (Dark Section) */}
        <HowItWorks onOpenContact={handleOpenContact} />

        {/* 7. Suporte Contínuo / Manutenção (Light Section) */}
        <Maintenance onOpenContact={handleOpenContact} />

        {/* 8. Sobre Nós (Dark Section) */}
        <About onOpenContact={handleOpenContact} />

        {/* 9. CTA Final (Dark with Highlight Glow) */}
        <CallToAction onOpenContact={handleOpenContact} />
      </main>

      {/* 10. Footer */}
      <Footer onOpenContact={handleOpenContact} />

      {/* 11. Floating Quick Action Button */}
      <button
        id="floating-quick-contact-btn"
        onClick={() => handleOpenContact('Botão Flutuante')}
        aria-label="Abrir opções de contato"
        className="fixed bottom-6 right-6 z-30 flex h-13 w-13 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#F27A1A] text-white shadow-2xl shadow-[#F27A1A]/50 transition-all duration-300 hover:scale-110 hover:bg-[#D96811] active:scale-95 group"
      >
        <MessageCircle className="h-6 w-6 transition-transform group-hover:rotate-12" />
        <span className="sr-only">Falar com Desenvolvedores</span>
      </button>

      {/* 12. Central Contact Modal */}
      <ContactModal
        isOpen={isContactOpen}
        onClose={handleCloseContact}
        initialContext={contactContext}
      />
    </div>
  );
}
