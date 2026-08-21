import Image from "next/image";
import { profile } from "@/data/profile";
import { Reveal } from "./Reveal";

export function Hero() {
  return (
    <section id="top" className="mx-auto max-w-5xl px-6 pb-14 pt-14 sm:pb-20 sm:pt-20">
      <Reveal>
        <div className="overflow-hidden rounded-xl border border-border bg-surface">
          <div className="flex items-center gap-2 border-b border-border bg-surface-2 px-4 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
            <p className="ml-2 font-mono text-xs text-muted">
              matheus@portfolio — zsh
            </p>
          </div>

          <div className="p-6 sm:p-10">
            <p className="font-mono text-sm">
              <span className="text-accent">$</span>{" "}
              <span className="text-foreground">whoami</span>
            </p>

            <div className="mt-5 flex items-center gap-5 sm:mt-6 sm:gap-6">
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-border sm:h-20 sm:w-20">
                <Image
                  src={profile.photo}
                  alt={profile.name}
                  width={160}
                  height={160}
                  className="h-full w-full object-cover object-center grayscale transition-all duration-500 hover:grayscale-0"
                  priority
                />
              </div>
              <div>
                <p className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                  {profile.name}
                </p>
                <p className="mt-1 text-sm text-muted sm:text-base">
                  {profile.role} · {profile.location}
                </p>
                <div className="mt-1.5 flex items-center gap-2 font-mono text-xs text-accent">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
                  {profile.openToInternship}
                </div>
              </div>
            </div>

            <p className="mt-8 font-mono text-sm">
              <span className="text-accent">$</span>{" "}
              <span className="text-foreground">cat status.txt</span>
            </p>
            <p className="mt-3 max-w-2xl text-balance text-base leading-relaxed text-muted sm:text-lg">
              {profile.intro}
            </p>

            <p className="mt-8 font-mono text-sm">
              <span className="text-accent">$</span>{" "}
              <span className="text-foreground">ls stack/</span>
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {profile.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded border border-border bg-surface-2 px-2.5 py-1 font-mono text-xs text-muted transition-colors hover:border-accent/50 hover:text-foreground"
                >
                  {skill}
                </li>
              ))}
            </ul>

            <p className="mt-8 font-mono text-sm text-muted">
              <span className="text-accent">$</span>{" "}
              <span className="cursor-blink inline-block h-4 w-2 translate-y-0.5 bg-muted align-middle" />
            </p>
          </div>
        </div>
      </Reveal>

      <Reveal delay={120}>
        <a
          href="#projetos"
          className="mt-8 inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-accent"
        >
          ver projetos
          <span aria-hidden>↓</span>
        </a>
      </Reveal>
    </section>
  );
}
