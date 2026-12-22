import React, { useState } from 'react';
import {
  Factory,
  Leaf,
  Award,
  MapPin,
  ArrowRight,
  Layers,
  Sparkles,
  CheckCircle2,
  Camera,
  X,
  ZoomIn,
} from 'lucide-react';
import { COMPANY_INFO, PRODUCTS, Product } from '../data/patamuteData';

interface SegmentsAndFactoryProps {
  onOpenProduct: (product: Product) => void;
}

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

export const SegmentsAndFactorySection: React.FC<SegmentsAndFactoryProps> = ({
  onOpenProduct,
}) => {
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhoto | null>(null);

  const segments = [
    {
      title: 'Tecelagem',
      yarn: 'Fio Ne 8/1',
      image: './images/prod-tecelagem-81.jpg',
      description:
        'Resistência à tração, regularidade impecável e cores firmes para redes de dormir, mantas, tapetes e panos de algodão.',
      product: PRODUCTS[0],
      highlights: ['Menos paradas no tear', '40 cores padronizadas', 'Fio cru e tinto'],
    },
    {
      title: 'Malharias & Artesanato',
      yarn: 'Fio Ne 8/2',
      image: './images/prod-malharia-82.jpg',
      description:
        'Retorção própria executada dentro do nosso parque em Cajazeiras, garantindo caimento macio para malharia retilínea e peças artesanais.',
      product: PRODUCTS[1],
      highlights: ['Retorção própria', 'Toque homogêneo', 'Alta capacidade produtiva'],
    },
    {
      title: 'Fábricas de Barbantes',
      yarn: 'Fio Ne 4/1',
      image: './images/prod-barbante-41.jpg',
      description:
        'Rendimento superior e constância lote a lote para linhas de barbante 4, 6, 8 e 12 fios em escala industrial.',
      product: PRODUCTS[2],
      highlights: ['Alto rendimento/kg', 'Base crua ou 40 cores', 'Entregas recorrentes B2B'],
    },
  ];

  return (
    <>
      {/* Segments Showcase */}
      <section id="segmentos" className="scroll-mt-28 py-18 lg:py-24 bg-white border-t border-[#1C2056]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#2F348A] mb-2">
              <Layers className="w-4 h-4 text-[#E5A91A]" />
              Especialidades por Indústria
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#171928] tracking-tight">
              Engenharia de fios pensada para cada maquinário
            </h2>
            <p className="text-[#171928]/68 mt-2.5 text-base">
              Nossa produção em Cajazeiras atende desde grandes fábricas industriais até tecelagens
              tradicionais do Nordeste e de todo o país.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {segments.map((seg) => (
              <div
                key={seg.title}
                className="group rounded-3xl bg-[#FAF8F4] border border-[#1C2056]/10 overflow-hidden flex flex-col hover:border-[#1C2056]/30 hover:shadow-lg transition-all"
              >
                <div className="aspect-[16/10] overflow-hidden relative">
                  <img
                    src={seg.image}
                    alt={`Fiação Patamuté — ${seg.title}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-lg bg-[#14173D]/90 text-[#F6C84C] font-mono text-xs font-bold">
                    {seg.yarn}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-extrabold text-[#171928]">{seg.title}</h3>
                  <p className="text-sm text-[#171928]/70 mt-2 leading-relaxed">
                    {seg.description}
                  </p>
                  <ul className="mt-4 space-y-1.5">
                    {seg.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2 text-xs font-semibold text-[#171928]/80">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        {h}
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => onOpenProduct(seg.product)}
                    className="mt-6 pt-4 border-t border-[#1C2056]/10 inline-flex items-center justify-between text-sm font-bold text-[#1C2056] hover:text-[#2F348A] cursor-pointer"
                  >
                    <span>Ver fio indicado no catálogo</span>
                    <ArrowRight className="w-4 h-4 text-[#E5A91A] group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industrial Powerhouse — Cajazeiras, PB */}
      <section
        id="industria"
        className="scroll-mt-28 py-18 lg:py-24 bg-[#14173D] text-white relative overflow-hidden"
      >
        {/* Decorative subtle glow */}
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#F6C84C]/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-[#38BDF8]/10 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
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
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-bold uppercase tracking-[0.16em] text-[#F6C84C]">
                <Factory className="w-3.5 h-3.5" />
                Orgulho Industrial da Paraíba
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                Desde 1994 impulsionando o polo têxtil a partir de{' '}
                <span className="font-serif italic font-medium text-[#F6C84C]">
                  Cajazeiras, PB
                </span>
              </h2>

              <p className="text-white/75 text-base leading-relaxed">
                Fundada em maio de 1994, a <strong>Fiação Patamuté</strong> consolidou-se como uma
                das mais sólidas indústrias de fios desfibrados tintos e crus do Brasil. Nossa
                matriz às margens da BR-230, em Cajazeiras-PB, reúne{' '}
                <strong className="text-white">30.000 m² de área fabril</strong> em 2 unidades de
                produção equipadas com maquinário internacional (como abridores automáticos
                Trützschler) e controle rigoroso de qualidade.
              </p>

              <div className="grid sm:grid-cols-2 gap-4 pt-2">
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
                      <h3 className="text-sm font-bold text-white">{item.title}</h3>
                      <p className="text-xs text-white/65 leading-relaxed">{item.desc}</p>
                    </div>
                  );
                })}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href="#catalogo"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#F6C84C] hover:bg-[#eab835] text-[#14173D] font-extrabold text-sm transition-colors"
                >
                  Fazer Pedido Direto da Matriz
                  <ArrowRight className="w-4 h-4" />
                </a>
                <div className="text-xs text-white/65">
                  Central Cajazeiras:{' '}
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="font-mono font-bold text-white hover:text-[#F6C84C]"
                  >
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Real Factory Photo Gallery — Authentic Cajazeiras-PB */}
          <div className="pt-12 border-t border-white/12 space-y-7">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#F6C84C] mb-1.5">
                  <Camera className="w-4 h-4" />
                  Tour Fotográfico Real · Cajazeiras — PB
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Por dentro do nosso parque industrial
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-white/65 max-w-md">
                Clique em qualquer imagem para ampliar e conhecer nossa operação real — da matéria-prima selecionada por cor até a expedição dos fios embalados.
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
                    <h4 className="text-sm font-extrabold text-white group-hover:text-[#F6C84C] transition-colors">
                      {photo.title}
                    </h4>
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
