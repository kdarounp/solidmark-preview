import { useMemo, useState } from "react";
import type { ActiveColor, ColorMode, PreviewTarget } from "../lib/types";
//import { PLACEHOLDER_BASE_URL, PRESETS } from "../lib/colors";
import { PLACEHOLDER_LOGO_URL, PRESETS } from "../lib/colors";
import { isLikelyHex, normalizeHex } from "../lib/validators";
import { fileToResizedDataUrl, formatBytes } from "../lib/image";

export function usePreview() {
  const [file, setFile] = useState<File | null>(null);
  const [baseUrl, setBaseUrl] = useState<string>(PLACEHOLDER_LOGO_URL);
  const [resultUrl, setResultUrl] = useState<string>("");
  const [drawerOpen, setDrawerOpen] = useState(true);
  const [mode, setMode] = useState<ColorMode>("preset");
  const [presetIndex, setPresetIndex] = useState(0);
  const [customName, setCustomName] = useState("Custom");
  const [customHex, setCustomHex] = useState("#777777");

  const [strength, setStrength] = useState(0.34);
  const [status, setStatus] = useState<"ready" | "generating" | "error">("ready");
  const [error, setError] = useState("");

  const [reveal, setReveal] = useState(55);

  const [target, setTarget] = useState<PreviewTarget>("cabinets");


  const activeColor: ActiveColor = useMemo(() => {
    if (mode === "preset") return PRESETS[presetIndex] ?? PRESETS[0];
    return { label: customName.trim() || "Custom", hex: normalizeHex(customHex) };
  }, [mode, presetIndex, customName, customHex]);

  const canGenerate =
    status !== "generating" &&
    !!baseUrl &&
    (mode === "preset" || (customHex.trim().length > 0 && isLikelyHex(customHex)));

//   function fileToDataUrl(file: File) {
//   return new Promise<string>((resolve, reject) => {
//     const r = new FileReader();
//     r.onload = () => resolve(String(r.result));
//     r.onerror = reject;
//     r.readAsDataURL(file);
//   });
// }
  
    function pickFile(f: File | null) {
    setError("");
    setStatus("ready");
    setResultUrl("");
    setReveal(55);
    setDrawerOpen(true);

    if (!f) {
      setBaseUrl(PLACEHOLDER_LOGO_URL);
      return;
    }
    setFile(f);
    setBaseUrl(URL.createObjectURL(f));
  }

  async function generatePreview() {
  if (!canGenerate) return;
  setError("");
  setStatus("generating");

  try {
    if (!file) throw new Error("Please upload a photo first.");

    const hex = mode === "preset" ? activeColor.hex : normalizeHex(customHex);

    // IMPORTANT: for now keep fileToDataUrl; next step we swap to resized (below)
    const imageBase64 = await fileToResizedDataUrl(file, { maxDim: 1600, quality: 0.82 });

    console.log("Original:", formatBytes(file.size));
    console.log("Resized base64 length:", imageBase64.length);



    const res = await fetch("/.netlify/functions/preview", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        target, // "cabinets" | "walls"
        imageBase64,
        colorName: activeColor.label,
        colorHex: hex,
        strength,
      }),
    });

    // Read as text first (handles timeouts / non-JSON)
    const text = await res.text();

    let data: any = null;
    try {
      data = text ? JSON.parse(text) : null;
    } catch {
      // not JSON (e.g. timeout plain text)
    }

    if (!res.ok) {
      throw new Error(data?.error || text || `Request failed (${res.status})`);
    }

    if (!data?.outputBase64) {
      throw new Error("No image returned from server.");
    }

    setResultUrl(data.outputBase64);
    setStatus("ready");
    setDrawerOpen(false);
    setReveal(55);
  } catch (e: any) {
    setStatus("error");
    setError(e?.message || "Could not generate preview.");
  }
}


  function tryAnotherColor() {
    setResultUrl("");
    setReveal(55);
    setDrawerOpen(true);
  }

  function resetAll() {
    setFile(null);
    setBaseUrl(PLACEHOLDER_LOGO_URL);
    setResultUrl("");
    setDrawerOpen(true);
    setMode("preset");
    setPresetIndex(0);
    setCustomName("Custom");
    setCustomHex("#777777");
    setStrength(0.34);
    setStatus("ready");
    setError("");
    setReveal(55);
    setTarget("cabinets");
  }

  return {
    // image
    file,
    baseUrl,
    resultUrl,
    reveal,
    setReveal,

    // ui
    drawerOpen,
    setDrawerOpen,
    status,
    error,

    // color
    mode,
    setMode,
    presetIndex,
    setPresetIndex,
    customName,
    setCustomName,
    customHex,
    setCustomHex,
    activeColor,
    target,
    setTarget,

    // strength
    strength,
    setStrength,

    // actions
    canGenerate,
    pickFile,
    generatePreview,
    tryAnotherColor,
    resetAll,
  };
}
