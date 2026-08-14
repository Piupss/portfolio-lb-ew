import React from 'react';
import { motion } from 'motion/react';
import { Shield, Check, Sparkles, ArrowRight, BarChart3, Clock, HelpCircle, FileSpreadsheet } from 'lucide-react';

export default function Maintenance({ onOpenContact }) {
  return (
    <section id="manutencao" className="bg-[#0e0e0e] py-20 lg:py-28 text-white relative overflow-hidden border-t border-white/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#F27A1A]/10 border border-[#F27A1A]/30 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#F27A1A]">
            <Shield className="h-3.5 w-3.5 text-[#F27A1A]" />
            Tranquilidade Total
          </div>
          
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Suporte contínuo e <span className="text-[#F27A1A]">evolução constante</span>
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
            className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#121212] p-7 sm:p-9 shadow-xl transition-all hover:border-white/20 hover:bg-[#161616]"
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
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F27A1A]/20 text-[#F27A1A]">
                    <Check className="h-3.5 w-3.5 font-bold" />
                  </div>
                  <span className="text-sm text-white/80 font-medium">
                    Correções pontuais e ajustes técnicos
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F27A1A]/20 text-[#F27A1A]">
                    <Check className="h-3.5 w-3.5 font-bold" />
                  </div>
                  <span className="text-sm text-white/80 font-medium">
                    Rotinas de backups de segurança periódicos
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F27A1A]/20 text-[#F27A1A]">
                    <Check className="h-3.5 w-3.5 font-bold" />
                  </div>
                  <span className="text-sm text-white/80 font-medium">
                    Monitoramento contínuo de estabilidade do servidor
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F27A1A]/20 text-[#F27A1A]">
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
                className="w-full flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] py-3.5 text-sm font-semibold text-white transition-all hover:border-[#F27A1A] hover:bg-[#F27A1A]/10 hover:text-[#F27A1A]"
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
            className="relative flex flex-col justify-between rounded-3xl border-2 border-[#F27A1A] bg-[#141414] p-7 sm:p-9 shadow-2xl shadow-[#F27A1A]/10"
          >
            {/* Recommended Badge */}
            <div className="absolute -top-3.5 right-8">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F27A1A] px-4 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-md shadow-[#F27A1A]/30">
                <Sparkles className="h-3.5 w-3.5" />
                Recomendado
              </span>
            </div>

            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F27A1A]/15 px-3 py-1 text-xs font-semibold text-[#F27A1A]">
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
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F27A1A] text-white shadow-sm">
                    <Check className="h-3.5 w-3.5 font-bold" />
                  </div>
                  <span className="text-sm text-white font-semibold">
                    Tudo incluído no plano de Manutenção Básica
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F27A1A] text-white shadow-sm">
                    <Check className="h-3.5 w-3.5 font-bold" />
                  </div>
                  <span className="text-sm text-white/90 font-medium">
                    Banco mensal de horas para novas alterações e páginas
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F27A1A] text-white shadow-sm">
                    <Check className="h-3.5 w-3.5 font-bold" />
                  </div>
                  <span className="text-sm text-white/90 font-medium">
                    <strong className="text-white">Relatório mensal de uso e tráfego</strong> com métricas claras
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F27A1A] text-white shadow-sm">
                    <Check className="h-3.5 w-3.5 font-bold" />
                  </div>
                  <span className="text-sm text-white/90 font-medium">
                    Suporte prioritário com atendimento emergencial
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F27A1A] text-white shadow-sm">
                    <Check className="h-3.5 w-3.5 font-bold" />
                  </div>
                  <span className="text-sm text-white/90 font-medium">
                    Consultoria de melhorias contínuas para conversão
                  </span>
                </div>
              </div>
            </div>

            {/* Card CTA (NO PRICES) */}
            <div className="mt-10 pt-4">
              <button
                onClick={() => onOpenContact('Plano: Manutenção Contínua (Recomendado)')}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#F27A1A] py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#F27A1A]/25 transition-all hover:bg-[#d66a16] hover:shadow-[#F27A1A]/40"
              >
                <span>Saiba Mais sobre a Manutenção Contínua</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>

        </div>

        {/* Highlight Differential: Relatórios de Uso */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-14 rounded-3xl border border-white/10 bg-gradient-to-r from-[#F27A1A]/10 via-[#121212] to-[#F27A1A]/5 p-6 sm:p-8 max-w-5xl mx-auto shadow-xl"
        >
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#F27A1A] text-white shadow-lg shadow-[#F27A1A]/30">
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
