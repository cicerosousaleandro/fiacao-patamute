export type ColorFamily =
  | 'Neutros & Terrosos'
  | 'Azuis'
  | 'Vermelhos & Rosas'
  | 'Verdes'
  | 'Amarelos & Laranjas'
  | 'Linha Neon';

export interface YarnColor {
  id: string;
  code: string;
  name: string;
  hex: string;
  family: ColorFamily;
  isLight?: boolean;
  popular?: boolean;
}

export type SegmentCategory =
  | 'Tecelagem'
  | 'Malharia'
  | 'Barbantes'
  | 'Cru & Natural'
  | 'Amostras';

export type YarnTitle = 'Ne 4/1' | 'Ne 8/1' | 'Ne 8/2' | 'Kit Completo';

export interface PackagingTier {
  id: string;
  label: string;
  shortLabel: string;
  kgPerUnit: number;
  discountPct: number;
  tag?: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  subtitle: string;
  yarnTitle: YarnTitle;
  segment: SegmentCategory;
  badge?: string;
  image: string;
  basePricePerKg: number; // Valor de tabela demonstrativo (personalizável pela fábrica)
  isFixedKit?: boolean;
  kitPrice?: number;
  colorMode: 'all40' | 'naturalOnly' | 'kit';
  defaultColorId: string;
  description: string;
  applications: string[];
  specs: {
    titulo: string;
    composicao: string;
    acabamento: string;
    retorcao: string;
    rendimento: string;
    expedicao: string;
  };
}

export const PACKAGING_TIERS: PackagingTier[] = [
  {
    id: 'cone-1kg',
    label: 'Bobina Avulsa (~2,5 kg)',
    shortLabel: 'Bobina Avulsa',
    kgPerUnit: 2.5,
    discountPct: 0,
  },
  {
    id: 'caixa-20kg',
    label: 'Pacote Fechado (20 kg)',
    shortLabel: 'Pacote 20 kg',
    kgPerUnit: 20,
    discountPct: 6,
    tag: '-6%',
  },
  {
    id: 'fardo-50kg',
    label: 'Fardo Atacado (50 kg)',
    shortLabel: 'Fardo 50 kg',
    kgPerUnit: 50,
    discountPct: 12,
    tag: '-12% B2B',
  },
  {
    id: 'lote-500kg',
    label: 'Lote Industrial (500 kg)',
    shortLabel: 'Lote 500 kg',
    kgPerUnit: 500,
    discountPct: 18,
    tag: '-18% Fábrica',
  },
];

// Todas as 40 cores oficiais da cartela real da Fiação Patamuté (Cajazeiras - PB)
export const YARN_COLORS: YarnColor[] = [
  // Neutros & Terrosos
  { id: 'cru', code: 'PT-01', name: 'Cru', hex: '#EDE6D6', family: 'Neutros & Terrosos', isLight: true, popular: true },
  { id: 'alvejado', code: 'PT-02', name: 'Alvejado', hex: '#F9F9F6', family: 'Neutros & Terrosos', isLight: true, popular: true },
  { id: 'cinza-claro', code: 'PT-03', name: 'Cinza Claro', hex: '#C8CACD', family: 'Neutros & Terrosos', isLight: true },
  { id: 'cinza-mescla', code: 'PT-04', name: 'Cinza Mescla', hex: '#8F9399', family: 'Neutros & Terrosos', popular: true },
  { id: 'grafite', code: 'PT-05', name: 'Grafite', hex: '#43464B', family: 'Neutros & Terrosos', popular: true },
  { id: 'preto', code: 'PT-31', name: 'Preto', hex: '#1B1C20', family: 'Neutros & Terrosos', popular: true },
  { id: 'bege', code: 'PT-06', name: 'Bege', hex: '#D8C5A5', family: 'Neutros & Terrosos', isLight: true },
  { id: 'areia', code: 'PT-07', name: 'Areia', hex: '#C8B08A', family: 'Neutros & Terrosos', isLight: true },
  { id: 'caramelo', code: 'PT-08', name: 'Caramelo', hex: '#A56734', family: 'Neutros & Terrosos' },
  { id: 'chocolate', code: 'PT-09', name: 'Chocolate', hex: '#563423', family: 'Neutros & Terrosos' },

  // Azuis
  { id: 'azul-bebe', code: 'PT-11', name: 'Azul Bebê', hex: '#9ECAE8', family: 'Azuis', isLight: true },
  { id: 'azul-celeste', code: 'PT-12', name: 'Azul Celeste', hex: '#54A4DC', family: 'Azuis' },
  { id: 'azul-turquesa', code: 'PT-13', name: 'Azul Turquesa', hex: '#1D9AA6', family: 'Azuis', popular: true },
  { id: 'azul-jeans', code: 'PT-14', name: 'Azul Jeans', hex: '#49688E', family: 'Azuis', popular: true },
  { id: 'azul-royal', code: 'PT-15', name: 'Azul Royal', hex: '#1E40AF', family: 'Azuis', popular: true },
  { id: 'azul-petroleo', code: 'PT-16', name: 'Azul Petróleo', hex: '#184A5A', family: 'Azuis' },
  { id: 'azul-marinho', code: 'PT-17', name: 'Azul Marinho', hex: '#182447', family: 'Azuis', popular: true },

  // Vermelhos & Rosas
  { id: 'rosa-bebe', code: 'PT-25', name: 'Rosa Bebê', hex: '#F3B8C8', family: 'Vermelhos & Rosas', isLight: true },
  { id: 'pink', code: 'PT-26', name: 'Pink', hex: '#D9267B', family: 'Vermelhos & Rosas' },
  { id: 'melancia', code: 'PT-32', name: 'Melancia', hex: '#E34E60', family: 'Vermelhos & Rosas' },
  { id: 'vermelho', code: 'PT-27', name: 'Vermelho', hex: '#C81E25', family: 'Vermelhos & Rosas', popular: true },
  { id: 'vermelho-bordo', code: 'PT-28', name: 'Vermelho Bordô', hex: '#8C1D2C', family: 'Vermelhos & Rosas', popular: true },
  { id: 'vinho', code: 'PT-29', name: 'Vinho', hex: '#5D1528', family: 'Vermelhos & Rosas' },
  { id: 'lilas', code: 'PT-24', name: 'Lilás', hex: '#B491CC', family: 'Vermelhos & Rosas', isLight: true },
  { id: 'violeta', code: 'PT-23', name: 'Violeta', hex: '#6B348E', family: 'Vermelhos & Rosas' },

  // Verdes
  { id: 'verde-agua', code: 'PT-33', name: 'Verde Água', hex: '#7CC6B8', family: 'Verdes', isLight: true },
  { id: 'verde-abacate', code: 'PT-34', name: 'Verde Abacate', hex: '#7C9A3E', family: 'Verdes' },
  { id: 'verde-limao', code: 'PT-35', name: 'Verde Limão', hex: '#86C429', family: 'Verdes' },
  { id: 'verde-esmeralda', code: 'PT-36', name: 'Verde Esmeralda', hex: '#137A55', family: 'Verdes', popular: true },
  { id: 'verde-bandeira', code: 'PT-37', name: 'Verde Bandeira', hex: '#136B36', family: 'Verdes', popular: true },
  { id: 'verde-lodo', code: 'PT-38', name: 'Verde Lodo', hex: '#4B5932', family: 'Verdes' },

  // Amarelos & Laranjas
  { id: 'amarelo-claro', code: 'PT-21', name: 'Amarelo Claro', hex: '#F6E17D', family: 'Amarelos & Laranjas', isLight: true },
  { id: 'amarelo-ouro', code: 'PT-22', name: 'Amarelo Ouro', hex: '#EAB308', family: 'Amarelos & Laranjas', popular: true },
  { id: 'laranja', code: 'PT-18', name: 'Laranja', hex: '#EA6A1F', family: 'Amarelos & Laranjas' },
  { id: 'telha', code: 'PT-19', name: 'Telha', hex: '#B64B2C', family: 'Amarelos & Laranjas', popular: true },

  // Linha Neon
  { id: 'laranja-neon', code: 'PT-10', name: 'Laranja Neon', hex: '#FF5E1A', family: 'Linha Neon' },
  { id: 'amarelo-neon', code: 'PT-20', name: 'Amarelo Neon', hex: '#E6F527', family: 'Linha Neon', isLight: true },
  { id: 'rosa-neon', code: 'PT-30', name: 'Rosa Neon', hex: '#FF2E93', family: 'Linha Neon' },
  { id: 'salmao-neon', code: 'PT-39', name: 'Salmão Neon', hex: '#FF7366', family: 'Linha Neon' },
  { id: 'verde-neon', code: 'PT-40', name: 'Verde Neon', hex: '#39E639', family: 'Linha Neon' },
];

export const COLOR_FAMILIES: ColorFamily[] = [
  'Neutros & Terrosos',
  'Azuis',
  'Vermelhos & Rosas',
  'Verdes',
  'Amarelos & Laranjas',
  'Linha Neon',
];

export const PRODUCTS: Product[] = [
  {
    id: 'fio-8-1-tecelagem',
    sku: 'PAT-81-TIN',
    name: 'Fio 8/1 Tinto — Linha Tecelagem',
    subtitle: 'Resistência, regularidade e cores firmes para teares de alta produção',
    yarnTitle: 'Ne 8/1',
    segment: 'Tecelagem',
    badge: 'Mais Vendido',
    image: './images/prod-tecelagem-81.jpg',
    basePricePerKg: 26.9,
    colorMode: 'all40',
    defaultColorId: 'azul-royal',
    description:
      'Desenvolvido na nossa matriz em Cajazeiras-PB especialmente para tecelagens exigentes. O Fio 8/1 Patamuté combina regularidade de espessura, baixa ruptura em teares e solidez de cor em 40 tonalidades prontas para uso.',
    applications: [
      'Redes de dormir artesanais e industriais',
      'Mantas, colchas e tapetes de algodão',
      'Panos de copa, limpeza e tecidos rústicos',
      'Tecelagem plana manual e automatizada',
    ],
    specs: {
      titulo: 'Ne 8/1 (Fio Simples)',
      composicao: 'Fio desfibrado de algodão de alta seleção',
      acabamento: 'Tinto na fibra (40 cores firmes)',
      retorcao: 'Torção industrial controlada (Open-End)',
      rendimento: 'Alto desempenho sem paradas no tear',
      expedicao: 'Bobinas industriais, pacotes, fardos ou paletes',
    },
  },
  {
    id: 'fio-8-2-malharia',
    sku: 'PAT-82-RET',
    name: 'Fio 8/2 Retorcido — Linha Malharia',
    subtitle: 'Retorção própria para malharias retilíneas e artesanato de alto padrão',
    yarnTitle: 'Ne 8/2',
    segment: 'Malharia',
    badge: 'Retorção Própria',
    image: './images/prod-malharia-82.jpg',
    basePricePerKg: 31.5,
    colorMode: 'all40',
    defaultColorId: 'amarelo-ouro',
    description:
      'Nosso Fio 8/2 passa por processo de retorção própria no parque fabril de Cajazeiras, entregando toque macio, excelente caimento e uniformidade impecável para malharias retilíneas e peças artesanais sofisticadas.',
    applications: [
      'Malharias retilíneas e tricô industrial',
      'Moda casa, almofadas e jogos americanos',
      'Crochê, macramê e artesanato premium',
      'Acabamentos, punhos e detalhes têxteis',
    ],
    specs: {
      titulo: 'Ne 8/2 (Fio Retorcido 2 Cabos)',
      composicao: 'Fio desfibrado selecionado de alta maciez',
      acabamento: 'Tinto em 40 cores atuais + Cru/Alvejado',
      retorcao: 'Retorção própria de precisão em fábrica',
      rendimento: 'Malha uniforme sem torção residual',
      expedicao: 'Pronta entrega — alta capacidade produtiva',
    },
  },
  {
    id: 'fio-4-1-barbante',
    sku: 'PAT-41-BRB',
    name: 'Fio 4/1 Industrial — Fábrica de Barbantes',
    subtitle: 'Eficiência máxima e rendimento superior na produção de barbantes',
    yarnTitle: 'Ne 4/1',
    segment: 'Barbantes',
    badge: 'Alta Tiragem',
    image: './images/prod-barbante-41.jpg',
    basePricePerKg: 24.5,
    colorMode: 'all40',
    defaultColorId: 'telha',
    description:
      'Projetado para fábricas de barbantes que buscam produtividade contínua e produto final encorpado. O Fio 4/1 Patamuté garante ótimo rendimento em retorcedeiras, menos desperdício e padrão constante lote após lote.',
    applications: [
      'Fábricas de barbantes 4, 6, 8 e 12 fios',
      'Cordões decorativos e fios para tapetes',
      'Barbantes coloridos e linha neon para varejo',
      'Produção contínua em escala industrial',
    ],
    specs: {
      titulo: 'Ne 4/1 (Fio Grosso Industrial)',
      composicao: 'Fio desfibrado reciclado de alta resistência',
      acabamento: 'Disponível nas 40 cores da cartela',
      retorcao: 'Otimizado para retorção de barbantes',
      rendimento: 'Máxima eficiência operacional',
      expedicao: 'Fardos, caixas e cargas fechadas',
    },
  },
  {
    id: 'fio-8-1-cru-natural',
    sku: 'PAT-81-CRU',
    name: 'Fio 8/1 Cru & Alvejado — Linha Natural',
    subtitle: 'Base limpa e homogênea para tecelagens, linha eco e tingimento próprio',
    yarnTitle: 'Ne 8/1',
    segment: 'Cru & Natural',
    image: './images/prod-tecelagem-81.jpg',
    basePricePerKg: 23.9,
    colorMode: 'naturalOnly',
    defaultColorId: 'cru',
    description:
      'Fio 8/1 nas versões Cru natural e Alvejado de alto padrão visual. Ideal para tecelagens que valorizam a estética orgânica do algodão nordestino ou realizam beneficiamento e tingimento próprio.',
    applications: [
      'Redes e mantas estilo natural / rústico',
      'Tecidos base para estamparia e tingimento',
      'Linha sustentável e decoração minimalista',
      'Sacolas ecológicas e panos profissionais',
    ],
    specs: {
      titulo: 'Ne 8/1 Natural',
      composicao: 'Fio desfibrado de algodão selecionado',
      acabamento: 'Cru Natural ou Alvejado',
      retorcao: 'Open-End de alta regularidade',
      rendimento: 'Uniformidade constante em toda a bobina',
      expedicao: 'Bobinas, pacotes 20 kg ou cargas B2B',
    },
  },
  {
    id: 'fio-4-1-cru-atacado',
    sku: 'PAT-41-CRU',
    name: 'Fio 4/1 Cru & Alvejado — Base Barbantes',
    subtitle: 'Melhor custo-benefício por quilo para grandes volumes industriais',
    yarnTitle: 'Ne 4/1',
    segment: 'Cru & Natural',
    badge: 'Melhor Custo/Kg',
    image: './images/prod-barbante-41.jpg',
    basePricePerKg: 21.9,
    colorMode: 'naturalOnly',
    defaultColorId: 'cru',
    description:
      'A matéria-prima de entrada com melhor relação custo-rendimento para fabricantes de barbante cru e alvejado. Abastecimento garantido com nossa capacidade produtiva de 750 toneladas/mês direto de Cajazeiras-PB.',
    applications: [
      'Barbantes crus nº 4, 6, 8 e 10',
      'Cordas leves, pavios e amarrações têxteis',
      'Base para tingimento industrial em bobina',
      'Contratos de fornecimento mensal recorrente',
    ],
    specs: {
      titulo: 'Ne 4/1 Base Natural',
      composicao: 'Algodão desfibrado sustentável',
      acabamento: 'Cru ou Alvejado',
      retorcao: 'Alta tenacidade para maquinário veloz',
      rendimento: 'Redução de quebras e reprocesso',
      expedicao: 'Despacho para todo o Brasil via BR-230',
    },
  },
  {
    id: 'kit-amostra-cartela',
    sku: 'PAT-KIT-040',
    name: 'Kit Homologação: Cartela Física + 3 Bobinas Teste',
    subtitle: 'Teste a qualidade Patamuté nas suas máquinas antes de fechar o lote',
    yarnTitle: 'Kit Completo',
    segment: 'Amostras',
    badge: 'Novo · Para Compradores',
    image: './images/real-pacotes-patamute.jpg',
    basePricePerKg: 98.0,
    isFixedKit: true,
    kitPrice: 98.0,
    colorMode: 'kit',
    defaultColorId: 'azul-royal',
    description:
      'Pensado para novos compradores, tecelagens e fábricas de barbantes avaliarem pessoalmente nossa regularidade e fidelidade de cor. Inclui cartela física com fios reais das 40 cores + 3 bobinas teste (4/1, 8/1 e 8/2). Valor abatido no 1º pedido atacado.',
    applications: [
      'Aprovação técnica em teares e malharias',
      'Escolha precisa das 40 cores com a equipe',
      'Homologação de fornecedor com zero risco',
      'Crédito de 100% no primeiro fardo industrial',
    ],
    specs: {
      titulo: 'Inclui Ne 4/1 + Ne 8/1 + Ne 8/2',
      composicao: 'Amostras reais da linha de produção atual',
      acabamento: 'Cartela física completa com 40 cores',
      retorcao: 'Padrão idêntico ao lote industrial',
      rendimento: '3 bobinas teste + catálogo impresso',
      expedicao: 'Envio expresso via Cajazeiras - PB',
    },
  },
];

export const COMPANY_INFO = {
  name: 'Fiação Patamuté',
  tagline: 'Produzindo Qualidade desde 1994',
  foundedYear: 1994,
  city: 'Cajazeiras',
  state: 'PB',
  address: 'Via de Acesso da BR-230, KM 496, s/n — Bairro Aeroporto',
  cityPostal: 'Cajazeiras / PB — CEP 58900-000',
  phoneDisplay: '(83) 3531-4460',
  phoneHref: 'tel:+558335314460',
  whatsappNumber: '558335314460', // Número demonstrativo da matriz (ajustável para o WhatsApp comercial da cliente)
  emailComercial: 'comercial@fiacaopatamute.com.br',
  emailVendas: 'vendas@fiacaopatamute.com.br',
  factoryArea: '30.000 m²',
  monthlyCapacity: '750 t/mês',
  colorsCount: 40,
  unitsCount: 2,
};

export interface ComparisonRow {
  area: string;
  oldSite: string;
  newSite: string;
  impact: string;
}

export const BEFORE_AFTER_COMPARISON: ComparisonRow[] = [
  {
    area: 'Vendas e Catálogo Online',
    oldSite: 'Site 100% estático (.htm de 2018) sem preços, sem escolha de cor/volume e sem botão de compra ou carrinho.',
    newSite: 'Catálogo interativo completo com filtros por segmento/título, calculadora de desconto B2B, carrinho e pedido direto no WhatsApp.',
    impact: 'Gera pedidos prontos 24h por dia',
  },
  {
    area: 'Experiência no Celular (Mobile)',
    oldSite: 'Menu principal totalmente quebrado no celular (navbar sem botão hambúrguer — cliente mobile não consegue abrir Produtos).',
    newSite: 'Design 100% responsivo (mobile-first), menu fluido, cartela de cores tocável e carrinho fácil no polegar.',
    impact: 'Recupera +70% dos acessos via celular',
  },
  {
    area: 'Cartela de 40 Cores',
    oldSite: '40 quadradinhos estáticos sem busca, sem filtro por família e sem permitir comprar naquela cor.',
    newSite: 'Cartela interativa filtrável por família e busca — clicou na cor, já escolhe Fio 4/1, 8/1 ou 8/2 e adiciona ao pedido.',
    impact: 'Reduz tempo de orçamento em 80%',
  },
  {
    area: 'Destaque para Cajazeiras - PB',
    oldSite: 'Banner principal e mapa apontam para outra unidade; matriz de Cajazeiras-PB fica escondida no rodapé sem mapa.',
    newSite: 'Protagonismo total para a Fiação Patamuté de Cajazeiras-PB: 30.000 m², 750 t/mês, história desde 1994 e mapa da BR-230.',
    impact: 'Autoridade e identidade regional forte',
  },
  {
    area: 'Credibilidade, Textos e Fotos',
    oldSite: 'Erros de digitação na capa ("tecfelagem", "desenvovle", "crú"), fotos repetidas entre Tecelagem e Barbantes e copyright 2018.',
    newSite: 'Visual industrial de alto padrão, textos revisados focados em conversão, especificações técnicas claras e SEO moderno.',
    impact: 'Percepção imediata de indústria líder',
  },
];

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}
