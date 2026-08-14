// Central data store for LB & EW portfolio website
export const DEVELOPERS = {
  lucas: {
    name: "Lucas Berlanda",
    role: "Desenvolvedor & Especialista em Implantação de Sistemas",
    instagram: "@lucas_gbs_",
    instagramUrl: "https://instagram.com/lucas_gbs_",
    directUrl: "https://ig.me/m/lucas_gbs_",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    bio: "Especialista em desenvolvimento de aplicações completas, arquitetura web e implantação de soluções digitais de alto impacto para empresas e profissionais."
  },
  eric: {
    name: "Eric Wessel",
    role: "Desenvolvedor & Especialista em Implantação de Sistemas",
    instagram: "@eric.oliveira09",
    instagramUrl: "https://instagram.com/eric.oliveira09",
    directUrl: "https://ig.me/m/eric.oliveira09",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    bio: "Especialista em engenharia de software, automações inteligentes, integrações de APIs e implantação de sistemas sob medida para otimização de negócios."
  }
};

export const SERVICES = [
  {
    id: "landing-page",
    title: "Landing Page",
    tag: "Popular",
    iconName: "Flame",
    shortDesc: "Página única de altíssima conversão desenhada para transformar visitantes em clientes imediatos.",
    features: [
      "Design focado em conversão direta para WhatsApp",
      "Carregamento ultra-rápido em smartphones",
      "Otimizado para anúncios (Google Ads e Meta Ads)",
      "Formulários e rastreamento de cliques integrados"
    ]
  },
  {
    id: "site-institucional",
    title: "Site Institucional",
    tag: "Essencial",
    iconName: "Globe",
    shortDesc: "Presença digital completa e imponente para consolidar a autoridade e confiança do seu negócio.",
    features: [
      "Apresentação completa de serviços e equipe",
      "Seção de depoimentos e galeria de fotos",
      "Localização integrada com Google Maps",
      "Estrutura otimizada para buscas no Google (SEO)"
    ]
  },
  {
    id: "site-blog",
    title: "Site com Blog",
    tag: "Autoridade",
    iconName: "BookOpen",
    shortDesc: "Portal de conteúdo para posicionar sua marca no topo do Google e educar seus futuros clientes.",
    features: [
      "Painel intuitivo para publicação de artigos",
      "Categorias, busca interna e leitura dinâmica",
      "Estratégia de SEO para atração orgânica",
      "Compartilhamento simplificado em redes sociais"
    ]
  },
  {
    id: "area-restrita",
    title: "Site com Área Restrita",
    tag: "Premium",
    iconName: "Lock",
    shortDesc: "Plataforma segura com autenticação para membros, clientes ou equipe interna acessarem conteúdos exclusivos.",
    features: [
      "Login seguro e controle de permissões",
      "Área de membros para cursos ou downloads",
      "Painel de controle com gestão de usuários",
      "Proteção e criptografia de dados sensíveis"
    ]
  },
  {
    id: "site-produtos",
    title: "Site com Produtos",
    tag: "Comércio",
    iconName: "ShoppingBag",
    shortDesc: "Catálogo digital interativo ou vitrine virtual para exibir produtos com pedidos diretos via WhatsApp.",
    features: [
      "Catálogo organizado com fotos em alta definição",
      "Filtros inteligentes por categoria e busca",
      "Botão de orçamento ou compra em 1 clique",
      "Painel simples para atualizar preços e estoque"
    ]
  },
  {
    id: "sistema-automacao",
    title: "Sistema Web / Automação",
    tag: "Ágil",
    iconName: "Cpu",
    shortDesc: "Aplicações sob medida que digitalizam suas operações manuais e economizam horas da sua rotina.",
    features: [
      "Painéis de gestão de processos internos",
      "Automação de mensagens e notificações",
      "Integração com APIs, bancos de dados e bots",
      "Relatórios e dashboards operacionais sob medida"
    ]
  }
];

export const PROJECTS = [
  {
    id: 1,
    category: "Corporativo & Gestão",
    title: "Site Institucional com Blog e Área Restrita",
    description: "Plataforma corporativa robusta desenvolvida para empresa de consultoria, com autenticação segura de associados, painel administrativo sob medida e gerenciamento dinâmico de artigos e publicações.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80",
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
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80",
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
    image: "https://images.unsplash.com/photo-1526367790999-0150786686a2?auto=format&fit=crop&w=1000&q=80",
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
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80",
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
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=80",
    tags: ["n8n", "Inteligência Artificial", "Instagram API", "Telegram Bot", "Automação"],
    highlights: [
      "Pipeline de geração e agendamento de posts",
      "Bot no Telegram para aprovação antes de publicar",
      "Economia de até 15 horas semanais de operação"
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
    number: "04",
    title: "Entrega & Suporte",
    subtitle: "Publicação & Acompanhamento",
    desc: "Colocamos o site no ar no seu domínio próprio, realizamos os testes finais e oferecemos suporte contínuo com relatórios mensais de desempenho."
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
    desc: "Elimine perguntas repetitivas, centralize seu catálogo e economize o tempo precioso da sua equipe."
  }
];
