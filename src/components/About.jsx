import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Users, Instagram, ArrowUpRight, CheckCircle2, Shield, HeartHandshake, Code, Coffee } from 'lucide-react';
import { DEVELOPERS } from '../data/content.js';

export default function About({ onOpenContact }) {
  return (
    <section id="sobre-nos" className="bg-[#0a0a0a] py-20 lg:py-28 text-white relative overflow-hidden">
      
      {/* Subtle Glows */}
      <div className="pointer-events-none absolute left-1/4 top-1/2 -translate-y-1/2 h-80 w-80 rounded-full bg-[#22D3EE]/8 blur-[120px]" />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
            <Users className="h-3.5 w-3.5" />
            Quem Somos
          </div>
          
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            A dupla por trás da <span className="text-[#22D3EE]">DevAiFlow</span>
          </h2>
          
          <p className="mt-4 text-base sm:text-lg text-white/60">
            Dois desenvolvedores web apaixonados por criar soluções digitais que geram impacto real para os negócios de Nerópolis, Goiânia e região.
          </p>
        </div>

        {/* 3 Developers Profile Cards */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          
          {/* Lucas Berlanda */}
          <motion.div
            id="about-lucas-card"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5 }}
            className="group flex flex-col justify-between rounded-3xl border border-white/10 bg-[#121212] p-7 transition-all duration-300 hover:border-[#22D3EE]/70 hover:bg-[#161616] hover:shadow-xl hover:shadow-[#22D3EE]/5"
          >
            <div>
              <div className="flex items-center gap-4">
                <div className="relative h-18 w-18 overflow-hidden rounded-2xl border-2 border-[#22D3EE]/40 p-0.5 shadow-md">
                  <img
                    src={DEVELOPERS.lucas.avatar}
                    alt={DEVELOPERS.lucas.name}
                    className="h-full w-full rounded-2xl object-cover"
                  />
                  <div className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-[#22D3EE] text-white shadow-sm">
                    <Code className="h-3 w-3" />
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold text-white group-hover:text-[#22D3EE] transition-colors">
                    {DEVELOPERS.lucas.name}
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#22D3EE] mt-0.5">
                    {DEVELOPERS.lucas.role}
                  </p>
                  <a
                    href={DEVELOPERS.lucas.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-white/50 hover:text-white mt-1 transition-colors"
                  >
                    <Instagram className="h-3.5 w-3.5 text-[#22D3EE]" />
                    <span>{DEVELOPERS.lucas.instagram}</span>
                  </a>
                </div>
              </div>

              <p className="mt-6 text-sm text-white/70 leading-relaxed">
                {DEVELOPERS.lucas.bio} Atua diretamente desde a concepção e arquitetura até a implantação final de plataformas digitais modernas e orientadas a resultados.
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-white/10">
              <a
                href={DEVELOPERS.lucas.directUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl bg-white/[0.04] border border-white/10 px-4 py-2.5 text-xs font-semibold text-white/90 transition-colors hover:bg-[#22D3EE] hover:text-white hover:border-[#22D3EE]"
              >
                <span>Chamar Lucas no Instagram Direct</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>

          {/* Eric Wessel */}
          <motion.div
            id="about-eric-card"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="group flex flex-col justify-between rounded-3xl border border-white/10 bg-[#121212] p-7 transition-all duration-300 hover:border-[#22D3EE]/70 hover:bg-[#161616] hover:shadow-xl hover:shadow-[#22D3EE]/5"
          >
            <div>
              <div className="flex items-center gap-4">
                <div className="relative h-18 w-18 overflow-hidden rounded-2xl border-2 border-[#22D3EE]/40 p-0.5 shadow-md">
                  <img
                    src={DEVELOPERS.eric.avatar}
                    alt={DEVELOPERS.eric.name}
                    className="h-full w-full rounded-2xl object-cover"
                  />
                  <div className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-[#22D3EE] text-white shadow-sm">
                    <Code className="h-3 w-3" />
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold text-white group-hover:text-[#22D3EE] transition-colors">
                    {DEVELOPERS.eric.name}
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#22D3EE] mt-0.5">
                    {DEVELOPERS.eric.role}
                  </p>
                  <a
                    href={DEVELOPERS.eric.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-white/50 hover:text-white mt-1 transition-colors"
                  >
                    <Instagram className="h-3.5 w-3.5 text-[#22D3EE]" />
                    <span>{DEVELOPERS.eric.instagram}</span>
                  </a>
                </div>
              </div>

              <p className="mt-6 text-sm text-white/70 leading-relaxed">
                {DEVELOPERS.eric.bio} Atua na engenharia de sistemas, automação de rotinas e implantação de infraestrutura em nuvem segura e escalável.
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-white/10">
              <a
                href={DEVELOPERS.eric.directUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl bg-white/[0.04] border border-white/10 px-4 py-2.5 text-xs font-semibold text-white/90 transition-colors hover:bg-[#22D3EE] hover:text-white hover:border-[#22D3EE]"
              >
                <span>Chamar Eric no Instagram Direct</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>

          {/* Guilherme */}
          <motion.div
            id="about-guilherme-card"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="group flex flex-col justify-between rounded-3xl border border-white/10 bg-[#121212] p-7 transition-all duration-300 hover:border-[#22D3EE]/70 hover:bg-[#161616] hover:shadow-xl hover:shadow-[#22D3EE]/5"
          >
            <div>
              <div className="flex items-center gap-4">
                <div className="relative h-18 w-18 overflow-hidden rounded-2xl border-2 border-[#22D3EE]/40 p-0.5 shadow-md">
                  <img
                    src={DEVELOPERS.guilherme.avatar}
                    alt={DEVELOPERS.guilherme.name}
                    className="h-full w-full rounded-2xl object-cover"
                  />
                  <div className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-[#22D3EE] text-white shadow-sm">
                    <Code className="h-3 w-3" />
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold text-white group-hover:text-[#22D3EE] transition-colors">
                    {DEVELOPERS.guilherme.name}
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#22D3EE] mt-0.5">
                    {DEVELOPERS.guilherme.role}
                  </p>
                  <a
                    href={DEVELOPERS.guilherme.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-white/50 hover:text-white mt-1 transition-colors"
                  >
                    <Instagram className="h-3.5 w-3.5 text-[#22D3EE]" />
                    <span>{DEVELOPERS.guilherme.instagram}</span>
                  </a>
                </div>
              </div>

              <p className="mt-6 text-sm text-white/70 leading-relaxed">
                {DEVELOPERS.guilherme.bio}
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-white/10">
              <a
                href={DEVELOPERS.guilherme.directUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl bg-white/[0.04] border border-white/10 px-4 py-2.5 text-xs font-semibold text-white/90 transition-colors hover:bg-[#22D3EE] hover:text-white hover:border-[#22D3EE]"
              >
                <span>Chamar Guilherme no Instagram Direct</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>

        </div>

        {/* Commitment Pillars */}
        <div className="mt-14 max-w-4xl mx-auto rounded-2xl border border-white/10 bg-[#121212]/90 p-6 sm:p-8 backdrop-blur-sm shadow-xl">
          <h4 className="font-display text-lg font-bold text-white text-center mb-6">
            O que você ganha trabalhando diretamente com a gente:
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center sm:text-left">
            <div className="space-y-2">
              <div className="flex items-center justify-center sm:justify-start gap-2 text-[#22D3EE] font-semibold text-sm">
                <HeartHandshake className="h-4 w-4" />
                <span>Atendimento Humano</span>
              </div>
              <p className="text-xs text-white/60 leading-relaxed">
                Você conversa diretamente com quem programa seu site. Sem atendentes intermediários ou respostas prontas.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-center sm:justify-start gap-2 text-[#22D3EE] font-semibold text-sm">
                <Shield className="h-4 w-4" />
                <span>Parceria de Longo Prazo</span>
              </div>
              <p className="text-xs text-white/60 leading-relaxed">
                Não entregamos e sumimos. Mantemos suporte contínuo para sua empresa continuar crescendo e vendendo.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-center sm:justify-start gap-2 text-[#22D3EE] font-semibold text-sm">
                <Sparkles className="h-4 w-4" />
                <span>Raízes em Nerópolis</span>
              </div>
              <p className="text-xs text-white/60 leading-relaxed">
                Entendemos a realidade, a cultura e os desafios dos comércios e profissionais da nossa cidade e região.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
