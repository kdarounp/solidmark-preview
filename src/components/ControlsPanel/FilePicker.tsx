import { useRef } from "react";
import { formatBytes } from "../../lib/image";

export function FilePicker({
  file,
  onPickFile,
}: {
  file: File | null;
  onPickFile: (f: File | null) => void;
}) {
  const ref = useRef<HTMLInputElement | null>(null);

  return (
    <div className="mt-4">
      <div className="mb-2 text-xs font-semibold text-neutral-600 dark:text-neutral-300">
        Photo
      </div>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => ref.current?.click()}
          className="inline-flex h-11 items-center justify-center rounded-full bg-white px-5 text-sm font-semibold text-neutral-900 ring-1 ring-black/10 transition hover:bg-black/5 dark:bg-neutral-800 dark:text-neutral-50 dark:ring-white/10 dark:hover:bg-neutral-700"
        >
          Upload
        </button>
      </div>

      <div className="mt-2 text-xs text-neutral-500 dark:text-neutral-400">
        {file ? `${file.name} · ${formatBytes(file.size)}` : "No file selected"}
      </div>

      <input
        ref={ref}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={(e) => onPickFile(e.target.files?.[0] || null)}
      />
    </div>
  );
}
