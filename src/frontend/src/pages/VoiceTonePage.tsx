import AuthGate from "../components/AuthGate";

const PRINCIPLES = [
  {
    title: "Bold & Direct",
    desc: "We communicate with confidence and clarity. No fluff, no filler — just value.",
    dos: [
      "Lead with the benefit",
      "Use short, punchy sentences",
      "Say what you mean",
    ],
    donts: [
      "Bury the lede in preamble",
      "Use passive voice unnecessarily",
      "Hedge every claim",
    ],
    color: "border-l-primary",
  },
  {
    title: "Approachable",
    desc: "Technical power shouldn't feel intimidating. We're experts who make complexity feel accessible.",
    dos: [
      "Use plain language",
      "Define technical terms when needed",
      "Invite questions",
    ],
    donts: [
      "Show off jargon",
      "Assume prior knowledge",
      "Talk down to the reader",
    ],
    color: "border-l-violet-400",
  },
  {
    title: "Technical but Human",
    desc: "We build for developers but we remember developers are people. Balance precision with warmth.",
    dos: [
      "Acknowledge real pain points",
      "Use concrete examples",
      "Celebrate small wins",
    ],
    donts: [
      "Be robotic or clinical",
      "Strip out all personality",
      "Ignore the emotional journey",
    ],
    color: "border-l-indigo-400",
  },
  {
    title: "Inspiring",
    desc: "Every interaction is a chance to energize the reader and remind them of what's possible.",
    dos: [
      "Paint a picture of what's achievable",
      "Reference real impact",
      "Use forward momentum language",
    ],
    donts: [
      "Over-promise or exaggerate",
      "Use tired startup clichés",
      "Be vague about outcomes",
    ],
    color: "border-l-fuchsia-400",
  },
];

const WRITING_SAMPLES = [
  {
    context: "Product headline",
    text: "Build AI apps on the Internet Computer. No servers. No limits.",
  },
  {
    context: "Feature description",
    text: "Caffeine handles authentication, storage, and smart contract deployment so your team can focus on what matters: shipping great products.",
  },
  {
    context: "Error message",
    text: "Something went wrong with your upload. Check the file format and try again — we support SVG, PNG, and PDF.",
  },
  {
    context: "Onboarding copy",
    text: "Welcome to Caffeine. You're one deploy away from your first on-chain app.",
  },
];

export default function VoiceTonePage() {
  return (
    <AuthGate>
      <div className="p-10 max-w-4xl">
        <div className="mb-10 animate-fade-in-up">
          <h1 className="font-display text-3xl font-bold text-foreground">
            Voice & Tone
          </h1>
          <p className="text-muted-foreground mt-2">
            How we sound — across every surface, channel, and context.
          </p>
        </div>

        <section className="mb-10 animate-fade-in-up animate-fade-in-up-1">
          <h2 className="font-display text-base font-semibold text-foreground mb-4">
            Brand Principles
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {PRINCIPLES.map((p) => (
              <div
                key={p.title}
                className={`rounded-xl border border-border border-l-4 ${p.color} bg-surface p-5`}
              >
                <h3 className="font-display font-bold text-foreground mb-1.5">
                  {p.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {p.desc}
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-[11px] font-semibold text-primary uppercase tracking-wider mb-2">
                      Do
                    </p>
                    <ul className="space-y-1">
                      {p.dos.map((d) => (
                        <li
                          key={d}
                          className="text-[12px] text-foreground flex gap-1.5"
                        >
                          <span className="text-primary">+</span>
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-destructive uppercase tracking-wider mb-2">
                      Don't
                    </p>
                    <ul className="space-y-1">
                      {p.donts.map((d) => (
                        <li
                          key={d}
                          className="text-[12px] text-foreground flex gap-1.5"
                        >
                          <span className="text-destructive">−</span>
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="animate-fade-in-up animate-fade-in-up-2">
          <h2 className="font-display text-base font-semibold text-foreground mb-4">
            Writing Samples
          </h2>
          <div className="space-y-3">
            {WRITING_SAMPLES.map((s) => (
              <div
                key={s.context}
                className="rounded-xl border border-border bg-surface px-5 py-4"
              >
                <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-widest mb-2">
                  {s.context}
                </p>
                <p className="text-foreground text-sm leading-relaxed">
                  {s.text}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </AuthGate>
  );
}
