import Image from "next/image";
import { profile } from "@/data/profile";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section id="sobre" className="mx-auto max-w-5xl px-6 py-16 sm:py-24">
      <div className="grid grid-cols-1 gap-10 sm:grid-cols-[minmax(0,220px)_1fr] sm:gap-12">
        <Reveal>
          <div className="overflow-hidden rounded-2xl border border-border bg-surface">
            <Image
              src={profile.photo}
              alt={profile.name}
              width={440}
              height={440}
              className="aspect-square w-full object-cover object-center grayscale transition-all duration-500 hover:grayscale-0"
              priority
            />
          </div>
        </Reveal>

        <Reveal delay={100}>
          <p className="font-mono text-xs text-accent">~/sobre</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {profile.role}
          </h2>
          <p className="mt-2 text-sm text-muted">
            {profile.education} · {profile.location}
          </p>

          <p className="mt-6 text-balance text-base leading-relaxed text-muted">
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
        </Reveal>
      </div>
    </section>
  );
}
