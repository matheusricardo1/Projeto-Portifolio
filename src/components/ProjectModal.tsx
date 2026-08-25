"use client";

import { useEffect } from "react";
import type { Project } from "@/data/projects";

export function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="flex max-h-[85vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-border bg-surface shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex shrink-0 items-center gap-2 border-b border-border bg-surface-2 px-5 py-3">
          <button
            aria-label="Fechar"
            onClick={onClose}
            className="h-3 w-3 rounded-full bg-[#ff5f56] transition-opacity hover:opacity-70"
          />
          <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
          <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
          <p className="ml-2 font-mono text-sm text-muted">
            ~/{project.slug} — cat detalhes.json
          </p>
        </div>

        <div className="grid flex-1 grid-cols-1 overflow-y-auto md:grid-cols-2">
          <div className="flex flex-col gap-5 p-6 sm:p-8">
            <div>
              <p className="font-mono text-xs text-accent">{project.tagline}</p>
              <h3 className="mt-1.5 text-2xl font-bold tracking-tight text-foreground">
                {project.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-muted">{project.year}</p>
            </div>

            <p className="text-sm leading-relaxed text-muted">
              {project.description}
            </p>

            <div>
              <p className="font-mono text-xs text-muted">$ cat stack.txt</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded border border-border bg-surface-2 px-2.5 py-1 font-mono text-xs text-muted"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-auto flex items-center gap-4 pt-2">
              {project.deployUrl && (
                <a
                  href={project.deployUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-[#04120f] transition-transform hover:scale-[1.03]"
                >
                  Ver produto
                  <span aria-hidden>↗</span>
                </a>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
                >
                  Ver demo
                  <span aria-hidden>↗</span>
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
                >
                  Código
                  <span aria-hidden>↗</span>
                </a>
              )}
            </div>
          </div>

          <div className="flex flex-col items-center gap-3 border-t border-border bg-surface-2/40 p-6 sm:p-8 md:border-l md:border-t-0">
            {project.media && project.media.length > 0 ? (
              project.media.map((item, index) =>
                item.type === "video" ? (
                  <video
                    key={item.src}
                    src={item.src}
                    controls
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="aspect-[9/16] max-h-[55vh] w-auto max-w-full shrink-0 rounded-lg border border-border object-cover"
                  />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={item.src}
                    src={item.src}
                    alt={`${project.title} — mídia ${index + 1}`}
                    className="max-h-[55vh] w-auto max-w-full shrink-0 rounded-lg border border-border object-contain"
                  />
                )
              )
            ) : (
              <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed border-border p-8 text-center font-mono text-xs text-muted">
                sem mídia por enquanto
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
