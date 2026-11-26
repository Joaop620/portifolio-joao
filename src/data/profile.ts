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
  available: true,
  links: {
    github: "https://github.com/Joaop620",
    source: "https://github.com/Joaop620/portifolio-joao",
    // Preencha para exibir na seção de contato:
    email: "",
    linkedin: "",
    whatsapp: "", // apenas números, com DDI. Ex.: 5569999999999
  },
};

// Paleta de destaque do site
export const palette = {
  signal: "#ff5a1f", // laranja: base, ações principais
  sky: "#4d8dff", // azul: lado noturno do globo, links
  mint: "#2fe0b5", // verde-água: ISS, console
  sun: "#ffc23d", // âmbar: Sol, terminador
  lime: "#b6f04a", // verde-limão: atividade
};

export type Project = {
  slug: string;
  title: string;
  type: string;
  year: string;
  description: string;
  highlights?: string[];
  stack: string[];
  repo: string;
  live?: string;
  image?: string; // captura de página inteira em /public/projects
  color: string; // cor da marca do próprio projeto
  featured?: boolean;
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
    highlights: ["Projeto de extensão da graduação", "Domínio próprio", "JSON-LD e Open Graph"],
    stack: ["HTML", "CSS", "JavaScript"],
    repo: gh("respirartes-site"),
    live: "https://respirartes.com",
    image: "/projects/respirartes.webp",
    color: "#e0432b",
    featured: true,
  },
  {
    slug: "jua-agency",
    title: "Juá Agency",
    type: "Site de agência",
    year: "2026",
    description:
      "Site one-page da Juá Agency, estúdio de branding, design e social media. Lua de partículas interativa no topo, planos e preços, diagnóstico em formato de console e formulário com envio real.",
    highlights: ["Domínio próprio", "Conteúdo centralizado em um arquivo", "FAQ com dados estruturados"],
    stack: ["Next.js", "TypeScript"],
    repo: gh("site-jua-agency"),
    live: "https://juagency.com.br",
    image: "/projects/jua-agency.webp",
    color: "#b26bff",
    featured: true,
  },
  {
    slug: "cantinho-da-agonia",
    title: "Cantinho da Agonia",
    type: "Reservas diretas",
    year: "2026",
    description:
      "Reservas diretas para uma casa T2 em Viana do Castelo, Portugal. Calendário, preços e pedidos por e-mail ou WhatsApp; no modo completo, pagamento por cartão, base de reservas e painel de gestão.",
    highlights: ["Cliente em Portugal", "Funções serverless", "Supabase e Stripe"],
    stack: ["JavaScript", "Serverless", "Supabase", "Stripe"],
    repo: gh("cantinho-da-agonia"),
    live: "https://cantinhoagonia.vercel.app",
    image: "/projects/cantinho-da-agonia.webp",
    color: "#d4a94e",
  },
  {
    slug: "chacara-divina-luz",
    title: "Chácara Divina Luz",
    type: "Site institucional",
    year: "2026",
    description:
      "Site do Centro de Regeneração Espiritual Casa de Jesus e Lar de Frei Manuel, em Ji-Paraná, contando mais de trinta anos de história. Funciona sem internet depois da primeira visita e pode ser instalado no celular.",
    highlights: ["Projeto de extensão da graduação", "PWA com service worker"],
    stack: ["HTML", "CSS", "JavaScript", "PWA"],
    repo: gh("chacara-divina-luz"),
    live: "https://chacara-divina-luz.vercel.app",
    image: "/projects/chacara-divina-luz.webp",
    color: "#e3a83a",
  },
  {
    slug: "lua-design",
    title: "Lua Design",
    type: "Portfólio",
    year: "2025",
    description: "Portfólio do estúdio da designer Lua: branding, UI/UX e social media, com serviços, projetos e contato.",
    highlights: ["Domínio próprio"],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    repo: gh("lua-design-portfolio"),
    live: "https://www.luadesign.com",
    image: "/projects/lua-design.webp",
    color: "#ff2e86",
  },
  {
    slug: "organofamiliar",
    title: "OrganoFamiliar",
    type: "Aplicação",
    year: "2024",
    description: "Organograma para organização familiar: cada pessoa vira um card com nome, idade, foto e parentesco.",
    stack: ["React", "JavaScript"],
    repo: gh("OrganoFamiliar"),
    live: "https://organo-familiar.vercel.app",
    image: "/projects/organofamiliar.webp",
    color: "#5b7cfa",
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
    color: "#9be15d",
  },
  {
    slug: "todo",
    title: "To-Do List",
    type: "Aplicação",
    year: "2025",
    description: "Lista de tarefas local-first, com os dados salvos no próprio navegador.",
    stack: ["Next.js", "React", "Tailwind CSS"],
    repo: gh("To-Do-List"),
    live: "https://to-do-list-joao.vercel.app",
    color: "#2fe0b5",
  },
  {
    slug: "calculadora-angular",
    title: "Calculadora Angular",
    type: "Aplicação",
    year: "2025",
    description: "Primeiro projeto em Angular: componentes, bindings e estado.",
    stack: ["Angular", "TypeScript"],
    repo: gh("calculadora-angular"),
    color: "#ff4d6d",
  },
];

export const stack: { group: string; items: string[] }[] = [
  { group: "Linguagens", items: ["TypeScript", "JavaScript", "HTML", "CSS", "SQL", "Shell"] },
  { group: "Frameworks", items: ["Next.js", "React", "Angular", "Vite", "Tailwind CSS"] },
  { group: "Serviços", items: ["Vercel", "Supabase", "Stripe", "GitHub Actions"] },
  { group: "Sistemas", items: ["Levantamento de requisitos", "Modelagem de dados", "UML", "PWA e SEO"] },
];
