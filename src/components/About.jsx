import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Section, SectionHeader, Card, Reveal, Avatar } from './ui.jsx';
import { DEVELOPERS } from '../data/content.js';

const PERKS = [
  ['Atendimento humano', 'Você conversa diretamente com quem programa seu site. Sem atendentes intermediários ou respostas prontas.'],
  ['Parceria de longo prazo', 'Não entregamos e sumimos. Mantemos suporte contínuo para sua empresa continuar crescendo e vendendo.'],
  ['Raízes em Nerópolis', 'Entendemos a realidade, a cultura e os desafios dos comércios e profissionais da nossa cidade e região.'],
];

export default function About() {
  const devs = [DEVELOPERS.lucas, DEVELOPERS.eric];
  return (
    <Section id="sobre-nos">
      <SectionHeader label="Quem somos" title="A dupla por trás da DevAiFlow" highlight="DevAiFlow">
        Dois desenvolvedores web apaixonados por criar soluções digitais que geram impacto real para os negócios de Nerópolis, Goiânia e região.
      </SectionHeader>
      <div className="mt-12 grid gap-8 lg:mt-14 lg:grid-cols-2">
        {devs.map((d, i) => (
          <Reveal key={d.name} delay={i * 0.08} className="flex">
            <Card id={`about-${d.initials.toLowerCase()}-card`} className="flex w-full flex-col gap-5">
              <div className="flex items-center gap-4">
                <Avatar dev={d} size={72} />
                <div className="flex min-w-0 flex-col gap-1">
                  <h3 className="font-display text-2xl font-bold leading-tight text-ink sm:text-[26px]">{d.name}</h3>
                  <p className="text-[13px] font-medium leading-snug text-ink-3">{d.role}</p>
                  <a href={d.instagramUrl} target="_blank" rel="noopener noreferrer" className="w-fit text-sm font-medium text-brand-cyan hover:underline">{d.instagram}</a>
                </div>
              </div>
              <p className="flex-1 text-[15px] leading-relaxed text-ink-2">{d.bio}</p>
              <a
                href={d.directUrl} target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border border-line-strong bg-raised px-6 py-3.5 text-[15px] font-semibold text-ink transition-colors hover:border-brand-cyan"
              >
                Chamar {d.name.split(' ')[0]} no Instagram Direct <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Card>
          </Reveal>
        ))}
      </div>
      <div className="mt-8 grid gap-6 rounded-[24px] border border-line bg-surface p-6 sm:p-8 md:grid-cols-3 md:gap-10">
        {PERKS.map(([a, b]) => (
          <div key={a} className="flex flex-col gap-2">
            <h3 className="font-display text-lg font-bold text-brand-cyan">{a}</h3>
            <p className="text-sm leading-relaxed text-ink-2">{b}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
