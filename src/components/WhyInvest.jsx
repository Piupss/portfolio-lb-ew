import React from 'react';
import { Section, SectionHeader, Card, Reveal, ContextPhoto } from './ui.jsx';
import { BENEFITS } from '../data/content.js';

export default function WhyInvest() {
  return (
    <Section id="por-que-investir" tone="surface">
      <SectionHeader label="Oportunidade digital" title="O seu cliente procura por você no Google. O que ele encontra?" highlight="O que ele encontra?">
        Em cidades dinâmicas e em forte crescimento como Nerópolis e região metropolitana de Goiânia, depender apenas de indicações de boca a boca ou de redes sociais já não é suficiente. Um site profissional coloca seu negócio no mapa e transforma curiosos em clientes.
      </SectionHeader>
      <div className="mt-12 grid gap-6 lg:mt-14 lg:grid-cols-[minmax(0,380px)_1fr]">
        <Reveal className="overflow-hidden rounded-[24px] border border-line aspect-[4/3] lg:aspect-auto lg:min-h-full">
          <ContextPhoto name="google" w={848} h={1280} alt="Pessoa na rua olhando o celular, como um cliente pesquisando um serviço no Google" imgClassName="object-[50%_25%]" />
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-2">
        {BENEFITS.map((b, i) => (
          <Reveal key={b.title} delay={i * 0.06} className="flex">
            <Card tone="base" className="flex w-full flex-col gap-4">
              <span className="w-fit rounded-lg bg-brand-cyan-dim px-3 py-1.5 font-display text-sm font-bold text-brand-cyan">0{i + 1}</span>
              <h3 className="font-display text-xl font-bold leading-tight text-ink">{b.title}</h3>
              <p className="text-[15px] leading-relaxed text-ink-2">{b.desc}</p>
            </Card>
          </Reveal>
        ))}
        </div>
      </div>
    </Section>
  );
}
