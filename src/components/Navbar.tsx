import React, { useState } from 'react';
import {
  Menu,
  X,
  ShoppingBag,
  Sparkles,
  Phone,
  MapPin,
  ArrowUpRight,
} from 'lucide-react';
import { Logo } from './Logo';
import { COMPANY_INFO, formatBRL } from '../data/patamuteData';

interface NavbarProps {
  cartCount: number;
  cartSubtotal: number;
  onOpenCart: () => void;
  onOpenComparison: () => void;
}

const NAV_LINKS = [
  { label: 'Catálogo', href: '#catalogo' },
  { label: '40 Cores', href: '#cartela' },
  { label: 'Segmentos', href: '#segmentos' },
  { label: 'A Indústria', href: '#industria' },
  { label: 'Contato', href: '#contato' },
];

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  cartSubtotal,
  onOpenCart,
  onOpenComparison,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40">
      {/* Top institutional & pitch bar */}
      <div className="bg-[#14173D] text-white/85 text-xs border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <span className="inline-flex items-center gap-1.5 truncate">
              <MapPin className="w-3.5 h-3.5 text-[#F6C84C] shrink-0" />
              <span className="truncate">
                Matriz Cajazeiras - PB · BR-230, KM 496 · Entregas para todo o Brasil
              </span>
            </span>
            <a
              href={COMPANY_INFO.phoneHref}
              className="hidden md:inline-flex items-center gap-1.5 hover:text-[#F6C84C] transition-colors shrink-0"
            >
              <Phone className="w-3.5 h-3.5 text-[#F6C84C]" />
              {COMPANY_INFO.phoneDisplay}
            </a>
          </div>

          <button
            type="button"
            onClick={onOpenComparison}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F6C84C]/15 text-[#F6C84C] hover:bg-[#F6C84C]/25 font-semibold transition-colors cursor-pointer shrink-0"
            title="Abrir comparativo entre o site antigo de 2018 e esta nova proposta"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Antes × Depois (2018 vs. Novo)</span>
            <span className="sm:hidden">Antes × Depois</span>
            <ArrowUpRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Main glassmorphic navigation */}
      <nav className="bg-[#FAF8F4]/92 backdrop-blur-md border-b border-[#1C2056]/10">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-2 sm:gap-4">
          <a href="#topo" aria-label="Fiação Patamuté — Início" className="min-w-0 shrink">
            <Logo />
          </a>

          {/* Desktop nav links */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3.5 py-2 text-sm font-semibold text-[#171928]/80 hover:text-[#1C2056] hover:bg-[#1C2056]/5 rounded-lg transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              className="relative inline-flex items-center gap-2 sm:gap-2.5 px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl bg-[#1C2056] hover:bg-[#2A2F7A] text-white font-semibold text-sm shadow-sm shadow-[#1C2056]/20 transition-all cursor-pointer active:scale-[0.98]"
            >
              <ShoppingBag className="w-4 h-4 text-[#F6C84C]" />
              <span className="hidden sm:inline">Meu Pedido</span>
              {cartCount > 0 ? (
                <span className="inline-flex items-center gap-1.5 sm:pl-2 sm:border-l sm:border-white/20 text-xs font-mono">
                  <span className="px-1.5 py-0.5 rounded-md bg-[#F6C84C] text-[#14173D] font-bold">
                    {cartCount}
                  </span>
                  <span className="hidden md:inline text-white/90">
                    {formatBRL(cartSubtotal)}
                  </span>
                </span>
              ) : (
                <span className="px-1.5 py-0.5 rounded-md bg-white/15 text-xs font-mono">
                  0
                </span>
              )}
            </button>

            {/* Mobile menu toggle (fixing the broken 2018 mobile menu!) */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-xl border border-[#1C2056]/15 text-[#1C2056] hover:bg-[#1C2056]/5 transition-colors cursor-pointer"
              aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#1C2056]/10 bg-[#FAF8F4] px-4 pt-3 pb-5 space-y-1 shadow-xl">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-3 rounded-xl text-base font-semibold text-[#171928] hover:bg-[#1C2056]/5 hover:text-[#1C2056] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-[#1C2056]/10 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenComparison();
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#F6C84C]/25 text-[#1C2056] font-bold text-sm cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                Ver Comparativo: Site 2018 vs. Novo
              </button>
              <a
                href={COMPANY_INFO.phoneHref}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#1C2056]/15 text-[#171928]/80 font-semibold text-sm"
              >
                <Phone className="w-4 h-4 text-[#1C2056]" />
                Matriz Cajazeiras: {COMPANY_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
