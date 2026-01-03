import { isLikelyHex } from "../../lib/validators";

export function CustomColorFields({
  customName,
  setCustomName,
  customHex,
  setCustomHex,
}: {
  customName: string;
  setCustomName: (s: string) => void;
  customHex: string;
  setCustomHex: (s: string) => void;
}) {
  return (
    <div className="mt-3 grid gap-2">
      <input
        value={customName}
        onChange={(e) => setCustomName(e.target.value)}
        placeholder="Color name (e.g., BM Kendall Charcoal)"
        className="h-11 w-full rounded-2xl border border-neutral-200 px-4 text-sm font-semibold outline-none focus:border-neutral-400 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-50 dark:placeholder-neutral-500 dark:focus:border-neutral-500"
      />
      <div>
        <input
          value={customHex}
          onChange={(e) => setCustomHex(e.target.value)}
          placeholder="#434341"
          className="h-11 w-full rounded-2xl border border-neutral-200 px-4 text-sm font-semibold outline-none focus:border-neutral-400 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-50 dark:placeholder-neutral-500 dark:focus:border-neutral-500"
        />
        {!isLikelyHex(customHex) && customHex.trim().length > 0 && (
          <div className="mt-1 text-xs text-red-400">
            Enter a 6-digit hex (e.g., #434341)
          </div>
        )}
      </div>
    </div>
  );
}
