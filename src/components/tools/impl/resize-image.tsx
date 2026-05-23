"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { FileDropZone, FilePreview, DownloadButton } from "./_shared";
import { fileToImage, processImage, bytes } from "@/lib/tools/image-utils";

const PRESETS = [
  { label: "Custom", w: 0, h: 0 },
  { label: "Instagram square (1080×1080)", w: 1080, h: 1080 },
  { label: "Instagram portrait (1080×1350)", w: 1080, h: 1350 },
  { label: "YouTube thumbnail (1280×720)", w: 1280, h: 720 },
  { label: "Twitter post (1200×675)", w: 1200, h: 675 },
  { label: "Open Graph (1200×630)", w: 1200, h: 630 },
  { label: "Passport photo (413×531)", w: 413, h: 531 },
];

export default function ResizeImage() {
  const [file, setFile] = useState<File | null>(null);
  const [w, setW] = useState(1200);
  const [h, setH] = useState(630);
  const [lock, setLock] = useState(true);
  const [orig, setOrig] = useState<{ w: number; h: number } | null>(null);
  const [out, setOut] = useState<Blob | null>(null);
  const [busy, setBusy] = useState(false);

  const onSelect = async (files: File[]) => {
    const f = files[0];
    if (!f) return;
    setFile(f);
    const img = await fileToImage(f);
    setOrig({ w: img.naturalWidth, h: img.naturalHeight });
    setW(img.naturalWidth);
    setH(img.naturalHeight);
    setOut(null);
  };

  const aspect = orig ? orig.w / orig.h : 1;
  const onWChange = (v: number) => {
    setW(v);
    if (lock) setH(Math.round(v / aspect));
  };
  const onHChange = (v: number) => {
    setH(v);
    if (lock) setW(Math.round(v * aspect));
  };

  const run = async () => {
    if (!file) return;
    setBusy(true);
    try {
      const blob = await processImage(file, { width: w, height: h });
      setOut(blob);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      {!file ? (
        <FileDropZone accept="image/*" onFiles={onSelect} />
      ) : (
        <>
          <FilePreview file={file} onRemove={() => setFile(null)} />

          <div>
            <Label className="text-xs">Preset</Label>
            <select
              onChange={(e) => {
                const p = PRESETS[parseInt(e.target.value, 10)];
                if (p && p.w) {
                  setW(p.w);
                  setH(p.h);
                  setLock(false);
                }
              }}
              className="mt-2 h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
            >
              {PRESETS.map((p, i) => (
                <option key={p.label} value={i}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label className="text-xs">Width (px)</Label>
              <input
                type="number"
                value={w}
                onChange={(e) => onWChange(parseInt(e.target.value, 10) || 0)}
                className="mt-2 h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
              />
            </div>
            <div>
              <Label className="text-xs">Height (px)</Label>
              <input
                type="number"
                value={h}
                onChange={(e) => onHChange(parseInt(e.target.value, 10) || 0)}
                className="mt-2 h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
              />
            </div>
          </div>

          <label className="inline-flex items-center gap-2 text-sm">
            <input type="checkbox" checked={lock} onChange={(e) => setLock(e.target.checked)} />
            Lock aspect ratio
          </label>

          <div className="flex gap-2">
            <Button onClick={run} variant="gradient" disabled={busy}>
              {busy ? "Resizing…" : "Resize image"}
            </Button>
            <Button variant="outline" onClick={() => setFile(null)}>Reset</Button>
          </div>

          {out && (
            <div className="rounded-xl border border-border/60 bg-muted/20 p-4">
              <p className="text-sm">
                Done — output is <strong>{bytes(out.size)}</strong> at {w}×{h}.
              </p>
              <div className="mt-3">
                <DownloadButton
                  data={out}
                  filename={file.name.replace(/\.[^.]+$/, "") + `_${w}x${h}.jpg`}
                  label="Download resized image"
                />
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
