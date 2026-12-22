import React, { useState } from 'react';
import {
  ArrowRight,
  Palette,
  Factory,
  ShieldCheck,
  Truck,
  Sparkles,
  Camera,
} from 'lucide-react';
import { COMPANY_INFO, YARN_COLORS } from '../data/patamuteData';

interface HeroProps {
  onSelectColorJump: (colorId: string) => void;
}

const HERO_SLIDES = [
  {
    id: 'estoque',
    label: 'Estoque Real',
    image: './images/real-estoque-bobinas.jpg',
    alt: 'Estoque real de bobinas de fios embalados da Fiação Patamuté em Cajazeiras, Paraíba',
    caption: 'Pronta entrega em Cajazeiras-PB · Bobinas padronizadas e embaladas',
  },
  {
    id: 'fachada',
    label: 'Matriz Cajazeiras',
    image: './images/real-fachada-cajazeiras.jpg',
    alt: 'Fachada oficial da Matriz Fiação Patamuté em Cajazeiras, Paraíba',
    caption: 'Matriz BR-230, KM 496 · 30.000 m² de estrutura industrial na Paraíba',
  },
  {
    id: 'pacotes',
    label: 'Embalagem Oficial',
    image: './images/real-pacotes-patamute.jpg',
    alt: 'Fardos e pacotes oficiais de fios Patamuté Têxtil prontos para expedição',
    caption: 'Expedição direta de fábrica · Fardos fechados com garantia de lote',
  },
];

export const Hero: React.FC<HeroProps> = ({ onSelectColorJump }) => {
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const activeSlide = HERO_SLIDES[activeSlideIdx];

  const featuredSwatches = YARN_COLORS.filter((c) =>
    ['azul-royal', 'amarelo-ouro', 'telha', 'verde-esmeralda', 'vermelho-bordo', 'cru', 'preto', 'azul-turquesa'].includes(
      c.id,
    ),
  );

  return (
    <section id="topo" className="relative overflow-hidden bg-[#FAF8F4]">
      {/* Subtle architectural thread decoration */}
      <div className="absolute inset-0 bg-woven-pattern opacity-60 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 lg:pt-14 lg:pb-24">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#1C2056]/12 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#1C2056]">
                Cajazeiras · Paraíba · Desde 1994
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.45rem] font-extrabold text-[#171928] tracking-tight leading-[1.06]">
              Fios têxteis de{' '}
              <span className="font-serif italic font-medium text-[#1C2056]">alta regularidade</span>, direto da fábrica para o seu tear.
            </h1>

            <p className="text-base sm:text-lg text-[#171928]/72 leading-relaxed max-w-xl">
              Há mais de 30 anos na Paraíba produzindo fios{' '}
              <strong className="text-[#171928] font-semibold">4/1, 8/1 e 8/2</strong> em{' '}
              <strong className="text-[#171928] font-semibold">40 cores firmes e cru</strong> para
              tecelagens, malharias, fábricas de barbantes e artesanato. Agora com catálogo online
              para montar seu pedido em minutos.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#catalogo"
                className="inline-flex items-center gap-2.5 px-6 py-4 rounded-xl bg-[#1C2056] hover:bg-[#2A2F7A] text-white font-bold text-sm sm:text-base shadow-lg shadow-[#1C2056]/20 transition-all hover:-translate-y-0.5"
              >
                Comprar no Catálogo Online
                <ArrowRight className="w-4 h-4 text-[#F6C84C]" />
              </a>
              <a
                href="#cartela"
                className="inline-flex items-center gap-2 px-5 py-4 rounded-xl bg-white hover:bg-[#F1ECE3] text-[#1C2056] font-bold text-sm sm:text-base border border-[#1C2056]/15 transition-colors"
              >
                <Palette className="w-4 h-4 text-[#E5A91A]" />
                Explorar 40 Cores
              </a>
            </div>

            {/* Interactive mini color strip */}
            <div className="pt-3 flex flex-wrap items-center gap-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#171928]/55">
                Cores em destaque:
              </span>
              <div className="flex items-center gap-1.5">
                {featuredSwatches.map((color) => (
                  <button
                    key={color.id}
                    type="button"
                    onClick={() => onSelectColorJump(color.id)}
                    title={`Ver fios na cor ${color.name}`}
                    className="w-6 h-6 rounded-full border-2 border-white shadow-sm hover:scale-125 transition-transform cursor-pointer ring-1 ring-black/10"
                    style={{ backgroundColor: color.hex }}
                  />
                ))}
                <a
                  href="#cartela"
                  className="ml-1 text-xs font-bold text-[#1C2056] hover:underline"
                >
                  +32 cores
                </a>
              </div>
            </div>
          </div>

          {/* Right Visual Showcase Column — Real Photos of Fiação Patamuté Cajazeiras */}
          <div className="lg:col-span-6 space-y-3">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-[#1C2056]/15 border border-white/80 bg-[#14173D] aspect-[4/3] sm:aspect-[16/11]">
              <img
                src={activeSlide.image}
                alt={activeSlide.alt}
                className="w-full h-full object-cover transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#14173D]/85 via-[#14173D]/15 to-transparent" />

              {/* Real photo authenticity pill */}
              <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#14173D]/80 backdrop-blur-md text-white text-[11px] font-bold border border-white/15">
                <Camera className="w-3.5 h-3.5 text-[#F6C84C]" />
                Foto Real · Matriz Cajazeiras - PB
              </div>

              {/* Overlay info card inside hero image */}
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div className="bg-white/95 backdrop-blur-md rounded-2xl p-3.5 sm:p-4 shadow-lg max-w-xs border border-white">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#1C2056] uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5 text-[#E5A91A]" />
                    Pedido Direto de Fábrica
                  </div>
                  <p className="text-xs text-[#171928]/78 mt-1 leading-relaxed">
                    {activeSlide.caption}
                  </p>
                </div>

                <div className="inline-flex items-center gap-2.5 self-start sm:self-end bg-[#14173D]/90 backdrop-blur-md text-white px-4 py-2.5 rounded-xl border border-white/15">
                  <Factory className="w-4 h-4 text-[#F6C84C]" />
                  <div className="leading-tight">
                    <div className="text-xs font-mono font-bold text-[#F6C84C]">
                      {COMPANY_INFO.monthlyCapacity}
                    </div>
                    <div className="text-[11px] text-white/75">Parque Cajazeiras-PB</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Real Photo Switcher Pills */}
            <div className="flex items-center justify-between gap-2 bg-white rounded-2xl p-1.5 border border-[#1C2056]/10 shadow-xs">
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeSlideIdx;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveSlideIdx(idx)}
                    className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#1C2056] text-white shadow-xs'
                        : 'text-[#171928]/65 hover:text-[#1C2056] hover:bg-[#FAF8F4]'
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isActive ? 'bg-[#F6C84C]' : 'bg-[#1C2056]/25'
                      }`}
                    />
                    <span className="truncate">{slide.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* High-impact Industrial Metrics Bar */}
        <div className="mt-12 lg:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              value: '30+ anos',
              label: 'Fundada em 1994',
              sub: 'Tradição e solidez na Paraíba',
              icon: ShieldCheck,
            },
            {
              value: COMPANY_INFO.factoryArea,
              label: 'Parque Industrial',
              sub: '2 unidades fabris em Cajazeiras',
              icon: Factory,
            },
            {
              value: COMPANY_INFO.monthlyCapacity,
              label: 'Capacidade Produtiva',
              sub: 'Pronta entrega para grandes lotes',
              icon: Truck,
            },
            {
              value: '40 Cores',
              label: 'Cartela Completa',
              sub: 'Fios tintos na fibra + Cru e Alvejado',
              icon: Palette,
            },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="bg-white rounded-2xl p-5 border border-[#1C2056]/8 shadow-xs hover:border-[#1C2056]/20 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-2xl sm:text-3xl font-bold text-[#1C2056]">
                    {stat.value}
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-[#FAF8F4] flex items-center justify-center text-[#E5A91A]">
                    <Icon className="w-4.5 h-4.5" />
                  </div>
                </div>
                <div className="text-sm font-bold text-[#171928]">{stat.label}</div>
                <div className="text-xs text-[#171928]/60 mt-0.5">{stat.sub}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
