# Project memory

## Product intent & audience

- SUCCUBUS: e-commerce brasileiro (pt-BR) de harness, chokers, cintos e acessórios dark. Tom adulto, erótico sofisticado, sem nudez explícita.
- Público: consumidor brasileiro de moda dark/alternativa; mobile-first.
- Produtos: 17 itens — 10 com preços definidos (Harness Noite Eterna R$55, Full Body R$107, Choker Coração R$48,90, Cinto Amarração R$73, Choker Spikes R$40, Corrente Sombria R$83, Cinto Ombro R$73, Véu R$77, Garter Coração R$57, Espada R$97) e 7 extras a R$41–45, com nomes alinhados à arte oficial: Cuff Spikes, Garter Argola, Garter Correntes, Garter Rebites, Garter Sino, Harness Braço, Harness Cintura e Pernas. Dados em arquivo único comentado, prontos para migração futura para produtos Shopify.

## Brand personality & voice

- Luxo sombrio, poder e sensualidade elegante. Português formal e sofisticado.
- Zero emojis, zero dourado, nada de template claro/genérico, sem selos falsos de segurança.
- Slogan do hero: "Poder que vem de dentro".

## Visual design & UX direction

- Paleta: preto profundo, grafite e prata; dourado praticamente ausente; fundo preto puro nas imagens.
- Estilo: vidro líquido (liquid glass) escuro com bordas luminosas sutis; tipografia grande e elegante (Cormorant Garamond display, Jost texto).
- Header fixo em vidro escuro: desktop = nome SUCCUBUS grande horizontal centralizado, sem símbolo; mobile = logo oficial da mulher (public/logo-mulher-so-ela-transparente.png) grande, centralizada, sozinha, ícones nas laterais, sem sobreposição; mesma logo como favicon. Referências de marca: logo-succubus-corrigida.png (nome), perfil-instagram-so-ela.png (logo redonda).
- Menu: Início, Coleção, Sobre, FAQ, Contato; ícones de busca e sacola com contador.
- Hero em tela cheia com banner de vidro sobre fundo preto puro, usando a foto oficial (public/modelo-hero.jpg).
- Grade de produtos: cards em vidro escuro, foto grande centralizada sobre preto, filtro por categoria (Harness, Chokers, Cintos, Acessórios) e busca em tempo real.
- Modal de produto: foto grande, descrição, variações com nomes descritivos em português (ex.: "Cor: Preto"), quantidade, prazo honesto, adicionar à sacola.
- Sacola em drawer: quantidade, remover, subtotal, barra de progresso até frete grátis (R$149), frete R$22 abaixo disso; itens persistidos no banco.
- Imagens: todos os 17 produtos e a seção Sobre usam artes oficiais locais em `public/` (1-harness-perna.jpg … 10-harness-perna-veu.jpg nos 10 principais; post-*.jpg nos extras), com enquadramento grande, centralizado, uniforme e tratamento consistente; nenhum visual externo destoante.
- Acessibilidade: contraste alto, foco visível, alt texts, link "pular para o conteúdo". SEO: title, description, Open Graph em pt-BR.

## Decisions, constraints & rationale

- Frete grátis acima de R$149; entrega de 20 a 45 dias com rastreio; trocas em até 7 dias — barra de confiança honesta, sem selos falsos.
- Checkout: botão "Finalizar compra" redireciona ao link do checkout da Shopify (editável na config da loja); sem pagamento fake no site — aviso discreto enquanto o link não for configurado.
- Newsletter persiste em banco de dados público (sem login) com INSERT restrito a e-mails válidos.
- Políticas completas em pt-BR (Trocas e Devoluções, Frete e Prazos, Privacidade/LGPD, Termos de Uso) com marcadores [EDITAR] para dados legais (razão social, CNPJ, DPO).
- Contato: succubus.drk@gmail.com; Instagram @succubus.harness. Rodapé com links das políticas.
- Stack: Vite + React, JSX, Tailwind, lucide-react; alias `@/` (ver `.bolt/prompt` para instruções globais).
- Todo material visual oficial vive em `public/`; substituições visuais não devem alterar layout, preços, textos nem funcionalidades.

## Open questions & assumptions

- Link do checkout da Shopify ainda não fornecido; botão aguardando configuração.
- Fotos oficiais aplicadas; assumido que são as versões finais (placeholder antigos removidos).
- Dados legais da loja (CNPJ, razão social, DPO) pendentes de preenchimento nos campos [EDITAR].
- Nomes dos 7 extras foram ajustados à arte; confirmar se os produtos reais da Shopify futuramente manterão esses nomes/preços.