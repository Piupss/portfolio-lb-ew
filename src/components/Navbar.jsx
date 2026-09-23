import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, MessageSquare, ArrowRight, Code2 } from 'lucide-react';

export default function Navbar({ onOpenContact }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Serviços', href: '#servicos' },
    { label: 'Projetos', href: '#projetos' },
    { label: 'Como Funciona', href: '#como-funciona' },
    { label: 'Sobre Nós', href: '#sobre-nos' },
  ];

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const navOffset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'glass-nav border-b border-white/10 py-3.5 shadow-2xl shadow-black/40'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <a
            id="brand-logo"
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group flex items-center gap-2.5 text-decoration-none"
            aria-label="DevAiFlow Home"
          >
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#22D3EE] to-[#0EA5E9] text-white shadow-md shadow-[#22D3EE]/30 transition-transform duration-300 group-hover:scale-105">
              <Code2 className="h-5 w-5 text-white" />
              <img
                src="/logo.png"
                alt="DevAiFlow"
                className="absolute -bottom-1.5 -left-1.5 h-5 w-5 rounded-full border-2 border-[#22D3EE] object-cover shadow-md"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-xl font-extrabold tracking-tight text-[#22D3EE] transition-colors group-hover:text-[#67E8F9]">
                DevAiFlow
              </span>
              <span className="text-[10px] font-medium tracking-wider uppercase text-white/50">
                Dev Web · Nerópolis
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav id="desktop-nav" className="hidden md:flex items-center gap-1 rounded-full border border-white/10 bg-[#121212]/80 px-4 py-1.5 backdrop-blur-md shadow-inner shadow-white/5">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="rounded-full px-4 py-1.5 text-sm font-medium text-white/70 transition-colors duration-200 hover:bg-white/10 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden md:flex items-center gap-3">
            <button
              id="navbar-contact-cta-btn"
              onClick={() => onOpenContact('Navbar')}
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-[#7C3AED] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#7C3AED]/25 transition-all duration-300 hover:bg-[#6D28D9] hover:shadow-[#7C3AED]/40 active:scale-95"
            >
              <MessageSquare className="h-4 w-4 transition-transform group-hover:rotate-12" />
              <span>Fale Conosco</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#161616] text-white/80 transition-colors hover:border-[#22D3EE] hover:text-white"

            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-drawer-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-b border-white/10 bg-[#121212]/95 backdrop-blur-xl md:hidden"
          >
            <div className="space-y-1.5 px-4 pt-3 pb-6 sm:px-6">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="block rounded-xl px-4 py-2.5 text-base font-medium text-white/80 transition-colors hover:bg-white/5 hover:text-[#22D3EE]"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3">
                <button
                  id="mobile-contact-cta-btn"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenContact('Menu Mobile');
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#7C3AED] py-3 text-center text-sm font-semibold text-white shadow-md shadow-[#7C3AED]/30 transition-colors hover:bg-[#6D28D9]"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>Fale Conosco</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
