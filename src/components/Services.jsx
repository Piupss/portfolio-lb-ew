import React from 'react';
import { Section, SectionHeader, Card, Button, Reveal, ContextPhoto } from './ui.jsx';
import { SERVICES } from '../data/content.js';

export default function Services({ onOpenContact }) {
  return (
    <Section id="servicos">
      <SectionHeader label="O que construímos" title="Soluções sob medida para o seu crescimento" highlight="sob medida">
        Cada projeto é planejado e programado do zero para atender a necessidade exata do seu negócio, sem limitações de plataformas prontas.
      </SectionHeader>
      <Reveal className="mt-12 overflow-hidden rounded-[24px] border border-line aspect-[16/10] sm:aspect-[3/1] lg:mt-14">
        <ContextPhoto name="servicos" w={1280} h={963} alt="Atendente trabalhando atrás do balcão de um comércio local" imgClassName="object-[50%_35%]" />
      </Reveal>
      <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s, i) => (
          <Reveal key={s.id} delay={(i % 3) * 0.06} className="flex">
            <Card id={`service-${s.id}`} className="flex w-full flex-col gap-4">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-[22px] font-bold leading-tight text-ink">{s.title}</h3>
                <span className="shrink-0 rounded-full bg-raised px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.06em] text-ink-2">{s.tag}</span>
              </div>
              <p className="text-[15px] leading-relaxed text-ink-2">{s.shortDesc}</p>
              <div className="mt-auto rounded-xl border border-line bg-base p-4">
                <div className="text-xs font-semibold uppercase tracking-[0.08em] text-brand-cyan">Indicado para</div>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-2">{s.idealFor}</p>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
      <Card tone="violet" className="mt-6 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div>
          <h3 className="font-display text-[22px] font-bold leading-snug text-ink">Precisa de uma funcionalidade específica ou integração não listada?</h3>
          <p className="mt-1 text-[15px] text-ink-2">Fale diretamente conosco e desenhamos sua ideia.</p>
        </div>
        <Button className="shrink-0" onClick={() => onOpenContact('Projeto Personalizado')}>Falar com a gente</Button>
      </Card>
    </Section>
  );
}
