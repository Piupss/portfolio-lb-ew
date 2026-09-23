import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, MessageSquare, Download, CheckCircle2, ArrowRight } from 'lucide-react';

export default function CallToAction({ onOpenContact }) {
  return (
    <section id="cta-final" className="bg-[#0a0a0a] py-20 lg:py-24 text-white relative overflow-hidden">
      
      {/* Background glow effects */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[550px] w-[550px] rounded-full bg-[#22D3EE]/8 blur-[130px]" />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Glow Box Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl border border-[#7C3AED]/50 bg-gradient-to-b from-[#161616] via-[#121212] to-[#0a0a0a] p-8 sm:p-12 lg:p-16 text-center shadow-2xl glow-primary"
        >
          {/* Subtle Ambient Tech Gradient */}
          <div className="pointer-events-none absolute -top-32 -right-32 h-64 w-64 rounded-full bg-[#7C3AED]/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 -left-32 h-64 w-64 rounded-full bg-[#22D3EE]/15 blur-3xl" />

          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#22D3EE]/40 bg-[#22D3EE]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
            <Sparkles className="h-4 w-4" />
            Inicie Hoje Mesmo
          </div>

          {/* Main Title */}
          <h2 className="mt-6 font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Pronto para levar seu negócio para o{' '}
            <span className="text-[#22D3EE]">próximo nível</span>?
          </h2>

          {/* Subtitle */}
          <p className="mt-5 max-w-2xl mx-auto text-base sm:text-lg text-white/70 leading-relaxed">
            Não deixe sua presença digital para depois. Solicite nosso documento completo de serviços ou fale agora mesmo com o Lucas e o Eric pelo Instagram.
          </p>

          {/* Action Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              id="cta-final-ver-opcoes-btn"
              onClick={() => onOpenContact('CTA Final')}
              className="group flex w-full sm:w-auto items-center justify-center gap-3 rounded-xl bg-[#7C3AED] px-8 py-4 text-base font-semibold text-white shadow-xl shadow-[#7C3AED]/25 transition-all duration-300 hover:bg-[#6D28D9] hover:shadow-[#7C3AED]/40 hover:-translate-y-0.5 active:scale-95"
            >
              <MessageSquare className="h-5 w-5 transition-transform group-hover:scale-110" />
              <span>Ver Opções de Contato</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>

            <a
              id="cta-final-download-doc-btn"
              href="/orcamento-lb-ew.pdf"
              download="Apresentacao-Servicos-LB-EW.pdf"
              className="flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-7 py-4 text-base font-semibold text-white/90 transition-all duration-300 hover:border-[#22D3EE] hover:bg-white/10 hover:text-white"
            >
              <Download className="h-4 w-4 text-[#22D3EE]" />
              <span>Baixar Documento de Serviços</span>
            </a>
          </div>

          {/* Micro trust indicators */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-white/50">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#22D3EE]" />
              <span>Sem compromisso inicial</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#22D3EE]" />
              <span>Atendimento em Nerópolis e região</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#22D3EE]" />
              <span>Entrega ágil e transparente</span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
