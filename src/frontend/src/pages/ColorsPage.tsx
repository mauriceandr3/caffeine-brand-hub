import { Check, Copy } from "lucide-react";
import { useState } from "react";

interface ColorSwatch {
  name: string;
  hex: string;
  rgb: string;
  textDark?: boolean;
}

const BRAND_COLORS: ColorSwatch[] = [
  {
    name: "Caffeine Brand",
    hex: "#DDF730",
    rgb: "221, 247, 48",
    textDark: true,
  },
  { name: "Brand Light", hex: "#E5FA5C", rgb: "229, 250, 92", textDark: true },
  { name: "Brand Dark", hex: "#C4DB20", rgb: "196, 219, 32", textDark: true },
  { name: "Foreground", hex: "#ededed", rgb: "237, 237, 237", textDark: true },
  { name: "Background", hex: "#0a0a0a", rgb: "10, 10, 10" },
  { name: "Muted", hex: "#737373", rgb: "115, 115, 115" },
];

const GRADIENTS = [
  {
    name: "Brand Gradient",
    css: "linear-gradient(135deg, #DDF730 0%, #C4DB20 100%)",
    display: "linear-gradient(135deg, #DDF730, #C4DB20)",
  },
  {
    name: "Glow Gradient",
    css: "linear-gradient(135deg, #E5FA5C 0%, #DDF730 50%, #C4DB20 100%)",
    display: "linear-gradient(135deg, #E5FA5C, #DDF730, #C4DB20)",
  },
  {
    name: "Dark Gradient",
    css: "linear-gradient(135deg, #141414 0%, #0a0a0a 100%)",
    display: "linear-gradient(135deg, #141414, #0a0a0a)",
  },
];

const COLOR_COMBOS = [
  { fg: "#0a0a0a", bg: "#DDF730", label: "Dark on Brand" },
  { fg: "#DDF730", bg: "#0a0a0a", label: "Brand on Dark" },
  { fg: "#ededed", bg: "#141414", label: "Foreground on Surface" },
  { fg: "#0a0a0a", bg: "#E5FA5C", label: "Dark on Brand Light" },
];

function SwatchCard({ color }: { color: ColorSwatch }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(color.hex);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <div className="rounded-xl border border-border overflow-hidden">
      <div className="h-24" style={{ background: color.hex }} />
      <div className="bg-surface p-3.5">
        <p className="text-[13px] font-medium text-foreground">{color.name}</p>
        <div className="flex items-center justify-between mt-1">
          <span className="text-xs font-mono text-muted-foreground">
            {color.hex}
          </span>
          <button
            type="button"
            onClick={copy}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-primary" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
        <p className="text-[11px] text-muted-foreground mt-0.5">
          rgb({color.rgb})
        </p>
      </div>
    </div>
  );
}

export default function ColorsPage() {
  return (
    <div className="p-10 max-w-4xl">
      <div className="mb-10 animate-fade-in-up">
        <h1 className="font-display text-3xl font-bold text-foreground">
          Colors
        </h1>
        <p className="text-muted-foreground mt-2">
          The Caffeine color system — use these consistently across all
          touchpoints.
        </p>
      </div>

      <section className="mb-10 animate-fade-in-up animate-fade-in-up-1">
        <h2 className="font-display text-base font-semibold text-foreground mb-4">
          Brand Palette
        </h2>
        <div className="grid grid-cols-3 gap-4">
          {BRAND_COLORS.map((c) => (
            <SwatchCard key={c.hex} color={c} />
          ))}
        </div>
      </section>

      <section className="mb-10 animate-fade-in-up animate-fade-in-up-2">
        <h2 className="font-display text-base font-semibold text-foreground mb-4">
          Gradients
        </h2>
        <div className="grid grid-cols-3 gap-4">
          {GRADIENTS.map((g) => (
            <div
              key={g.name}
              className="rounded-xl border border-border overflow-hidden"
            >
              <div className="h-24" style={{ background: g.display }} />
              <div className="bg-surface p-3.5">
                <p className="text-[13px] font-medium text-foreground">
                  {g.name}
                </p>
                <p className="text-[10px] font-mono text-muted-foreground mt-1 truncate">
                  {g.css}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="animate-fade-in-up animate-fade-in-up-3">
        <h2 className="font-display text-base font-semibold text-foreground mb-4">
          Color Combinations
        </h2>
        <div className="grid grid-cols-2 gap-4">
          {COLOR_COMBOS.map((combo) => (
            <div
              key={combo.label}
              className="rounded-xl border border-border overflow-hidden h-20 flex items-center justify-center"
              style={{ background: combo.bg }}
            >
              <div className="text-center">
                <p
                  className="text-[15px] font-semibold"
                  style={{ color: combo.fg }}
                >
                  {combo.label}
                </p>
                <p
                  className="text-[11px] font-mono opacity-70"
                  style={{ color: combo.fg }}
                >
                  {combo.fg} on {combo.bg}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
