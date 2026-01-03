import { motion } from "framer-motion";
import type { ActiveColor } from "../lib/types";

export function TopBar({
  activeColor,
  onToggleControls,
  theme,
  onToggleTheme,
}: {
  activeColor: ActiveColor;
  onToggleControls: () => void;
  theme: "light" | "dark";
  onToggleTheme: (next: "light" | "dark") => void;
}) {
  return (
    <div className="flex items-center justify-between px-5 py-4">
      <div className="flex items-center gap-3">
        <div className="grid h-9 w-9 place-items-center rounded-2xl bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900">
          {/* <span className="text-sm font-semibold">S</span> */}
          <img src="/Solidmark_Logo.png" alt="Solidmark Logo" />
        </div>
        <div className="leading-tight">
          <div className="text-sm font-semibold tracking-tight">
            Solidmark Preview
          </div>
          <div className="text-xs text-neutral-500 dark:text-neutral-400">
            Cabinets / walls · v1
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="inline-flex overflow-hidden rounded-full bg-black/5 p-1 ring-1 ring-black/5 dark:bg-white/10 dark:ring-white/10">
          {(["light", "dark"] as const).map((opt) => {
            const on = theme === opt;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => onToggleTheme(opt)}
                aria-pressed={on}
                className="relative h-9 min-w-[96px] rounded-full px-4 text-sm font-semibold text-neutral-700 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 dark:text-neutral-200 dark:focus-visible:ring-white/40"
              >
                {on && (
                  <motion.span
                    layoutId="theme-toggle-pill"
                    className="absolute inset-0 rounded-full bg-white shadow ring-1 ring-black/10 dark:bg-neutral-800 dark:ring-white/10"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                )}
                <span
                  className={`relative z-10 flex items-center justify-center gap-2 ${
                    on ? "text-neutral-900 dark:text-white" : ""
                  }`}
                >
                  {opt === "light" ? "Light" : "Dark"}
                </span>
              </button>
            );
          })}
        </div>
        <span className="inline-flex items-center gap-2 rounded-full bg-black/5 px-3 py-1 text-xs font-semibold text-neutral-800 ring-1 ring-black/5 dark:bg-white/10 dark:text-neutral-100 dark:ring-white/10">
          <span
            className="inline-block h-2 w-2 rounded-full"
            style={{ background: activeColor.hex }}
          />
          {activeColor.label}
        </span>

        <button
          onClick={onToggleControls}
          className="inline-flex h-11 items-center gap-2 rounded-full bg-black/5 px-4 text-sm font-semibold ring-1 ring-black/5 transition hover:bg-black/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 dark:bg-white/10 dark:text-neutral-100 dark:ring-white/10 dark:hover:bg-white/15"
        >
          Controls
        </button>
      </div>
    </div>
  );
}
