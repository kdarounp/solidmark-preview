export function Actions({
  canGenerate,
  onGenerate,
  hasResult,
  onDownload,
  onShare,
  onTryAnother,
  onReset,
}: {
  canGenerate: boolean;
  onGenerate: () => void;
  hasResult: boolean;
  onDownload: () => void;
  onShare: () => void;
  onTryAnother: () => void;
  onReset: () => void;
}) {
  return (
    <div className="mt-6 grid gap-2">
      <button
        onClick={onGenerate}
        disabled={!canGenerate}
        className="inline-flex h-11 items-center justify-center rounded-full bg-neutral-900 px-5 text-sm font-semibold text-white shadow-[0_16px_38px_rgba(0,0,0,.16)] transition active:scale-[0.98] disabled:opacity-40 dark:bg-white dark:text-neutral-900 dark:shadow-[0_16px_38px_rgba(0,0,0,.08)]"
      >
        Generate preview
      </button>

      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={onDownload}
          disabled={!hasResult}
          className="inline-flex h-11 items-center justify-center rounded-full bg-black/5 px-5 text-sm font-semibold text-neutral-900 ring-1 ring-black/5 transition hover:bg-black/10 disabled:opacity-40 dark:bg-white/10 dark:text-neutral-100 dark:ring-white/10 dark:hover:bg-white/15"
        >
          Download
        </button>
        <button
          onClick={onShare}
          disabled={!hasResult}
          className="inline-flex h-11 items-center justify-center rounded-full bg-black/5 px-5 text-sm font-semibold text-neutral-900 ring-1 ring-black/5 transition hover:bg-black/10 disabled:opacity-40 dark:bg-white/10 dark:text-neutral-100 dark:ring-white/10 dark:hover:bg-white/15"
        >
          Share
        </button>
      </div>

      <button
        onClick={onTryAnother}
        disabled={!hasResult}
        className="inline-flex h-11 items-center justify-center rounded-full bg-white px-5 text-sm font-semibold text-neutral-900 ring-1 ring-black/10 transition hover:bg-black/5 disabled:opacity-40 dark:bg-neutral-800 dark:text-neutral-50 dark:ring-white/10 dark:hover:bg-neutral-700"
      >
        Try another color
      </button>

      <button
        onClick={onReset}
        className="inline-flex h-11 items-center justify-center rounded-full bg-white px-5 text-sm font-semibold text-neutral-900 ring-1 ring-black/10 transition hover:bg-black/5 dark:bg-neutral-800 dark:text-neutral-50 dark:ring-white/10 dark:hover:bg-neutral-700"
      >
        Reset
      </button>
    </div>
  );
}
