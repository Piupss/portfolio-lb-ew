import React from 'react';
import { motion } from 'motion/react';
import { Clock, ShieldCheck, TrendingUp, Zap, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import { BENEFITS } from '../data/content.js';

export default function WhyInvest({ onOpenContact }) {
  const iconMap = {
    Clock: Clock,
    ShieldCheck: ShieldCheck,
    TrendingUp: TrendingUp,
    Zap: Zap,
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  return (
    <section id="por-que-investir" className="bg-[#0e0e0e] py-20 lg:py-28 text-white relative overflow-hidden border-t border-white/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Persuasive Argument */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-[#22D3EE]/10 border border-[#22D3EE]/30 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#22D3EE] w-fit">
              <Sparkles className="h-3.5 w-3.5 text-[#22D3EE]" />
              Oportunidade Digital
            </div>

            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              O seu cliente procura por você no Google. <br className="hidden sm:inline" />
              <span className="text-[#22D3EE]">O que ele encontra?</span>
            </h2>

            <p className="mt-5 text-base sm:text-lg text-white/70 leading-relaxed">
              Em cidades dinâmicas e em forte crescimento como <strong className="text-white">Nerópolis e região metropolitana de Goiânia</strong>, depender apenas de indicações de boca a boca ou de redes sociais já não é suficiente.
            </p>

            <p className="mt-4 text-base sm:text-lg text-white/70 leading-relaxed">
              Um site profissional coloca seu negócio no mapa, transmite segurança imediata e transforma simples curiosos em clientes pagantes todos os dias.
            </p>

            {/* Micro Highlights */}
            <div className="mt-6 space-y-3">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-[#22D3EE] shrink-0 mt-0.5" />
                <span className="text-sm sm:text-base text-white/80 font-medium">
                  <strong className="text-white">+80% dos consumidores</strong> pesquisam na internet antes de contratar um serviço local.
                </span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-[#22D3EE] shrink-0 mt-0.5" />
                <span className="text-sm sm:text-base text-white/80 font-medium">
                  Seus concorrentes já estão se posicionando. Garanta sua fatia de mercado.
                </span>
              </div>
            </div>

            {/* Action Link */}
            <div className="mt-8">
              <button
                id="why-invest-cta-btn"
                onClick={() => onOpenContact('Por Que Investir')}
                className="inline-flex items-center gap-2.5 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-black transition-all duration-300 hover:bg-neutral-200 hover:shadow-lg hover:shadow-white/10 active:scale-95"
              >
                <span>Construir Minha Presença Digital</span>
                <ArrowRight className="h-4 w-4 text-black" />
              </button>
            </div>
          </motion.div>

          {/* Right Column: 4 Benefits Grid Card */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="lg:col-span-6"
          >
            <div className="rounded-3xl border border-white/10 bg-[#141414] p-6 sm:p-8 shadow-2xl">
              <div className="border-b border-white/10 pb-5 mb-6">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                  4 Razões para ter seu site agora
                </h3>
                <p className="text-sm text-white/50 mt-1">
                  Benefícios reais que impactam diretamente no seu faturamento diário
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {BENEFITS.map((item, index) => {
                  const Icon = iconMap[item.icon] || Zap;
                  return (
                    <motion.div
                      key={item.title}
                      variants={itemVariants}
                      id={`benefit-card-${index + 1}`}
                      className="group rounded-2xl border border-white/5 bg-[#181818] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#22D3EE]/40 hover:bg-[#1e1e1e] hover:shadow-lg hover:shadow-black/40"
                    >
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#141414] text-[#22D3EE] shadow-sm border border-white/10 transition-colors group-hover:bg-[#22D3EE] group-hover:text-white group-hover:border-[#22D3EE]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h4 className="mt-4 font-display text-base font-bold text-white group-hover:text-[#22D3EE] transition-colors">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 text-xs sm:text-sm text-white/60 leading-relaxed">
                        {item.desc}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
