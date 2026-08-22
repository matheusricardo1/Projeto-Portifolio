import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="mx-auto max-w-5xl px-6 py-8">
      <div className="flex items-center justify-center border-t border-border pt-6 text-xs text-muted">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
      </div>
    </footer>
  );
}
