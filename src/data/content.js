// Central data store for the DevAiFlow portfolio website
export const DEVELOPERS = {
  lucas: {
    name: "Lucas Berlanda",
    role: "Desenvolvedor & Especialista em Implantação de Sistemas",
    instagram: "@lucas_gbs_",
    instagramUrl: "https://instagram.com/lucas_gbs_",
    directUrl: "https://ig.me/m/lucas_gbs_",
    initials: "LB",
    avatar: "/avatar-lucas.png",
    bio: "Especialista em desenvolvimento de aplicações completas, arquitetura web e implantação de soluções digitais de alto impacto para empresas e profissionais."
  },
  eric: {
    name: "Eric Wessel",
    role: "Desenvolvedor & Especialista em Implantação de Sistemas",
    instagram: "@eric.oliveira09",
    instagramUrl: "https://instagram.com/eric.oliveira09",
    directUrl: "https://ig.me/m/eric.oliveira09",
    initials: "EW",
    avatar: null,
    bio: "Especialista em engenharia de software, automações inteligentes, integrações de APIs e implantação de sistemas sob medida para otimização de negócios."
  }
};

export const SERVICES = [
  {
    id: "landing-page",
    title: "Landing Page",
    tag: "Popular",
    iconName: "Flame",
    shortDesc: "Uma página simples e direta, feita pra fazer quem clicar no seu anúncio virar cliente na hora — sem enrolação.",
    idealFor: "Quem está começando ou quer divulgar um serviço específico de forma rápida e barata",
    features: [
      "Botão de WhatsApp em destaque, sem distrações",
      "Abre rápido até em celular com internet fraca",
      "Feita pra funcionar bem com anúncios pagos",
      "Você recebe o contato de quem se interessou"
    ]
  },
  {
    id: "site-institucional",
    title: "Site Institucional",
    tag: "Essencial",
    iconName: "Globe",
    shortDesc: "Um site completo que mostra quem você é, o que você faz e por que confiar no seu negócio.",
    idealFor: "Empresas e profissionais que já têm uma rotina estável e querem passar mais credibilidade",
    features: [
      "Apresenta seus serviços e sua equipe com clareza",
      "Espaço para depoimentos e fotos de trabalhos feitos",
      "Localização no mapa pra cliente chegar fácil",
      "Preparado pra aparecer nas buscas do Google"
    ]
  },
  {
    id: "site-blog",
    title: "Site com Blog",
    tag: "Autoridade",
    iconName: "BookOpen",
    shortDesc: "Além do site, um espaço pra publicar textos que ensinam algo e fazem o Google te encontrar sozinho.",
    idealFor: "Quem quer ser visto como referência no assunto e atrair clientes sem precisar sempre anunciar",
    features: [
      "Você mesmo publica textos novos, sem complicação",
      "Categorias e busca pra achar conteúdo fácil",
      "Escrito pensando pra aparecer no Google com o tempo",
      "Botão pronto pra compartilhar nas redes sociais"
    ]
  },
  {
    id: "area-restrita",
    title: "Site com Área Restrita",
    tag: "Premium",
    iconName: "Lock",
    shortDesc: "Um espaço só para quem tem login e senha — ideal pra dar acesso a conteúdo exclusivo ou de pagantes.",
    idealFor: "Quem vende cursos, dá acesso a clientes fixos ou precisa de uma área interna só pra equipe",
    features: [
      "Login com senha, cada pessoa vê só o que pode",
      "Área pra liberar cursos, arquivos ou materiais",
      "Painel pra você controlar quem tem acesso",
      "Dados protegidos com segurança de verdade"
    ]
  },
  {
    id: "site-produtos",
    title: "Site com Produtos",
    tag: "Comércio",
    iconName: "ShoppingBag",
    shortDesc: "Uma vitrine online dos seus produtos, onde o cliente vê tudo e já manda o pedido direto no WhatsApp.",
    idealFor: "Comércios que vendem produtos físicos e querem parar de mandar catálogo em foto solta",
    features: [
      "Fotos organizadas dos produtos, bem apresentadas",
      "Cliente filtra e busca o que quer ver mais rápido",
      "Um clique já manda o pedido pro seu WhatsApp",
      "Você mesmo atualiza preço e o que está disponível"
    ]
  },
  {
    id: "sistema-automacao",
    title: "Sistema Web / Automação",
    tag: "Ágil",
    iconName: "Cpu",
    shortDesc: "Uma ferramenta feita sob medida pra tirar do papel (ou da sua cabeça) tarefas repetitivas do dia a dia.",
    idealFor: "Negócios que já cresceram e estão perdendo tempo com processos manuais e planilhas soltas",
    features: [
      "Painel único pra acompanhar tudo que acontece",
      "Mensagens e avisos automáticos, sem você lembrar",
      "Conecta com outras ferramentas que você já usa",
      "Relatórios prontos, sem precisar montar na mão"
    ]
  }
];

export const PROJECTS = [
  {
    id: 1,
    category: "Corporativo & Gestão",
    title: "Site Institucional com Blog e Área Restrita",
    description: "Plataforma corporativa robusta desenvolvida para empresa de consultoria, com autenticação segura de associados, painel administrativo sob medida e gerenciamento dinâmico de artigos e publicações.",
    image: null, // print real em /public/projetos/<arquivo>.png (Playwright) quando houver URL no ar
    url: null,
    tags: ["React", "Autenticação", "Blog Dinâmico", "Painel Admin", "SEO Avançado"],
    highlights: [
      "Área de membros restrita com proteção de rotas",
      "Gerenciador de conteúdo leve e veloz",
      "100% responsivo para mobile e desktop"
    ]
  },
  {
    id: 2,
    category: "Finanças & Dashboard",
    title: "Aplicativo Financeiro Web",
    description: "Sistema analítico de controle financeiro empresarial com dashboards em tempo real, projeção de fluxo de caixa, classificação automática de despesas e exportação de relatórios gerenciais.",
    image: null, // print real em /public/projetos/<arquivo>.png (Playwright) quando houver URL no ar
    url: null,
    tags: ["React", "Firebase", "Dashboard Analítico", "Tempo Real", "Segurança"],
    highlights: [
      "Gráficos interativos de receitas e custos",
      "Sincronização em tempo real na nuvem",
      "Criptografia ponta a ponta"
    ]
  },
  {
    id: 3,
    category: "E-Commerce & Food Service",
    title: "App de Delivery e Retirada",
    description: "Solução completa para pedidos locais com catálogo digital de pratos, cálculo de entrega por bairro, pagamento instantâneo via PIX com conciliação automática e bot no WhatsApp para status do pedido.",
    image: null, // print real em /public/projetos/<arquivo>.png (Playwright) quando houver URL no ar
    url: null,
    tags: ["React", "Node.js", "Prisma", "WhatsApp Bot", "PIX Automático"],
    highlights: [
      "Geração de QR Code PIX em tempo real",
      "Disparo automático de comprovantes via WhatsApp",
      "Painel de pedidos em tempo real na cozinha"
    ]
  },
  {
    id: 4,
    category: "Plataforma Social & Comunidade",
    title: "Rede Social de Compartilhamento",
    description: "Plataforma comunitária moderna com perfis públicos customizáveis, sistema de assinaturas e conteúdos exclusivos, suporte internacional a múltiplos idiomas (i18n PT/EN) e alternância de temas claro/escuro.",
    image: null, // print real em /public/projetos/<arquivo>.png (Playwright) quando houver URL no ar
    url: null,
    tags: ["React", "TypeScript", "Firebase", "i18n Multi-idioma", "Dark Mode"],
    highlights: [
      "Interface fluida com micro-animações",
      "Suporte a Português e Inglês nativo",
      "Modo escuro e claro com persistência"
    ]
  },
  {
    id: 5,
    category: "Inteligência Artificial & Automação",
    title: "Agente Autônomo de Marketing Digital",
    description: "Sistema inteligente para automação de rotinas de marketing no Instagram, com geração de copys e sugestões visuais por Inteligência Artificial e fluxo de aprovação em 1 toque via Telegram.",
    image: null, // print real em /public/projetos/<arquivo>.png (Playwright) quando houver URL no ar
    url: null,
    tags: ["n8n", "Inteligência Artificial", "Instagram API", "Telegram Bot", "Automação"],
    highlights: [
      "Pipeline de geração e agendamento de posts",
      "Bot no Telegram para aprovação antes de publicar"
    ]
  }
];

export const WORK_STEPS = [
  {
    number: "01",
    title: "Conversa Inicial",
    subtitle: "Alinhamento de Objetivos",
    desc: "Ouvimos a história da sua empresa, identificamos os gargalos e definimos o objetivo exato do projeto (vender mais, gerar credibilidade ou automatizar processos)."
  },
  {
    number: "02",
    title: "Proposta & Planejamento",
    subtitle: "Transparência Total",
    desc: "Apresentamos um escopo detalhado, cronograma de entregas e arquitetura de páginas clara. Você sabe exatamente o que será feito e quando será entregue."
  },
  {
    number: "03",
    title: "Desenvolvimento Ágil",
    subtitle: "Código Moderno & Limpo",
    desc: "Criamos a aplicação com tecnologias de ponta, velocidade de carregamento superior e design sob medida, enviando prévias para validação constante."
  },
  {
    // [CONFIRMAR] "relatórios mensais de desempenho" só fica se o Lucas confirmar que é entregue de verdade
    number: "04",
    title: "Entrega & Suporte",
    subtitle: "Publicação & Acompanhamento",
    desc: "Colocamos o site no ar no seu domínio próprio, realizamos os testes finais e oferecemos suporte contínuo com relatórios mensais de desempenho."
  }
];

export const CHANGE_TIERS = [
  {
    id: "basica",
    title: "Mudança Básica",
    desc: "Ideal para pequenos ajustes no conteúdo que já existe no site.",
    examples: [
      "Trocar um texto ou frase",
      "Substituir uma imagem ou foto",
      "Atualizar um número, endereço ou contato",
      "Corrigir uma informação desatualizada"
    ]
  },
  {
    id: "intermediaria",
    title: "Mudança Intermediária",
    desc: "Para quando você quer reorganizar ou ampliar o que já existe.",
    examples: [
      "Adicionar ou remover uma seção do site",
      "Reorganizar a ordem dos conteúdos na página",
      "Ajustar cores, estilo ou visual de uma parte inteira",
      "Adicionar novos itens em uma lista (ex: mais um serviço, projeto ou produto)"
    ]
  },
  {
    id: "completa",
    title: "Mudança Completa",
    desc: "Para quando o site precisa de algo que ele ainda não tem.",
    examples: [
      "Criar uma funcionalidade nova (formulário, área de login, etc)",
      "Integrar o site com outro sistema ou ferramenta",
      "Criar uma página inteira do zero",
      "Desenvolver algo sob medida para uma necessidade específica"
    ]
  }
];

export const BENEFITS = [
  {
    icon: "Clock",
    title: "Visibilidade 24h",
    desc: "Seu comércio ou consultório aberto e atendendo potenciais clientes a qualquer hora do dia ou da noite."
  },
  {
    icon: "ShieldCheck",
    title: "Credibilidade Profissional",
    desc: "Passe autoridade imediata. Clientes confiam muito mais em negócios que possuem um site próprio e bem estruturado."
  },
  {
    icon: "TrendingUp",
    title: "Mais Clientes & Vendas",
    desc: "Páginas estrategicamente desenhadas para guiar o visitante até o seu WhatsApp com poucos cliques."
  },
  {
    icon: "Zap",
    title: "Processos Otimizados",
    desc: "Cliente já chega sabendo preço, horário e forma de contato — sem te encher de pergunta repetida no WhatsApp."
  }
];

// Manutenção: planos e relatório mensal
export const MAINTENANCE_PLANS = [
  {
    id: "basica",
    title: "Manutenção Básica",
    badge: "Essencial e seguro",
    desc: "Ideal para quem deseja manter a estabilidade, segurança e funcionamento perfeito do site sem dor de cabeça.",
    features: [
      "Corrigimos rapidamente qualquer problema que aparecer no site",
      "Guardamos uma cópia de segurança do seu site, pra nunca perder nada",
      "Ficamos de olho pra garantir que o site não saia do ar",
      "Suporte direto por mensagem e WhatsApp"
    ]
  },
  {
    id: "continua",
    title: "Manutenção Contínua",
    badge: "Recomendado",
    recommended: true,
    desc: "Acompanhamento proativo completo para empresas que desejam expandir conteúdos, lançar novidades e ter consultoria técnica ativa.",
    features: [
      "Tudo incluído no plano de Manutenção Básica",
      "Todo mês você tem um tempo reservado pra pedir ajustes ou páginas novas",
      // [CONFIRMAR] relatório mensal: só fica se o Lucas confirmar que é entregue de verdade
      "Todo mês te mostramos quantas pessoas visitaram seu site e o que mais chamou atenção",
      "Suporte prioritário com atendimento emergencial",
      "A gente sugere mudanças pra transformar mais visitantes em clientes"
    ]
  }
];

export const REPORT_HIGHLIGHT = {
  title: "Diferencial: relatórios mensais de uso",
  // [CONFIRMAR] relatório mensal: só fica se o Lucas confirmar que é entregue de verdade
  desc: "Você recebe periodicamente um resumo executivo com total de visitantes, páginas mais acessadas, horários de pico e dicas práticas para otimizar suas vendas. Você nunca fica no escuro."
};

// Print real de um projeto no ar para o mockup do hero (ex.: "/projetos/hero.png").
// Gerado com Playwright a partir da URL do projeto. null = mockup neutro.
export const HERO_SHOT = null;
