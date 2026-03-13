import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useQueryClient } from "@tanstack/react-query";
import { AlertCircle, CheckCircle, Loader2, Upload, X } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { toast } from "sonner";
import { Category, ExternalBlob } from "../backend";
import AuthGate from "../components/AuthGate";
import { useActor } from "../hooks/useActor";

const CATEGORY_LABELS: Record<Category, string> = {
  [Category.logo]: "Logo",
  [Category.colors]: "Colors",
  [Category.typography]: "Typography",
  [Category.templates]: "Templates",
  [Category.inspiration]: "Inspiration",
  [Category.general]: "General",
};

export default function UploadPage() {
  return (
    <AuthGate>
      <UploadForm />
    </AuthGate>
  );
}

function UploadForm() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  const [file, setFile] = useState<File | null>(null);
  const [name, setName] = useState("");
  const [category, setCategory] = useState<Category>(Category.general);
  const [isDragging, setIsDragging] = useState(false);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState<
    "idle" | "uploading" | "success" | "error"
  >("idle");
  const inputId = "dropzone-file-input";

  const handleFile = useCallback((f: File) => {
    setFile(f);
    setName(f.name.replace(/\.[^/.]+$/, ""));
    setStatus("idle");
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const dropped = e.dataTransfer.files[0];
      if (dropped) handleFile(dropped);
    },
    [handleFile],
  );

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };
  const handleDragLeave = () => setIsDragging(false);

  const removeFileRef = useRef<HTMLButtonElement>(null);

  const handleSubmit = async () => {
    if (!file || !name.trim() || !actor) return;
    setStatus("uploading");
    setProgress(0);
    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      const blob = ExternalBlob.fromBytes(bytes).withUploadProgress((pct) => {
        setProgress(pct);
      });
      await actor.uploadAsset(
        name.trim(),
        category,
        file.type || "application/octet-stream",
        blob,
      );
      setStatus("success");
      setProgress(100);
      queryClient.invalidateQueries({ queryKey: ["assets"] });
      toast.success("Asset uploaded successfully!");
    } catch (err) {
      console.error(err);
      setStatus("error");
      toast.error("Upload failed. Please try again.");
    }
  };

  const reset = () => {
    setFile(null);
    setName("");
    setCategory(Category.general);
    setStatus("idle");
    setProgress(0);
  };

  return (
    <div className="p-10 max-w-2xl">
      <div className="mb-10 animate-fade-in-up">
        <h1 className="font-display text-3xl font-bold text-foreground">
          Upload Asset
        </h1>
        <p className="text-muted-foreground mt-2">
          Add new brand files to the asset library.
        </p>
      </div>

      <div className="space-y-5 animate-fade-in-up animate-fade-in-up-1">
        {/* Drop zone - using label for semantic file input association */}
        <label
          htmlFor={inputId}
          data-ocid="upload.dropzone"
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          className={`border-2 border-dashed rounded-xl h-44 flex flex-col items-center justify-center cursor-pointer transition-colors ${
            isDragging
              ? "border-primary bg-primary/10"
              : "border-border hover:border-primary/40 bg-surface"
          }`}
        >
          <input
            id={inputId}
            type="file"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleFile(f);
            }}
          />
          {file ? (
            <div className="text-center">
              <p className="font-medium text-foreground text-sm">{file.name}</p>
              <p className="text-xs text-muted-foreground mt-1">
                {(file.size / 1024).toFixed(1)} KB
              </p>
              <button
                ref={removeFileRef}
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  setFile(null);
                }}
                className="mt-2 text-xs text-muted-foreground hover:text-destructive transition-colors flex items-center gap-1 mx-auto"
              >
                <X className="w-3 h-3" /> Remove
              </button>
            </div>
          ) : (
            <>
              <Upload className="w-8 h-8 text-muted-foreground/50 mb-2" />
              <p className="text-sm text-muted-foreground">
                Drag & drop a file here
              </p>
              <p className="text-xs text-muted-foreground/60 mt-1">
                or click to browse \u00b7 SVG, PNG, PDF, TTF
              </p>
            </>
          )}
        </label>

        {/* Name */}
        <div className="space-y-1.5">
          <Label htmlFor="asset-name" className="text-sm text-foreground">
            Asset Name
          </Label>
          <Input
            id="asset-name"
            data-ocid="upload.input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Caffeine Logomark Primary"
            className="bg-surface border-border"
          />
        </div>

        {/* Category */}
        <div className="space-y-1.5">
          <Label className="text-sm text-foreground">Category</Label>
          <Select
            value={category}
            onValueChange={(v) => setCategory(v as Category)}
          >
            <SelectTrigger
              data-ocid="upload.select"
              className="bg-surface border-border"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(CATEGORY_LABELS).map(([val, label]) => (
                <SelectItem key={val} value={val}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Progress */}
        {status === "uploading" && (
          <div data-ocid="upload.loading_state" className="space-y-1.5">
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Uploading...</span>
              <span>{progress}%</span>
            </div>
            <Progress value={progress} className="h-1.5" />
          </div>
        )}

        {status === "success" && (
          <div
            data-ocid="upload.success_state"
            className="flex items-center gap-2 text-sm text-primary bg-primary/10 rounded-lg px-4 py-3"
          >
            <CheckCircle className="w-4 h-4" />
            Asset uploaded successfully!
          </div>
        )}

        {status === "error" && (
          <div
            data-ocid="upload.error_state"
            className="flex items-center gap-2 text-sm text-destructive bg-destructive/10 rounded-lg px-4 py-3"
          >
            <AlertCircle className="w-4 h-4" />
            Upload failed. Please try again.
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-3 pt-2">
          <Button
            type="button"
            data-ocid="upload.submit.button"
            onClick={handleSubmit}
            disabled={!file || !name.trim() || status === "uploading" || !actor}
            className="bg-primary hover:bg-primary/90 text-white gap-2"
          >
            {status === "uploading" ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Uploading...
              </>
            ) : (
              <>
                <Upload className="w-4 h-4" /> Upload Asset
              </>
            )}
          </Button>
          {(status === "success" || file) && (
            <Button
              type="button"
              variant="outline"
              onClick={reset}
              className="border-border"
            >
              Reset
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
