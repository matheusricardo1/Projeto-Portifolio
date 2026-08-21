export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  stack: string[];
  deployUrl?: string;
  githubUrl?: string;
  featured: boolean;
  year: string;
};

export const projects: Project[] = [
  {
    slug: "voleizinho",
    title: "Voleizinho",
    tagline: "SaaS · arenas esportivas",
    description:
      "Plataforma para donos de arena (vôlei, beach tennis, futevôlei, futsal) montarem partidas públicas, cobrarem via Pix/cartão automaticamente e gerenciarem PDV, turmas e financeiro num só lugar.",
    stack: ["NestJS", "Prisma", "PostgreSQL", "Next.js", "Mercado Pago", "Docker"],
    deployUrl: "https://voleizinho.riosdonorte.com.br",
    featured: true,
    year: "2026",
  },
  {
    slug: "rios-menu",
    title: "Rios Menu",
    tagline: "PDV · restaurante",
    description:
      "Sistema de pedidos e PDV completo: cliente monta o pedido sem login, paga Pix real via Mercado Pago, acompanha o status por WhatsApp — cozinha, salão e caixa em tempo quase real.",
    stack: ["NestJS", "Prisma", "Next.js", "Mercado Pago", "DDD"],
    deployUrl: "https://riosmenu.riosdonorte.com.br",
    featured: true,
    year: "2026",
  },
  {
    slug: "meu-campus",
    title: "Meu Campus",
    tagline: "camada de UX · UFAM",
    description:
      "Camada de experiência para o eCampus da UFAM: app React Native + assistente de IA acadêmica em tempo real via MCP, com scraping assíncrono em workers e notificação por WebSocket.",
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
      "Gestão de pedidos de uniformes personalizados: o dono monta a ficha técnica, gera um link, o cliente escolhe nome/número/tamanho e paga — produção organizada automaticamente por grade de tamanhos.",
    stack: ["NestJS", "Prisma", "PostgreSQL", "Next.js", "Mercado Pago"],
    deployUrl: "https://riosprint.com.br",
    featured: true,
    year: "2026",
  },
];
