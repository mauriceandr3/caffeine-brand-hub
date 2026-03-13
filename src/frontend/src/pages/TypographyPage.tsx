const TYPE_SCALE = [
  {
    label: "Display",
    size: "text-5xl",
    px: "48px",
    weight: "font-bold",
    sample: "Caffeine Brand Hub",
  },
  {
    label: "H1",
    size: "text-4xl",
    px: "36px",
    weight: "font-bold",
    sample: "Caffeine Brand Hub",
  },
  {
    label: "H2",
    size: "text-3xl",
    px: "28px",
    weight: "font-semibold",
    sample: "Brand Guidelines",
  },
  {
    label: "H3",
    size: "text-2xl",
    px: "22px",
    weight: "font-semibold",
    sample: "Typography System",
  },
  {
    label: "Body",
    size: "text-base",
    px: "16px",
    weight: "font-normal",
    sample: "The quick brown fox jumps over the lazy dog.",
  },
  {
    label: "Small",
    size: "text-sm",
    px: "14px",
    weight: "font-normal",
    sample: "Brand assets are available for authorized team members.",
  },
  {
    label: "Caption",
    size: "text-xs",
    px: "12px",
    weight: "font-normal",
    sample: "Last updated March 2026 · Caffeine Brand Team",
  },
];

const WEIGHTS = [
  { label: "Thin", weight: "font-thin", num: "100" },
  { label: "Light", weight: "font-light", num: "300" },
  { label: "Regular", weight: "font-normal", num: "400" },
  { label: "Medium", weight: "font-medium", num: "500" },
  { label: "Semibold", weight: "font-semibold", num: "600" },
  { label: "Bold", weight: "font-bold", num: "700" },
  { label: "Extrabold", weight: "font-extrabold", num: "800" },
];

export default function TypographyPage() {
  return (
    <div className="p-10 max-w-4xl">
      <div className="mb-10 animate-fade-in-up">
        <h1 className="font-display text-3xl font-bold text-foreground">
          Typography
        </h1>
        <p className="text-muted-foreground mt-2">
          Type system built on two complementary typefaces.
        </p>
      </div>

      {/* Font families */}
      <section className="mb-10 animate-fade-in-up animate-fade-in-up-1">
        <h2 className="font-display text-base font-semibold text-foreground mb-4">
          Typefaces
        </h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-xl border border-border bg-surface p-6">
            <p className="text-[11px] text-muted-foreground uppercase tracking-widest mb-3">
              Display / Headings
            </p>
            <p className="font-display text-3xl font-bold text-foreground leading-tight">
              Bricolage Grotesque
            </p>
            <p className="text-muted-foreground text-sm mt-2">
              Used for all headings, hero text, and display contexts.
            </p>
            <div className="mt-4 flex gap-2 flex-wrap">
              {["200", "400", "600", "700", "800"].map((w) => (
                <span
                  key={w}
                  className="text-[11px] bg-primary/10 text-primary px-2 py-0.5 rounded-full"
                >
                  {w}
                </span>
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-border bg-surface p-6">
            <p className="text-[11px] text-muted-foreground uppercase tracking-widest mb-3">
              Body / UI
            </p>
            <p className="font-sans text-3xl font-bold text-foreground leading-tight">
              Plus Jakarta Sans
            </p>
            <p className="text-muted-foreground text-sm mt-2">
              Used for body copy, UI labels, and navigation text.
            </p>
            <div className="mt-4 flex gap-2 flex-wrap">
              {["300", "400", "500", "600", "700"].map((w) => (
                <span
                  key={w}
                  className="text-[11px] bg-primary/10 text-primary px-2 py-0.5 rounded-full"
                >
                  {w}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Type scale */}
      <section className="mb-10 animate-fade-in-up animate-fade-in-up-2">
        <h2 className="font-display text-base font-semibold text-foreground mb-4">
          Type Scale
        </h2>
        <div className="rounded-xl border border-border bg-surface divide-y divide-border">
          {TYPE_SCALE.map((item) => (
            <div
              key={item.label}
              className="flex items-baseline gap-4 px-5 py-4"
            >
              <div className="w-16 shrink-0">
                <p className="text-[11px] text-muted-foreground font-mono">
                  {item.label}
                </p>
                <p className="text-[10px] text-muted-foreground/60">
                  {item.px}
                </p>
              </div>
              <p
                className={`font-display ${item.size} ${item.weight} text-foreground leading-tight flex-1 truncate`}
              >
                {item.sample}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Weights */}
      <section className="animate-fade-in-up animate-fade-in-up-3">
        <h2 className="font-display text-base font-semibold text-foreground mb-4">
          Font Weights
        </h2>
        <div className="rounded-xl border border-border bg-surface divide-y divide-border">
          {WEIGHTS.map((w) => (
            <div key={w.label} className="flex items-center gap-4 px-5 py-3">
              <div className="w-24 shrink-0">
                <p className="text-[11px] text-muted-foreground">
                  {w.label} · {w.num}
                </p>
              </div>
              <p className={`font-sans text-lg ${w.weight} text-foreground`}>
                Caffeine Brand Hub
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
