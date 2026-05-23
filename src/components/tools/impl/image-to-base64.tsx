"use client";

import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { FileDropZone, FilePreview, CopyButton } from "./_shared";
import { fileToDataUrl } from "@/lib/tools/image-utils";

export default function ImageToBase64() {
  const [file, setFile] = useState<File | null>(null);
  const [dataUrl, setDataUrl] = useState("");

  const onSelect = async (files: File[]) => {
    const f = files[0];
    if (!f) return;
    setFile(f);
    setDataUrl(await fileToDataUrl(f));
  };

  return (
    <div className="space-y-5">
      {!file ? (
        <FileDropZone accept="image/*" onFiles={onSelect} />
      ) : (
        <FilePreview file={file} onRemove={() => { setFile(null); setDataUrl(""); }} />
      )}

      {dataUrl && (
        <>
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-medium">Base64 data URI</span>
              <CopyButton text={dataUrl} />
            </div>
            <Textarea value={dataUrl} readOnly className="h-48 font-mono text-xs" />
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-medium">CSS background-image</span>
              <CopyButton text={`background-image: url("${dataUrl}");`} />
            </div>
            <Textarea
              value={`background-image: url("${dataUrl.slice(0, 80)}…");`}
              readOnly
              className="h-16 font-mono text-xs"
            />
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-medium">HTML &lt;img&gt;</span>
              <CopyButton text={`<img src="${dataUrl}" alt="" />`} />
            </div>
            <Textarea
              value={`<img src="${dataUrl.slice(0, 80)}…" alt="" />`}
              readOnly
              className="h-16 font-mono text-xs"
            />
          </div>
        </>
      )}
    </div>
  );
}
