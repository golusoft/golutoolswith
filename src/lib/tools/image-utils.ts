/**
 * Browser-side image processing helpers. Uses native Canvas — zero deps.
 */

export async function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

export async function fileToImage(file: File): Promise<HTMLImageElement> {
  const url = URL.createObjectURL(file);
  try {
    return await loadImage(url);
  } finally {
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}

export async function canvasToBlob(
  canvas: HTMLCanvasElement,
  mime: string,
  quality?: number,
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("toBlob failed"))),
      mime,
      quality,
    );
  });
}

export interface ProcessImageOptions {
  width?: number;
  height?: number;
  maxWidth?: number;
  maxHeight?: number;
  quality?: number; // 0..1
  format?: "image/jpeg" | "image/png" | "image/webp";
  background?: string; // for transparent → solid bg
}

export async function processImage(
  file: File,
  opts: ProcessImageOptions = {},
): Promise<Blob> {
  const img = await fileToImage(file);
  let { width = img.naturalWidth, height = img.naturalHeight } = opts;

  if (opts.maxWidth || opts.maxHeight) {
    const ratio = Math.min(
      opts.maxWidth ? opts.maxWidth / img.naturalWidth : Infinity,
      opts.maxHeight ? opts.maxHeight / img.naturalHeight : Infinity,
      1,
    );
    width = Math.round(img.naturalWidth * ratio);
    height = Math.round(img.naturalHeight * ratio);
  }

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D context unavailable");

  if (opts.background) {
    ctx.fillStyle = opts.background;
    ctx.fillRect(0, 0, width, height);
  }
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(img, 0, 0, width, height);

  const format =
    opts.format ?? (file.type === "image/png" ? "image/png" : "image/jpeg");
  return canvasToBlob(canvas, format, opts.quality);
}

export function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result as string);
    r.onerror = reject;
    r.readAsDataURL(file);
  });
}

export function bytes(n: number) {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / (1024 * 1024)).toFixed(2)} MB`;
}
