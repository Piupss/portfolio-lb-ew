# Etapa 1 · Auditoria do site atual

Prints: `redesign/antes/antes-desktop.png` (1440 px) e `redesign/antes/antes-mobile.png` (390 px, @2x).
Dados brutos (console, links, botões): `redesign/antes/antes-report.json`.

## Problemas encontrados

### Console / técnico
- `GET /favicon.ico` → 404 (único erro de console). `index.html` não tem `<link rel="icon">`. O `public/logo.png` pode virar favicon.
- `<title>`, `meta description` e `og:*` ainda dizem "LB & EW", mas o site se chama DevAiFlow.
- `<body>` ainda usa a cor laranja antiga (`selection:bg-[#F27A1A]`) em `index.html` e `App.tsx`, fora da paleta ciano/roxo.
- Sem `og:image`, sem `theme-color`.
- Link da logo no Navbar aponta para `#` (deveria ser `#topo`/`/`).
- Todas as fotos (avatares da dupla e capas dos projetos) vêm do Unsplash: dependência externa e podem quebrar.

### Visual e hierarquia
- Quase tudo é cartão escuro com borda fina; as seções "claras" dos comentários do código (Por que investir, Projetos, Suporte) também estão escuras, então não há ritmo entre as seções e a página parece uma sequência igual de blocos.
- Hero: o fundo (banner) disputa com o título; o selo "Desenvolvimento Web · Nerópolis" e a faixa de 3 diferenciais ficam pequenos.
- Serviços: 5 cartões com tag, "Indicado para", 4 itens e botão cada. É muita informação repetida, e o botão "Solicitar Orçamento" aparece 6 vezes seguidas com o mesmo peso visual.
- Projetos: grade 3+2 deixa um buraco à direita na segunda linha.
- Suporte: três blocos empilhados (planos, faixas de mudança, diferencial). A seção é longa, com muitas caixas dentro de caixas.
- Sobre: 3 cartões de pessoa; o seletor "o que você ganha" fica solto abaixo.

### Legibilidade e contraste
- 11 elementos de texto com fonte menor que 12 px (rótulos "INDICADO PARA", tags, itens das faixas de mudança, rodapé).
- Textos secundários em cinza médio sobre fundo quase preto (descrições dos cartões, legendas) têm contraste baixo.
- Os números "01–04" do Como Funciona estão em ciano muito apagado.

### Chamada para ação
- Muitos CTAs com o mesmo texto ("Solicitar Orçamento" ×6 + "Fale Conosco" + "Ver Opções de Contato" + "Iniciar Conversa Sem Compromisso" + "Quero um Projeto Semelhante…"). Faltam uma ação principal clara e uma secundária.
- Todos os botões abrem um modal de contato; o único contato direto é o Instagram. Não há WhatsApp ou e-mail (não vou inventar).

### Links
- Todos os links testados respondem. Âncoras internas ok. O PDF `/orcamento-lb-ew.pdf` abre (6 páginas).
- O link da logo (`#`) e o rótulo "(icon)" do botão do menu mobile (sem `aria-label` visível no relatório) merecem ajuste.
- Os perfis `instagram.com/...` e `ig.me/m/...` são externos e não foram validados online.

### Celular (390 px)
- Sem rolagem horizontal (ok).
- Página com cerca de 19.800 px de altura, contra 10.600 px no desktop: quase o dobro, porque todos os grids viram uma coluna e os cartões de serviço trazem muito texto.
- O print de página inteira mostra o hero e o menu repetidos: é efeito dos elementos fixos no screenshot, mas indica que o fundo do hero é `fixed` (pesado no celular).
- Alvos de toque e textos de 11 px nas faixas de mudança ficam apertados.

### Conteúdo a revisar (não alterei, só aviso)
- "+80% dos consumidores pesquisam na internet…" e "100% de satisfação dos clientes" são números sem fonte.
- "Economia de até 15 horas semanais" (projeto 5).
- "Projetos Entregues" no hero não traz número.
- Os avatares de Lucas e Eric são fotos de banco de imagens, não fotos reais. Se tiver fotos reais, o design deve usá-las.
- Os cinco "projetos" parecem tipos de projeto com imagens de banco; o texto da seção já diz "tipos de plataformas".

## Onde o Guilherme aparece

| Arquivo | Linhas | O que é |
|---|---|---|
| `src/data/content.js` | 21–29 | objeto `DEVELOPERS.guilherme` (nome, @, links, avatar, bio) |
| `src/components/About.jsx` | 31 (comentário "3 Developers"), 152–208 | cartão completo, foto, link Instagram e Direct |
| `src/components/Footer.jsx` | 93–110 | cartão na lista de desenvolvedores |
| `src/components/ContactModal.jsx` | 145–170 | opção 3 "Falar com Guilherme" |
| Site renderizado | — | 3 links: `@guilherme`, `Chamar Guilherme no Instagram Direct`, cartão do Sobre |

Textos que falam em número de pessoas: `About.jsx` "A dupla por trás…" e "Dois desenvolvedores" já estão em dois; o grid de 3 colunas é que precisa mudar. `ContactModal` e `Footer` também usam grid de 3 itens.

### PDF `/orcamento-lb-ew.pdf`
Extraí o texto das 6 páginas: **Guilherme não aparece** (capa cita "Lucas Berlanda & Eric Wessel · @lucas_gbs_ · @eric.oliveira09"). Observação: o PDF ainda usa a marca "LB & EW", enquanto o site é DevAiFlow. Não editei o PDF.

## Mudanças já feitas fora do código do site
- Branch `redesign-ia` criada a partir da master.
- `npm install` e `playwright` adicionado como devDependency (alterou `package.json` e `package-lock.json`).
