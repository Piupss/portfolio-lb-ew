import React from 'react';
import { motion } from 'motion/react';
import { 
  Flame, 
  Globe, 
  BookOpen, 
  Lock, 
  ShoppingBag, 
  Cpu, 
  Check, 
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { SERVICES } from '../data/content.js';

export default function Services({ onOpenContact }) {
  const iconComponents = {
    Flame,
    Globe,
    BookOpen,
    Lock,
    ShoppingBag,
    Cpu
  };

  const getTagStyle = (tag) => {
    switch (tag) {
      case 'Popular':
        return 'bg-[#F27A1A]/15 text-[#F27A1A] border-[#F27A1A]/30';
      case 'Premium':
        return 'bg-purple-500/15 text-purple-300 border-purple-500/30';
      case 'Ágil':
        return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30';
      case 'Essencial':
        return 'bg-blue-500/15 text-blue-300 border-blue-500/30';
      case 'Autoridade':
        return 'bg-amber-500/15 text-amber-300 border-amber-500/30';
      default:
        return 'bg-[#262C38] text-slate-300 border-[#323B4B]';
    }
  };

  return (
    <section id="servicos" className="bg-[#0a0a0a] py-20 lg:py-28 text-white relative overflow-hidden">
      
      {/* Background Subtle Highlights */}
      <div className="pointer-events-none absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-[#F27A1A]/5 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 bottom-1/4 h-96 w-96 rounded-full bg-[#F27A1A]/5 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
            <Sparkles className="h-3.5 w-3.5" />
            O que construímos
          </div>
          
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Soluções sob medida para o seu <span className="text-[#22D3EE]">crescimento</span>
          </h2>
          
          <p className="mt-4 text-base sm:text-lg text-white/60">
            Cada projeto é planejado e programado do zero para atender a necessidade exata do seu negócio, sem limitações de plataformas prontas.
          </p>
        </div>

        {/* 6 Services Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {SERVICES.map((service, index) => {
            const Icon = iconComponents[service.iconName] || Globe;
            
            return (
              <motion.div
                key={service.id}
                id={`service-card-${service.id}`}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/10 bg-[#121212] p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#22D3EE]/70 hover:bg-[#161616] hover:shadow-2xl hover:shadow-[#22D3EE]/10"
              >
                <div>
                  {/* Top Row: Icon & Tag */}
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/[0.04] text-[#22D3EE] border border-white/10 transition-all duration-300 group-hover:scale-105 group-hover:border-[#22D3EE]/50 group-hover:bg-[#22D3EE] group-hover:text-white">
                      <Icon className="h-6 w-6" />
                    </div>
                    {service.tag && (
                      <span className={`rounded-full border px-3 py-0.5 text-xs font-semibold uppercase tracking-wider ${getTagStyle(service.tag)}`}>
                        {service.tag}
                      </span>
                    )}
                  </div>

                  {/* Title & Description */}
                  <h3 className="mt-5 font-display text-xl font-bold text-white group-hover:text-[#22D3EE] transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="mt-2.5 text-sm text-white/60 leading-relaxed">
                    {service.shortDesc}
                  </p>

                  {service.idealFor && (
                    <div className="mt-4 rounded-lg bg-[#22D3EE]/5 border border-[#22D3EE]/20 px-3 py-2">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-[#22D3EE]">
                        Indicado para
                      </span>
                      <p className="mt-0.5 text-xs text-white/70 leading-relaxed">
                        {service.idealFor}
                      </p>
                    </div>
                  )}

                  {/* Feature Checklist */}
                  <div className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                    {service.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-white/80">
                        <Check className="h-4 w-4 text-[#22D3EE] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card CTA Action Button (NO PRICES) */}
                <div className="mt-8 pt-4">
                  <button
                    onClick={() => onOpenContact(`Serviço: ${service.title}`)}
                    className="w-full flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] py-3 text-sm font-semibold text-white/90 transition-all duration-200 group-hover:border-[#22D3EE] group-hover:bg-[#22D3EE] group-hover:text-white group-hover:shadow-md" 
                  >
                    <span>Solicitar Orçamento</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom helper text */}
        <div className="mt-12 text-center">
          <p className="text-sm text-white/60">
            Precisa de uma funcionalidade específica ou integração não listada?{' '}
            <button
              onClick={() => onOpenContact('Projeto Personalizado')}
              className="text-[#22D3EE] font-semibold underline underline-offset-4 hover:text-[#67E8F9] transition-colors"
            >
              Fale diretamente conosco e desenhamos sua ideia.
            </button>
          </p>
        </div>

      </div>
    </section>
  );
}
