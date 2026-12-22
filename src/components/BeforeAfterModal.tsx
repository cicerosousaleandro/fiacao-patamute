import React from 'react';
import {
  X,
  AlertTriangle,
  CheckCircle2,
  Sparkles,
  TrendingUp,
  Smartphone,
  ShoppingCart,
  MapPin,
} from 'lucide-react';
import { BEFORE_AFTER_COMPARISON } from '../data/patamuteData';

interface BeforeAfterModalProps {
  open: boolean;
  onClose: () => void;
}

export const BeforeAfterModal: React.FC<BeforeAfterModalProps> = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Comparativo Site Atual vs Nova Plataforma"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#14173D]/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl max-h-[92vh] bg-[#FAF8F4] rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-white/30"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 bg-[#14173D] text-white flex items-start justify-between gap-4 shrink-0">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F6C84C]/20 text-[#F6C84C] text-xs font-bold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              Diagnóstico Real · Proposta Comercial
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold">
              Site Atual (2018) × Nova Plataforma de Vendas Patamuté
            </h3>
            <p className="text-xs sm:text-sm text-white/70 mt-1">
              Levantamento técnico realizado diretamente em{' '}
              <span className="font-mono text-[#F6C84C]">fiacaopatamute.com.br</span> focado na
              matriz de Cajazeiras - PB.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer shrink-0"
            aria-label="Fechar comparativo"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto thin-scroll p-5 sm:p-7 space-y-6">
          {/* 3 Quick Highlight Cards */}
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              {
                icon: Smartphone,
                title: 'Menu Mobile Corrigido',
                text: 'No site atual o menu some completamente no celular (sem botão hambúrguer). Agora 100% fluido.',
              },
              {
                icon: ShoppingCart,
                title: 'Vitrine vira Loja B2B/Varejo',
                text: 'Antes era apenas texto estático. Agora o cliente escolhe fio, cor, embalagem e envia o pedido pronto.',
              },
              {
                icon: MapPin,
                title: 'Cajazeiras - PB no Topo',
                text: 'Resgata o protagonismo da matriz paraibana (30.000 m², 750 t/mês, mapa real da BR-230).',
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="bg-white rounded-2xl p-4 border border-[#1C2056]/10 space-y-2"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#1C2056] text-[#F6C84C] flex items-center justify-center">
                    <Icon className="w-4.5 h-4.5" />
                  </div>
                  <h4 className="text-sm font-extrabold text-[#171928]">{card.title}</h4>
                  <p className="text-xs text-[#171928]/68 leading-relaxed">{card.text}</p>
                </div>
              );
            })}
          </div>

          {/* Comparison Table */}
          <div className="space-y-3">
            {BEFORE_AFTER_COMPARISON.map((row) => (
              <div
                key={row.area}
                className="bg-white rounded-2xl border border-[#1C2056]/10 overflow-hidden shadow-xs"
              >
                <div className="px-4 py-2.5 bg-[#FAF8F4] border-b border-[#1C2056]/8 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#1C2056]">
                    {row.area}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                    <TrendingUp className="w-3 h-3" />
                    {row.impact}
                  </span>
                </div>
                <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#1C2056]/8">
                  <div className="p-4 bg-rose-50/40 flex items-start gap-2.5">
                    <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-rose-700 mb-0.5">
                        Site Atual (2018)
                      </div>
                      <p className="text-xs text-[#171928]/78 leading-relaxed">{row.oldSite}</p>
                    </div>
                  </div>
                  <div className="p-4 bg-emerald-50/35 flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 mb-0.5">
                        Nova Plataforma Proposta
                      </div>
                      <p className="text-xs text-[#171928]/85 font-medium leading-relaxed">
                        {row.newSite}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-[#1C2056]/6 border border-[#1C2056]/15 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-xs text-[#171928]/80 leading-relaxed">
              <strong className="text-[#1C2056]">Pronto para evoluir:</strong> A estrutura já nasce
              preparada para integrar pagamento online (PIX/Cartão/Boleto), tabela real de preços,
              painel administrativo de estoque/cores e fotos oficiais da fábrica em Cajazeiras.
            </div>
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-[#1C2056] hover:bg-[#2A2F7A] text-white text-xs font-extrabold shrink-0 cursor-pointer"
            >
              Continuar Explorando o Site
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
