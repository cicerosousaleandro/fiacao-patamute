import React, { useMemo, useState } from 'react';
import { Palette, Search, Check, ShoppingBag, Sparkles, ArrowRight } from 'lucide-react';
import {
  COLOR_FAMILIES,
  ColorFamily,
  PRODUCTS,
  Product,
  YARN_COLORS,
  YarnColor,
} from '../data/patamuteData';
import { YarnBobbinSwatch } from './YarnBobbinSwatch';

interface ColorChartSectionProps {
  highlightedColorId: string;
  onSelectColor: (colorId: string) => void;
  onConfigureWithColor: (product: Product, colorId: string) => void;
}

export const ColorChartSection: React.FC<ColorChartSectionProps> = ({
  highlightedColorId,
  onSelectColor,
  onConfigureWithColor,
}) => {
  const [family, setFamily] = useState<'Todas' | ColorFamily>('Todas');
  const [search, setSearch] = useState('');

  const filteredColors = useMemo(() => {
    return YARN_COLORS.filter((c) => {
      if (family !== 'Todas' && c.family !== family) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          c.name.toLowerCase().includes(q) ||
          c.code.toLowerCase().includes(q) ||
          c.family.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [family, search]);

  const activeColor: YarnColor =
    YARN_COLORS.find((c) => c.id === highlightedColorId) || YARN_COLORS[14]; // Azul Royal default

  const compatibleYarns = PRODUCTS.filter((p) => {
    if (p.colorMode === 'all40') return true;
    if (p.colorMode === 'naturalOnly' && (activeColor.id === 'cru' || activeColor.id === 'alvejado')) {
      return true;
    }
    return false;
  });

  return (
    <section id="cartela" className="scroll-mt-28 py-18 lg:py-24 bg-[#FAF8F4] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#2F348A] mb-2">
              <Palette className="w-4 h-4 text-[#E5A91A]" />
              Cartela Oficial Fiação Patamuté · Bobina Real
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#171928] tracking-tight">
              40 cores na amostra real da nossa bobina
            </h2>
            <p className="text-[#171928]/68 mt-2.5 text-base">
              Visualize todas as tonalidades aplicadas sobre a bobina real comercializada pela
              fábrica — dos neutros naturais à linha neon — e já configure seu pedido nos títulos{' '}
              <strong>4/1, 8/1 ou 8/2</strong>.
            </p>
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="w-4 h-4 text-[#171928]/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar cor (ex: Esmeralda, Neon)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#1C2056]/12 text-sm text-[#171928] placeholder:text-[#171928]/40 focus:outline-none focus:ring-2 focus:ring-[#1C2056]/25 focus:border-[#1C2056]"
            />
          </div>
        </div>

        {/* Family Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-7">
          <button
            type="button"
            onClick={() => setFamily('Todas')}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              family === 'Todas'
                ? 'bg-[#1C2056] text-white shadow-xs'
                : 'bg-white text-[#171928]/75 border border-[#1C2056]/10 hover:border-[#1C2056]/30'
            }`}
          >
            Todas as Cores (40)
          </button>
          {COLOR_FAMILIES.map((fam) => {
            const count = YARN_COLORS.filter((c) => c.family === fam).length;
            return (
              <button
                key={fam}
                type="button"
                onClick={() => setFamily(fam)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  family === fam
                    ? 'bg-[#1C2056] text-white shadow-xs'
                    : 'bg-white text-[#171928]/75 border border-[#1C2056]/10 hover:border-[#1C2056]/30'
                }`}
              >
                {fam} <span className="opacity-60 font-mono text-[11px] ml-0.5">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Split: 40 Real Bobbin Swatches Grid + Live Showcase Panel */}
        <div className="grid lg:grid-cols-12 gap-7 items-start">
          {/* Bobbin Swatches Grid */}
          <div className="lg:col-span-8 bg-white rounded-3xl p-4 sm:p-6 border border-[#1C2056]/10 shadow-xs">
            {filteredColors.length === 0 ? (
              <div className="py-12 text-center text-sm text-[#171928]/60">
                Nenhuma cor encontrada para "{search}".
              </div>
            ) : (
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2.5 sm:gap-3.5">
                {filteredColors.map((color) => {
                  const isSelected = color.id === activeColor.id;
                  return (
                    <button
                      key={color.id}
                      type="button"
                      onClick={() => onSelectColor(color.id)}
                      className={`group relative flex flex-col items-center p-2.5 sm:p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                        isSelected
                          ? 'border-[#1C2056] bg-[#1C2056]/6 ring-2 ring-[#1C2056]/25 shadow-sm -translate-y-0.5'
                          : 'border-[#1C2056]/8 hover:border-[#1C2056]/30 bg-[#FAF8F4]/70 hover:bg-white'
                      }`}
                    >
                      {isSelected && (
                        <span className="absolute top-2 right-2 z-10 w-5 h-5 rounded-full bg-[#1C2056] text-[#F6C84C] flex items-center justify-center shadow">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </span>
                      )}

                      <div className="w-full max-w-[92px] p-0.5 group-hover:scale-105 transition-transform duration-300">
                        <YarnBobbinSwatch color={color} showShadow={true} />
                      </div>

                      <span className="text-[11px] font-extrabold text-[#171928] mt-2 leading-tight line-clamp-1">
                        {color.name}
                      </span>
                      <span className="text-[10px] font-mono text-[#171928]/45">
                        {color.code}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Sticky Live Real Bobbin Showcase Card */}
          <div className="lg:col-span-4 lg:sticky lg:top-36 bg-[#14173D] text-white rounded-3xl p-6 shadow-xl border border-white/10 space-y-5">
            {/* Large Photorealistic Sample Preview */}
            <div className="bg-gradient-to-b from-[#FAF8F4] to-[#EDE8DE] rounded-2xl p-5 flex flex-col items-center justify-center relative overflow-hidden border border-white/15">
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-[#14173D]/90 text-[#F6C84C] font-mono text-[10px] font-bold">
                {activeColor.code}
              </span>
              <span className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-white/90 text-[#1C2056] text-[10px] font-bold">
                Bobina Real
              </span>
              <div className="w-40 h-40 sm:w-44 sm:h-44 my-2 transition-all duration-300">
                <YarnBobbinSwatch color={activeColor} showShadow={true} />
              </div>
              <div className="text-center mt-1">
                <div className="text-lg font-extrabold text-[#14173D] leading-tight">
                  {activeColor.name}
                </div>
                <div className="text-[11px] font-semibold text-[#171928]/60">
                  {activeColor.family} · Pronta entrega / Sob encomenda
                </div>
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white/65">
                <Sparkles className="w-3.5 h-3.5 text-[#F6C84C]" />
                Comprar bobinas na cor {activeColor.name}:
              </div>
              {compatibleYarns.slice(0, 3).map((product) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => onConfigureWithColor(product, activeColor.id)}
                  className="w-full group flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-white/8 hover:bg-white/15 border border-white/10 transition-all text-left cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-[#F6C84C] text-[#14173D] font-mono text-[11px] font-extrabold">
                        {product.yarnTitle}
                      </span>
                      <span className="text-xs font-bold text-white truncate">
                        {product.segment}
                      </span>
                    </div>
                    <p className="text-[11px] text-white/65 mt-1 truncate">{product.name}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#F6C84C] group-hover:translate-x-0.5 transition-transform shrink-0" />
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onConfigureWithColor(PRODUCTS[0], activeColor.id)}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#F6C84C] hover:bg-[#eab835] text-[#14173D] font-extrabold text-sm transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              Configurar Pedido nesta Cor
            </button>

            <p className="text-[11px] text-white/50 leading-relaxed">
              * Amostra visual gerada sobre a bobina real da Fiação Patamuté. Solicite nosso{' '}
              <button
                type="button"
                onClick={() => onConfigureWithColor(PRODUCTS[5], activeColor.id)}
                className="text-[#F6C84C] underline cursor-pointer"
              >
                Kit Cartela Física
              </button>{' '}
              para conferência exata do lote.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
