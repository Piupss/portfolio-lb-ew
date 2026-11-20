import React from 'react';
import { Code2, ArrowUp } from 'lucide-react';
import { Container, scrollToId } from './ui.jsx';
import { DEVELOPERS } from '../data/content.js';

const LINKS = [
  ['Serviços', '#servicos'],
  ['Projetos', '#projetos'],
  ['Como Funciona', '#como-funciona'],
  ['Suporte e Manutenção', '#manutencao'],
  ['Sobre Nós', '#sobre-nos'],
];

export default function Footer({ onOpenContact }) {
  const year = new Date().getFullYear();
  return (
    <footer id="footer" className="border-t border-line bg-surface pb-8 pt-12 lg:pt-16">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[420px_1fr_220px] lg:gap-16">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-cyan text-base"><Code2 className="h-5 w-5" aria-hidden="true" /></span>
              <span className="font-display text-[22px] font-bold text-ink">DevAiFlow</span>
            </div>
            <p className="text-sm leading-relaxed text-ink-2">
              Cartão de apresentação e portfólio digital da dupla Lucas Berlanda e Eric Wessel. Criação de sites, landing pages e sistemas sob medida. Nerópolis, GO.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.08em] text-ink-3">Desenvolvedores</h4>
            {[DEVELOPERS.lucas, DEVELOPERS.eric].map((d) => (
              <a key={d.name} href={d.instagramUrl} target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 rounded-xl border border-line bg-base p-4 transition-colors hover:border-brand-cyan">
                <span className="text-[15px] font-semibold text-ink">{d.name}</span>
                <span className="text-sm text-brand-cyan">{d.instagram}</span>
              </a>
            ))}
          </div>

          <nav aria-label="Rodapé" className="flex flex-col gap-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.08em] text-ink-3">Navegação</h4>
            {LINKS.map(([l, h]) => (
              <a key={h} href={h} onClick={(e) => scrollToId(e, h)} className="text-[15px] text-ink-2 transition-colors hover:text-brand-cyan">{l}</a>
            ))}
            <button onClick={() => onOpenContact('Footer')} className="w-fit text-[15px] font-semibold text-brand-cyan hover:underline">Abrir opções de contato →</button>
          </nav>
        </div>

        <div className="mt-12 flex items-center justify-between gap-4 border-t border-line pt-6 text-[13px] text-ink-3">
          <p>© {year} <strong className="font-semibold text-ink">DevAiFlow</strong>. Todos os direitos reservados.</p>
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Voltar ao topo"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-line text-ink-2 hover:border-brand-cyan hover:text-ink">
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </Container>
    </footer>
  );
}
