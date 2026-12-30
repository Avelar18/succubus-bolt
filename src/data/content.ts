/*
  ============================================================
  CONFIGURAÇÃO DA LOJA
  ============================================================
  Edite aqui os dados que mudam com o tempo: link do checkout
  da Shopify, contatos e textos legais das políticas.
  ============================================================
*/

export const storeConfig = {
  name: 'SUCCUBUS',
  email: 'succubus.drk@gmail.com',
  instagram: '@succubus.harness',
  instagramUrl: 'https://instagram.com/succubus.harness',
  // Cole aqui o link do checkout/carrinho da Shopify.
  // Enquanto estiver vazio, o botão de finalizar compra orienta
  // a conectar a loja antes de aceitar pagamentos.
  shopifyCheckoutUrl: '',
  deliveryTime: '20 a 45 dias corridos, com código de rastreio',
  freeShippingThreshold: 149,
  exchangeWindowDays: 7,
};

export const faqItems = [
  {
    question: 'Como funciona o frete grátis?',
    answer:
      'Pedidos acima de R$ 149 têm frete grátis para todo o Brasil. Abaixo desse valor, o frete é de R$ 22, calculado uma única vez por pedido.',
  },
  {
    question: 'Qual o prazo de entrega?',
    answer:
      'A entrega leva de 20 a 45 dias corridos a partir da confirmação do pagamento. Todo pedido sai com código de rastreio para acompanhar a jornada até você.',
  },
  {
    question: 'Posso trocar um produto?',
    answer:
      'Sim. Você tem até 7 dias corridos após o recebimento para solicitar troca ou devolução, conforme o Código de Defesa do Consumidor. A peça deve estar sem uso, com embalagem original.',
  },
  {
    question: 'Como escolho o tamanho certo?',
    answer:
      'Cada produto tem variações com medidas descritivas no centímetro (ex.: P 34–36 cm). Meça a região do corpo onde a peça será usada e escolha a faixa correspondente.',
  },
  {
    question: 'Os produtos têm garantia de qualidade?',
    answer:
      'Trabalhamos com courino e metais selecionados. Se a peça chegar com qualquer defeito de fabricação, a troca é imediata e sem custo para você.',
  },
  {
    question: 'Como falo com a loja?',
    answer:
      'Fale com a gente pelo e-mail succubus.drk@gmail.com ou pelo Instagram @succubus.harness. Respondemos em até 24 horas úteis.',
  },
];

export interface LegalPage {
  id: string;
  title: string;
  intro: string;
  sections: Array<{ heading: string; body: string }>;
}

export const legalPages: LegalPage[] = [
  {
    id: 'trocas',
    title: 'Trocas e Devoluções',
    intro:
      'Sua satisfação importa. Conheça as condições para trocar ou devolver uma peça SUCCUBUS, sempre dentro do que o Código de Defesa do Consumidor garante.',
    sections: [
      {
        heading: 'Prazo para troca ou devolução',
        body:
          'Você pode solicitar a troca ou a devolução em até 7 dias corridos após o recebimento do pedido. O pedido deve ser feito pelo e-mail succubus.drk@gmail.com com o número do pedido e o motivo.',
      },
      {
        heading: 'Condições da peça',
        body:
          'A peça deve estar sem uso, sem sinais de ajuste ou desgaste, com etiquetas e embalagem originais. Por se tratarem de acessórios de uso íntimo e pessoal, peças usadas não podem ser aceitas para troca por questões de higiene.',
      },
      {
        heading: 'Peça com defeito',
        body:
          'Se a peça chegar com defeito de fabricação, a troca é imediata e sem custo de frete. Basta enviar fotos do produto e da embalagem em até 7 dias corridos após o recebimento.',
      },
      {
        heading: 'Reembolso',
        body:
          'Em devoluções por arrependimento, o valor do produto é reembolsado em até 10 dias úteis após o recebimento da peça em nosso centro de distribuição. O frete de devolução por arrependimento é de responsabilidade da cliente.',
      },
      {
        heading: 'Dados da loja',
        body:
          'SUCCUBUS — E-mail: succubus.drk@gmail.com · Instagram: @succubus.harness. Razão social, CNPJ e endereço: [EDITAR — preencher com os dados legais da loja].',
      },
    ],
  },
  {
    id: 'frete',
    title: 'Frete e Prazos',
    intro:
      'Enviamos para todo o Brasil, com honestidade sobre prazos e custos. Nada de promessas que não podemos cumprir.',
    sections: [
      {
        heading: 'Frete grátis',
        body:
          'Pedidos acima de R$ 149 têm frete grátis para qualquer endereço no Brasil. O valor é calculado sobre o subtotal dos produtos, sem contar o frete.',
      },
      {
        heading: 'Valor do frete',
        body:
          'Pedidos abaixo de R$ 149 têm frete único de R$ 22, independentemente da quantidade de itens ou da região do país.',
      },
      {
        heading: 'Prazo de entrega',
        body:
          'A entrega leva de 20 a 45 dias corridos a partir da confirmação do pagamento. O prazo inclui a produção das peças (quando aplicável) e o transporte até o seu endereço.',
      },
      {
        heading: 'Rastreio',
        body:
          'Todo pedido é enviado com código de rastreio. Você recebe o código por e-mail assim que o pedido é despachado e pode acompanhar a entrega até a porta.',
      },
      {
        heading: 'Atrasos',
        body:
          'Se o prazo de 45 dias corridos for ultrapassado sem entrega, você pode escolher entre cancelar o pedido com reembolso integral ou receber um cupom de desconto. Fale com a gente pelo e-mail succubus.drk@gmail.com.',
      },
    ],
  },
  {
    id: 'privacidade',
    title: 'Privacidade e LGPD',
    intro:
      'Respeitamos seus dados como respeitamos seu espaço. Esta política explica, em linguagem direta, como a SUCCUBUS coleta, usa e protege suas informações, conforme a Lei Geral de Proteção de Dados (LGPD).',
    sections: [
      {
        heading: 'Quais dados coletamos',
        body:
          'Coletamos apenas o necessário: nome, e-mail, endereço de entrega e telefone (quando você faz um pedido) e o e-mail (quando você assina a newsletter). Também coletamos dados técnicos básicos de navegação, como páginas visitadas.',
      },
      {
        heading: 'Como usamos seus dados',
        body:
          'Usamos seus dados para processar pedidos, enviar confirmações e código de rastreio, responder contatos e — se você autorizar — enviar novidades da coleção. Não vendemos, alugamos nem compartilhamos seus dados com terceiros para fins de publicidade.',
      },
      {
        heading: 'Seus direitos',
        body:
          'Você pode pedir a qualquer momento: confirmação de que tratamos seus dados, acesso a eles, correção, exclusão e a revogação do consentimento para comunicações. Basta escrever para succubus.drk@gmail.com.',
      },
      {
        heading: 'Cancelamento da newsletter',
        body:
          'Todo e-mail da newsletter traz um link para cancelamento em um clique. Ao cancelar, seu e-mail é removido da lista em até 5 dias úteis.',
      },
      {
        heading: 'Encarregado de dados e informações da empresa',
        body:
          'Encarregado (DPO): [EDITAR — nome e e-mail do encarregado]. Controladora dos dados: SUCCUBUS — [EDITAR — razão social e CNPJ].',
      },
    ],
  },
  {
    id: 'termos',
    title: 'Termos de Uso',
    intro:
      'Estes termos regem o uso do site da SUCCUBUS. Ao navegar e comprar, você concorda com o que está descrito aqui.',
    sections: [
      {
        heading: 'Conteúdo adulto e uso responsável',
        body:
          'Este site comercializa acessórios de moda dark para adultos. O uso de harness, chokers e acessórios deve ser responsável: verifique sempre o ajuste e a confortabilidade. A SUCCUBUS não se responsabiliza pelo uso inadequado das peças.',
      },
      {
        heading: 'Pedidos e pagamento',
        body:
          'Os pedidos são finalizados no checkout externo da nossa loja na Shopify. O site não realiza cobranças diretamente. Os preços, prazos e disponibilidade podem ser atualizados sem aviso prévio.',
      },
      {
        heading: 'Propriedade intelectual',
        body:
          'Textos, fotos, identidade visual e o nome SUCCUBUS pertencem à marca. Não é permitida a reprodução sem autorização escrita.',
      },
      {
        heading: 'Limitação de responsabilidade',
        body:
          'O site é fornecido "no estado em que se encontra". Não garantimos que ele estará sempre disponível ou livre de interrupções técnicas, e nossa responsabilidade se limita ao valor dos produtos eventualmente adquiridos.',
      },
      {
        heading: 'Legislação e dados da loja',
        body:
          'Estes termos seguem a legislação brasileira. SUCCUBUS — E-mail: succubus.drk@gmail.com · Instagram: @succubus.harness. Razão social, CNPJ e endereço: [EDITAR — preencher com os dados legais da loja].',
      },
    ],
  },
];
