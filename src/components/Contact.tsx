import { profile } from "@/data/profile";
import { CommandReveal } from "./CommandReveal";

export function Contact() {
  return (
    <section id="contato" className="mx-auto max-w-5xl px-6 py-16 sm:py-24">
      <CommandReveal path="~/contato">
        <div className="rounded-2xl border border-border bg-surface p-8 sm:p-12">
          <h2 className="text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Bora conversar?
          </h2>
          <p className="mt-3 text-sm text-muted">
            {profile.openToInternship} · remoto ou híbrido em Manaus · respondo rápido.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={profile.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-[#04120f] transition-transform hover:scale-[1.04] active:scale-[0.98]"
            >
              WhatsApp
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="max-w-full break-all rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              {profile.email}
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              LinkedIn
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              GitHub
            </a>
          </div>
        </div>
      </CommandReveal>
    </section>
  );
}
