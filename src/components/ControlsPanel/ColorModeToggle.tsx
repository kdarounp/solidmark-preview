import { motion } from "framer-motion";
import type { ColorMode } from "../../lib/types";

export function ColorModeToggle({
  mode,
  setMode,
}: {
  mode: ColorMode;
  setMode: (m: ColorMode) => void;
}) {
  const options: { label: string; value: ColorMode }[] = [
    { label: "Presets", value: "preset" },
    { label: "Custom", value: "custom" },
  ];

  return (
    <div className="inline-flex overflow-hidden rounded-full bg-black/5 p-1 ring-1 ring-black/5 dark:bg-white/10 dark:ring-white/10">
      {options.map((opt) => {
        const on = opt.value === mode;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => setMode(opt.value)}
            className="relative h-9 min-w-[100px] rounded-full px-4 text-sm font-semibold text-neutral-600 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 dark:text-neutral-200 dark:focus-visible:ring-white/40"
          >
            {on && (
              <motion.span
                layoutId="color-toggle-pill"
                className="absolute inset-0 rounded-full bg-white shadow ring-1 ring-black/10 dark:bg-neutral-800 dark:ring-white/10"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span
              className={`relative z-10 ${
                on ? "text-neutral-900 dark:text-white" : ""
              }`}
            >
              {opt.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
