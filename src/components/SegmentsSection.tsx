import React from 'react';
import { ArrowRight, Layers, CheckCircle2 } from 'lucide-react';
import { PRODUCTS, Product } from '../data/patamuteData';

interface SegmentsSectionProps {
  onOpenProduct: (product: Product) => void;
}

export const SegmentsSection: React.FC<SegmentsSectionProps> = ({ onOpenProduct }) => {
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
              <div className="aspect-[4/3] overflow-hidden relative bg-[#EFECE4]">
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
  );
};
