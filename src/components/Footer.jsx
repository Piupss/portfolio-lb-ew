import React from 'react';
import { Instagram, ArrowUp, Code2, Heart, MapPin } from 'lucide-react';
import { DEVELOPERS } from '../data/content.js';

export default function Footer({ onOpenContact }) {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer id="main-footer" className="border-t border-white/10 bg-[#070707] text-white/60 py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Top Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="md:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#22D3EE] text-white shadow-md shadow-[#22D3EE]/30">
                  <Code2 className="h-5 w-5 text-white" />
                </div>
                <span className="font-display text-2xl font-extrabold tracking-tight text-white">
                  DevAiFlow
                </span>
              </div>

              <p className="mt-4 text-sm text-white/60 max-w-sm leading-relaxed">
                Cartão de apresentação e portfólio digital da dupla Lucas Berlanda e Eric Wessel. Criação de sites, landing pages e sistemas sob medida com design sofisticado e alta conversão.
              </p>

              <div className="mt-4 flex items-center gap-2 text-xs font-medium text-white/60">
                <MapPin className="h-4 w-4 text-[#22D3EE] shrink-0" />
                <span>Nerópolis, GO — Atendendo todo o Brasil</span>
              </div>
            </div>
          </div>

          {/* Developers & Instagram Links */}
          <div className="md:col-span-4">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Desenvolvedores
            </h4>
            <div className="mt-4 space-y-3.5">
              {/* Lucas */}
              <a
                href={DEVELOPERS.lucas.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-white/10 bg-[#121212] p-3 transition-colors hover:border-[#22D3EE] hover:bg-[#161616]"
              >
                <div>
                  <div className="text-sm font-semibold text-white group-hover:text-[#22D3EE] transition-colors">
                    {DEVELOPERS.lucas.name}
                  </div>
                  <div className="text-xs text-white/50">
                    {DEVELOPERS.lucas.role}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-[#22D3EE] font-medium">
                  <Instagram className="h-4 w-4" />
                  <span>{DEVELOPERS.lucas.instagram}</span>
                </div>
              </a>

              {/* Eric */}
              <a
                href={DEVELOPERS.eric.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-white/10 bg-[#121212] p-3 transition-colors hover:border-[#22D3EE] hover:bg-[#161616]"
              >
                <div>
                  <div className="text-sm font-semibold text-white group-hover:text-[#22D3EE] transition-colors">
                    {DEVELOPERS.eric.name}
                  </div>
                  <div className="text-xs text-white/50">
                    {DEVELOPERS.eric.role}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-[#22D3EE] font-medium">
                  <Instagram className="h-4 w-4" />
                  <span>{DEVELOPERS.eric.instagram}</span>
                </div>
              </a>

              {/* Guilherme */}
              <a
                href={DEVELOPERS.guilherme.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-white/10 bg-[#121212] p-3 transition-colors hover:border-[#22D3EE] hover:bg-[#161616]"
              >
                <div>
                  <div className="text-sm font-semibold text-white group-hover:text-[#22D3EE] transition-colors">
                    {DEVELOPERS.guilherme.name}
                  </div>
                  <div className="text-xs text-white/50">
                    {DEVELOPERS.guilherme.role}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-[#22D3EE] font-medium">
                  <Instagram className="h-4 w-4" />
                  <span>{DEVELOPERS.guilherme.instagram}</span>
                </div>
              </a>
            </div>
          </div>

          {/* Quick Links & CTA */}
          <div className="md:col-span-3">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Navegação
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a href="#servicos" className="transition-colors hover:text-[#22D3EE]">
                  Serviços
                </a>
              </li>
              <li>
                <a href="#projetos" className="transition-colors hover:text-[#22D3EE]">
                  Projetos / Portfólio
                </a>
              </li>
              <li>
                <a href="#como-funciona" className="transition-colors hover:text-[#22D3EE]">
                  Como Funciona
                </a>
              </li>
              <li>
                <a href="#manutencao" className="transition-colors hover:text-[#22D3EE]">
                  Suporte & Manutenção
                </a>
              </li>
              <li>
                <a href="#sobre-nos" className="transition-colors hover:text-[#22D3EE]">
                  Sobre Nós
                </a>
              </li>
            </ul>

            <button
              onClick={() => onOpenContact('Footer')}
              className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#22D3EE] hover:underline"
            >
              <span>Abrir Opções de Contato</span>
              <span>→</span>
            </button>
          </div>

        </div>

        {/* Bottom Footer Row */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <div>
            © {currentYear} <strong className="text-white">DevAiFlow</strong>. Todos os direitos reservados.
          </div>

          <div className="flex items-center gap-6">
            <span>Desenvolvimento Web sob medida</span>
            <button
              onClick={scrollToTop}
              aria-label="Voltar ao topo"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#121212] text-white/70 transition-colors hover:border-[#22D3EE] hover:text-white"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
