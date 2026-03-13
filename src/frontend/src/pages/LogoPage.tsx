import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

interface LogoCardProps {
  name: string;
  dark?: boolean;
}

function LogoCard({ name, dark }: LogoCardProps) {
  return (
    <div className="rounded-xl border border-border overflow-hidden flex flex-col">
      <div
        className={`h-32 flex items-center justify-center text-xs ${
          dark ? "bg-background" : "bg-[oklch(0.96_0_0)]"
        }`}
      >
        <span
          className={`text-[11px] ${dark ? "text-muted-foreground" : "text-[oklch(0.40_0_0)]"}`}
        >
          Preview
        </span>
      </div>
      <div className="bg-surface p-4 flex items-center justify-between flex-1">
        <div>
          <p className="text-[13px] font-medium text-foreground">{name}</p>
          <div className="flex gap-1.5 mt-1.5">
            {["SVG", "PNG", "PDF"].map((fmt) => (
              <Badge
                key={fmt}
                variant="secondary"
                className="text-[10px] px-1.5 py-0"
              >
                {fmt}
              </Badge>
            ))}
          </div>
        </div>
        <Button
          size="icon"
          variant="ghost"
          className="w-8 h-8 text-muted-foreground hover:text-foreground"
        >
          <Download className="w-3.5 h-3.5" />
        </Button>
      </div>
    </div>
  );
}

export default function LogoPage() {
  return (
    <div className="p-10 max-w-4xl">
      <div className="mb-10 animate-fade-in-up">
        <h1 className="font-display text-3xl font-bold text-foreground">
          Logo
        </h1>
        <p className="text-muted-foreground mt-2">
          Official logo files for all use cases. Always use vector (SVG) where
          possible.
        </p>
      </div>

      <section className="mb-10 animate-fade-in-up animate-fade-in-up-1">
        <h2 className="font-display text-base font-semibold text-foreground mb-4">
          Lockup
        </h2>
        <div className="grid grid-cols-3 gap-4">
          <LogoCard name="Logo on Dark" dark />
          <LogoCard name="Logo on Light" />
          <LogoCard name="Logo on Color" dark />
        </div>
      </section>

      <section className="mb-10 animate-fade-in-up animate-fade-in-up-2">
        <h2 className="font-display text-base font-semibold text-foreground mb-4">
          Logomark
        </h2>
        <div className="grid grid-cols-3 gap-4">
          <LogoCard name="Primary" dark />
          <LogoCard name="Monochrome Dark" dark />
          <LogoCard name="Monochrome Light" />
        </div>
      </section>

      <section className="mb-10 animate-fade-in-up animate-fade-in-up-3">
        <h2 className="font-display text-base font-semibold text-foreground mb-4">
          Wordmark
        </h2>
        <div className="grid grid-cols-3 gap-4">
          <LogoCard name="Full Color" dark />
          <LogoCard name="White" dark />
          <LogoCard name="Black" />
        </div>
      </section>

      <section className="animate-fade-in-up animate-fade-in-up-4 p-5 rounded-xl border border-border bg-surface">
        <h3 className="font-display text-sm font-semibold text-foreground mb-3">
          Clear Space Rule
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed">
          Always maintain a minimum clear space equal to the height of the
          letter "C" in "Caffeine" around all logo variants. Never place text,
          graphics, or other logos within this protected zone.
        </p>
      </section>
    </div>
  );
}
