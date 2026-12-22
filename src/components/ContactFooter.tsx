import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  MessageCircle,
  ExternalLink,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/patamuteData';
import { Logo } from './Logo';

export const ContactFooter: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('Orçamento de Fios (Atacado / Indústria)');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {/* Contact & Location Section — 100% Cajazeiras - PB */}
      <section id="contato" className="scroll-mt-28 py-18 lg:py-24 bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Left Info + Cajazeiras Map */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#2F348A] mb-2">
                  <MapPin className="w-4 h-4 text-[#E5A91A]" />
                  Atendimento Comercial · Matriz Paraíba
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#171928] tracking-tight">
                  Fale direto com a fábrica em Cajazeiras - PB
                </h2>
                <p className="text-[#171928]/68 mt-2.5 text-base">
                  Solicite tabela atacado, negocie lotes industriais mensais ou agende sua visita ao
                  nosso parque fabril às margens da BR-230.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-3.5">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="bg-white rounded-2xl p-4 border border-[#1C2056]/10 hover:border-[#1C2056]/30 transition-colors flex items-start gap-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#1C2056] text-[#F6C84C] flex items-center justify-center shrink-0">
                    <Phone className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#171928]/55">Telefone Matriz</div>
                    <div className="font-mono text-sm font-extrabold text-[#1C2056] mt-0.5">
                      {COMPANY_INFO.phoneDisplay}
                    </div>
                  </div>
                </a>

                <a
                  href={`mailto:${COMPANY_INFO.emailComercial}`}
                  className="bg-white rounded-2xl p-4 border border-[#1C2056]/10 hover:border-[#1C2056]/30 transition-colors flex items-start gap-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#1C2056] text-[#F6C84C] flex items-center justify-center shrink-0">
                    <Mail className="w-4.5 h-4.5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[#171928]/55">E-mail Comercial</div>
                    <div className="text-xs font-bold text-[#1C2056] mt-1 truncate">
                      {COMPANY_INFO.emailComercial}
                    </div>
                  </div>
                </a>

                <div className="bg-white rounded-2xl p-4 border border-[#1C2056]/10 flex items-start gap-3 sm:col-span-2">
                  <div className="w-10 h-10 rounded-xl bg-[#FAF8F4] text-[#1C2056] border border-[#1C2056]/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-4.5 h-4.5 text-[#E5A91A]" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#171928]/55">
                      Endereço Matriz (Cajazeiras - PB)
                    </div>
                    <div className="text-sm font-bold text-[#171928] mt-0.5">
                      {COMPANY_INFO.address}
                    </div>
                    <div className="text-xs text-[#171928]/65">{COMPANY_INFO.cityPostal}</div>
                    <div className="inline-flex items-center gap-1.5 text-xs text-[#171928]/55 mt-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      Seg a Sex · 07h30 às 17h30
                    </div>
                  </div>
                </div>
              </div>

              {/* Embedded Real Map of Cajazeiras - PB */}
              <div className="rounded-3xl overflow-hidden border border-[#1C2056]/12 shadow-sm bg-white">
                <div className="px-4 py-2.5 bg-white border-b border-[#1C2056]/8 flex items-center justify-between text-xs">
                  <span className="font-bold text-[#1C2056]">
                    Localização — Fiação Patamuté, Cajazeiras - PB
                  </span>
                  <a
                    href="https://maps.google.com/?q=Fia%C3%A7%C3%A3o+Patamut%C3%A9+Cajazeiras+PB"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#2F348A] font-semibold hover:underline"
                  >
                    Abrir no Maps
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <iframe
                  title="Mapa da Fiação Patamuté em Cajazeiras - PB"
                  src="https://www.google.com/maps?q=Fia%C3%A7%C3%A3o+Patamut%C3%A9,+Cajazeiras+-+PB&output=embed"
                  className="w-full h-56 border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Right Commercial Form */}
            <div className="lg:col-span-6">
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#1C2056]/10 shadow-lg shadow-[#1C2056]/5 h-full flex flex-col justify-center">
                {submitted ? (
                  <div className="text-center py-10 space-y-4">
                    <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-extrabold text-[#171928]">
                      Mensagem recebida com sucesso!
                    </h3>
                    <p className="text-sm text-[#171928]/70 max-w-md mx-auto">
                      Obrigado, <strong>{name}</strong>. Nossa equipe comercial em Cajazeiras-PB
                      retornará em breve com o atendimento solicitado.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setPhone('');
                        setMessage('');
                      }}
                      className="px-5 py-2.5 rounded-xl bg-[#1C2056] text-white text-sm font-bold cursor-pointer"
                    >
                      Enviar nova mensagem
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <h3 className="text-2xl font-extrabold text-[#171928]">
                        Solicite uma Cotação Comercial
                      </h3>
                      <p className="text-sm text-[#171928]/65 mt-1">
                        Preencha abaixo para pedidos sob medida, tabela atacado ou parceria de
                        fornecimento.
                      </p>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-xs font-bold text-[#171928]/75 mb-1.5">
                          Seu Nome / Empresa *
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Ex: Maria Silva — Tecelagem Sertão"
                          className="w-full px-4 py-3 rounded-xl bg-[#FAF8F4] border border-[#1C2056]/12 text-sm focus:outline-none focus:ring-2 focus:ring-[#1C2056]/20 focus:border-[#1C2056]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#171928]/75 mb-1.5">
                          WhatsApp / Telefone *
                        </label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="(83) 99999-0000"
                          className="w-full px-4 py-3 rounded-xl bg-[#FAF8F4] border border-[#1C2056]/12 text-sm focus:outline-none focus:ring-2 focus:ring-[#1C2056]/20 focus:border-[#1C2056]"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-xs font-bold text-[#171928]/75 mb-1.5">
                          E-mail *
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="compras@suaempresa.com.br"
                          className="w-full px-4 py-3 rounded-xl bg-[#FAF8F4] border border-[#1C2056]/12 text-sm focus:outline-none focus:ring-2 focus:ring-[#1C2056]/20 focus:border-[#1C2056]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#171928]/75 mb-1.5">
                          Assunto
                        </label>
                        <select
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl bg-[#FAF8F4] border border-[#1C2056]/12 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#1C2056]/20 focus:border-[#1C2056]"
                        >
                          <option>Orçamento de Fios (Atacado / Indústria)</option>
                          <option>Compra de Cones / Pequenos Lotes</option>
                          <option>Solicitar Kit Cartela Física</option>
                          <option>Fornecimento de Matéria-Prima</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#171928]/75 mb-1.5">
                        Detalhes do Pedido (títulos, cores e quantidade estimada) *
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Ex: Preciso de 300 kg de Fio 8/1 nas cores Azul Royal, Vermelho e Cru para entrega em João Pessoa..."
                        className="w-full px-4 py-3 rounded-xl bg-[#FAF8F4] border border-[#1C2056]/12 text-sm focus:outline-none focus:ring-2 focus:ring-[#1C2056]/20 focus:border-[#1C2056] resize-none"
                      />
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 pt-1">
                      <button
                        type="submit"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#1C2056] hover:bg-[#2A2F7A] text-white font-extrabold text-sm transition-colors cursor-pointer"
                      >
                        <Send className="w-4 h-4 text-[#F6C84C]" />
                        Enviar Solicitação
                      </button>
                      <a
                        href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                          'Olá! Gostaria de falar com o comercial da Fiação Patamuté (Cajazeiras - PB).',
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        WhatsApp Direto
                      </a>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modern Footer */}
      <footer className="bg-[#0F112E] text-white/80 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
            <div className="md:col-span-5 space-y-4">
              <Logo variant="light" />
              <p className="text-xs text-white/60 leading-relaxed max-w-sm">
                Indústria têxtil brasileira sediada em Cajazeiras, Paraíba. Desde 1994 produzindo
                fios 4/1, 8/1 e 8/2 em 40 cores e cru com padrão industrial para todo o Brasil.
              </p>
            </div>

            <div className="md:col-span-3 space-y-2.5">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#F6C84C]">
                Navegação
              </h4>
              <ul className="space-y-2 text-xs">
                {[
                  ['Catálogo de Vendas', '#catalogo'],
                  ['Cartela de 40 Cores', '#cartela'],
                  ['Segmentos Atendidos', '#segmentos'],
                  ['Parque Industrial Cajazeiras', '#industria'],
                  ['Fale Conosco', '#contato'],
                ].map(([label, href]) => (
                  <li key={href}>
                    <a href={href} className="hover:text-white transition-colors">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4 space-y-2.5">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#F6C84C]">
                Matriz — Cajazeiras / PB
              </h4>
              <p className="text-xs text-white/70 leading-relaxed">
                {COMPANY_INFO.address}
                <br />
                {COMPANY_INFO.cityPostal}
              </p>
              <p className="text-xs font-mono text-white">
                Tel: {COMPANY_INFO.phoneDisplay}
                <br />
                {COMPANY_INFO.emailComercial}
              </p>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-white/45">
            <span>
              © {new Date().getFullYear()} Fiação Patamuté — Cajazeiras, Paraíba. Todos os direitos
              reservados.
            </span>
            <span>Proposta de Nova Plataforma Digital & Catálogo de Vendas</span>
          </div>
        </div>
      </footer>
    </>
  );
};
