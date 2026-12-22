import React, { useState } from 'react';
import {
  X,
  Trash2,
  Minus,
  Plus,
  ShoppingBag,
  MessageCircle,
  CheckCircle2,
  Copy,
  Check,
  CreditCard,
  ShieldCheck,
} from 'lucide-react';
import { COMPANY_INFO, formatBRL } from '../data/patamuteData';
import { CartItem, getItemSubtotal, getItemTotalKg, getUnitPrice } from '../types/cart';
import { YarnBobbinSwatch } from './YarnBobbinSwatch';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) => {
  const [buyerName, setBuyerName] = useState('');
  const [buyerCompany, setBuyerCompany] = useState('');
  const [buyerCity, setBuyerCity] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('PIX / Transferência');
  const [orderProtocol, setOrderProtocol] = useState<string | null>(null);
  const [copiedMsg, setCopiedMsg] = useState(false);

  if (!open) return null;

  const subtotal = items.reduce((acc, item) => acc + getItemSubtotal(item), 0);
  const totalKg = items.reduce((acc, item) => acc + getItemTotalKg(item), 0);

  const buildOrderMessage = () => {
    const lines = [
      `Olá, equipe comercial da *Fiação Patamuté (Cajazeiras - PB)*!`,
      `Montei o seguinte pedido pelo catálogo online:`,
      ``,
      ...items.map((item, idx) => {
        const unitLabel = item.product.isFixedKit ? 'Kit' : item.tier.shortLabel;
        const colorInfo = item.product.colorMode === 'kit' ? 'Cartela 40 cores' : `${item.color.name} (${item.color.code})`;
        return `${idx + 1}. *${item.product.name}* | Cor: ${colorInfo} | ${item.quantity}× ${unitLabel} (${formatBRL(getItemSubtotal(item))})`;
      }),
      ``,
      `📦 *Peso estimado:* ${totalKg} kg`,
      `💰 *Total estimado:* ${formatBRL(subtotal)}`,
      `💳 *Pagamento preferencial:* ${paymentMethod}`,
    ];

    if (buyerName || buyerCompany || buyerCity) {
      lines.push(``);
      if (buyerName) lines.push(`👤 *Nome:* ${buyerName}`);
      if (buyerCompany) lines.push(`🏭 *Empresa/CNPJ:* ${buyerCompany}`);
      if (buyerCity) lines.push(`📍 *Cidade/UF:* ${buyerCity}`);
    }

    return lines.join('\n');
  };

  const handleSendWhatsApp = () => {
    const text = encodeURIComponent(buildOrderMessage());
    window.open(`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(buildOrderMessage());
      setCopiedMsg(true);
      setTimeout(() => setCopiedMsg(false), 2000);
    } catch {
      // Fallback ignored in restricted environments
    }
  };

  const handleSimulateOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const randomCode = Math.floor(10000 + Math.random() * 90000);
    setOrderProtocol(`PAT-CZ-${randomCode}`);
  };

  const handleResetAfterOrder = () => {
    setOrderProtocol(null);
    onClearCart();
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Meu Pedido de Fios"
      className="fixed inset-0 z-50 flex justify-end bg-[#14173D]/65 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-[#FAF8F4] h-full shadow-2xl flex flex-col border-l border-white/30"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 bg-white border-b border-[#1C2056]/10 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#1C2056] text-[#F6C84C] flex items-center justify-center">
              <ShoppingBag className="w-4.5 h-4.5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-[#171928]">Meu Pedido de Fios</h3>
              <p className="text-xs text-[#171928]/55">
                Matriz Fiação Patamuté · Cajazeiras - PB
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-[#1C2056]/8 text-[#171928]/70 cursor-pointer"
            aria-label="Fechar carrinho"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto thin-scroll p-5 space-y-5">
          {orderProtocol ? (
            <div className="bg-white rounded-3xl p-6 border border-emerald-200 text-center space-y-4 shadow-sm my-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                  Pedido Registrado (Demonstração)
                </span>
                <h4 className="text-2xl font-extrabold text-[#171928] mt-3">
                  Protocolo #{orderProtocol}
                </h4>
                <p className="text-sm text-[#171928]/70 mt-2 leading-relaxed">
                  É exatamente assim que os clientes da Fiação Patamuté finalizam compras e
                  orçamentos online — com recebimento automático no painel comercial e no WhatsApp.
                </p>
              </div>
              <div className="bg-[#FAF8F4] rounded-2xl p-4 text-left text-xs space-y-1.5 border border-[#1C2056]/8">
                <div className="flex justify-between">
                  <span className="text-[#171928]/60">Itens no pedido:</span>
                  <strong className="text-[#171928]">{items.length} linhas ({totalKg} kg)</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#171928]/60">Pagamento:</span>
                  <strong className="text-[#171928]">{paymentMethod}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#171928]/60">Total estimado:</span>
                  <strong className="font-mono text-[#1C2056]">{formatBRL(subtotal)}</strong>
                </div>
              </div>
              <div className="flex flex-col gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={handleSendWhatsApp}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  Enviar este Pedido no WhatsApp
                </button>
                <button
                  type="button"
                  onClick={handleResetAfterOrder}
                  className="w-full px-5 py-3 rounded-xl bg-[#FAF8F4] hover:bg-[#EFECE4] text-[#171928] font-bold text-xs cursor-pointer"
                >
                  Limpar e Voltar ao Catálogo
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-16 px-4 space-y-3">
              <div className="w-16 h-16 rounded-2xl bg-white border border-[#1C2056]/10 flex items-center justify-center mx-auto text-[#1C2056]/35">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h4 className="text-lg font-extrabold text-[#171928]">Seu pedido está vazio</h4>
              <p className="text-sm text-[#171928]/60 max-w-xs mx-auto">
                Escolha seus fios 4/1, 8/1 ou 8/2 no catálogo ou clique em qualquer uma das 40 cores
                da cartela para começar.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-2 px-5 py-2.5 rounded-xl bg-[#1C2056] text-white text-sm font-bold cursor-pointer"
              >
                Explorar Catálogo
              </button>
            </div>
          ) : (
            <>
              {/* Item List */}
              <div className="space-y-3">
                {items.map((item) => {
                  const unitPrice = getUnitPrice(item.product, item.tier);
                  const lineTotal = getItemSubtotal(item);
                  return (
                    <div
                      key={item.key}
                      className="bg-white rounded-2xl p-4 border border-[#1C2056]/10 shadow-xs space-y-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3 min-w-0">
                          <div className="w-11 h-11 shrink-0 mt-0.5" title={item.color.name}>
                            <YarnBobbinSwatch color={item.color} showShadow={false} />
                          </div>
                          <div className="min-w-0">
                            <h4 className="text-sm font-extrabold text-[#171928] leading-snug">
                              {item.product.name}
                            </h4>
                            <div className="flex flex-wrap items-center gap-1.5 mt-1 text-[11px] text-[#171928]/65">
                              <span className="font-semibold text-[#1C2056]">
                                {item.product.colorMode === 'kit'
                                  ? 'Cartela 40 cores + 3 bobinas'
                                  : `${item.color.name} (${item.color.code})`}
                              </span>
                              <span>·</span>
                              <span className="font-mono">
                                {item.product.isFixedKit ? 'Kit' : item.tier.shortLabel}
                              </span>
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          className="p-1.5 text-[#171928]/40 hover:text-rose-600 transition-colors cursor-pointer"
                          aria-label="Remover item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between pt-2.5 border-t border-[#1C2056]/8">
                        <div className="inline-flex items-center rounded-lg bg-[#FAF8F4] border border-[#1C2056]/12">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, -1)}
                            className="p-1.5 hover:bg-[#1C2056]/8 rounded-l-lg cursor-pointer"
                            aria-label="Diminuir"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-3 font-mono text-xs font-bold">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, 1)}
                            className="p-1.5 hover:bg-[#1C2056]/8 rounded-r-lg cursor-pointer"
                            aria-label="Aumentar"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="text-right">
                          <div className="text-[11px] text-[#171928]/50 font-mono">
                            {formatBRL(unitPrice)} un.
                          </div>
                          <div className="font-mono text-sm font-extrabold text-[#1C2056]">
                            {formatBRL(lineTotal)}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Buyer Details Form */}
              <form
                id="checkout-form"
                onSubmit={handleSimulateOrder}
                className="bg-white rounded-2xl p-4 border border-[#1C2056]/10 space-y-3"
              >
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#1C2056] flex items-center gap-1.5">
                  <CreditCard className="w-3.5 h-3.5 text-[#E5A91A]" />
                  Dados para Fechamento / Orçamento
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    required
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    placeholder="Seu nome *"
                    className="px-3.5 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#1C2056]/12 text-xs focus:outline-none focus:border-[#1C2056]"
                  />
                  <input
                    type="text"
                    value={buyerCompany}
                    onChange={(e) => setBuyerCompany(e.target.value)}
                    placeholder="Empresa / Tecelagem (opcional)"
                    className="px-3.5 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#1C2056]/12 text-xs focus:outline-none focus:border-[#1C2056]"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    value={buyerCity}
                    onChange={(e) => setBuyerCity(e.target.value)}
                    placeholder="Cidade / UF (ex: Cajazeiras - PB)"
                    className="px-3.5 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#1C2056]/12 text-xs focus:outline-none focus:border-[#1C2056]"
                  />
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="px-3.5 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#1C2056]/12 text-xs font-semibold text-[#171928] focus:outline-none focus:border-[#1C2056]"
                  >
                    <option value="PIX / Transferência">PIX / Transferência</option>
                    <option value="Boleto Faturado B2B">Boleto Faturado B2B</option>
                    <option value="Cartão de Crédito">Cartão de Crédito</option>
                    <option value="Negociar com Consultor">Negociar com Consultor</option>
                  </select>
                </div>
              </form>
            </>
          )}
        </div>

        {/* Footer Totals & Actions */}
        {items.length > 0 && !orderProtocol && (
          <div className="p-5 bg-white border-t border-[#1C2056]/10 space-y-3 shrink-0">
            <div className="flex items-center justify-between text-xs text-[#171928]/65">
              <span>Peso total estimado</span>
              <span className="font-mono font-bold text-[#171928]">{totalKg} kg</span>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-sm font-bold text-[#171928]">Total Estimado</span>
              <span className="font-mono text-2xl font-extrabold text-[#1C2056]">
                {formatBRL(subtotal)}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleSendWhatsApp}
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                Fechar no WhatsApp
              </button>
              <button
                type="submit"
                form="checkout-form"
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-[#1C2056] hover:bg-[#2A2F7A] text-white font-extrabold text-xs sm:text-sm transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4 text-[#F6C84C]" />
                Finalizar Pedido Online
              </button>
            </div>

            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                onClick={handleCopyMessage}
                className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#1C2056] hover:underline cursor-pointer"
              >
                {copiedMsg ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    Resumo copiado!
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copiar resumo do pedido
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={onClearCart}
                className="text-[11px] font-semibold text-[#171928]/45 hover:text-rose-600 cursor-pointer"
              >
                Limpar carrinho
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
