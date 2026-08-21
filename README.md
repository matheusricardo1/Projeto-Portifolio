# Portfólio — Matheus Ricardo

Portfólio de desenvolvedor construído em Next.js (App Router), TypeScript e
Tailwind CSS. 100% estático — sem client components pesados, sem imagens
externas — pensado para carregar e ser lido rapidamente.

## Rodando localmente

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## O que editar

- `src/data/profile.ts` — nome, cargo, bio, skills, links de contato.
- `src/data/projects.ts` — os 4 projetos em destaque (título, descrição,
  stack, link de deploy e, opcionalmente, link do GitHub).
- `src/components/` — seções da página (Hero, Projects, About, Contact).

Cada projeto em `projects.ts` exige `deployUrl`. `githubUrl` é opcional —
remova a propriedade se o repositório não for público.

## Deploy na Vercel

1. Suba este repositório para o GitHub.
2. Em [vercel.com/new](https://vercel.com/new), importe o repositório.
3. Framework preset: **Next.js** (detectado automaticamente). Nenhuma
   variável de ambiente é necessária.
4. Deploy.

## Stack

Next.js · React · TypeScript · Tailwind CSS
