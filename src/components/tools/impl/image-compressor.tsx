"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { FileDropZone, FilePreview, DownloadButton } from "./_shared";
import { processImage, bytes } from "@/lib/tools/image-utils";

interface CompressedItem {
  source: File;
  blob: Blob;
  name: string;
}

export default function ImageCompressor() {
  const [files, setFiles] = useState<File[]>([]);
  const [quality, setQuality] = useState(0.78);
  const [maxWidth, setMaxWidth] = useState<number | "">(1920);
  const [results, setResults] = useState<CompressedItem[]>([]);
  const [busy, setBusy] = useState(false);

  const compress = async () => {
    setBusy(true);
    try {
      const out: CompressedItem[] = [];
      for (const f of files) {
        const blob = await processImage(f, {
          quality,
          maxWidth: maxWidth || undefined,
          format: f.type === "image/png" ? "image/png" : "image/jpeg",
        });
        out.push({
          source: f,
          blob,
          name: f.name.replace(/\.[^.]+$/, "") + ".min" + (blob.type.includes("png") ? ".png" : ".jpg"),
        });
      }
      setResults(out);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      {files.length === 0 ? (
        <FileDropZone
          accept="image/jpeg,image/png,image/webp"
          multiple
          onFiles={setFiles}
          hint="JPG, PNG or WebP — multiple files supported"
        />
      ) : (
        <>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <Label className="text-xs">Quality: {Math.round(quality * 100)}%</Label>
              <input
                type="range"
                min={0.3}
                max={1}
                step={0.01}
                value={quality}
                onChange={(e) => setQuality(parseFloat(e.target.value))}
                className="mt-2 w-full"
              />
            </div>
            <div>
              <Label className="text-xs">Max width (px, blank = original)</Label>
              <input
                type="number"
                value={maxWidth}
                onChange={(e) =>
                  setMaxWidth(e.target.value === "" ? "" : parseInt(e.target.value, 10))
                }
                className="mt-2 h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
              />
            </div>
          </div>

          <div className="space-y-2">
            {files.map((f, i) => (
              <FilePreview
                key={i}
                file={f}
                onRemove={() => setFiles(files.filter((_, j) => j !== i))}
              />
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            <Button onClick={compress} variant="gradient" disabled={busy}>
              {busy ? "Compressing…" : `Compress ${files.length} ${files.length === 1 ? "image" : "images"}`}
            </Button>
            <Button variant="outline" onClick={() => setFiles([])}>
              Clear
            </Button>
          </div>
        </>
      )}

      {results.length > 0 && (
        <div className="space-y-3 rounded-xl border border-border/60 bg-muted/20 p-4">
          <h3 className="text-sm font-semibold">Results</h3>
          {results.map((r) => {
            const saved = r.source.size - r.blob.size;
            const pct = ((saved / r.source.size) * 100).toFixed(0);
            return (
              <div key={r.name} className="flex items-center gap-3 rounded-lg bg-background p-3">
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium">{r.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {bytes(r.source.size)} → <span className="font-medium text-emerald-600">{bytes(r.blob.size)}</span> ({pct}% smaller)
                  </div>
                </div>
                <DownloadButton data={r.blob} filename={r.name} variant="outline" label="Save" />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
