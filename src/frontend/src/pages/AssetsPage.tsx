import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { Download, FileIcon, Upload as UploadIcon } from "lucide-react";
import { useState } from "react";
import type { Page } from "../App";
import { Category } from "../backend";
import { useGetAllAssets } from "../hooks/useQueries";

type TabCategory = "All" | Category;
const TABS: TabCategory[] = [
  "All",
  Category.logo,
  Category.colors,
  Category.typography,
  Category.templates,
  Category.inspiration,
  Category.general,
];
const TAB_LABELS: Record<TabCategory, string> = {
  All: "All",
  [Category.logo]: "Logo",
  [Category.colors]: "Colors",
  [Category.typography]: "Typography",
  [Category.templates]: "Templates",
  [Category.inspiration]: "Inspiration",
  [Category.general]: "General",
};

const SKELETON_KEYS = ["s1", "s2", "s3", "s4", "s5", "s6"];

interface AssetsPageProps {
  onNavigate: (page: Page) => void;
}

export default function AssetsPage({ onNavigate }: AssetsPageProps) {
  const [activeTab, setActiveTab] = useState<TabCategory>("All");
  const { data: assets, isLoading } = useGetAllAssets();

  const filtered = !assets
    ? []
    : activeTab === "All"
      ? assets
      : assets.filter((a) => a.category === activeTab);

  const formatDate = (ts: bigint) => {
    const ms = Number(ts / BigInt(1_000_000));
    return new Date(ms).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div className="p-10 max-w-4xl">
      <div className="mb-8 flex items-start justify-between animate-fade-in-up">
        <div>
          <h1 className="font-display text-3xl font-bold text-foreground">
            Assets
          </h1>
          <p className="text-muted-foreground mt-2">
            Brand-approved files stored on the Internet Computer.
          </p>
        </div>
        <Button
          type="button"
          onClick={() => onNavigate("upload")}
          className="bg-primary hover:bg-primary/90 text-white gap-2"
        >
          <UploadIcon className="w-4 h-4" />
          Upload
        </Button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 flex-wrap animate-fade-in-up animate-fade-in-up-1">
        {TABS.map((tab) => (
          <button
            type="button"
            key={tab}
            data-ocid="assets.category.tab"
            onClick={() => setActiveTab(tab)}
            className={cn(
              "px-3 py-1.5 rounded-full text-[12px] transition-colors",
              activeTab === tab
                ? "bg-primary text-white"
                : "bg-surface text-muted-foreground hover:text-foreground border border-border",
            )}
          >
            {TAB_LABELS[tab]}
          </button>
        ))}
      </div>

      {/* Grid */}
      {isLoading ? (
        <div
          data-ocid="assets.loading_state"
          className="grid grid-cols-3 gap-4"
        >
          {SKELETON_KEYS.map((k) => (
            <Skeleton key={k} className="h-40 rounded-xl" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div
          data-ocid="assets.empty_state"
          className="flex flex-col items-center justify-center py-20 text-center"
        >
          <FileIcon className="w-10 h-10 text-muted-foreground/40 mb-3" />
          <p className="text-muted-foreground font-medium">No assets yet</p>
          <p className="text-muted-foreground/60 text-sm mt-1">
            Upload brand files to see them here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-4 animate-fade-in-up animate-fade-in-up-2">
          {filtered.map((asset, i) => (
            <div
              key={asset.id}
              data-ocid={`asset.item.${i + 1}`}
              className="rounded-xl border border-border bg-surface overflow-hidden flex flex-col"
            >
              <div className="h-24 bg-surface-hover flex items-center justify-center border-b border-border">
                <FileIcon className="w-8 h-8 text-muted-foreground/40" />
              </div>
              <div className="p-3.5 flex flex-col flex-1">
                <p className="text-[13px] font-medium text-foreground truncate">
                  {asset.name}
                </p>
                <div className="flex items-center gap-2 mt-1.5 mb-3">
                  <Badge variant="secondary" className="text-[10px] px-1.5">
                    {TAB_LABELS[asset.category]}
                  </Badge>
                  <span className="text-[11px] text-muted-foreground">
                    {formatDate(asset.timestamp)}
                  </span>
                </div>
                <a
                  href={asset.blob.getDirectURL()}
                  download={asset.name}
                  className="mt-auto"
                >
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full text-[12px] gap-1.5 border-border hover:border-primary/50"
                  >
                    <Download className="w-3 h-3" />
                    Download
                  </Button>
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
