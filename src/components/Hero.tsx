"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { profile } from "@/data/profile";
import { Reveal } from "./Reveal";
import { Typewriter } from "./Typewriter";

export function Hero() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const id = setTimeout(() => setStep(1), 400);
    return () => clearTimeout(id);
  }, []);

  return (
    <section
      id="top"
      className="mx-auto flex min-h-[calc(100dvh-4rem)] max-w-5xl flex-col px-4 py-6 sm:h-[calc(100dvh-4rem)] sm:px-6 sm:py-10"
    >
      <Reveal className="flex min-h-0 flex-1">
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-border bg-surface">
          <div className="flex shrink-0 items-center gap-2 border-b border-border bg-surface-2 px-5 py-3">
            <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
            <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
            <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
            <p className="ml-2 font-mono text-sm text-muted">
              matheus@portfolio — zsh
            </p>
          </div>

          <div className="flex flex-1 flex-col overflow-y-visible p-5 sm:overflow-y-auto sm:p-10 lg:p-14">
            <div className="flow-root">
              <p className="mt-1 font-mono text-lg sm:text-xl">
                <span className="text-accent">$</span>{" "}
                <span className="text-foreground">
                  <Typewriter
                    text="whoami"
                    active={step === 1}
                    onDone={() => setStep(2)}
                  />
                </span>
              </p>

              <div className="float-none mx-auto mt-6 mb-5 h-56 w-56 shrink-0 overflow-hidden rounded-full border border-border sm:float-right sm:mx-0 sm:mt-0 sm:mb-6 sm:ml-10 sm:h-60 sm:w-60 sm:[shape-outside:circle(50%)] lg:h-72 lg:w-72">
                <Image
                  src={profile.photo}
                  alt={profile.name}
                  width={480}
                  height={480}
                  className="h-full w-full object-cover object-center"
                  priority
                />
              </div>

              {step >= 2 && (
                <div className="mt-8 sm:mt-10">
                  <p className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
                    <Typewriter
                      text={profile.name}
                      active={step === 2}
                      speed={35}
                      onDone={() => setStep(3)}
                    />
                  </p>
                  {step >= 3 && (
                    <p className="mt-3 text-xl text-muted sm:text-2xl">
                      <Typewriter
                        text={`${profile.role} · ${profile.location}`}
                        active={step === 3}
                        speed={20}
                        onDone={() => setStep(4)}
                      />
                    </p>
                  )}
                  {step >= 4 && (
                    <div className="mt-4 flex items-center gap-2.5 font-mono text-sm text-accent sm:text-base">
                      <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-accent" />
                      <Typewriter
                        text={profile.openToInternship}
                        active={step === 4}
                        speed={16}
                        onDone={() => setStep(5)}
                      />
                    </div>
                  )}
                </div>
              )}

              {step >= 5 && (
                <p className="mt-8 font-mono text-base sm:text-lg">
                  <span className="text-accent">$</span>{" "}
                  <span className="text-foreground">
                    <Typewriter
                      text="cat status.txt"
                      active={step === 5}
                      onDone={() => setStep(6)}
                    />
                  </span>
                </p>
              )}

              {step >= 6 && (
                <p className="mt-3 text-justify text-lg leading-relaxed text-muted sm:text-xl">
                  <Typewriter
                    text={profile.intro}
                    active={step === 6}
                    speed={12}
                    onDone={() => setStep(7)}
                  />
                </p>
              )}
            </div>
          </div>

          <div className="flex shrink-0 flex-col gap-3 border-t border-border px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-10">
            <a
              href="#projetos"
              className="inline-flex items-center gap-2 font-mono text-sm text-muted transition-colors hover:text-accent"
            >
              ver projetos
              <span aria-hidden>↓</span>
            </a>

            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <a
                href={profile.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 font-mono text-xs text-muted transition-colors hover:border-accent hover:text-accent sm:gap-2 sm:px-4 sm:py-2 sm:text-sm"
              >
                WhatsApp
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.29-1.39a9.9 9.9 0 0 0 4.75 1.21h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.8 14.16c-.24.68-1.4 1.3-1.93 1.35-.5.05-1.03.2-3.45-.72-2.9-1.1-4.77-4.02-4.92-4.21-.14-.19-1.18-1.57-1.18-3 0-1.42.75-2.12 1.02-2.41.27-.29.58-.36.78-.36.19 0 .39 0 .55.01.18.01.42-.07.66.5.24.58.83 2 .9 2.15.07.15.12.32.02.51-.1.19-.15.32-.3.49-.14.17-.31.38-.44.5-.15.15-.3.31-.13.6.17.29.75 1.23 1.6 1.99 1.1 1 2.03 1.31 2.32 1.46.29.15.46.13.63-.08.17-.2.72-.85.92-1.14.19-.29.38-.24.63-.14.26.1 1.66.79 1.94.93.29.15.48.22.55.34.07.13.07.72-.17 1.4Z" />
                </svg>
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 font-mono text-xs text-muted transition-colors hover:border-accent hover:text-accent sm:gap-2 sm:px-4 sm:py-2 sm:text-sm"
              >
                LinkedIn
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4">
                  <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5.001 2.5 2.5 0 0 1 0-5.001ZM3 9h4v12H3V9Zm7 0h3.83v1.64h.05c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.6c0-1.34-.03-3.06-1.87-3.06-1.87 0-2.16 1.46-2.16 2.96V21h-4V9Z" />
                </svg>
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 font-mono text-xs text-muted transition-colors hover:border-accent hover:text-accent sm:gap-2 sm:px-4 sm:py-2 sm:text-sm"
              >
                GitHub
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4">
                  <path d="M12 2C6.48 2 2 6.58 2 12.17c0 4.49 2.87 8.3 6.84 9.64.5.1.68-.22.68-.5 0-.24-.01-.89-.01-1.75-2.78.62-3.37-1.36-3.37-1.36-.46-1.19-1.11-1.51-1.11-1.51-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.72 0 0 .84-.28 2.75 1.05a9.29 9.29 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.46.1 2.72.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .28.18.61.69.5A10.02 10.02 0 0 0 22 12.17C22 6.58 17.52 2 12 2Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
