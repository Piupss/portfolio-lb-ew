import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, MessageCircle, FileText, Download, ArrowUpRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { DEVELOPERS } from '../data/content.js';

export default function ContactModal({ isOpen, onClose, initialContext = null }) {
  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div 
          id="contact-modal-backdrop" 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          {/* Backdrop with dark blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/85 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            id="contact-modal-container"
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-[#121212] p-6 sm:p-8 text-white shadow-2xl z-10 glow-primary"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Ambient background glow */}
            <div className="pointer-events-none absolute -right-24 -top-24 h-48 w-48 rounded-full bg-[#22D3EE]/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 h-48 w-48 rounded-full bg-[#7C3AED]/10 blur-3xl" />

            {/* Header with Close Button */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#22D3EE]/30 bg-[#22D3EE]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Atendimento Direto
                </div>
                <h3 className="mt-3 text-2xl font-bold font-display tracking-tight text-white sm:text-3xl">
                  Vamos conversar?
                </h3>
                <p className="mt-1.5 text-sm text-white/70">
                  {initialContext 
                    ? `Interesse em: ${initialContext}. Escolha uma opção abaixo:`
                    : 'Fale diretamente com os desenvolvedores ou baixe nosso resumo de serviços:'}
                </p>
              </div>

              <button
                id="close-contact-modal-btn"
                onClick={onClose}
                aria-label="Fechar modal"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white/70 transition-colors hover:border-[#22D3EE] hover:bg-[#22D3EE]/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Contact Options Cards */}
            <div className="mt-6 space-y-3.5">
              {/* Option 1: Lucas */}
              <a
                id="contact-lucas-card"
                href={DEVELOPERS.lucas.directUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-white/10 bg-[#161616] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#22D3EE] hover:bg-[#1a1a1a] hover:shadow-lg hover:shadow-[#22D3EE]/5"
              >
                <div className="flex items-center gap-3.5">
                  <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#22D3EE]/10 text-[#22D3EE] border border-[#22D3EE]/30">
                    <MessageCircle className="h-6 w-6 transition-transform group-hover:scale-110" />
                    <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-[#161616] bg-emerald-500" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-white group-hover:text-[#22D3EE] transition-colors">
                        Falar com Lucas
                      </span>
                      <span className="rounded-md bg-white/10 px-1.5 py-0.5 text-[10px] font-medium text-white/80">
                        {DEVELOPERS.lucas.instagram}
                      </span>
                    </div>
                    <p className="text-xs text-white/60 mt-0.5">
                      Desenvolvimento, arquitetura e implantação de sistemas
                    </p>
                  </div>
                </div>
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white/80 transition-colors group-hover:bg-[#22D3EE] group-hover:text-white">
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </a>

              {/* Option 2: Eric */}
              <a
                id="contact-eric-card"
                href={DEVELOPERS.eric.directUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-white/10 bg-[#161616] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#22D3EE] hover:bg-[#1a1a1a] hover:shadow-lg hover:shadow-[#22D3EE]/5"
              >
                <div className="flex items-center gap-3.5">
                  <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#22D3EE]/10 text-[#22D3EE] border border-[#22D3EE]/30">
                    <MessageCircle className="h-6 w-6 transition-transform group-hover:scale-110" />
                    <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-[#161616] bg-emerald-500" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-white group-hover:text-[#22D3EE] transition-colors">
                        Falar com Eric
                      </span>
                      <span className="rounded-md bg-white/10 px-1.5 py-0.5 text-[10px] font-medium text-white/80">
                        {DEVELOPERS.eric.instagram}
                      </span>
                    </div>
                    <p className="text-xs text-white/60 mt-0.5">
                      Desenvolvimento, integrações e implantação de sistemas
                    </p>
                  </div>
                </div>
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white/80 transition-colors group-hover:bg-[#22D3EE] group-hover:text-white">
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </a>

              {/* Option 3: Guilherme */}
              <a
                id="contact-guilherme-card"
                href={DEVELOPERS.guilherme.directUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-white/10 bg-[#161616] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#22D3EE] hover:bg-[#1a1a1a] hover:shadow-lg hover:shadow-[#22D3EE]/5"
              >
                <div className="flex items-center gap-3.5">
                  <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#22D3EE]/10 text-[#22D3EE] border border-[#22D3EE]/30">
                    <MessageCircle className="h-6 w-6 transition-transform group-hover:scale-110" />
                    <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-[#161616] bg-emerald-500" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-white group-hover:text-[#22D3EE] transition-colors">
                        Falar com Guilherme
                      </span>
                      <span className="rounded-md bg-white/10 px-1.5 py-0.5 text-[10px] font-medium text-white/80">
                        {DEVELOPERS.guilherme.instagram}
                      </span>
                    </div>
                    <p className="text-xs text-white/60 mt-0.5">
                      {DEVELOPERS.guilherme.role}
                    </p>
                  </div>
                </div>
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white/80 transition-colors group-hover:bg-[#22D3EE] group-hover:text-white">
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </a>

              {/* Option 4: Download Document */}
              <a
                id="download-services-doc-card"
                href="/orcamento-lb-ew.pdf"
                download="orcamento-lb-ew.pdf"
                className="group flex items-center justify-between rounded-xl border border-white/10 bg-[#161616] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7C3AED] hover:bg-[#1a1a1a] hover:shadow-lg hover:shadow-[#7C3AED]/5"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/[0.04] text-white/80 border border-white/10 group-hover:border-[#7C3AED]/50 group-hover:text-[#7C3AED]">
                    <FileText className="h-6 w-6 transition-transform group-hover:scale-110" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-white group-hover:text-[#7C3AED] transition-colors">
                        Baixar Documento de Serviços
                      </span>
                      <span className="rounded-md bg-emerald-500/10 border border-emerald-500/30 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-400">
                        PDF
                      </span>
                    </div>
                    <p className="text-xs text-white/60 mt-0.5">
                      Resumo estruturado de modelos, etapas e diferenciais
                    </p>
                  </div>
                </div>
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white/80 transition-colors group-hover:bg-[#7C3AED] group-hover:text-white">
                  <Download className="h-4 w-4" />
                </div>
              </a>
            </div>

            {/* Micro guarantee footer */}
            <div className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-white/[0.04] p-3 text-center text-xs text-white/70 border border-white/10">
              <CheckCircle2 className="h-4 w-4 text-[#22D3EE] shrink-0" />
              <span>Atendimento personalizado e sem intermediários em Nerópolis, GO.</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}