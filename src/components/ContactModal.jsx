import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, MessageCircle, FileText, Download, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { DEVELOPERS } from '../data/content.js';

const OPTIONS = [
  { id: 'lucas', dev: DEVELOPERS.lucas, desc: 'Desenvolvimento, arquitetura e implantação de sistemas' },
  { id: 'eric', dev: DEVELOPERS.eric, desc: 'Desenvolvimento, integrações e implantação de sistemas' },
];

export default function ContactModal({ isOpen, onClose, initialContext = null }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    if (isOpen) {
      window.addEventListener('keydown', onKey);
      document.body.style.overflow = 'hidden';
    }
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="contact-modal-backdrop" className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6" role="dialog" aria-modal="true" aria-labelledby="contact-modal-title">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
          <motion.div
            id="contact-modal-container"
            initial={{ opacity: 0, scale: 0.96, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-[24px] border border-line bg-surface p-6 text-ink shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex rounded-full bg-brand-cyan-dim px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-brand-cyan">Atendimento direto</span>
                <h3 id="contact-modal-title" className="mt-3 font-display text-2xl font-bold sm:text-3xl">Vamos conversar?</h3>
                <p className="mt-1.5 text-sm text-ink-2">
                  {initialContext ? `Interesse em: ${initialContext}. Escolha uma opção abaixo:` : 'Fale diretamente com os desenvolvedores ou baixe nosso resumo de serviços:'}
                </p>
              </div>
              <button id="close-contact-modal-btn" onClick={onClose} aria-label="Fechar" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line text-ink-2 hover:border-brand-cyan hover:text-ink">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 flex flex-col gap-3">
              {OPTIONS.map(({ id, dev, desc }) => (
                <a key={id} id={`contact-${id}-card`} href={dev.directUrl} target="_blank" rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-xl border border-line bg-base p-4 transition-colors hover:border-brand-cyan">
                  <span className="flex items-center gap-3.5">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-cyan-dim text-brand-cyan"><MessageCircle className="h-6 w-6" aria-hidden="true" /></span>
                    <span>
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold text-ink">Falar com {dev.name.split(' ')[0]}</span>
                        <span className="rounded-md bg-raised px-1.5 py-0.5 text-xs font-medium text-ink-2">{dev.instagram}</span>
                      </span>
                      <span className="mt-0.5 block text-xs text-ink-3">{desc}</span>
                    </span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-ink-2 group-hover:text-brand-cyan" aria-hidden="true" />
                </a>
              ))}
              <a id="download-services-doc-card" href="/orcamento-lb-ew.pdf" download="orcamento-lb-ew.pdf"
                className="group flex items-center justify-between gap-3 rounded-xl border border-line bg-base p-4 transition-colors hover:border-brand-violet">
                <span className="flex items-center gap-3.5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-raised text-ink-2"><FileText className="h-6 w-6" aria-hidden="true" /></span>
                  <span>
                    <span className="flex items-center gap-2"><span className="font-semibold text-ink">Baixar Documento de Serviços</span><span className="rounded-md bg-brand-cyan-dim px-1.5 py-0.5 text-xs font-semibold text-brand-cyan">PDF</span></span>
                    <span className="mt-0.5 block text-xs text-ink-3">Resumo estruturado de modelos, etapas e diferenciais</span>
                  </span>
                </span>
                <Download className="h-5 w-5 shrink-0 text-ink-2 group-hover:text-brand-violet" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-line bg-base p-3 text-center text-xs text-ink-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-cyan" aria-hidden="true" />
              <span>Atendimento personalizado e sem intermediários em Nerópolis, GO.</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
