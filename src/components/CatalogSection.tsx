import React, { useMemo, useState } from 'react';
import {
  Search,
  SlidersHorizontal,
  Plus,
  Check,
  Package,
  Building2,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react';
import {
  PACKAGING_TIERS,
  PRODUCTS,
  Product,
  SegmentCategory,
  YARN_COLORS,
  YarnColor,
  YarnTitle,
  formatBRL,
} from '../data/patamuteData';

interface CatalogSectionProps {
  onOpenProduct: (product: Product, preselectedColorId?: string) => void;
  onQuickAdd: (product: Product, color: YarnColor, tierId: string) => void;
}

const SEGMENTS: ('Todos' | SegmentCategory)[] = [
  'Todos',
  'Tecelagem',
  'Malharia',
  'Barbantes',
  'Cru & Natural',
  'Amostras',
];

const TITLES: ('Todos' | YarnTitle)[] = ['Todos', 'Ne 4/1', 'Ne 8/1', 'Ne 8/2', 'Kit Completo'];

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  onOpenProduct,
  onQuickAdd,
}) => {
  const [selectedSegment, setSelectedSegment] = useState<'Todos' | SegmentCategory>('Todos');
  const [selectedTitle, setSelectedTitle] = useState<'Todos' | YarnTitle>('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [pricingMode, setPricingMode] = useState<'atacado' | 'cone'>('atacado');
  const [cardColors, setCardColors] = useState<Record<string, string>>({});
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      if (selectedSegment !== 'Todos' && product.segment !== selectedSegment) return false;
      if (selectedTitle !== 'Todos' && product.yarnTitle !== selectedTitle) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const haystack = `${product.name} ${product.subtitle} ${product.yarnTitle} ${product.segment} ${product.sku} ${product.applications.join(' ')}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [selectedSegment, selectedTitle, searchQuery]);

  const getProductColors = (product: Product): YarnColor[] => {
    if (product.colorMode === 'naturalOnly') {
      return YARN_COLORS.filter((c) => c.id === 'cru' || c.id === 'alvejado');
    }
    return YARN_COLORS.filter((c) => c.popular).slice(0, 7);
  };

  const getActiveColor = (product: Product): YarnColor => {
    const colorId = cardColors[product.id] || product.defaultColorId;
    return YARN_COLORS.find((c) => c.id === colorId) || YARN_COLORS[0];
  };

  const handleQuickAddClick = (product: Product) => {
    const color = getActiveColor(product);
    const tierId = product.isFixedKit
      ? 'cone-1kg'
      : pricingMode === 'atacado'
        ? 'fardo-50kg'
        : 'cone-1kg';
    onQuickAdd(product, color, tierId);
    setJustAddedId(product.id);
    setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 1500);
  };

  const fardoTier = PACKAGING_TIERS.find((t) => t.id === 'fardo-50kg')!;

  return (
    <section id="catalogo" className="scroll-mt-28 py-18 lg:py-24 bg-white border-y border-[#1C2056]/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#2F348A] mb-2">
              <Package className="w-4 h-4 text-[#E5A91A]" />
              Catálogo Comercial · Venda Direta de Fábrica
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#171928] tracking-tight">
              Escolha seus fios, cores e volume
            </h2>
            <p className="text-[#171928]/68 mt-2.5 text-base">
              Alterne entre <strong>Atacado B2B (fardos e lotes industriais)</strong> ou{' '}
              <strong>Bobinas Avulsas</strong> para testes e pequenos lotes. Valores ilustrativos
              editáveis pela tabela da fábrica.
            </p>
          </div>

          {/* B2B / Cone Pricing View Toggle */}
          <div className="inline-flex p-1.5 rounded-2xl bg-[#FAF8F4] border border-[#1C2056]/10 self-start lg:self-end shrink-0">
            <button
              type="button"
              onClick={() => setPricingMode('atacado')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                pricingMode === 'atacado'
                  ? 'bg-[#1C2056] text-white shadow-sm'
                  : 'text-[#171928]/65 hover:text-[#1C2056]'
              }`}
            >
              <Building2 className="w-4 h-4 text-[#F6C84C]" />
              Atacado B2B (-12%)
            </button>
            <button
              type="button"
              onClick={() => setPricingMode('cone')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                pricingMode === 'cone'
                  ? 'bg-[#1C2056] text-white shadow-sm'
                  : 'text-[#171928]/65 hover:text-[#1C2056]'
              }`}
            >
              <Sparkles className="w-4 h-4 text-[#F6C84C]" />
              Bobinas Avulsas
            </button>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="bg-[#FAF8F4] rounded-2xl p-4 sm:p-5 border border-[#1C2056]/8 mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
            {/* Segment Pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              {SEGMENTS.map((segment) => (
                <button
                  key={segment}
                  type="button"
                  onClick={() => setSelectedSegment(segment)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    selectedSegment === segment
                      ? 'bg-[#1C2056] text-white shadow-xs'
                      : 'bg-white text-[#171928]/75 border border-[#1C2056]/10 hover:border-[#1C2056]/30'
                  }`}
                >
                  {segment}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative md:w-72 shrink-0">
              <Search className="w-4 h-4 text-[#171928]/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar fio 8/1, barbante, rede..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#1C2056]/12 text-sm text-[#171928] placeholder:text-[#171928]/40 focus:outline-none focus:ring-2 focus:ring-[#1C2056]/25 focus:border-[#1C2056]"
              />
            </div>
          </div>

          {/* Secondary Yarn Title Filter */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#1C2056]/8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#171928]/55 mr-1">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                Título:
              </span>
              {TITLES.map((title) => (
                <button
                  key={title}
                  type="button"
                  onClick={() => setSelectedTitle(title)}
                  className={`px-3 py-1 rounded-lg font-mono text-xs font-semibold transition-colors cursor-pointer ${
                    selectedTitle === title
                      ? 'bg-[#E5A91A] text-[#14173D]'
                      : 'bg-white text-[#171928]/70 border border-[#1C2056]/10 hover:bg-[#1C2056]/5'
                  }`}
                >
                  {title}
                </button>
              ))}
            </div>
            <span className="text-xs font-medium text-[#171928]/55">
              Exibindo <strong className="text-[#171928]">{filteredProducts.length}</strong>{' '}
              {filteredProducts.length === 1 ? 'produto' : 'produtos'}
            </span>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-[#FAF8F4] rounded-3xl border border-dashed border-[#1C2056]/20">
            <p className="text-lg font-bold text-[#171928]">
              Nenhum produto encontrado com esses filtros.
            </p>
            <p className="text-sm text-[#171928]/60 mt-1">
              Limpe os filtros para visualizar toda a linha de fios da Fiação Patamuté.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedSegment('Todos');
                setSelectedTitle('Todos');
                setSearchQuery('');
              }}
              className="mt-4 px-5 py-2.5 rounded-xl bg-[#1C2056] text-white text-sm font-bold cursor-pointer"
            >
              Ver todos os fios
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => {
              const activeColor = getActiveColor(product);
              const swatches = getProductColors(product);
              const wholesalePerKg = product.basePricePerKg * (1 - fardoTier.discountPct / 100);
              const displayPrice = product.isFixedKit
                ? product.kitPrice!
                : pricingMode === 'atacado'
                  ? wholesalePerKg
                  : product.basePricePerKg;

              const isAdded = justAddedId === product.id;

              return (
                <article
                  key={product.id}
                  className="group bg-[#FAF8F4] rounded-3xl border border-[#1C2056]/10 overflow-hidden flex flex-col hover:shadow-xl hover:shadow-[#1C2056]/8 hover:border-[#1C2056]/25 transition-all duration-300"
                >
                  {/* Image Container */}
                  <div
                    onClick={() => onOpenProduct(product, activeColor.id)}
                    className="relative aspect-[4/3] overflow-hidden bg-[#EFECE4] cursor-pointer"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-70" />

                    {/* Top badges */}
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                      <span className="px-3 py-1 rounded-lg bg-[#14173D]/90 backdrop-blur-sm text-white font-mono text-xs font-bold">
                        {product.yarnTitle}
                      </span>
                      {product.badge && (
                        <span className="px-3 py-1 rounded-lg bg-[#F6C84C] text-[#14173D] text-[11px] font-extrabold uppercase tracking-wide shadow-sm">
                          {product.badge}
                        </span>
                      )}
                    </div>

                    {/* Bottom quick spec overlay */}
                    <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-white">
                      <span className="text-xs font-semibold bg-black/40 backdrop-blur-sm px-2.5 py-1 rounded-lg">
                        {product.segment}
                      </span>
                      <span className="text-xs font-mono bg-black/40 backdrop-blur-sm px-2.5 py-1 rounded-lg">
                        SKU {product.sku}
                      </span>
                    </div>
                  </div>

                  {/* Content Body */}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col">
                    <button
                      type="button"
                      onClick={() => onOpenProduct(product, activeColor.id)}
                      className="text-left cursor-pointer"
                    >
                      <h3 className="text-lg font-extrabold text-[#171928] group-hover:text-[#1C2056] transition-colors leading-snug">
                        {product.name}
                      </h3>
                    </button>
                    <p className="text-sm text-[#171928]/65 mt-1.5 leading-relaxed line-clamp-2">
                      {product.subtitle}
                    </p>

                    {/* Color Selector Row */}
                    {product.colorMode !== 'kit' ? (
                      <div className="mt-4 pt-4 border-t border-[#1C2056]/8">
                        <div className="flex items-center justify-between text-xs mb-2">
                          <span className="text-[#171928]/60 font-medium">
                            Cor selecionada:{' '}
                            <strong className="text-[#171928]">{activeColor.name}</strong>
                          </span>
                          {product.colorMode === 'all40' && (
                            <button
                              type="button"
                              onClick={() => onOpenProduct(product, activeColor.id)}
                              className="text-[#2F348A] font-bold hover:underline cursor-pointer"
                            >
                              Ver 40 cores
                            </button>
                          )}
                        </div>
                        <div className="flex items-center gap-1.5 flex-wrap">
                          {swatches.map((swatch) => {
                            const selected = swatch.id === activeColor.id;
                            return (
                              <button
                                key={swatch.id}
                                type="button"
                                onClick={() =>
                                  setCardColors((prev) => ({ ...prev, [product.id]: swatch.id }))
                                }
                                title={swatch.name}
                                className={`w-6 h-6 rounded-full transition-all cursor-pointer ${
                                  selected
                                    ? 'ring-2 ring-offset-2 ring-[#1C2056] scale-110'
                                    : 'ring-1 ring-black/15 hover:scale-110'
                                }`}
                                style={{ backgroundColor: swatch.hex }}
                              />
                            );
                          })}
                          {product.colorMode === 'all40' && (
                            <button
                              type="button"
                              onClick={() => onOpenProduct(product, activeColor.id)}
                              className="w-6 h-6 rounded-full bg-white border border-[#1C2056]/20 text-[10px] font-bold text-[#1C2056] flex items-center justify-center hover:bg-[#1C2056] hover:text-white transition-colors cursor-pointer"
                              title="Abrir todas as 40 cores"
                            >
                              +33
                            </button>
                          )}
                        </div>
                      </div>
                    ) : (
                      <div className="mt-4 pt-4 border-t border-[#1C2056]/8">
                        <div className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/70 rounded-xl px-3 py-2">
                          100% abatido no seu 1º pedido industrial · Inclui 40 cores físicas
                        </div>
                      </div>
                    )}

                    {/* Price + CTAs */}
                    <div className="mt-auto pt-5 flex items-end justify-between gap-3">
                      <div>
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#171928]/50 whitespace-nowrap">
                          {product.isFixedKit
                            ? 'Kit completo'
                            : pricingMode === 'atacado'
                              ? 'Atacado · 50 kg'
                              : 'Bobina avulsa'}
                        </div>
                        <div className="flex items-baseline gap-1 mt-0.5">
                          <span className="font-mono text-2xl font-extrabold text-[#1C2056]">
                            {formatBRL(displayPrice)}
                          </span>
                          <span className="text-xs font-semibold text-[#171928]/55">
                            {product.isFixedKit ? '/kit' : '/kg'}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onOpenProduct(product, activeColor.id)}
                          className="px-3 py-2.5 rounded-xl bg-white border border-[#1C2056]/15 text-[#1C2056] hover:bg-[#1C2056]/5 text-xs font-bold inline-flex items-center gap-1 transition-colors cursor-pointer"
                          title="Configurar cores, embalagem e ficha técnica"
                        >
                          Detalhes
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleQuickAddClick(product)}
                          className={`px-3.5 py-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                            isAdded
                              ? 'bg-emerald-600 text-white'
                              : 'bg-[#1C2056] hover:bg-[#2A2F7A] text-white'
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              Adicionado
                            </>
                          ) : (
                            <>
                              <Plus className="w-3.5 h-3.5 text-[#F6C84C]" />
                              Pedir
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
