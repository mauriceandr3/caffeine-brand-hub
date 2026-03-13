import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import AuthGate from "../components/AuthGate";

const TEMPLATES = [
  {
    name: "Pitch Deck",
    desc: "20-slide investor deck with Caffeine brand styling. Covers product, market, and traction.",
    format: "Google Slides",
  },
  {
    name: "Social Media Kit",
    desc: "Templates for LinkedIn, Twitter/X, and Instagram. Includes post, story, and banner formats.",
    format: "Figma",
  },
  {
    name: "Email Signature",
    desc: "Branded email signature with logo, name, title, and contact info fields.",
    format: "HTML",
  },
  {
    name: "Press Release",
    desc: "Official press release template with Caffeine boilerplate and media contact fields.",
    format: "Google Docs",
  },
  {
    name: "Brand Brief",
    desc: "One-page brand brief summarizing Caffeine's mission, values, audience, and visual identity.",
    format: "PDF",
  },
  {
    name: "Case Study",
    desc: "Structured case study template to showcase customer outcomes and product impact.",
    format: "Google Docs",
  },
];

export default function TemplatesPage() {
  return (
    <AuthGate>
      <div className="p-10 max-w-4xl">
        <div className="mb-10 animate-fade-in-up">
          <h1 className="font-display text-3xl font-bold text-foreground">
            Templates
          </h1>
          <p className="text-muted-foreground mt-2">
            Ready-to-use brand templates for common use cases.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {TEMPLATES.map((t, i) => (
            <div
              key={t.name}
              className={`animate-fade-in-up animate-fade-in-up-${Math.min(i + 1, 4)} rounded-xl border border-border overflow-hidden flex flex-col bg-surface`}
            >
              <div className="h-36 bg-surface-hover flex items-center justify-center border-b border-border">
                <p className="text-xs text-muted-foreground">Preview</p>
              </div>
              <div className="p-4 flex flex-col flex-1">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <p className="font-display font-semibold text-foreground text-[14px]">
                      {t.name}
                    </p>
                    <p className="text-[11px] text-primary mt-0.5">
                      {t.format}
                    </p>
                  </div>
                </div>
                <p className="text-muted-foreground text-[12px] leading-relaxed mb-4 flex-1">
                  {t.desc}
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full text-[12px] border-border hover:border-primary/50 hover:text-primary gap-1.5"
                >
                  <ExternalLink className="w-3 h-3" />
                  Open Template
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AuthGate>
  );
}
