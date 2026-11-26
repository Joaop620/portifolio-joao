// Todas as informações do portfólio ficam aqui — edite este arquivo para atualizar o site.

export const profile = {
  name: "João Paulo Crestani Ferreira",
  short: "João Crestani",
  handle: "Joaop620",
  role: "Analista de Sistemas & Desenvolvedor Web",
  location: "Ji-Paraná, Rondônia — Brasil",
  tagline: "De Ji-Paraná (RO) para o mundo, um commit por vez.",
  bio: "Graduado em Análise e Desenvolvimento de Sistemas. Construo sites e aplicações web rápidas, acessíveis e com identidade — de pontos de cultura a negócios de turismo em Portugal. Gosto de transformar ideias de pessoas reais em produtos digitais que funcionam.",
  available: true,
  links: {
    github: "https://github.com/Joaop620",
    // Preencha para exibir no site:
    linkedin: "",
    email: "",
    whatsapp: "",
  },
};

export type Project = {
  slug: string;
  title: string;
  kind: string;
  year: string;
  description: string;
  stack: string[];
  repo: string;
  live?: string;
  featured?: boolean;
  accent: string; // cor em oklch para o brilho do card
};

const gh = (r: string) => `https://github.com/Joaop620/${r}`;

export const projects: Project[] = [
  {
    slug: "respirartes",
    title: "Coletivo Respirartes",
    kind: "Site institucional",
    year: "2026",
    description:
      "Site oficial do Coletivo Respirartes, Ponto de Cultura de Ji-Paraná (RO). Agenda, projetos e a história do coletivo num site leve e responsivo.",
    stack: ["HTML", "CSS", "JavaScript", "SEO"],
    repo: gh("respirartes-site"),
    featured: true,
    accent: "oklch(0.75 0.18 330)",
  },
  {
    slug: "cantinho-da-agonia",
    title: "Cantinho da Agonia",
    kind: "Plataforma de reservas",
    year: "2026",
    description:
      "Site de reservas diretas para a casa T2 Cantinho da Agonia, em Viana do Castelo (Portugal). HTML/CSS/JS puro, com backend serverless opcional.",
    stack: ["JavaScript", "Serverless", "i18n", "MIT"],
    repo: gh("cantinho-da-agonia"),
    featured: true,
    accent: "oklch(0.78 0.15 200)",
  },
  {
    slug: "jua-agency",
    title: "Juá Agency",
    kind: "Site de agência",
    year: "2026",
    description:
      "Site para agência digital com foco em performance, animações e conversão.",
    stack: ["TypeScript", "React", "Tailwind"],
    repo: gh("site-jua-agency"),
    featured: true,
    accent: "oklch(0.8 0.17 140)",
  },
  {
    slug: "chacara-divina-luz",
    title: "Chácara Divina Luz",
    kind: "Landing page",
    year: "2026",
    description:
      "Presença digital para espaço de eventos e lazer, com galeria e contato direto.",
    stack: ["HTML", "CSS", "JavaScript"],
    repo: gh("chacara-divina-luz"),
    accent: "oklch(0.82 0.15 85)",
  },
  {
    slug: "tasksmonthly",
    title: "TasksMonthly",
    kind: "Automação",
    year: "2026",
    description: "Scripts em Shell para automatizar rotinas e tarefas mensais.",
    stack: ["Shell", "Bash", "Automação"],
    repo: gh("tasksmonthly"),
    accent: "oklch(0.7 0.05 260)",
  },
  {
    slug: "lua-design",
    title: "Lua Design",
    kind: "Portfólio",
    year: "2025",
    description: "Site portfólio feito para uma designer — layout editorial e foco nas imagens.",
    stack: ["TypeScript", "React"],
    repo: gh("lua-design-portfolio"),
    accent: "oklch(0.75 0.14 290)",
  },
  {
    slug: "calculadora-angular",
    title: "Calculadora Angular",
    kind: "App",
    year: "2025",
    description: "Primeiro projeto em Angular: componentes, bindings e estado.",
    stack: ["Angular", "TypeScript"],
    repo: gh("calculadora-angular"),
    accent: "oklch(0.7 0.2 25)",
  },
  {
    slug: "organofamiliar",
    title: "OrganoFamiliar",
    kind: "App",
    year: "2024",
    description: "Organograma para organização familiar — quem é quem e quem faz o quê.",
    stack: ["JavaScript", "DOM"],
    repo: gh("OrganoFamiliar"),
    accent: "oklch(0.78 0.12 170)",
  },
  {
    slug: "todo",
    title: "To-Do List",
    kind: "App",
    year: "2025",
    description: "Lista de tarefas com persistência local e interface limpa.",
    stack: ["JavaScript", "LocalStorage"],
    repo: gh("To-Do-List"),
    accent: "oklch(0.75 0.1 230)",
  },
];

export const stack = {
  "Front-end": ["TypeScript", "React", "Next.js", "Angular", "Tailwind CSS", "HTML5", "CSS3", "Motion"],
  "Back-end & Infra": ["Node.js", "Serverless", "REST APIs", "Git", "GitHub Actions", "Vercel", "Supabase"],
  "Sistemas": ["Análise de requisitos", "Modelagem de dados", "UML", "Shell / Bash", "SQL"],
  "Produto": ["UI/UX", "SEO", "Acessibilidade", "Performance", "Figma"],
};

export const timeline = [
  { year: "2026", title: "Projetos para clientes no Brasil e em Portugal", text: "Sites institucionais, reservas diretas e agência digital." },
  { year: "2025", title: "React, TypeScript e Angular", text: "Portfólios e apps com tipagem forte e componentização." },
  { year: "ADS", title: "Graduação em Análise e Desenvolvimento de Sistemas", text: "Base sólida em engenharia de software, banco de dados e análise." },
  { year: "2024", title: "Primeiros commits públicos", text: "Projetos em JavaScript puro para resolver problemas reais." },
];
