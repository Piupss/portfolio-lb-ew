import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Sparkles, MapPin, ArrowRight, Layers, Zap, CheckCircle, Code, Terminal } from 'lucide-react';

export default function Hero({ onOpenContact }) {
  const { scrollYProgress } = useScroll({
    target: typeof window !== 'undefined' ? document.querySelector('#hero') : null,
    offset: ['start start', 'end start'],
  });
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);

  const handleScrollToProjects = (e) => {
    e.preventDefault();
    const element = document.querySelector('#projetos');
    if (element) {
      const navOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-[#0a0a0a] pt-28 pb-16 lg:pt-36 lg:pb-24"
    >
      {/* Background Image with Parallax */}
      <motion.div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-45 scale-110"
        style={{
          backgroundImage: `url('/banner.jpg')`,
          y: backgroundY,
        }}
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#0a0a0a]/60 via-[#0a0a0a]/70 to-[#0a0a0a]" />

      {/* Animated radial glowing orbs */}
      <div className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] sm:h-[700px] sm:w-[700px] rounded-full bg-[#22D3EE]/10 blur-[140px]" />
      <div className="pointer-events-none absolute top-3/4 left-10 h-72 w-72 rounded-full bg-[#22D3EE]/8 blur-[100px]" />
      
      {/* Subtle tech grid mesh */}
      <div 
        className="pointer-events-none absolute inset-0 z-0 opacity-5"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #22D3EE 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          {/* Eyebrow badge */}
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 backdrop-blur-md shadow-sm">
            <span className="flex h-2 w-2 rounded-full bg-[#22D3EE] animate-pulse" />
            <MapPin className="h-3.5 w-3.5 text-[#22D3EE]" />
            <span className="text-xs font-semibold uppercase tracking-wider text-white/80">
              Desenvolvimento Web · Nerópolis, GO
            </span>
          </motion.div>

          {/* Main Title */}
          <motion.h1
            variants={itemVariants}
            className="mt-6 font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1]"
          >
            Seu negócio merece uma{' '}
            <span className="relative inline-block text-[#22D3EE]">
              presença digital
              <span className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#22D3EE] to-transparent opacity-80" />
            </span>{' '}
            à altura.
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-2xl text-base sm:text-lg md:text-xl text-white/70 font-normal leading-relaxed"
          >
            Desenvolvemos landing pages, sites institucionais e sistemas sob medida para comércios locais e profissionais liberais. Velocidade, alto padrão visual e entrega ágil para você conquistar mais clientes.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
          >
            <button
              id="hero-solicitar-orcamento-btn"
              onClick={() => onOpenContact('Hero CTA Principal')}
              className="group relative flex w-full sm:w-auto items-center justify-center gap-3 rounded-xl bg-[#7C3AED] px-8 py-4 text-base font-semibold text-white shadow-xl shadow-[#7C3AED]/25 transition-all duration-300 hover:bg-[#6D28D9] hover:shadow-[#7C3AED]/40 hover:-translate-y-0.5 active:scale-95"
            >
              <Sparkles className="h-5 w-5 text-white transition-transform group-hover:rotate-12" />
              <span>Solicitar Orçamento</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>

            <a
              id="hero-ver-projetos-btn"
              href="#projetos"
              onClick={handleScrollToProjects}
              className="flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl border border-white/10 bg-[#161616]/80 px-7 py-4 text-base font-semibold text-white/90 backdrop-blur-sm transition-all duration-300 hover:border-[#22D3EE] hover:bg-[#1a1a1a] hover:text-white"
            >
              <Layers className="h-4 w-4 text-[#22D3EE]" />
              <span>Ver Projetos</span>
            </a>
          </motion.div>

          {/* Stats Bar */}
          <motion.div
            variants={itemVariants}
            className="mt-14 sm:mt-16 w-full max-w-4xl rounded-2xl border border-white/10 bg-[#121212]/90 p-5 sm:p-6 backdrop-blur-md shadow-2xl"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
              
              {/* Stat 1 */}
              <div className="flex items-center gap-3.5 sm:justify-center px-2 pt-2 sm:pt-0">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#22D3EE]/10 text-[#22D3EE] border border-[#22D3EE]/20">
                  <CheckCircle className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <div className="font-display text-lg font-bold text-white">
                    Projetos Entregues
                  </div>
                  <div className="text-xs text-white/50">
                    100% de satisfação dos clientes
                  </div>
                </div>
              </div>

              {/* Stat 2 */}
              <div className="flex items-center gap-3.5 sm:justify-center px-2 pt-4 sm:pt-0">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#22D3EE]/10 text-[#22D3EE] border border-[#22D3EE]/20">
                  <Code className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <div className="font-display text-lg font-bold text-white">
                    Código Sob Medida
                  </div>
                  <div className="text-xs text-white/50">
                    Sem templates genéricos ou lentos
                  </div>
                </div>
              </div>

              {/* Stat 3 */}
              <div className="flex items-center gap-3.5 sm:justify-center px-2 pt-4 sm:pt-0">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#22D3EE]/10 text-[#22D3EE] border border-[#22D3EE]/20">
                  <Zap className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <div className="font-display text-lg font-bold text-white">
                    Entrega Ágil
                  </div>
                  <div className="text-xs text-white/50">
                    Prazos claros e suporte direto
                  </div>
                </div>
              </div>

            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
