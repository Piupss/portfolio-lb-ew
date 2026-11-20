import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowRight, Code2 } from 'lucide-react';
import { scrollToId } from './ui.jsx';

const NAV_LINKS = [
  { label: 'Serviços', href: '#servicos' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Como Funciona', href: '#como-funciona' },
  { label: 'Sobre Nós', href: '#sobre-nos' },
];

export default function Navbar({ onOpenContact }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (e, href) => { setOpen(false); scrollToId(e, href); };

  return (
    <header
      id="main-header"
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        isScrolled || open ? 'border-b border-line bg-base/90 backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-5 py-4 sm:px-8">
        <a
          id="brand-logo"
          href="#topo"
          onClick={(e) => { e.preventDefault(); setOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="flex items-center gap-3"
          aria-label="DevAiFlow — voltar ao topo"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-cyan text-base">
            <Code2 className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-[22px] font-bold tracking-tight text-ink">DevAiFlow</span>
            <span className="text-xs font-medium uppercase tracking-[0.08em] text-ink-3">Dev web · Nerópolis</span>
          </span>
        </a>

        <nav id="desktop-nav" aria-label="Principal" className="hidden items-center gap-10 md:flex">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={(e) => go(e, l.href)} className="text-[15px] font-medium text-ink-2 transition-colors hover:text-ink">
              {l.label}
            </a>
          ))}
        </nav>

        <button
          id="navbar-contact-cta-btn"
          onClick={() => onOpenContact('Navbar')}
          className="hidden items-center gap-2.5 rounded-xl bg-brand-violet px-6 py-3 text-[15px] font-semibold text-ink shadow-lg shadow-brand-violet/25 transition-colors hover:bg-brand-violet-hover md:inline-flex"
        >
          Fale Conosco <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
        </button>

        <button
          id="mobile-menu-toggle-btn"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          className="flex h-11 w-11 items-center justify-center rounded-xl text-ink md:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-drawer-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden md:hidden"
          >
            <nav aria-label="Menu móvel" className="flex flex-col gap-1 px-5 pb-6 pt-2">
              {NAV_LINKS.map((l) => (
                <a key={l.href} href={l.href} onClick={(e) => go(e, l.href)} className="rounded-xl px-4 py-3 text-base font-medium text-ink-2 hover:bg-raised hover:text-ink">
                  {l.label}
                </a>
              ))}
              <button
                id="mobile-contact-cta-btn"
                onClick={() => { setOpen(false); onOpenContact('Menu Mobile'); }}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-violet py-3.5 text-base font-semibold text-ink"
              >
                Fale Conosco <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
