import React, { useEffect, useState } from 'react';
import {
  X,
  Check,
  ShoppingBag,
  Minus,
  Plus,
  Layers,
  CheckCircle2,
  Search,
} from 'lucide-react';
import {
  COLOR_FAMILIES,
  ColorFamily,
  PACKAGING_TIERS,
  PackagingTier,
  Product,
  YARN_COLORS,
  YarnColor,
  formatBRL,
} from '../data/patamuteData';
import { getUnitPrice } from '../types/cart';
import { YarnBobbinSwatch } from './YarnBobbinSwatch';

interface ProductModalProps {
  product: Product | null;
  initialColorId?: string;
  onClose: () => void;
  onAddToCart: (
    product: Product,
    color: YarnColor,
    tier: PackagingTier,
    quantity: number,
  ) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  initialColorId,
  onClose,
  onAddToCart,
}) => {
  const [selectedColorId, setSelectedColorId] = useState<string>('azul-royal');
  const [selectedTierId, setSelectedTierId] = useState<string>('fardo-50kg');
  const [quantity, setQuantity] = useState<number>(1);
  const [colorFamilyFilter, setColorFamilyFilter] = useState<'Todas' | ColorFamily>('Todas');
  const [colorSearch, setColorSearch] = useState('');

  useEffect(() => {
    if (product) {
      setSelectedColorId(initialColorId || product.defaultColorId);
      setSelectedTierId(product.isFixedKit ? 'cone-1kg' : 'fardo-50kg');
      setQuantity(1);
      setColorFamilyFilter('Todas');
      setColorSearch('');
    }
  }, [product, initialColorId]);

  if (!product) return null;

  const availableColors =
    product.colorMode === 'naturalOnly'
      ? YARN_COLORS.filter((c) => c.id === 'cru' || c.id === 'alvejado')
      : YARN_COLORS;

  const filteredColors = availableColors.filter((c) => {
    if (colorFamilyFilter !== 'Todas' && c.family !== colorFamilyFilter) return false;
    if (colorSearch.trim()) {
      const q = colorSearch.toLowerCase();
      return c.name.toLowerCase().includes(q) || c.code.toLowerCase().includes(q);
    }
    return true;
  });

  const activeColor =
    availableColors.find((c) => c.id === selectedColorId) || availableColors[0];
  const activeTier =
    PACKAGING_TIERS.find((t) => t.id === selectedTierId) || PACKAGING_TIERS[0];

  const unitPrice = getUnitPrice(product, activeTier);
  const totalPrice = unitPrice * quantity;
  const totalKg = product.isFixedKit ? 3 * quantity : activeTier.kgPerUnit * quantity;

  const handleConfirm = () => {
    onAddToCart(product, activeColor, activeTier, quantity);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#14173D]/70 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] bg-[#FAF8F4] rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-white/40"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-[#1C2056]/10 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="px-2.5 py-1 rounded-lg bg-[#1C2056] text-white font-mono text-xs font-bold">
              {product.yarnTitle}
            </span>
            <span className="text-xs font-mono text-[#171928]/50 hidden sm:inline">
              SKU {product.sku}
            </span>
            <span className="text-xs font-semibold text-[#2F348A] bg-[#2F348A]/8 px-2.5 py-1 rounded-lg truncate">
              {product.segment}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-[#1C2056]/8 text-[#171928]/70 hover:text-[#171928] transition-colors cursor-pointer"
            aria-label="Fechar detalhes do produto"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto thin-scroll p-5 sm:p-7 grid lg:grid-cols-12 gap-7">
          {/* Left column: Photo + Specs */}
          <div className="lg:col-span-5 space-y-5">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-[#EFECE4] border border-[#1C2056]/10">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.colorMode !== 'kit' && (
                <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-md rounded-xl p-2.5 flex items-center gap-3 shadow-md">
                  <div className="w-11 h-11 shrink-0">
                    <YarnBobbinSwatch color={activeColor} showShadow={false} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono text-[#171928]/55">
                      Cor selecionada · {activeColor.code}
                    </div>
                    <div className="text-sm font-extrabold text-[#171928] truncate">
                      {activeColor.name}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#1C2056]/8 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#1C2056] flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-[#E5A91A]" />
                Ficha Técnica Industrial
              </h4>
              <dl className="grid grid-cols-1 gap-2 text-xs">
                {[
                  ['Título', product.specs.titulo],
                  ['Composição', product.specs.composicao],
                  ['Acabamento', product.specs.acabamento],
                  ['Retorção', product.specs.retorcao],
                  ['Rendimento', product.specs.rendimento],
                  ['Expedição', product.specs.expedicao],
                ].map(([label, val]) => (
                  <div
                    key={label}
                    className="flex justify-between gap-3 py-1.5 border-b border-[#1C2056]/6 last:border-none"
                  >
                    <dt className="text-[#171928]/55 font-medium shrink-0">{label}</dt>
                    <dd className="text-[#171928] font-semibold text-right">{val}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#1C2056]/8">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#1C2056] mb-2.5">
                Principais Aplicações
              </h4>
              <ul className="space-y-1.5">
                {product.applications.map((app) => (
                  <li key={app} className="flex items-start gap-2 text-xs text-[#171928]/78">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right column: Configurator */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            <div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#171928] leading-tight">
                {product.name}
              </h3>
              <p className="text-sm text-[#171928]/70 mt-2 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Step 1: Color Picker */}
            {product.colorMode !== 'kit' && (
              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#1C2056]/10 space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#1C2056]">
                    1. Escolha a Cor ({availableColors.length} opções)
                  </span>
                  <span className="text-xs font-semibold text-[#171928]">
                    {activeColor.name}{' '}
                    <span className="font-mono text-[#171928]/50">({activeColor.code})</span>
                  </span>
                </div>

                {product.colorMode === 'all40' && (
                  <div className="flex flex-col sm:flex-row gap-2">
                    <div className="relative flex-1">
                      <Search className="w-3.5 h-3.5 text-[#171928]/45 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={colorSearch}
                        onChange={(e) => setColorSearch(e.target.value)}
                        placeholder="Filtrar cor (ex: Royal, Bandeira, Neon)..."
                        className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-[#FAF8F4] border border-[#1C2056]/12 text-xs focus:outline-none focus:border-[#1C2056]"
                      />
                    </div>
                    <select
                      value={colorFamilyFilter}
                      onChange={(e) =>
                        setColorFamilyFilter(e.target.value as 'Todas' | ColorFamily)
                      }
                      className="px-3 py-1.5 rounded-lg bg-[#FAF8F4] border border-[#1C2056]/12 text-xs font-semibold text-[#171928] focus:outline-none focus:border-[#1C2056]"
                    >
                      <option value="Todas">Todas as famílias (40)</option>
                      {COLOR_FAMILIES.map((fam) => (
                        <option key={fam} value={fam}>
                          {fam}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 max-h-52 overflow-y-auto thin-scroll p-1">
                  {filteredColors.map((color) => {
                    const selected = color.id === activeColor.id;
                    return (
                      <button
                        key={color.id}
                        type="button"
                        onClick={() => setSelectedColorId(color.id)}
                        title={`${color.name} (${color.code})`}
                        className={`relative group flex flex-col items-center p-1.5 rounded-xl border transition-all cursor-pointer ${
                          selected
                            ? 'border-[#1C2056] bg-[#1C2056]/8 ring-1 ring-[#1C2056] shadow-xs'
                            : 'border-transparent hover:bg-[#FAF8F4]'
                        }`}
                      >
                        <div className="w-10 h-10 relative">
                          <YarnBobbinSwatch color={color} showShadow={false} />
                          {selected && (
                            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#1C2056] text-[#F6C84C] flex items-center justify-center shadow">
                              <Check className="w-2.5 h-2.5 stroke-[3]" />
                            </span>
                          )}
                        </div>
                        <span className="text-[10px] font-semibold text-[#171928]/80 mt-1 text-center leading-tight line-clamp-1">
                          {color.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 2: Packaging / Wholesale Tier */}
            {!product.isFixedKit && (
              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#1C2056]/10 space-y-3">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#1C2056] block">
                  2. Embalagem e Condição Comercial
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  {PACKAGING_TIERS.map((tier) => {
                    const selected = tier.id === activeTier.id;
                    const kgPrice = product.basePricePerKg * (1 - tier.discountPct / 100);
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => setSelectedTierId(tier.id)}
                        className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                          selected
                            ? 'border-[#1C2056] bg-[#1C2056]/5 ring-1 ring-[#1C2056]'
                            : 'border-[#1C2056]/12 hover:border-[#1C2056]/30 bg-[#FAF8F4]/50'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-xs sm:text-sm font-bold text-[#171928]">
                            {tier.shortLabel}
                          </span>
                          {tier.tag && (
                            <span className="px-1.5 py-0.5 rounded bg-[#F6C84C]/35 text-[#14173D] font-mono text-[10px] font-bold">
                              {tier.tag}
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-[#171928]/60 mt-1 font-mono">
                          {formatBRL(kgPrice)}/kg
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 3: Quantity + Summary Bar */}
            <div className="mt-auto bg-[#14173D] text-white rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs text-white/65">
                  Estimativa ({totalKg} kg no total · {quantity}×{' '}
                  {product.isFixedKit ? 'Kit' : activeTier.shortLabel})
                </div>
                <div className="font-mono text-2xl sm:text-3xl font-extrabold text-[#F6C84C]">
                  {formatBRL(totalPrice)}
                </div>
              </div>

              <div className="flex items-center gap-3">
                {/* Stepper */}
                <div className="inline-flex items-center rounded-xl bg-white/10 border border-white/15">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="p-2.5 hover:bg-white/10 rounded-l-xl cursor-pointer"
                    aria-label="Diminuir quantidade"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-3.5 font-mono font-bold text-sm">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="p-2.5 hover:bg-white/10 rounded-r-xl cursor-pointer"
                    aria-label="Aumentar quantidade"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleConfirm}
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#F6C84C] hover:bg-[#eab835] text-[#14173D] font-extrabold text-sm transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Adicionar ao Pedido
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
