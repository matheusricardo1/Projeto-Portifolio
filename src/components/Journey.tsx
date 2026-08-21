import { profile } from "@/data/profile";
import { Reveal } from "./Reveal";

export function Journey() {
  return (
    <section id="trajetoria" className="mx-auto max-w-5xl px-6 py-16 sm:py-24">
      <Reveal>
        <p className="font-mono text-xs text-accent">~/trajetoria</p>
        <h2 className="mt-2 text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          De curiosidade a sócio de empresa de software
        </h2>
        <p className="mt-3 max-w-2xl text-balance text-sm leading-relaxed text-muted">
          {profile.aboutLong}
        </p>
      </Reveal>

      <ol className="mt-10 space-y-8 border-l border-border pl-6 sm:mt-14 sm:space-y-10 sm:pl-8">
        {profile.journey.map((step, index) => (
          <Reveal key={step.period} delay={index * 80}>
            <li className="relative">
              <span className="absolute -left-[calc(1.5rem+5px)] top-1.5 h-2.5 w-2.5 rounded-full bg-accent sm:-left-[calc(2rem+5px)]" />
              <p className="font-mono text-xs text-accent">{step.period}</p>
              <h3 className="mt-1 text-lg font-semibold tracking-tight text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 max-w-2xl text-balance text-sm leading-relaxed text-muted">
                {step.description}
              </p>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
