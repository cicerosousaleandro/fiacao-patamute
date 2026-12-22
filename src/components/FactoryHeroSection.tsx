import React, { useState } from 'react';
import {
  Factory,
  Leaf,
  Award,
  MapPin,
  ArrowRight,
  Sparkles,
  Camera,
  X,
  ZoomIn,
  Palette,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/patamuteData';

interface GalleryPhoto {
  id: string;
  src: string;
  tag: string;
  title: string;
  description: string;
}

const REAL_FACTORY_GALLERY: GalleryPhoto[] = [
  {
    id: 'fachada',
    src: './images/real-fachada-cajazeiras.jpg',
    tag: 'Matriz · BR-230',
    title: 'Sede Industrial — Cajazeiras / PB',
    description: 'Estrutura própria às margens da BR-230, KM 496, com 30.000 m² de área fabril.',
  },
  {
    id: 'pacotes',
    src: './images/real-pacotes-patamute.jpg',
    tag: 'Expedição Oficial',
    title: 'Pacotes Embalados Patamuté Têxtil',
    description: 'Fardos padronizados e embalados prontos para envio direto para todo o Brasil.',
  },
  {
    id: 'bobinas',
    src: './images/real-estoque-bobinas.jpg',
    tag: 'Pronta Entrega',
    title: 'Estoque de Bobinas em Cores Vivas',
    description: 'Amplo estoque organizado por lote e tonalidade para agilidade no atendimento.',
  },
  {
    id: 'empilhadeira',
    src: './images/real-logistica-empilhadeira.jpg',
    tag: 'Operação & Logística',
    title: 'Movimentação Própria com Segurança',
    description: 'Equipe treinada com EPI completo e frota interna para carga rápida de caminhões.',
  },
  {
    id: 'trutzschler',
    src: './images/real-maquinario-trutzschler.jpg',
    tag: 'Tecnologia Industrial',
    title: 'Abridor Automático Trützschler BDT',
    description: 'Equipamentos de padrão internacional garantindo homogeneidade desde a abertura da fibra.',
  },
  {
    id: 'materia-prima',
    src: './images/real-materia-prima-azul.jpg',
    tag: 'Economia Circular',
    title: 'Fardos Selecionados por Cor',
    description: 'Matéria-prima separada rigorosamente por tonalidade, reduzindo água e químicos.',
  },
];

export const FactoryHeroSection: React.FC = () => {
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhoto | null>(null);

  return (
    <>
      <section
        id="industria"
        className="scroll-mt-28 pt-10 pb-18 lg:pt-14 lg:pb-24 bg-[#14173D] text-white relative overflow-hidden"
      >
        {/* Decorative subtle glow */}
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#F6C84C]/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-[#38BDF8]/10 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Image side — Real Facade of Cajazeiras PB */}
            <div className="lg:col-span-6 space-y-4">
              <div
                onClick={() => setLightboxPhoto(REAL_FACTORY_GALLERY[0])}
                className="group relative rounded-3xl overflow-hidden border border-white/15 shadow-2xl aspect-[16/10] cursor-pointer"
              >
                <img
                  src="./images/real-fachada-cajazeiras.jpg"
                  alt="Fachada real da Fiação Patamuté em Cajazeiras, Paraíba"
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14173D]/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#14173D]/85 backdrop-blur-md border border-white/15 text-xs font-semibold">
                    <MapPin className="w-4 h-4 text-[#F6C84C]" />
                    <span>BR-230, KM 496 · Cajazeiras — Paraíba</span>
                  </div>
                  <span className="p-2 rounded-xl bg-white/15 backdrop-blur-md text-white group-hover:bg-[#F6C84C] group-hover:text-[#14173D] transition-colors">
                    <ZoomIn className="w-4 h-4" />
                  </span>
                </div>
              </div>

              {/* Sustainability Highlight Card */}
              <div className="rounded-2xl bg-white/8 border border-white/12 p-5 flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center shrink-0">
                  <Leaf className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-white">
                    Economia Circular & Fios Desfibrados Sustentáveis
                  </h4>
                  <p className="text-xs text-white/70 mt-1 leading-relaxed">
                    Transformamos resíduos têxteis de malhas 100% algodão, moletons e piqué
                    separados por cor em fios prontos para uso — reduzindo drasticamente o consumo
                    de água e tingimento químico sem abrir mão da resistência industrial.
                  </p>
                </div>
              </div>
            </div>

            {/* Text side */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-bold uppercase tracking-[0.16em] text-[#F6C84C]">
                <Factory className="w-3.5 h-3.5" />
                Orgulho Industrial da Paraíba · Desde 1994
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08]">
                Desde 1994 impulsionando o polo têxtil a partir de{' '}
                <span className="font-serif italic font-medium text-[#F6C84C]">
                  Cajazeiras, PB
                </span>
              </h1>

              <p className="text-white/78 text-base leading-relaxed">
                Fundada em maio de 1994, a <strong>Fiação Patamuté</strong> consolidou-se como uma
                das mais sólidas indústrias de fios desfibrados tintos e crus do Brasil. Nossa
                matriz às margens da BR-230, em Cajazeiras-PB, reúne{' '}
                <strong className="text-white">30.000 m² de área fabril</strong> em 2 unidades de
                produção equipadas com maquinário internacional (como abridores automáticos
                Trützschler) e controle rigoroso de qualidade — produzindo fios{' '}
                <strong className="text-white">4/1, 8/1 e 8/2 em 40 cores firmes e cru</strong>.
              </p>

              <div className="grid sm:grid-cols-2 gap-4 pt-1">
                {[
                  {
                    icon: Award,
                    title: 'Controle Lote a Lote',
                    desc: 'Regularidade de título, torção e fidelidade de cor monitorados continuamente.',
                  },
                  {
                    icon: Sparkles,
                    title: '750 Toneladas / Mês',
                    desc: 'Escala industrial para garantir abastecimento contínuo sem rupturas de estoque.',
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl bg-white/6 border border-white/10 p-4 space-y-2"
                    >
                      <Icon className="w-5 h-5 text-[#F6C84C]" />
                      <h2 className="text-sm font-bold text-white">{item.title}</h2>
                      <p className="text-xs text-white/65 leading-relaxed">{item.desc}</p>
                    </div>
                  );
                })}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <a
                  href="#catalogo"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#F6C84C] hover:bg-[#eab835] text-[#14173D] font-extrabold text-sm transition-colors shadow-lg shadow-black/20"
                >
                  Comprar no Catálogo Online
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#cartela"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/18 text-white font-bold text-sm border border-white/15 transition-colors"
                >
                  <Palette className="w-4 h-4 text-[#F6C84C]" />
                  Ver Cartela de 40 Cores
                </a>
              </div>
            </div>
          </div>

          {/* Industrial Metrics Bar */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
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
                sub: 'Bobinas tintas na fibra + Cru',
                icon: Palette,
              },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="bg-white/6 rounded-2xl p-5 border border-white/12 hover:border-[#F6C84C]/40 transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-2xl sm:text-3xl font-bold text-[#F6C84C]">
                      {stat.value}
                    </span>
                    <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-[#F6C84C]">
                      <Icon className="w-4.5 h-4.5" />
                    </div>
                  </div>
                  <div className="text-sm font-bold text-white">{stat.label}</div>
                  <div className="text-xs text-white/60 mt-0.5">{stat.sub}</div>
                </div>
              );
            })}
          </div>

          {/* Real Factory Photo Gallery — Authentic Cajazeiras-PB */}
          <div className="pt-10 border-t border-white/12 space-y-7">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#F6C84C] mb-1.5">
                  <Camera className="w-4 h-4" />
                  Tour Fotográfico Real · Cajazeiras — PB
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Por dentro do nosso parque industrial
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-white/65 max-w-md">
                Clique em qualquer imagem para ampliar e conhecer nossa operação real — da matéria-prima selecionada por cor até a expedição das bobinas embaladas.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {REAL_FACTORY_GALLERY.map((photo) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxPhoto(photo)}
                  className="group text-left rounded-2xl overflow-hidden bg-white/6 border border-white/12 hover:border-[#F6C84C]/60 transition-all flex flex-col cursor-pointer"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0F112E]">
                    <img
                      src={photo.src}
                      alt={photo.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#14173D]/70 via-transparent to-transparent opacity-80" />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-[#14173D]/85 backdrop-blur-sm text-[#F6C84C] text-[10px] font-bold uppercase tracking-wider border border-white/10">
                      {photo.tag}
                    </span>
                    <span className="absolute bottom-3 right-3 p-2 rounded-lg bg-black/45 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <ZoomIn className="w-4 h-4" />
                    </span>
                  </div>
                  <div className="p-4 flex-1">
                    <h3 className="text-sm font-extrabold text-white group-hover:text-[#F6C84C] transition-colors">
                      {photo.title}
                    </h3>
                    <p className="text-xs text-white/65 mt-1 leading-relaxed">
                      {photo.description}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Real Factory Photos */}
      {lightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxPhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/85 backdrop-blur-sm"
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#14173D] rounded-3xl overflow-hidden border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxPhoto(null)}
              className="absolute top-4 right-4 z-10 p-2.5 rounded-xl bg-black/55 hover:bg-black/80 text-white cursor-pointer"
              aria-label="Fechar foto ampliada"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="bg-black flex items-center justify-center max-h-[72vh] overflow-hidden">
              <img
                src={lightboxPhoto.src}
                alt={lightboxPhoto.title}
                className="w-full h-full max-h-[72vh] object-contain"
              />
            </div>
            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#F6C84C]">
                  {lightboxPhoto.tag} · Fiação Patamuté (Cajazeiras - PB)
                </span>
                <h4 className="text-lg font-extrabold text-white mt-0.5">
                  {lightboxPhoto.title}
                </h4>
                <p className="text-xs sm:text-sm text-white/70 mt-1">
                  {lightboxPhoto.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
