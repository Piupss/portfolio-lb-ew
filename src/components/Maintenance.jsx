import React from 'react';
import { motion } from 'motion/react';
import { Shield, Check, Sparkles, ArrowRight, BarChart3, Clock, HelpCircle, FileSpreadsheet, Pencil, Layers, PlusCircle } from 'lucide-react';
import { CHANGE_TIERS } from '../data/content.js';

const TIER_ICONS = [Pencil, Layers, PlusCircle];

export default function Maintenance({ onOpenContact }) {
  return (
    <section id="manutencao" className="bg-[#0e0e0e] py-20 lg:py-28 text-white relative overflow-hidden border-t border-white/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#22D3EE]/10 border border-[#22D3EE]/30 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
            <Shield className="h-3.5 w-3.5 text-[#22D3EE]" />
            Tranquilidade Total
          </div>
          
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Suporte contínuo e <span className="text-[#22D3EE]">evolução constante</span>
          </h2>
          
          <p className="mt-4 text-base sm:text-lg text-white/60">
            Um site não é um produto estático. Garantimos que sua plataforma continue rápida, segura e atualizada enquanto você foca no seu negócio.
          </p>
        </div>

        {/* 2 Plans Comparison Grid (NO PRICES) */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto items-stretch">
          
          {/* Card 1: Manutenção Básica */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5 }}
            className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#121212] p-7 sm:p-9 shadow-xl transition-all hover:border-[#22D3EE]/40 hover:bg-[#161616]"
          >
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.05] px-3 py-1 text-xs font-semibold text-white/80 border border-white/10">
                Essencial & Seguro
              </div>
              
              <h3 className="mt-4 font-display text-2xl font-bold text-white">
                Manutenção Básica
              </h3>
              
              <p className="mt-2 text-sm text-white/60">
                Ideal para quem deseja manter a estabilidade, segurança e funcionamento perfeito do site sem dor de cabeça.
              </p>

              {/* Feature list with orange checks */}
              <div className="mt-8 space-y-3.5 border-t border-white/10 pt-6">
                <div className="flex items-start gap-3">
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#22D3EE]/20 text-[#22D3EE]">
                    <Check className="h-3.5 w-3.5 font-bold" />
                  </div>
                  <span className="text-sm text-white/80 font-medium">
                    Corrigimos rapidinho qualquer problema que aparecer no site
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#22D3EE]/20 text-[#22D3EE]">
                    <Check className="h-3.5 w-3.5 font-bold" />
                  </div>
                  <span className="text-sm text-white/80 font-medium">
                    Guardamos uma cópia de segurança do seu site, pra nunca perder nada
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#22D3EE]/20 text-[#22D3EE]">
                    <Check className="h-3.5 w-3.5 font-bold" />
                  </div>
                  <span className="text-sm text-white/80 font-medium">
                    Ficamos de olho pra garantir que o site não saia do ar
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#22D3EE]/20 text-[#22D3EE]">
                    <Check className="h-3.5 w-3.5 font-bold" />
                  </div>
                  <span className="text-sm text-white/80 font-medium">
                    Suporte direto por mensagem e WhatsApp
                  </span>
                </div>
              </div>
            </div>

            {/* Card CTA (NO PRICES) */}
            <div className="mt-10 pt-4">
              <button
                onClick={() => onOpenContact('Plano: Manutenção Básica')}
                className="w-full flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] py-3.5 text-sm font-semibold text-white transition-all hover:border-[#22D3EE] hover:bg-[#22D3EE]/10 hover:text-[#22D3EE]"
              >
                <span>Saiba Mais sobre a Manutenção Básica</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>

          {/* Card 2: Manutenção Contínua (Recomendado) */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative flex flex-col justify-between rounded-3xl border-2 border-[#7C3AED] bg-[#141414] p-7 sm:p-9 shadow-2xl shadow-[#7C3AED]/10"
          >
            {/* Recommended Badge */}
            <div className="absolute -top-3.5 right-8">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#7C3AED] px-4 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-md shadow-[#7C3AED]/30">
                <Sparkles className="h-3.5 w-3.5" />
                Recomendado
              </span>
            </div>

            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#7C3AED]/15 px-3 py-1 text-xs font-semibold text-[#7C3AED]">
                Crescimento Acelerado
              </div>
              
              <h3 className="mt-4 font-display text-2xl font-bold text-white">
                Manutenção Contínua
              </h3>
              
              <p className="mt-2 text-sm text-white/60">
                Acompanhamento proativo completo para empresas que desejam expandir conteúdos, lançar novidades e ter consultoria técnica ativa.
              </p>

              {/* Feature list with orange checks */}
              <div className="mt-8 space-y-3.5 border-t border-white/10 pt-6">
                <div className="flex items-start gap-3">
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#7C3AED] text-white shadow-sm">
                    <Check className="h-3.5 w-3.5 font-bold" />
                  </div>
                  <span className="text-sm text-white font-semibold">
                    Tudo incluído no plano de Manutenção Básica
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#7C3AED] text-white shadow-sm">
                    <Check className="h-3.5 w-3.5 font-bold" />
                  </div>
                  <span className="text-sm text-white/90 font-medium">
                    Todo mês você tem um tempo reservado pra pedir ajustes ou páginas novas
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#7C3AED] text-white shadow-sm">
                    <Check className="h-3.5 w-3.5 font-bold" />
                  </div>
                  <span className="text-sm text-white/90 font-medium">
                    <strong className="text-white">Todo mês te mostramos</strong> quantas pessoas visitaram seu site e o que mais chamou atenção
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#7C3AED] text-white shadow-sm">
                    <Check className="h-3.5 w-3.5 font-bold" />
                  </div>
                  <span className="text-sm text-white/90 font-medium">
                    Suporte prioritário com atendimento emergencial
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#7C3AED] text-white shadow-sm">
                    <Check className="h-3.5 w-3.5 font-bold" />
                  </div>
                  <span className="text-sm text-white/90 font-medium">
                    A gente sugere mudanças pra transformar mais visitantes em clientes
                  </span>
                </div>
              </div>
            </div>

            {/* Card CTA (NO PRICES) */}
            <div className="mt-10 pt-4">
              <button
                onClick={() => onOpenContact('Plano: Manutenção Contínua (Recomendado)')}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#7C3AED] py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#7C3AED]/25 transition-all hover:bg-[#6D28D9] hover:shadow-[#7C3AED]/40"
              >
                <span>Saiba Mais sobre a Manutenção Contínua</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>

        </div>

        {/* Change Tiers: Faixas de Mudança */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5 }}
          className="mt-14 max-w-5xl mx-auto"
        >
          <div className="text-center max-w-2xl mx-auto">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Precisa de uma mudança no site?
            </h3>
            <p className="mt-2 text-sm sm:text-base text-white/60">
              Toda alteração se encaixa em uma dessas faixas. Os valores exatos ficam no documento de orçamento — aqui você já entende o que esperar de cada uma.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {CHANGE_TIERS.map((tier, index) => {
              const Icon = TIER_ICONS[index] || Pencil;
              return (
                <div
                  key={tier.id}
                  id={`change-tier-${tier.id}`}
                  className="flex flex-col rounded-2xl border border-white/10 bg-[#121212] p-6 transition-all duration-300 hover:border-[#22D3EE]/40 hover:bg-[#161616]"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#22D3EE]/10 text-[#22D3EE] border border-[#22D3EE]/20">
                    <Icon className="h-5 w-5" />
                  </div>

                  <h4 className="mt-4 font-display text-lg font-bold text-white">
                    {tier.title}
                  </h4>

                  <p className="mt-1.5 text-sm text-white/60 leading-relaxed">
                    {tier.desc}
                  </p>

                  <div className="mt-5 space-y-2 border-t border-white/10 pt-4">
                    {tier.examples.map((example, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-white/70">
                        <Check className="h-3.5 w-3.5 text-[#22D3EE] shrink-0 mt-0.5" />
                        <span>{example}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-white/60">
              Quer saber os valores de cada faixa?{' '}
              <button
                onClick={() => onOpenContact('Faixas de Mudança')}
                className="text-[#22D3EE] font-semibold underline underline-offset-4 hover:text-[#67E8F9] transition-colors"
              >
                Baixe o documento de orçamento ou fale com a gente.
              </button>
            </p>
          </div>
        </motion.div>

        {/* Highlight Differential: Relatórios de Uso */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-14 rounded-3xl border border-white/10 bg-gradient-to-r from-[#22D3EE]/10 via-[#121212] to-[#22D3EE]/5 p-6 sm:p-8 max-w-5xl mx-auto shadow-xl"
        >
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#22D3EE] text-white shadow-lg shadow-[#22D3EE]/30">
              <BarChart3 className="h-8 w-8" />
            </div>
            
            <div className="text-center md:text-left">
              <h4 className="font-display text-xl font-bold text-white">
                Diferencial Exclusivo: Relatórios Mensais de Uso
              </h4>
              <p className="mt-1.5 text-sm sm:text-base text-white/70 leading-relaxed">
                Você recebe periodicamente um resumo executivo com total de visitantes, páginas mais acessadas, horários de pico e dicas práticas para otimizar suas vendas. Você nunca fica no escuro.
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
