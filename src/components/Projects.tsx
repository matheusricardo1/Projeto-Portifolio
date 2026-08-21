import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { Reveal } from "./Reveal";
import { StatCounter } from "./StatCounter";

export function Projects() {
  return (
    <section id="projetos" className="mx-auto max-w-5xl px-6 py-16 sm:py-24">
      <Reveal>
        <p className="font-mono text-xs text-accent">~/projetos</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Sistemas em produção, não protótipos
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          4 produtos reais, com pagamento de verdade rodando (Pix/Mercado Pago), arquitetura em camadas e código que eu sustento no dia a dia — não projetos de curso.
        </p>
      </Reveal>

      <Reveal delay={60}>
        <div className="mt-8 flex flex-wrap gap-10 border-y border-border py-8">
          {profile.stats.map((stat) => (
            <StatCounter key={stat.label} {...stat} />
          ))}
        </div>
      </Reveal>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {projects.map((project, index) => (
          <Reveal key={project.slug} delay={index * 90}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
