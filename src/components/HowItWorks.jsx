import React from 'react';
import { Section, SectionHeader, Card, Button, Reveal } from './ui.jsx';
import { WORK_STEPS } from '../data/content.js';

export default function HowItWorks({ onOpenContact }) {
  return (
    <Section id="como-funciona">
      <SectionHeader label="Processo transparente" title="Como tiramos sua ideia do papel" highlight="do papel">
        Do primeiro contato até o site no ar: uma metodologia ágil, sem burocracia e com comunicação direta em todas as etapas.
      </SectionHeader>
      <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
        {WORK_STEPS.map((s, i) => (
          <Reveal key={s.number} delay={i * 0.06} className="flex">
            <li className="flex w-full list-none">
              <Card className="flex w-full flex-col gap-3">
                <span className="font-display text-5xl font-bold leading-none text-brand-cyan">{s.number}</span>
                <span className="text-xs font-semibold uppercase tracking-[0.08em] text-ink-3">{s.subtitle}</span>
                <h3 className="font-display text-[22px] font-bold leading-tight text-ink">{s.title}</h3>
                <p className="text-[15px] leading-relaxed text-ink-2">{s.desc}</p>
              </Card>
            </li>
          </Reveal>
        ))}
      </ol>
      <div className="mt-6 flex flex-col items-start justify-between gap-6 rounded-[24px] border border-line bg-surface p-6 sm:p-8 md:flex-row md:items-center">
        <div>
          <h3 className="font-display text-[22px] font-bold leading-snug text-ink">Tem dúvidas sobre qual modelo é ideal para o seu negócio?</h3>
          <p className="mt-1 text-[15px] text-ink-2">Nós ajudamos você a definir a melhor estratégia sem compromisso.</p>
        </div>
        <Button className="shrink-0" onClick={() => onOpenContact('Como Funciona - Conversa Inicial')}>Iniciar Conversa Sem Compromisso</Button>
      </div>
    </Section>
  );
}
