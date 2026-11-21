import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Check } from 'lucide-react';
import { Pill, Button, scrollToId } from './ui.jsx';
import { AnimatedGridPattern } from './magicui/animated-grid-pattern.tsx';
import { HERO_SHOT } from '../data/content.js';

const PROOFS = [
  ['Código sob medida', 'Sem templates genéricos ou lentos'],
  ['Entrega ágil', 'Prazos claros e suporte direto'],
  ['Atendimento local', 'Em Nerópolis e região'],
];

function LaptopMockup({ src }) {
  return (
    <div className="relative mx-auto w-full max-w-[560px]" id="hero-mockup">
      <div className="rounded-t-2xl border border-line-strong bg-raised p-2 pb-0 shadow-2xl shadow-brand-violet/25">
        <div className="aspect-[16/10] overflow-hidden rounded-t-lg border border-line bg-base">
          {src ? (
            <img src={src} alt="Print de um projeto desenvolvido pela DevAiFlow" className="h-full w-full object-cover object-top" />
          ) : (
            <div aria-hidden="true" className="flex h-full flex-col">
              <div className="flex items-center gap-1.5 border-b border-line px-3 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
                <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
                <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
              </div>
              <div className="flex flex-1 flex-col gap-3 p-5">
                <div className="h-5 w-2/5 rounded bg-brand-cyan-dim" />
                <div className="h-3 w-4/5 rounded bg-raised" />
                <div className="h-3 w-3/5 rounded bg-raised" />
                <div className="mt-2 grid flex-1 grid-cols-3 gap-3">
                  <div className="rounded-lg bg-surface" /><div className="rounded-lg bg-surface" /><div className="rounded-lg bg-brand-violet-dim" />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="relative -mx-[5%] h-3.5 rounded-b-2xl bg-gradient-to-b from-line-strong to-line">
        <div className="absolute left-1/2 top-0 h-1.5 w-24 -translate-x-1/2 rounded-b-lg bg-base/70" />
      </div>
    </div>
  );
}

export default function Hero({ onOpenContact }) {
  return (
    <section id="hero" className="relative overflow-hidden bg-base pb-16 pt-32 lg:pb-[120px] lg:pt-44">
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-32 h-[360px] w-[360px] rounded-full bg-brand-violet/35 blur-[140px] lg:left-20 lg:h-[520px] lg:w-[620px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 top-10 h-[260px] w-[300px] rounded-full bg-brand-cyan/20 blur-[140px] lg:right-0 lg:top-20 lg:h-[360px] lg:w-[560px]" />

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden md:block [mask-image:radial-gradient(ellipse_70%_60%_at_50%_35%,#000,transparent)]">
        <AnimatedGridPattern width={48} height={48} numSquares={12} maxOpacity={0.18} duration={5} className="fill-brand-cyan/30 stroke-line/60" />
      </div>

      <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-start gap-6 lg:gap-8"
          >
            <Pill icon={MapPin}>Desenvolvimento web · Nerópolis, GO</Pill>
            <h1 className="font-display text-[40px] font-bold leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-[64px]">
              Seu negócio merece uma <span className="text-brand-cyan">presença digital</span> à altura.
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-ink-2 sm:text-lg">
              Desenvolvemos landing pages, sites institucionais e sistemas sob medida para comércios locais e profissionais liberais. Velocidade, alto padrão visual e entrega ágil para você conquistar mais clientes.
            </p>
            <div className="flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
              <Button id="hero-solicitar-orcamento-btn" onClick={() => onOpenContact('Hero CTA Principal')}>Solicitar Orçamento</Button>
              <Button as="a" id="hero-ver-projetos-btn" variant="secondary" href="#projetos" onClick={(e) => scrollToId(e, '#projetos')}>Ver Projetos</Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <LaptopMockup src={HERO_SHOT} />
          </motion.div>
        </div>

        <ul className="mt-12 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:gap-x-12 lg:mt-16">
          {PROOFS.map(([a, b]) => (
            <li key={a} className="flex items-center gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-cyan-dim text-brand-cyan">
                <Check className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="flex flex-col leading-snug">
                <span className="text-[15px] font-semibold text-ink">{a}</span>
                <span className="text-sm text-ink-3">{b}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
