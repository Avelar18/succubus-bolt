/*
  ============================================================
  PRODUTOS DA COLEÇÃO SUCCUBUS
  ============================================================
  Esta estrutura está preparada para ser substituída pelos
  produtos reais da Shopify depois, sem refazer o layout:
  basta trocar o conteúdo deste array (os campos batem com
  os dados de produto da Shopify: título, preço, imagem,
  variações).

  Como editar:
  - "name": nome do produto em português (nunca códigos tipo "Modelo A").
  - "price": preço em reais (número).
  - "image": caminho do asset oficial local (troque pelas fotos reais da Shopify depois).
  - "category": uma de "Harness", "Chokers", "Cintos", "Acessórios".
  - "variants": lista de variações com nomes descritivos em
    português, ex.: { label: "Cor", options: ["Preto", "Vinho"] }.
  - "description": texto de venda em português.
  - "bestseller": true marca o produto para a seção Destaques.
  ============================================================
*/

export type Category = 'Harness' | 'Chokers' | 'Cintos' | 'Acessórios';

export interface VariantGroup {
  label: string;
  options: string[];
}

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  image: string;
  imageAlt: string;
  description: string;
  variants: VariantGroup[];
  bestseller?: boolean;
}

const defaultVariants: VariantGroup[] = [
  { label: 'Cor', options: ['Preto', 'Preto com Prata'] },
  { label: 'Metal', options: ['Prata Envelhecida', 'Prata Polida'] },
];

const chokerVariants: VariantGroup[] = [
  { label: 'Cor', options: ['Preto', 'Vinho'] },
  { label: 'Tamanho', options: ['P (34–36 cm)', 'M (37–39 cm)', 'G (40–42 cm)'] },
];

const beltVariants: VariantGroup[] = [
  { label: 'Cor', options: ['Preto', 'Preto Fosco'] },
  { label: 'Tamanho', options: ['P (76–84 cm)', 'M (85–94 cm)', 'G (95–104 cm)'] },
];

export const products: Product[] = [
  {
    id: 'harness-noite-eterna',
    name: 'Harness Noite Eterna',
    category: 'Harness',
    price: 55,
    image:
      '/1-harness-perna.jpg',
    imageAlt: 'Harness Noite Eterna em couro preto com detalhes em prata sobre fundo preto',
    description:
      'O harness que define a coleção: tiras de courino preto emoldurando o corpo com linhas precisas e fivelas em metal prateado. Estrutura firme, ajuste confortável e presença inconfundível — por cima da roupa ou por baixo dela.',
    variants: defaultVariants,
    bestseller: true,
  },
  {
    id: 'harness-full-body',
    name: 'Harness Full Body',
    category: 'Harness',
    price: 107,
    image:
      '/2-harness-full-body.jpg',
    imageAlt: 'Harness Full Body com correntes prateadas sobre fundo preto',
    description:
      'Cobertura total, impacto máximo. Tiras entrelaçadas descem do ombro até a cintura com correntes em prata que acompanham cada movimento. A peça mais completa da casa, feita para quem ocupa o espaço inteiro.',
    variants: defaultVariants,
    bestseller: true,
  },
  {
    id: 'choker-coracao',
    name: 'Choker Coração',
    category: 'Chokers',
    price: 48.9,
    image:
      '/3-choker-coracao.jpg',
    imageAlt: 'Choker Coração preta com pingente metálico sobre fundo preto',
    description:
      'Choker de veludo preto com pingente de coração em metal prateado. Doce no símbolo, sombria na presença — o contraste que virou assinatura da SUCCUBUS.',
    variants: chokerVariants,
    bestseller: true,
  },
  {
    id: 'cinto-amarracao',
    name: 'Cinto Amarração',
    category: 'Cintos',
    price: 73,
    image:
      '/4-cinto-corset.jpg',
    imageAlt: 'Cinto Amarração em formato corset sobre fundo preto',
    description:
      'Cinto de amarração com tiras cruzadas e fivelas em prata. Funciona como cinto e como peça central: fecha looks simples com a intensidade de um harness.',
    variants: beltVariants,
  },
  {
    id: 'choker-spikes',
    name: 'Choker Spikes',
    category: 'Chokers',
    price: 40,
    image:
      '/5-choker-spikes.jpg',
    imageAlt: 'Choker Spikes preta com pontas prateadas sobre fundo preto',
    description:
      'Spikes em metal prateado sobre base acolchoada preta. Atitude em cada ponta: afie qualquer look com um único acessório.',
    variants: chokerVariants,
    bestseller: true,
  },
  {
    id: 'corrente-sombria',
    name: 'Corrente Sombria',
    category: 'Acessórios',
    price: 83,
    image:
      '/9-harness-peito-corrente.jpg',
    imageAlt: 'Corrente Sombria com elos prateados sobre fundo preto',
    description:
      'Corrente de elos grossos em prata envelhecida, com fecho reforçado. Pode ser usada no pescoço, atravessada no tronco ou como detalhe em bolsos e bolsas.',
    variants: [{ label: 'Metal', options: ['Prata Envelhecida', 'Prata Polida'] }],
  },
  {
    id: 'cinto-ombro',
    name: 'Cinto Ombro',
    category: 'Cintos',
    price: 73,
    image:
      '/7-cinto-corse-ombro.jpg',
    imageAlt: 'Cinto Ombro em couro preto com detalhes prateados sobre fundo preto',
    description:
      'Peça transversal que cruza o ombro e o tronco, com detalhe de corrente. Transforma camisetas básicas em declaração — sem esforço, com precisão.',
    variants: beltVariants,
  },
  {
    id: 'veu',
    name: 'Véu',
    category: 'Acessórios',
    price: 77,
    image:
      '/10-harness-perna-veu.jpg',
    imageAlt: 'Véu preto com harness sobre fundo preto',
    description:
      'Véu de renda preta com pente embutido para fixação firme. Mistério em camada única: ilumina o rosto e escurece tudo ao redor.',
    variants: [{ label: 'Cor', options: ['Preto', 'Preto com Renda Prata'] }],
  },
  {
    id: 'garter-coracao',
    name: 'Garter Coração',
    category: 'Acessórios',
    price: 57,
    image:
      '/6-garter-coracao.jpg',
    imageAlt: 'Garter Coração com detalhe metálico sobre fundo preto',
    description:
      'Garter de elástico firme com coração em metal prateado e laço de veludo. Detalhe íntimo que completa o universo SUCCUBUS da cabeça aos pés.',
    variants: [{ label: 'Tamanho', options: ['Único (38–56 cm)'] }],
  },
  {
    id: 'espada',
    name: 'Espada',
    category: 'Acessórios',
    price: 97,
    image:
      '/8-harness-peito-espada.jpg',
    imageAlt: 'Espada decorativa com harness preto e detalhes prateados',
    description:
      'Espada decorativa com cabo em detalhes prateados e lâmina fosca. Peça de cena para ensaios, eventos e produções — o acessório que fecha a narrativa.',
    variants: [{ label: 'Acabamento', options: ['Prata Fosca', 'Prata Brilhante'] }],
  },
  {
    id: 'harness-lua-negra',
    name: 'Cuff Spikes',
    category: 'Acessórios',
    price: 44,
    image: '/post-cuff-spikes.jpg',
    imageAlt: 'Cuff Spikes preto com pontas prateadas sobre fundo preto',
    description:
      'Harness peitoral de linhas curvas que desenham arcos sobre o corpo. Uma peça leve de vestir, pesada de presença.',
    variants: defaultVariants,
  },
  {
    id: 'harness-sombra',
    name: 'Garter Argola',
    category: 'Acessórios',
    price: 42,
    image: '/post-garter-argola.jpg',
    imageAlt: 'Garter preto com argolas metálicas sobre fundo preto',
    description:
      'O harness essencial: tiras mínimas, fivelas discretas, impacto silencioso. Feito para camadas — vai bem com tudo e não pede licença.',
    variants: defaultVariants,
  },
  {
    id: 'harness-persefone',
    name: 'Garter Correntes',
    category: 'Acessórios',
    price: 45,
    image: '/post-garter-correntes.jpg',
    imageAlt: 'Garter preto com correntes prateadas sobre fundo preto',
    description:
      'Inspirado no reino entre estações: tiras com correntes pendentes que balançam a cada passo. Realeza subterrânea, pronta para a superfície.',
    variants: defaultVariants,
  },
  {
    id: 'choker-lacinho',
    name: 'Garter Rebites',
    category: 'Acessórios',
    price: 41,
    image: '/post-garter-rebites.jpg',
    imageAlt: 'Garter preto com rebites metálicos sobre fundo preto',
    description:
      'Laço de veludo preto sobre base estruturada, com pontas em metal. Romântico na forma, cortante na intenção.',
    variants: chokerVariants,
  },
  {
    id: 'choker-elos',
    name: 'Garter Sino',
    category: 'Acessórios',
    price: 43,
    image: '/post-garter-sino.jpg',
    imageAlt: 'Garter preto com sino metálico sobre fundo preto',
    description:
      'Duas fileiras de elos em prata sobre base de couro preto. Peso certo no pescoço, brilho controlado à luz.',
    variants: chokerVariants,
  },
  {
    id: 'cinto-duplo',
    name: 'Harness Braço',
    category: 'Harness',
    price: 44,
    image: '/post-harness-braco.jpg',
    imageAlt: 'Harness Braço em couro preto com detalhes prateados sobre fundo preto',
    description:
      'Faixa dupla de couro com corrente transversal em prata e fivela firme. Marca a cintura e carrega a corrente como assinatura.',
    variants: beltVariants,
  },
  {
    id: 'cinto-fivelas',
    name: 'Harness Cintura e Pernas',
    category: 'Harness',
    price: 45,
    image: '/post-harness-cintura-pernas.jpg',
    imageAlt: 'Harness Cintura e Pernas preto com fivelas prateadas sobre fundo preto',
    description:
      'Três fivelas em prata alinhadas sobre couro preto fosco. Ordinário nunca: rigor geométrico para cinturas que comandam.',
    variants: beltVariants,
  },
];

export const categories: Array<Category | 'Todos'> = [
  'Todos',
  'Harness',
  'Chokers',
  'Cintos',
  'Acessórios',
];

export const FREE_SHIPPING_THRESHOLD = 149;
export const SHIPPING_FEE = 22;

export function formatPrice(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: value % 1 === 0 ? 0 : 2,
  });
}
