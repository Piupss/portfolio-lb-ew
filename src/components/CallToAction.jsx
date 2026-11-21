import React from 'react';
import { Check, Download } from 'lucide-react';
import { BorderBeam } from './magicui/border-beam.tsx';
import { Container, Pill, Button, Highlight, ContextPhoto } from './ui.jsx';

export default function CallToAction({ onOpenContact }) {
  return (
    <section id="contato" className="bg-base pb-16 pt-4 lg:pb-[120px] lg:pt-10">
      <Container>
        <div className="relative isolate flex flex-col items-center gap-6 overflow-hidden rounded-[32px] border border-brand-violet bg-brand-violet-dim px-6 py-14 text-center sm:px-12 lg:gap-7 lg:py-20">
          <div className="absolute inset-0 -z-10">
            <ContextPhoto name="contato" w={1280} h={853} alt="Mão anotando ideias em um caderno sobre a mesa, durante uma conversa de trabalho" />
            <div className="absolute inset-0 bg-base/85" />
          </div>
          <BorderBeam size={220} duration={9} borderWidth={2} colorFrom="#22D3EE" colorTo="#7C3AED" />
          <Pill>Inicie hoje mesmo</Pill>
          <h2 className="max-w-3xl font-display text-[30px] font-bold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-[52px]">
            <Highlight text="Pronto para levar seu negócio para o próximo nível?" highlight="próximo nível" />
          </h2>
          <p className="max-w-[680px] text-base leading-relaxed text-ink-2 sm:text-lg">
            Não deixe sua presença digital para depois. Solicite nosso documento completo de serviços ou fale agora mesmo com o Lucas e o Eric pelo Instagram.
          </p>
          <div className="flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
            <Button id="cta-final-contact-btn" variant="light" onClick={() => onOpenContact('CTA Final')}>Ver Opções de Contato</Button>
            <Button as="a" id="cta-final-download-btn" variant="secondary" href="/orcamento-lb-ew.pdf" target="_blank" rel="noopener noreferrer">
              <span className="inline-flex items-center gap-2"><Download className="h-[18px] w-[18px]" aria-hidden="true" />Baixar Documento de Serviços</span>
            </Button>
          </div>
          <ul className="flex flex-col items-start gap-2.5 sm:flex-row sm:gap-8">
            {['Sem compromisso inicial', 'Atendimento em Nerópolis e região', 'Entrega ágil e transparente'].map((t) => (
              <li key={t} className="flex items-center gap-2 text-sm text-ink-2">
                <Check className="h-4 w-4 text-brand-cyan" aria-hidden="true" />{t}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
