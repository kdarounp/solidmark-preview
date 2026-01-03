import { AnimatePresence, motion } from "framer-motion";
//import { PLACEHOLDER_BASE_URL } from "../lib/colors";
import { PLACEHOLDER_LOGO_URL } from "../lib/colors";

export function PreviewCanvas({
  baseUrl,
  resultUrl,
  reveal,
  setReveal,
  isGenerating,
}: {
  baseUrl: string;
  resultUrl: string;
  reveal: number;
  setReveal: (v: number) => void;
  isGenerating: boolean;
}) {
  const showComparison = !!resultUrl;
  const isPlaceholder = baseUrl === PLACEHOLDER_LOGO_URL;

  return (
    <div className="relative h-full min-h-[320px] overflow-hidden rounded-3xl bg-neutral-100 ring-1 ring-black/5 md:min-h-[520px] dark:bg-neutral-900 dark:ring-white/10">
      <img
        src={baseUrl}
        alt="Before"
        className="absolute inset-0 h-full w-full object-cover"
        draggable={false}
      />

      {isPlaceholder && (
        <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-br from-neutral-900/60 via-neutral-900/40 to-transparent dark:block" />
      )}

      {showComparison && (
        <img
          src={resultUrl}
          alt="After"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ clipPath: `inset(0 ${100 - reveal}% 0 0)` }}
          draggable={false}
        />
      )}

      <div className="pointer-events-none absolute left-4 top-4 flex gap-2">
        <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-neutral-900 ring-1 ring-black/5 dark:bg-neutral-900/80 dark:text-neutral-100 dark:ring-white/10">
          Before
        </span>
        {showComparison && (
          <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-neutral-900 ring-1 ring-black/5 dark:bg-neutral-900/80 dark:text-neutral-100 dark:ring-white/10">
            After
          </span>
        )}
      </div>

      {isPlaceholder && !showComparison && (
        <div className="absolute inset-0 grid place-items-center px-6 text-center">
          <div className="max-w-sm rounded-3xl bg-white/80 px-6 py-5 text-neutral-800 shadow ring-1 ring-black/5 backdrop-blur dark:bg-neutral-900/80 dark:text-neutral-50 dark:ring-white/10">
            <div className="text-sm font-semibold">Upload a room photo</div>
            <div className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
              Pick a shot to preview paint colors on cabinets or walls.
            </div>
          </div>
        </div>
      )}

      {/* <AnimatePresence>
        {showComparison && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute bottom-4 left-1/2 w-[min(460px,92%)] -translate-x-1/2"
          >
            <div className="rounded-full bg-white/90 px-5 py-4 ring-1 ring-black/5 backdrop-blur dark:bg-neutral-900/90 dark:ring-white/10">
              <div className="flex items-center justify-between text-xs font-semibold text-neutral-700 dark:text-neutral-200">
                <span>Before</span>
                <span>After</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={reveal}
                onChange={(e) => setReveal(parseInt(e.target.value))}
                className="range-premium mt-3"
                style={{ ["--range-value" as any]: `${reveal}%` }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence> */}

      <AnimatePresence>
        {showComparison && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute inset-x-0 bottom-4 flex justify-center"
          >
            <div className="w-[min(460px,92%)] rounded-full bg-white/90 px-5 py-4 ring-1 ring-black/5 backdrop-blur dark:bg-neutral-900/90 dark:ring-white/10">
              <div className="flex items-center justify-between text-xs font-semibold text-neutral-700 dark:text-neutral-200">
                <span>Before</span>
                <span>After</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={reveal}
                onChange={(e) => setReveal(parseInt(e.target.value))}
                className="range-premium mt-3"
                style={{ ["--range-value" as any]: `${reveal}%` }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isGenerating && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 grid place-items-center bg-white/55 backdrop-blur-[1px] dark:bg-neutral-900/60"
          >
            <div className="flex items-center gap-3 rounded-full bg-white px-5 py-3 ring-1 ring-black/10 dark:bg-neutral-800 dark:ring-white/10">
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-neutral-300 border-t-neutral-900 dark:border-neutral-700 dark:border-t-white" />
              <div className="text-sm font-semibold text-neutral-800 dark:text-white">
                Generating…
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
