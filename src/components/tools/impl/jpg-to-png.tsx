"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { FileDropZone, FilePreview, DownloadButton } from "./_shared";
import { processImage, bytes } from "@/lib/tools/image-utils";

export default function JpgToPng() {
  const [files, setFiles] = useState<File[]>([]);
  const [results, setResults] = useState<{ name: string; blob: Blob }[]>([]);
  const [busy, setBusy] = useState(false);

  const convert = async () => {
    setBusy(true);
    try {
      const out: { name: string; blob: Blob }[] = [];
      for (const f of files) {
        const blob = await processImage(f, { format: "image/png" });
        out.push({ name: f.name.replace(/\.[^.]+$/, "") + ".png", blob });
      }
      setResults(out);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      {files.length === 0 ? (
        <FileDropZone accept="image/jpeg" multiple onFiles={setFiles} hint="JPG / JPEG files" />
      ) : (
        <>
          <div className="space-y-2">
            {files.map((f, i) => (
              <FilePreview key={i} file={f} onRemove={() => setFiles(files.filter((_, j) => j !== i))} />
            ))}
          </div>
          <Button onClick={convert} variant="gradient" disabled={busy}>
            {busy ? "Converting…" : `Convert to PNG`}
          </Button>
        </>
      )}

      {results.length > 0 && (
        <div className="space-y-2 rounded-xl border border-border/60 bg-muted/20 p-4">
          {results.map((r) => (
            <div key={r.name} className="flex items-center gap-3 rounded-lg bg-background p-3">
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-medium">{r.name}</div>
                <div className="text-xs text-muted-foreground">{bytes(r.blob.size)}</div>
              </div>
              <DownloadButton data={r.blob} filename={r.name} variant="outline" label="Save" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
