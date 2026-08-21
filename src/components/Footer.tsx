import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="mx-auto max-w-5xl px-6 py-8">
      <div className="flex flex-col items-center justify-between gap-2 border-t border-border pt-6 text-xs text-muted sm:flex-row">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span className="font-mono">Feito com Next.js, hospedado na Vercel</span>
      </div>
    </footer>
  );
}
