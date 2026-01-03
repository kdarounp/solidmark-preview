import { PRESETS } from "../../lib/colors";

export function PresetList({
  presetIndex,
  setPresetIndex,
}: {
  presetIndex: number;
  setPresetIndex: (n: number) => void;
}) {
  return (
    <div className="mt-3 grid grid-cols-1 gap-2">
      {PRESETS.map((p, idx) => {
        const on = idx === presetIndex;
        return (
          <button
            key={p.label}
            onClick={() => setPresetIndex(idx)}
            className={`flex items-center gap-3 rounded-2xl border px-3 py-2 text-left text-sm font-semibold transition ${
              on
                ? "border-neutral-900 dark:border-white"
                : "border-neutral-200 hover:border-neutral-400 dark:border-neutral-700 dark:hover:border-neutral-500"
            }`}
          >
            <span
              className="h-7 w-7 rounded-full ring-1 ring-black/10 dark:ring-white/10"
              style={{ background: p.hex }}
            />
            <div className="min-w-0">
              <div className="truncate">{p.label}</div>
              <div className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                {p.hex}
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}
