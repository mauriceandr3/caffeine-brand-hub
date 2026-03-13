import { cn } from "@/lib/utils";
import { useState } from "react";
import AuthGate from "../components/AuthGate";

type InspirationCategory =
  | "All"
  | "Product"
  | "Marketing"
  | "Social"
  | "Events";

const CATEGORIES: InspirationCategory[] = [
  "All",
  "Product",
  "Marketing",
  "Social",
  "Events",
];

const ITEMS = [
  {
    id: 1,
    title: "Product Launch Hero",
    cat: "Product",
    size: "col-span-2 row-span-2",
  },
  { id: 2, title: "App Screenshot", cat: "Product", size: "" },
  { id: 3, title: "Feature Highlight", cat: "Product", size: "" },
  { id: 4, title: "Campaign Banner", cat: "Marketing", size: "col-span-2" },
  { id: 5, title: "Twitter Card", cat: "Social", size: "" },
  { id: 6, title: "LinkedIn Post", cat: "Social", size: "" },
  { id: 7, title: "Instagram Story", cat: "Social", size: "row-span-2" },
  { id: 8, title: "Conference Booth", cat: "Events", size: "col-span-2" },
  { id: 9, title: "Swag Design", cat: "Events", size: "" },
  { id: 10, title: "Email Header", cat: "Marketing", size: "" },
  { id: 11, title: "Blog Cover", cat: "Marketing", size: "" },
  { id: 12, title: "Onboarding Screen", cat: "Product", size: "" },
];

export default function InspirationPage() {
  const [activeCategory, setActiveCategory] =
    useState<InspirationCategory>("All");
  const filtered =
    activeCategory === "All"
      ? ITEMS
      : ITEMS.filter((i) => i.cat === activeCategory);

  return (
    <AuthGate>
      <div className="p-10 max-w-5xl">
        <div className="mb-8 animate-fade-in-up">
          <h1 className="font-display text-3xl font-bold text-foreground">
            Inspiration
          </h1>
          <p className="text-muted-foreground mt-2">
            Visual references and creative direction for all brand applications.
          </p>
        </div>

        {/* Category tabs */}
        <div className="flex gap-2 mb-8 animate-fade-in-up animate-fade-in-up-1">
          {CATEGORIES.map((cat) => (
            <button
              type="button"
              key={cat}
              data-ocid="assets.category.tab"
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-3.5 py-1.5 rounded-full text-[13px] transition-colors",
                activeCategory === cat
                  ? "bg-primary text-white"
                  : "bg-surface text-muted-foreground hover:text-foreground border border-border",
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-4 auto-rows-[120px] gap-3 animate-fade-in-up animate-fade-in-up-2">
          {filtered.map((item) => (
            <div
              key={item.id}
              className={cn(
                "rounded-xl border border-border bg-surface overflow-hidden flex flex-col items-end justify-end p-3 relative group cursor-pointer hover:border-primary/40 transition-colors",
                item.size,
              )}
            >
              <div className="relative z-10">
                <span className="text-[10px] bg-background/80 text-muted-foreground px-2 py-0.5 rounded-full">
                  {item.cat}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AuthGate>
  );
}
