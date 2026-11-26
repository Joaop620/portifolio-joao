// Conteúdo do site. Edite este arquivo para atualizar textos, links e projetos.

export const profile = {
  name: "João Paulo Crestani Ferreira",
  short: "João Crestani",
  handle: "Joaop620",
  role: "Analista de Sistemas e Desenvolvedor Web",
  education: "Tecnólogo em Análise e Desenvolvimento de Sistemas, Universidade Anhembi Morumbi",
  city: "Ji-Paraná, RO, Brasil",
  coords: "10°52′S 61°56′W",
  geo: { lat: -10.8777, lon: -61.9322 },
  // Ligações exibidas no globo: lugares onde há projetos entregues.
  connections: [{ label: "Viana do Castelo, PT", lat: 41.6932, lon: -8.8329, project: "Cantinho da Agonia" }],
  timezone: "America/Porto_Velho",
  links: {
    github: "https://github.com/Joaop620",
    source: "https://github.com/Joaop620/portifolio-joao",
    email: "",
    linkedin: "",
    // WhatsApp em base64 (DDI + DDD + número). O número nunca aparece na página:
    // o link é montado no navegador, na hora do clique. Veja src/lib.ts (whatsappUrl).
    whatsapp: "NTU2OTk5MjQ1OTAyNg==",
  },
  whatsappMessage: "Olá, João! Vi seu portfólio e quero conversar sobre um projeto.",
};

export type CaseStudy = {
  /** Frase de abertura da página do projeto */
  lead: string;
  context: string;
  did: string[];
  outcome: string[];
};

export type Project = {
  slug: string;
  title: string;
  type: string;
  year: string;
  description: string;
  stack: string[];
  repo: string;
  live?: string;
  image?: string; // captura de página inteira em /public/projects
  note?: string; // observação curta exibida no lugar do link
  case?: CaseStudy;
};

const gh = (r: string) => `https://github.com/Joaop620/${r}`;

export const projects: Project[] = [
  {
    slug: "respirartes",
    title: "Coletivo Respirartes",
    type: "Site institucional",
    year: "2026",
    description:
      "Site oficial do Coletivo Respirartes, Ponto de Cultura de Ji-Paraná reconhecido pela Política Nacional Cultura Viva. Reúne os sete filmes do coletivo, ações com fotos, o certificado do Ministério da Cultura e um vídeo de apresentação.",
    stack: ["HTML", "CSS", "JavaScript"],
    repo: gh("respirartes-site"),
    live: "https://respirartes.com",
    image: "/projects/respirartes.webp",
    case: {
      lead: "Um lugar próprio para um coletivo de doze artistas mostrar o que faz em Ji-Paraná.",
      context:
        "O Coletivo Respirartes reúne artistas de Ji-Paraná que fazem cinema, música, teatro, circo e literatura e levam essa produção a escolas de distrito, zona rural e colônias de pescadores. Reconhecido como Ponto de Cultura pela Política Nacional Cultura Viva, o coletivo não tinha um endereço na internet para reunir os filmes, as ações e a própria história. O site foi meu projeto de extensão na graduação em Análise e Desenvolvimento de Sistemas.",
      did: [
        "Organizei o conteúdo em uma página só: apresentação, vídeo, os sete filmes com sinopse e créditos, a trajetória de 2014 aos planos de 2027, o certificado do Ministério da Cultura, sete ações com 21 fotos e os links para YouTube e Instagram.",
        "Escrevi os textos e fiz o vídeo de apresentação de 2 minutos, narrado por Carlos Reis, presidente do coletivo. A animação do vídeo é gerada por código.",
        "Usei HTML, CSS e JavaScript puros, sem framework e sem etapa de build, para o site ser leve e fácil de manter por qualquer pessoa.",
        "Cuidei de acessibilidade (textos alternativos em todas as imagens, navegação por teclado, menos animação para quem prefere) e de SEO, com Open Graph e dados estruturados.",
        "Registrei o domínio respirartes.com e publiquei na Vercel com HTTPS.",
      ],
      outcome: [
        "No ar em respirartes.com, com o link na bio do Instagram do coletivo.",
        "Os vídeos, de mais de 50 MB, ficam no Git LFS, separados do código do site.",
      ],
    },
  },
  {
    slug: "jua-agency",
    title: "Juá Agency",
    type: "Site de agência",
    year: "2026",
    description:
      "Site one-page da Juá Agency, estúdio de branding, design e social media. Lua de partículas interativa no topo, planos e preços, diagnóstico em formato de console e formulário que leva a conversa para o WhatsApp.",
    stack: ["Next.js", "TypeScript"],
    repo: gh("site-jua-agency"),
    live: "https://juagency.com.br",
    image: "/projects/jua-agency.webp",
    case: {
      lead: "Um site de agência pensado para transformar visita em conversa.",
      context:
        "A Juá Agency é um estúdio de branding, design e social media. O site precisava apresentar os serviços com personalidade, deixar os preços claros e facilitar o primeiro contato, sem depender de alguém respondendo formulário por e-mail.",
      did: [
        "Página única com uma lua de partículas interativa no topo, o processo de trabalho em etapas que acompanham a rolagem e um diagnóstico em formato de console.",
        "Planos mensais de social media com tabela comparativa, projetos avulsos com preço inicial e prazo, e perguntas frequentes que também viram dados estruturados para o Google.",
        "Formulário que abre o WhatsApp com a mensagem pronta, com a opção de mandar uma cópia por e-mail.",
        "Rota do formulário validada no servidor, com limite de envios por IP, campo anti-robô e cabeçalhos de segurança em todas as páginas. Página de privacidade de acordo com a LGPD.",
        "Todo o texto editável fica em um único arquivo, para a equipe atualizar o site sem mexer no layout.",
      ],
      outcome: ["No ar em juagency.com.br, com domínio próprio, sitemap, imagem de compartilhamento e métricas de visita."],
    },
  },
  {
    slug: "cantinho-da-agonia",
    title: "Cantinho da Agonia",
    type: "Reservas diretas",
    year: "2026",
    description:
      "Reservas diretas para uma casa T2 em Viana do Castelo, Portugal. Calendário, preços e pedidos por e-mail ou WhatsApp; no modo completo, pagamento por cartão, base de reservas e painel de gestão.",
    stack: ["JavaScript", "Serverless", "Supabase", "Stripe"],
    repo: gh("cantinho-da-agonia"),
    live: "https://cantinhoagonia.vercel.app",
    image: "/projects/cantinho-da-agonia.webp",
    case: {
      lead: "Reservas sem plataforma e sem comissão para uma casa em Portugal.",
      context:
        "O Cantinho da Agonia é uma casa T2 de alojamento local em Viana do Castelo. A ideia era o hóspede reservar direto com os donos, sem pagar a comissão das plataformas de reserva, e os donos conseguirem gerir tudo sozinhos.",
      did: [
        "Site em português de Portugal com calendário de disponibilidade, preço por data e pedido de reserva por e-mail ou WhatsApp. Essa versão funciona até sem servidor.",
        "Modo completo com funções serverless: pagamento por cartão com Stripe, reservas gravadas no Supabase, datas bloqueadas automaticamente para todos e e-mail de confirmação.",
        "Painel de gestão para confirmar pagamentos por MB Way, cancelar reservas, bloquear datas para uso próprio e mudar preços, com efeito imediato no site.",
        "Segurança no que envolve dinheiro: o preço é sempre recalculado no servidor, o aviso de pagamento do Stripe é verificado por assinatura e as tabelas têm controle de acesso por linha.",
      ],
      outcome: ["Site no ar e pronto para receber reservas diretas, sem nenhuma dependência npm."],
    },
  },
  {
    slug: "lua-design",
    title: "Lua Design",
    type: "Portfólio",
    year: "2025",
    description: "Portfólio do estúdio da designer Lua: branding, UI/UX e social media, com serviços, projetos e contato.",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    repo: gh("lua-design-portfolio"),
    live: "https://www.luadesign.com",
    image: "/projects/lua-design.webp",
  },
  {
    slug: "chacara-divina-luz",
    title: "Chácara Divina Luz",
    type: "Site institucional",
    year: "2026",
    description:
      "Site do Centro de Regeneração Espiritual Casa de Jesus e Lar de Frei Manuel, em Ji-Paraná, feito no projeto de extensão Culturas, Memórias e Diversidades. Funciona sem internet depois da primeira visita e pode ser instalado no celular.",
    stack: ["HTML", "CSS", "JavaScript", "PWA"],
    repo: gh("chacara-divina-luz"),
    note: "Acesso restrito à comunidade até a aprovação do conteúdo.",
  },
  {
    slug: "tasksmonthly",
    title: "TasksMonthly",
    type: "Desafio de 30 dias",
    year: "2026",
    description:
      "Plano de 30 dias com uma tarefa por dia, organizado em issues criadas por script via API REST do GitHub. Inclui uma API com endpoint de saúde e gerador de códigos base62 com testes.",
    stack: ["Shell", "API REST"],
    repo: gh("tasksmonthly"),
  },
];

export const testimonials = [
  {
    quote:
      "Que lindo! Ficou a cara do coletivo, do jeito que a gente sonhava. Já colocamos o link na bio do Instagram e todo mundo que viu amou. Agora a gente tem um lugar pra mostrar nossos filmes e nossas ações com orgulho.",
    author: "Coletivo Respirartes",
    role: "Ponto de Cultura, Ji-Paraná (RO)",
    project: "respirartes",
  },
];

// Serviços: cada item aponta para projetos que mostram esse tipo de trabalho
export const services = [
  {
    title: "Sites institucionais",
    text: "Para coletivos, instituições, empresas e profissionais: história, fotos, vídeos e contato, com o conteúdo organizado e o site preparado para aparecer no Google.",
    examples: ["respirartes", "chacara-divina-luz"],
  },
  {
    title: "Reservas e pagamentos online",
    text: "Calendário de disponibilidade, preços, pagamento por cartão e um painel para você gerir tudo sem depender de plataforma.",
    examples: ["cantinho-da-agonia"],
  },
  {
    title: "Sites para agências e profissionais",
    text: "Apresentação de serviços, planos e preços, portfólio e formulário que leva a conversa direto para o WhatsApp.",
    examples: ["jua-agency", "lua-design"],
  },
  {
    title: "Domínio e publicação",
    text: "Registro do domínio, publicação com HTTPS e o conteúdo organizado para ser fácil de atualizar depois.",
    examples: ["respirartes", "jua-agency"],
  },
];

export const stack: { group: string; items: string[] }[] = [
  { group: "Linguagens", items: ["TypeScript", "JavaScript", "HTML", "CSS", "SQL", "Shell"] },
  { group: "Frameworks", items: ["Next.js", "React", "Angular", "Vite", "Tailwind CSS"] },
  { group: "Serviços", items: ["Vercel", "Supabase", "Stripe", "GitHub Actions"] },
  { group: "Sistemas", items: ["Levantamento de requisitos", "Modelagem de dados", "UML", "PWA e SEO"] },
];
