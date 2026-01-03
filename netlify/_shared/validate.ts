import type { PreviewRequest } from "./types";

const HEX_RE = /^#[0-9a-fA-F]{6}$/;

export function validateRequest(x: any): { ok: true; value: PreviewRequest } | { ok: false; error: string } {
  if (!x || typeof x !== "object") return { ok: false, error: "Invalid JSON body." };

  const { target, imageBase64, colorName, colorHex, finish, strength } = x;

  if (target !== "cabinets" && target !== "walls") {
    return { ok: false, error: "Invalid target. Must be 'cabinets' or 'walls'." };
  }

  if (typeof imageBase64 !== "string" || !imageBase64.startsWith("data:image/")) {
    return { ok: false, error: "imageBase64 must be a data URL (data:image/...;base64,...)." };
  }

  // keep payload size reasonable (rough protection)
  if (imageBase64.length > 12_000_000) {
    return { ok: false, error: "Image is too large. Please upload a smaller photo." };
  }

  if (typeof colorName !== "string" || !colorName.trim()) {
    return { ok: false, error: "colorName is required." };
  }

  if (typeof colorHex !== "string" || !HEX_RE.test(colorHex)) {
    return { ok: false, error: "colorHex must be in #RRGGBB format." };
  }

  const allowedFinish = ["matte", "eggshell", "satin", "semi-gloss"] as const;
  if (finish !== undefined && !allowedFinish.includes(finish)) {
    return { ok: false, error: "finish must be matte | eggshell | satin | semi-gloss." };
  }

  if (strength !== undefined && (typeof strength !== "number" || strength < 0 || strength > 1)) {
    return { ok: false, error: "strength must be a number between 0 and 1." };
  }

  return { ok: true, value: x as PreviewRequest };
}
