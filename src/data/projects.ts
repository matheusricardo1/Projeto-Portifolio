export type ProjectMedia = {
  type: "image" | "video";
  src: string;
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  stack: string[];
  deployUrl?: string;
  demoUrl?: string;
  githubUrl?: string;
  featured: boolean;
  year: string;
  media?: ProjectMedia[];
};

export const projects: Project[] = [
  {
    slug: "voleizinho",
    title: "Voleizinho",
    tagline: "SaaS · arenas esportivas",
    description:
      "Plataforma para donos de arena (vôlei, beach tennis, futevôlei, futsal) montarem partidas públicas, cobrarem via Pix/cartão automaticamente e gerenciarem PDV, turmas e financeiro num só lugar. Backend estruturado com Arquitetura Hexagonal e DDD, isolando regras de negócio de frameworks e integrações externas.",
    stack: ["NestJS", "Prisma", "PostgreSQL", "Next.js", "Mercado Pago", "Docker", "Arquitetura Hexagonal", "DDD"],
    deployUrl: "https://voleizinho.riosdonorte.com.br",
    featured: true,
    year: "2026",
    media: [{ type: "video", src: "/voleizinho_reel.mp4" }],
  },
  {
    slug: "rios-menu",
    title: "Rios Menu",
    tagline: "PDV · restaurante",
    description:
      "Sistema de pedidos e PDV completo: cliente monta o pedido sem login, paga Pix via Mercado Pago, acompanha o status por WhatsApp — cozinha, salão e caixa sincronizados em tempo quase real. Modelagem de domínio com DDD e comunicação assíncrona entre módulos.",
    stack: ["NestJS", "Prisma", "Next.js", "Mercado Pago", "DDD", "Arquitetura Hexagonal"],
    deployUrl: "https://riosmenu.riosdonorte.com.br",
    demoUrl: "https://demo-riosmenu.riosdonorte.com.br/",
    featured: true,
    year: "2026",
    media: [{ type: "image", src: "/riosmenu.png" }],
  },
  {
    slug: "meu-campus",
    title: "Meu Campus",
    tagline: "camada de UX · UFAM",
    description:
      "Camada de experiência para o eCampus da UFAM: app React Native + assistente de IA acadêmica em tempo real via MCP, com scraping assíncrono processado por workers dedicados e notificação por WebSocket. Filas com Redis/BullMQ para desacoplar coleta de dados da resposta ao usuário.",
    stack: ["React Native", "NestJS", "Redis/BullMQ", "MCP", "WebSocket"],
    githubUrl: "https://github.com/matheusricardo1/Projeto-MeuCampus",
    featured: true,
    year: "2025",
  },
  {
    slug: "rios-print",
    title: "Rios Print",
    tagline: "SaaS · uniformes sob medida",
    description:
      "Gestão de pedidos de uniformes personalizados: o dono monta a ficha técnica, gera um link, o cliente escolhe nome/número/tamanho e paga — produção organizada automaticamente por grade de tamanhos. Camada de domínio separada da infraestrutura seguindo princípios de Arquitetura Hexagonal.",
    stack: ["NestJS", "Prisma", "PostgreSQL", "Next.js", "Mercado Pago", "Arquitetura Hexagonal"],
    deployUrl: "https://riosprint.com.br",
    featured: true,
    year: "2026",
    media: [{ type: "image", src: "/riosprint.png" }],
  },
];
