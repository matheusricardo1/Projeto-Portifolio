"use client";

import { useState } from "react";
import { projects, type Project } from "@/data/projects";
import { CommandReveal } from "./CommandReveal";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";
import { Reveal } from "./Reveal";

export function Projects() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  return (
    <section id="projetos" className="mx-auto max-w-5xl px-6 py-16 sm:py-24">
      <CommandReveal path="~/projetos">
        {(revealed) => (
          <>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Sistemas feitos com arquitetura sólida
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
              Sistemas desenvolvidos do zero com Arquitetura Hexagonal e DDD, com integração de pagamentos via Pix/Mercado Pago e código que sustento no dia a dia.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {projects.map((project, index) => (
                <Reveal key={project.slug} delay={index * 90} active={revealed}>
                  <ProjectCard project={project} onOpen={setActiveProject} />
                </Reveal>
              ))}
            </div>
          </>
        )}
      </CommandReveal>

      {activeProject && (
        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      )}
    </section>
  );
}
