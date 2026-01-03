import type { PresetColor } from "./types";

export const PRESETS: PresetColor[] = [
  { label: "SW Iron Ore", hex: "#434341" },
  { label: "SW Urbane Bronze", hex: "#3B332C" },
  { label: "SW Gauntlet Gray", hex: "#5A5E62" },
  { label: "BM Kendall Charcoal", hex: "#3B3D3F" },
  { label: "Matte Black", hex: "#171717" },
];

export function placeholderSvgDataUrl() {
  const svg = `
    <svg xmlns='http://www.w3.org/2000/svg' width='1800' height='1200'>
      <defs>
        <linearGradient id='bg' x1='0' y1='0' x2='0' y2='1'>
          <stop offset='0' stop-color='#f8f8f9'/>
          <stop offset='1' stop-color='#f2f3f5'/>
        </linearGradient>
        <linearGradient id='card' x1='0' y1='0' x2='1' y2='1'>
          <stop offset='0' stop-color='#ffffff' stop-opacity='0.9'/>
          <stop offset='1' stop-color='#e8ebf0' stop-opacity='0.9'/>
        </linearGradient>
        <pattern id='dots' x='0' y='0' width='14' height='14' patternUnits='userSpaceOnUse'>
          <circle cx='1.5' cy='1.5' r='1' fill='#d9dce1'/>
        </pattern>
      </defs>
      <rect width='100%' height='100%' fill='url(#bg)'/>
      <rect x='90' y='120' width='1620' height='880' rx='42' fill='url(#card)' stroke='#e1e3e8'/>
      <rect x='140' y='210' width='520' height='360' rx='32' fill='url(#dots)' opacity='0.45'/>
      <rect x='720' y='240' width='940' height='120' rx='24' fill='#e8eaee' opacity='0.7'/>
      <rect x='720' y='400' width='940' height='360' rx='38' fill='#edf0f4' opacity='0.85'/>
      <rect x='180' y='640' width='620' height='240' rx='28' fill='#f3f4f6'/>
      <rect x='860' y='700' width='720' height='180' rx='26' fill='#f3f4f6'/>
    </svg>
  `.trim();

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
//export const PLACEHOLDER_BASE_URL = placeholderSvgDataUrl();
export const PLACEHOLDER_LOGO_URL = "/Solidmark_Logo.png";
