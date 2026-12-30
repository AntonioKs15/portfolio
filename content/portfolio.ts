export type Lang = "pt" | "en";
export type Text = Record<Lang, string>;
export type Art = "billboard" | "checklist" | "columns" | "cinema";

export type Project = {
  id: string;
  name: string;
  summary: Text;
  context: Text;
  status?: Text;
  stack: string[];
  points: Text[];
  links?: { label: Text; href: string }[];
  art?: Art;
};

const same = (s: string): Text => ({ pt: s, en: s });
const REPO: Text = { pt: "Repositório", en: "Repository" };

export const links = {
  email: "antonioat476@gmail.com",
  github: "https://github.com/AntonioKs15",
  linkedin: "https://www.linkedin.com/in/antonio-freitas476",
};

export const ui = {
  skip: { pt: "Pular para o conteúdo", en: "Skip to content" },
  menu: { pt: "Menu", en: "Menu" },
  navLabel: { pt: "Principal", en: "Main" },
  nav: {
    sobre: { pt: "Sobre", en: "About" },
    projetos: { pt: "Projetos", en: "Projects" },
    trajetoria: { pt: "Trajetória", en: "Timeline" },
    contato: { pt: "Contato", en: "Contact" },
  },
  toDark: { pt: "Usar tema escuro", en: "Use dark theme" },
  toLight: { pt: "Usar tema claro", en: "Use light theme" },
  toLang: { pt: "Switch to English", en: "Mudar para português" },
  role: { pt: "Desenvolvedor de software", en: "Software developer" },
  heroBefore: { pt: "Desenvolvo, ", en: "I build, " },
  heroWord: { pt: "testo", en: "test" },
  heroAfter: { pt: " e implanto sistemas web.", en: " and deploy web systems." },
  heroNote: { pt: "desde o início!", en: "from day one!" },
  heroCta: { pt: "Ver projetos", en: "See projects" },
  portrait: {
    pt: "Retrato de Antonio de terno e gravata, metade desenhado com código e metade com pixels",
    en: "Portrait of Antonio in a suit and tie, half drawn with code and half with pixels",
  },
  bandLabel: { pt: "Tecnologias principais", en: "Main technologies" },
  aboutTitle: { pt: "Código testado, sistema no ar", en: "Tested code, live systems" },
  about: [
    {
      pt: "Sou desenvolvedor de software em Manaus. Desenvolvo sistemas web com Python, JavaScript e TypeScript, React, APIs REST e bancos SQL, em ambiente Linux com Docker e Git.",
      en: "I'm a software developer in Manaus, Brazil. I build web systems with Python, JavaScript and TypeScript, React, REST APIs and SQL databases, working on Linux with Docker and Git.",
    },
    {
      pt: "Escrevo testes funcionais, de integração e ponta a ponta desde o início de cada projeto, e eles já identificaram defeitos reais antes da entrega. Entreguei sistemas para empresas de Manaus, um deles em produção, e trago experiência de suporte à infraestrutura de TI.",
      en: "I write functional, integration and end-to-end tests from the start of every project, and they have already caught real defects before delivery. I've delivered systems to companies in Manaus, one of them in production, and I bring experience in IT infrastructure support.",
    },
  ] as Text[],
  languages: {
    pt: "Português nativo, inglês avançado e espanhol intermediário.",
    en: "Native Portuguese, advanced English and intermediate Spanish.",
  },
  skillsTitle: { pt: "Conhecimentos", en: "Skills" },
  projectsTitle: { pt: "Projetos", en: "Projects" },
  projectsLead: { pt: "Sistemas para empresas de Manaus e um desafio técnico.", en: "Systems for companies in Manaus and one coding challenge." },
  moreTitle: { pt: "Outros projetos", en: "Other projects" },
  open: { pt: "Ver detalhes", en: "Show details" },
  close: { pt: "Fechar detalhes", en: "Hide details" },
  timelineTitle: { pt: "Trajetória", en: "Timeline" },
  timelineLead: { pt: "Trabalho, formação e intercâmbio.", en: "Work, education and exchange." },
  contactTitle: { pt: ["Vamos", "construir", "juntos"], en: ["Let's", "build", "together"] },
  contactLead: {
    pt: "Tem uma vaga ou um projeto em mente? Me escreva.",
    en: "Have a job opening or a project in mind? Write to me.",
  },
  copy: { pt: "Copiar e-mail", en: "Copy email" },
  copied: { pt: "E-mail copiado", en: "Email copied" },
};

export const bandTech = ["TypeScript", "Python", "React", "Next.js", "NestJS", "PostgreSQL", "Docker", "Linux"];

export const skills: { name: Text; items: Text }[] = [
  { name: { pt: "Linguagens", en: "Languages" }, items: { pt: "Python, JavaScript, TypeScript, HTML, CSS; C e Rust (nível básico)", en: "Python, JavaScript, TypeScript, HTML, CSS; C and Rust (basic level)" } },
  { name: { pt: "Fundamentos", en: "Fundamentals" }, items: { pt: "Estruturas de dados e algoritmos, sistemas operacionais, análise de desempenho", en: "Data structures and algorithms, operating systems, performance analysis" } },
  { name: { pt: "Desenvolvimento web", en: "Web development" }, items: same("React.js, Next.js, Tailwind CSS, Node.js, NestJS") },
  { name: { pt: "APIs e integração", en: "APIs and integration" }, items: { pt: "REST, OpenAPI/Swagger, JWT; TMDb, Ticketmaster, Stripe, Resend e Cloudflare", en: "REST, OpenAPI/Swagger, JWT; TMDb, Ticketmaster, Stripe, Resend and Cloudflare" } },
  { name: { pt: "Bancos de dados", en: "Databases" }, items: same("PostgreSQL, MySQL, MongoDB, Firebase, Prisma ORM") },
  { name: { pt: "Testes e qualidade", en: "Testing and quality" }, items: { pt: "Funcionais, integração, E2E e acessibilidade; Jest, Vitest, Playwright, Supertest, TDD, ESLint", en: "Functional, integration, E2E and accessibility; Jest, Vitest, Playwright, Supertest, TDD, ESLint" } },
  { name: { pt: "Linux e ferramentas", en: "Linux and tools" }, items: { pt: "Terminal, WSL, containers Debian/Alpine, Shell Script, Docker, Git/GitHub", en: "Terminal, WSL, Debian/Alpine containers, Shell Script, Docker, Git/GitHub" } },
  { name: { pt: "Implantação", en: "Deployment" }, items: same("Vercel, Railway, Render, Neon") },
  { name: { pt: "Infraestrutura", en: "Infrastructure" }, items: { pt: "Suporte a usuários, manutenção de computadores, instalação e configuração de softwares", en: "User support, computer maintenance, software installation and configuration" } },
];

export const featured: Project[] = [
  {
    id: "wvk",
    name: "WVK Mídias",
    summary: { pt: "Sistema interno de vendas, caixa e indicadores", en: "Internal sales, cash flow and metrics system" },
    context: { pt: "Empresa de mídia exterior, 2026", en: "Outdoor advertising company, 2026" },
    status: { pt: "Em produção", en: "In production" },
    stack: ["TypeScript", "React (Next.js)", "NestJS", "PostgreSQL", "Prisma", "Docker", "Vercel", "Railway", "Neon"],
    points: [
      { pt: "Desenvolvimento, implantação e manutenção do sistema usado pela empresa: inventário de outdoors, clientes, orçamentos, caixa e dashboard de indicadores.", en: "Development, deployment and maintenance of the system the company uses: billboard inventory, clients, quotes, cash flow and a metrics dashboard." },
      { pt: "API REST com três perfis de acesso e exportação de relatórios em .xlsx/.csv; importação das 89 placas reais a partir da planilha da empresa.", en: "REST API with three access roles and .xlsx/.csv report export; import of the 89 real billboards from the company's spreadsheet." },
      { pt: "Testes unitários e E2E rodando contra um PostgreSQL real, que encontraram defeitos que testes com banco simulado não pegariam.", en: "Unit and E2E tests running against a real PostgreSQL, which found defects that tests with a mocked database would miss." },
      { pt: "Correção de falhas de implantação: cookies entre domínios, versão do Node no Docker e dependências do Prisma em Alpine Linux.", en: "Fixed deployment failures: cross-domain cookies, the Node version in Docker and Prisma dependencies on Alpine Linux." },
    ],
    art: "billboard",
  },
  {
    id: "apsen",
    name: "Apsen Farmacêutica",
    summary: { pt: "Protótipo de Ronda 5S para o Controle de Qualidade", en: "5S inspection round prototype for Quality Control" },
    context: { pt: "Indústria farmacêutica, 2026", en: "Pharmaceutical company, 2026" },
    status: { pt: "Protótipo publicado", en: "Published prototype" },
    stack: ["TypeScript", "React (Next.js)", "Zustand", "ECharts", "Zod", "Vitest", "Vercel"],
    points: [
      { pt: "Checklist de inspeção 5S por área do laboratório e dashboard com KPIs, filtro cruzado e detecção de não conformidades recorrentes.", en: "5S inspection checklist per laboratory area and a dashboard with KPIs, cross-filtering and detection of recurring non-conformities." },
      { pt: "198 testes automatizados com 97% de cobertura; os testes de integração encontraram e ajudaram a corrigir 3 defeitos reais antes da apresentação.", en: "198 automated tests with 97% coverage; integration tests found and helped fix 3 real defects before the presentation." },
      { pt: "Roteiro de demonstração e de aceitação documentado passo a passo para a apresentação ao cliente.", en: "Step-by-step demo and acceptance script documented for the client presentation." },
    ],
    art: "checklist",
  },
  {
    id: "montenegro",
    name: "Montenegro Advogados",
    summary: { pt: "Site institucional com captação de contatos", en: "Company website with contact capture" },
    context: { pt: "Escritório jurídico, 2026", en: "Law firm, 2026" },
    status: { pt: "Publicado", en: "Published" },
    stack: ["TypeScript", "React (Next.js)", "PostgreSQL", "Prisma", "Zod", "Vitest", "Playwright", "Vercel", "Neon"],
    points: [
      { pt: "Site com formulário de contato e área administrativa, integrado a serviços externos de e-mail (Resend) e antispam (Cloudflare Turnstile).", en: "Website with a contact form and admin area, integrated with external email (Resend) and anti-spam (Cloudflare Turnstile) services." },
      { pt: "Testes ponta a ponta e de acessibilidade com Playwright; adequação à LGPD com exclusão automática de dados após 12 meses.", en: "End-to-end and accessibility tests with Playwright; compliance with LGPD, Brazil's data protection law, with automatic data deletion after 12 months." },
    ],
    art: "columns",
  },
  {
    id: "visionmax",
    name: "VisionMax",
    summary: { pt: "Plataforma de venda de ingressos de cinema", en: "Cinema ticket sales platform" },
    context: { pt: "Desafio Elite Dev da Verzel, 2026", en: "Verzel's Elite Dev challenge, 2026" },
    status: { pt: "Publicado", en: "Published" },
    stack: ["TypeScript", "React", "NestJS", "PostgreSQL", "Docker"],
    points: [
      { pt: "Integração com APIs externas (TMDb, Ticketmaster e Stripe) por meio de um proxy com cache no back-end.", en: "Integration with external APIs (TMDb, Ticketmaster and Stripe) through a caching proxy on the back end." },
      { pt: "Testes E2E de concorrência (Jest e Supertest) garantindo que nenhum assento seja vendido duas vezes.", en: "E2E concurrency tests (Jest and Supertest) ensuring no seat is ever sold twice." },
    ],
    links: [
      { label: { pt: "Abrir site", en: "Open site" }, href: "https://eventful-web-five.vercel.app/" },
      { label: REPO, href: "https://github.com/AntonioKs15/VisionMax" },
    ],
    art: "cinema",
  },
];

export const more: Project[] = [
  {
    id: "benchmark",
    name: "Benchmark C × Rust × Python",
    summary: { pt: "Estudo de desempenho", en: "Performance study" },
    context: same("Linux"),
    stack: ["Python", "C", "Rust", "Shell Script", "Docker (Debian)"],
    points: [{ pt: "Fibonacci recursivo, Crivo de Eratóstenes e multiplicação de matrizes nas três linguagens, com medição de tempo, memória e startup automatizada por script em Linux.", en: "Recursive Fibonacci, Sieve of Eratosthenes and matrix multiplication in all three languages, with time, memory and startup measurements automated by a Linux script." }],
    links: [{ label: REPO, href: "https://github.com/AntonioKs15/benchmark-c-rust-python" }],
  },
  {
    id: "processos",
    name: "Processos, threads e eventos",
    summary: { pt: "Servidores sob sobrecarga", en: "Servers under overload" },
    context: { pt: "Equipe de 4, 2026", en: "Team of 4, 2026" },
    stack: ["Python"],
    points: [{ pt: "Pesquisa e demonstração prática comparando servidores baseados em processos, threads e eventos sob carga.", en: "Research and hands-on demo comparing process-, thread- and event-based servers under load." }],
  },
  {
    id: "skillmatch",
    name: "SkillMatch AI",
    summary: { pt: "Gestão de candidaturas com análise de vagas por IA", en: "Job application tracker with AI job analysis" },
    context: { pt: "Projeto pessoal", en: "Personal project" },
    stack: ["TypeScript", "React (Next.js)", "MySQL", "Prisma", "Docker"],
    points: [{ pt: "API REST com CRUD validado e integração com API de IA para gerar score de compatibilidade entre vaga e perfil.", en: "REST API with validated CRUD and an AI API integration that scores how well a job matches a profile." }],
    links: [{ label: REPO, href: "https://github.com/AntonioKs15/skillmatch-ai" }],
  },
];

/** from/to em anos decimais (ago/2024 = 2024 + 7/12). */
export const timeline: { from: number; to: number; period: Text; title: Text; place: string; note?: Text }[] = [
  {
    from: 2024 + 7 / 12, to: 2026 + 1 / 12,
    period: { pt: "Ago 2024 a jan 2026", en: "Aug 2024 to Jan 2026" },
    title: { pt: "Técnico de TI", en: "IT Technician" },
    place: "Montenegro Advogados Associados",
    note: { pt: "Suporte a usuários, computadores e sistemas internos; instalação de softwares e resolução de falhas.", en: "Support for users, computers and internal systems; software installation and troubleshooting." },
  },
  {
    from: 2024, to: 2027,
    period: { pt: "Desde 2024", en: "Since 2024" },
    title: { pt: "Bacharelado em Engenharia de Software", en: "Bachelor's in Software Engineering" },
    place: "FUCAPI",
  },
  {
    from: 2024 + 2 / 12, to: 2024 + 7 / 12,
    period: { pt: "Mar a jul 2024", en: "Mar to Jul 2024" },
    title: { pt: "Intercâmbio", en: "Exchange program" },
    place: "Argentina",
    note: { pt: "Imersão cultural com foco em comunicação, adaptação e autonomia.", en: "Cultural immersion focused on communication, adaptability and autonomy." },
  },
  {
    from: 2020, to: 2021,
    period: same("2020"),
    title: { pt: "Informática básica e avançada", en: "Basic and advanced computing" },
    place: "CETAM",
  },
  {
    from: 2017, to: 2023,
    period: { pt: "2017 a 2022", en: "2017 to 2022" },
    title: { pt: "Curso de inglês", en: "English course" },
    place: "PBF",
  },
];
