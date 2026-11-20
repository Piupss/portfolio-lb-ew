import React from 'react';
import { Check } from 'lucide-react';
import { Section, SectionHeader, Card, Button, Reveal } from './ui.jsx';
import { MAINTENANCE_PLANS, CHANGE_TIERS, REPORT_HIGHLIGHT } from '../data/content.js';

export default function Maintenance({ onOpenContact }) {
  return (
    <Section id="manutencao" tone="surface">
      <SectionHeader label="Tranquilidade total" title="Suporte contínuo e evolução constante" highlight="evolução constante">
        Um site não é um produto estático. Garantimos que sua plataforma continue rápida, segura e atualizada enquanto você foca no seu negócio.
      </SectionHeader>

      {/* Planos */}
      <div className="mt-12 grid gap-8 lg:mt-14 lg:grid-cols-2">
        {MAINTENANCE_PLANS.map((p) => (
          <Reveal key={p.id} className="flex">
            <Card tone={p.recommended ? 'violet' : 'base'} id={`plan-${p.id}`} className="flex w-full flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-display text-[26px] font-bold leading-tight text-ink">{p.title}</h3>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.06em] text-ink ${p.recommended ? 'bg-brand-violet' : 'bg-raised'}`}>{p.badge}</span>
              </div>
              <p className="text-[15px] leading-relaxed text-ink-2">{p.desc}</p>
              <ul className="flex flex-1 flex-col gap-3 py-2">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-[15px] leading-snug text-ink">
                    <Check className="mt-0.5 h-[18px] w-[18px] shrink-0 text-brand-cyan" aria-hidden="true" />{f}
                  </li>
                ))}
              </ul>
              <Button full variant={p.recommended ? 'primary' : 'secondary'} onClick={() => onOpenContact(`Plano: ${p.title}`)}>Saiba mais</Button>
            </Card>
          </Reveal>
        ))}
      </div>

      {/* Faixas de mudança */}
      <div className="mt-14 flex flex-col items-center gap-2 text-center lg:mt-16">
        <h3 className="font-display text-2xl font-bold text-ink sm:text-[30px]">Precisa de uma mudança no site?</h3>
        <p className="max-w-2xl text-base text-ink-2">Toda alteração se encaixa em uma dessas faixas. Os valores exatos ficam no documento de orçamento.</p>
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {CHANGE_TIERS.map((t, i) => (
          <Card key={t.id} tone="base" className="flex flex-col gap-3">
            <span className="text-xs font-semibold uppercase tracking-[0.08em] text-brand-cyan">Faixa {i + 1}</span>
            <h4 className="font-display text-xl font-bold leading-tight text-ink">{t.title}</h4>
            <p className="text-[15px] leading-relaxed text-ink">{t.desc}</p>
            <p className="text-sm leading-relaxed text-ink-2">{t.examples.slice(0, 2).join(' · ')}</p>
          </Card>
        ))}
      </div>
      <p className="mt-4 text-center text-sm text-ink-2">
        Quer saber os valores de cada faixa?{' '}
        <a href="/orcamento-lb-ew.pdf" target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-cyan underline underline-offset-4">Baixe o documento de orçamento</a>
        {' '}ou <button onClick={() => onOpenContact('Faixas de Mudança')} className="font-semibold text-brand-cyan underline underline-offset-4">fale com a gente</button>.
      </p>

      {/* [CONFIRMAR] Diferencial — relatório mensal: só fica se o Lucas confirmar que é entregue de verdade */}
      <div id="diferencial" className="mt-8 rounded-[24px] bg-brand-cyan-dim p-6 sm:p-7">
        <h3 className="font-display text-xl font-bold leading-snug text-ink">{REPORT_HIGHLIGHT.title}</h3>
        <p className="mt-1 text-[15px] leading-relaxed text-ink">{REPORT_HIGHLIGHT.desc}</p>
      </div>
    </Section>
  );
}
