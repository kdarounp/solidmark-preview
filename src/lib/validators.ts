export function isLikelyHex(v: string) {
  const s = v.trim();
  return /^#?[0-9a-fA-F]{6}$/.test(s);
}

export function normalizeHex(v: string) {
  const s = v.trim();
  if (!s) return "";
  return s.startsWith("#") ? s : `#${s}`;
}
