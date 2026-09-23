import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, MessageCircle, FileCheck, Code2, Rocket } from 'lucide-react';
import { WORK_STEPS } from '../data/content.js';

export default function HowItWorks({ onOpenContact }) {
  const stepIcons = [MessageCircle, FileCheck, Code2, Rocket];

  return (
    <section id="como-funciona" className="bg-[#0a0a0a] py-20 lg:py-28 text-white relative overflow-hidden">
      
      {/* Background glow orb */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-[#22D3EE]/5 blur-[140px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
            <Sparkles className="h-3.5 w-3.5" />
            Processo Transparente
          </div>
          
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Como tiramos sua ideia do <span className="text-[#22D3EE]">papel</span>
          </h2>
          
          <p className="mt-4 text-base sm:text-lg text-white/60">
            Do primeiro contato até o site no ar: uma metodologia ágil, sem burocracia e com comunicação direta em todas as etapas.
          </p>
        </div>

        {/* 4 Steps Timeline */}
        <div className="mt-16 lg:mt-20 relative">
          
          {/* Desktop Connecting Line */}
          <div className="hidden lg:block absolute top-[72px] left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-white/10 via-[#22D3EE]/50 to-white/10 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {WORK_STEPS.map((step, index) => {
              const Icon = stepIcons[index] || Sparkles;

              return (
                <motion.div
                  key={step.number}
                  id={`step-card-${step.number}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                  className="group relative flex flex-col rounded-2xl border border-white/10 bg-[#121212] p-6 transition-all duration-300 hover:border-[#22D3EE]/70 hover:bg-[#161616] hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-[#22D3EE]/10"
                >
                  {/* Top Indicator & Step Number */}
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/[0.04] border border-white/10 text-[#22D3EE] transition-colors group-hover:bg-[#22D3EE] group-hover:text-white group-hover:border-[#22D3EE]">
                      <Icon className="h-6 w-6" />
                    </div>
                    
                    {/* Big Translucent Number */}
                    <span className="font-display text-4xl font-black text-[#22D3EE]/20 transition-colors group-hover:text-[#22D3EE]/50">
                      {step.number}
                    </span>
                  </div>

                  {/* Step Title & Subtitle */}
                  <div className="mt-6">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#22D3EE]">
                      {step.subtitle}
                    </span>
                    <h3 className="mt-1 font-display text-xl font-bold text-white group-hover:text-[#22D3EE] transition-colors">
                      {step.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="mt-3 text-sm text-white/60 leading-relaxed">
                    {step.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>

        </div>

        {/* Timeline Bottom CTA */}
        <div className="mt-16 rounded-2xl border border-white/10 bg-[#121212]/90 p-6 sm:p-8 text-center max-w-2xl mx-auto backdrop-blur-md shadow-xl">
          <h3 className="font-display text-lg sm:text-xl font-bold text-white">
            Tem dúvidas sobre qual modelo é ideal para seu negócio?
          </h3>
          <p className="mt-2 text-sm text-white/60">
            Nós ajudamos você a definir a melhor estratégia sem compromisso.
          </p>
          <div className="mt-5">
            <button
              id="timeline-start-conversation-btn"
              onClick={() => onOpenContact('Como Funciona - Conversa Inicial')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#7C3AED] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#7C3AED]/25 transition-all hover:bg-[#6D28D9] hover:scale-105 active:scale-95"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Iniciar Conversa Sem Compromisso</span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
