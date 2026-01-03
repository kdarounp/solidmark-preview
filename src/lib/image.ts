export function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export function formatBytes(bytes: number) {
  const u = ["B", "KB", "MB", "GB"] as const;
  let n = bytes;
  let i = 0;
  while (n >= 1024 && i < u.length - 1) {
    n /= 1024;
    i++;
  }
  return `${n.toFixed(i === 0 ? 0 : 1)} ${u[i]}`;
}

/**
 * Placeholder “AI” generator: applies a color overlay.
 * Swap this later with a real API call to your serverless function.
 */
export async function fakeGeneratePreview(args: {
  baseImageUrl: string;
  colorHex: string;
  strength: number;
}) {
  await new Promise((r) => setTimeout(r, 700 + Math.random() * 650));

  const img = new Image();
  img.crossOrigin = "anonymous";
  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = () => reject(new Error("Failed to load image"));
    img.src = args.baseImageUrl;
  });

  const c = document.createElement("canvas");
  const ctx = c.getContext("2d");
  if (!ctx) throw new Error("No canvas context");

  c.width = img.naturalWidth;
  c.height = img.naturalHeight;
  ctx.drawImage(img, 0, 0);

  ctx.save();
  ctx.globalCompositeOperation = "multiply";
  ctx.globalAlpha = clamp(args.strength, 0.16, 0.65);
  ctx.fillStyle = args.colorHex;
  ctx.fillRect(0, 0, c.width, c.height);

  ctx.globalCompositeOperation = "screen";
  ctx.globalAlpha = 0.08;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.restore();

  return c.toDataURL("image/jpeg", 0.92);
}


export async function fileToResizedDataUrl(
  file: File,
  opts?: { maxDim?: number; quality?: number }
): Promise<string> {
  const maxDim = opts?.maxDim ?? 1600;
  const quality = opts?.quality ?? 0.82;

  const img = new Image();
  const url = URL.createObjectURL(file);

  try {
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error("Could not read image file."));
      img.src = url;
    });

    const { width, height } = img;

    // Scale so the longest side is maxDim (never upscale)
    const scale = Math.min(1, maxDim / Math.max(width, height));
    const w = Math.round(width * scale);
    const h = Math.round(height * scale);

    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;

    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas not supported in this browser.");

    ctx.drawImage(img, 0, 0, w, h);

    // JPEG keeps payload small for serverless
    return canvas.toDataURL("image/jpeg", quality);
  } finally {
    URL.revokeObjectURL(url);
  }
}


export async function downloadOrShareImage(args: {
  dataUrl: string;
  filenamePrefix?: string;
  label?: string;
  kind: "download" | "share";
}) {
  const { dataUrl, kind } = args;
  const res = await fetch(dataUrl);
  const blob = await res.blob();
  const outFile = new File([blob], `${args.filenamePrefix ?? "solidmark-preview"}-${Date.now()}.jpg`, {
    type: blob.type,
  });

  if (kind === "share" && (navigator as any).share && (navigator as any).canShare?.({ files: [outFile] })) {
    try {
      await (navigator as any).share({
        title: "Solidmark Color Preview",
        text: args.label ? `Preview: ${args.label}` : "Preview",
        files: [outFile],
      });
      return;
    } catch {
      // fall through to download
    }
  }

  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = outFile.name;
  document.body.appendChild(a);
  a.click();
  a.remove();
}


