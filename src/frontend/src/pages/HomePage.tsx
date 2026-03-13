import { ArrowRight, FolderOpen, Image, Palette, Type } from "lucide-react";
import type { Page } from "../App";

interface HomePageProps {
  onNavigate: (page: Page) => void;
}

const QUICK_ACCESS = [
  {
    id: "logo" as Page,
    icon: Image,
    title: "Logo",
    desc: "3 variants · SVG, PNG, PDF",
  },
  {
    id: "colors" as Page,
    icon: Palette,
    title: "Colors",
    desc: "6 brand colors · 3 combinations",
  },
  {
    id: "typography" as Page,
    icon: Type,
    title: "Typography",
    desc: "2 typefaces · 7 type levels",
  },
  {
    id: "assets" as Page,
    icon: FolderOpen,
    title: "Assets",
    desc: "Brand-approved files",
  },
];

export default function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="p-10 max-w-4xl">
      {/* Hero */}
      <div className="mb-12 animate-fade-in-up">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-medium mb-5">
          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
          Brand Hub · v1.0
        </div>
        <h1 className="font-display text-4xl font-bold text-foreground leading-tight mb-4">
          Caffeine Brand Hub
        </h1>
        <p className="text-muted-foreground text-base leading-relaxed max-w-lg">
          Your single source of truth for brand assets, guidelines, and
          identity. Everything the team needs to build consistently — in one
          place.
        </p>
      </div>

      {/* Quick access */}
      <section className="mb-12">
        <h2 className="font-display text-lg font-semibold text-foreground mb-4">
          Quick Access
        </h2>
        <div className="grid grid-cols-2 gap-4">
          {QUICK_ACCESS.map((item, i) => {
            const Icon = item.icon;
            return (
              <button
                type="button"
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`animate-fade-in-up animate-fade-in-up-${i + 1} group relative flex items-start gap-4 p-5 rounded-xl border border-border bg-surface hover:border-primary/40 transition-all text-left`}
              >
                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-display font-semibold text-foreground text-[15px]">
                    {item.title}
                  </p>
                  <p className="text-muted-foreground text-[13px] mt-0.5">
                    {item.desc}
                  </p>
                </div>
                <ArrowRight className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
              </button>
            );
          })}
        </div>
      </section>

      {/* About */}
      <section className="animate-fade-in-up animate-fade-in-up-4">
        <h2 className="font-display text-lg font-semibold text-foreground mb-4">
          About this Hub
        </h2>
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: "Brand Colors", value: "6" },
            { label: "Logo Variants", value: "9" },
            { label: "Type Levels", value: "7" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-border bg-surface p-5 text-center"
            >
              <p className="font-display text-3xl font-bold text-primary mb-1">
                {stat.value}
              </p>
              <p className="text-muted-foreground text-[13px]">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-16 pt-8 border-t border-border text-center">
        <p className="text-muted-foreground text-xs">
          © {new Date().getFullYear()}. Built with ❤️ using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
