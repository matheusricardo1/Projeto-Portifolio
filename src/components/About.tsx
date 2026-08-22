import { profile } from "@/data/profile";
import { CommandReveal } from "./CommandReveal";

export function About() {
  return (
    <section id="sobre" className="mx-auto max-w-5xl px-6 py-16 sm:py-24">
      <CommandReveal path="~/sobre">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {profile.role}
          </h2>
          <p className="mt-2 text-sm text-muted">
            {profile.education} · {profile.location}
          </p>

          <p className="mt-6 max-w-2xl text-balance text-base leading-relaxed text-muted">
            {profile.about}
          </p>

          <ul className="mt-6 flex flex-wrap gap-2">
            {profile.skills.map((skill) => (
              <li
                key={skill}
                className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-foreground transition-colors hover:border-accent/50"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </CommandReveal>
    </section>
  );
}
