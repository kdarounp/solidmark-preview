import { AnimatePresence, motion } from "framer-motion";
import type { ActiveColor, ColorMode, PreviewTarget } from "../../lib/types";
import { FilePicker } from "./FilePicker";
import { ColorModeToggle } from "./ColorModeToggle";
import { PresetList } from "./PresetList";
import { CustomColorFields } from "./CustomColorFields";
import { StrengthSlider } from "./StrengthSlider";
import { Actions } from "./Actions";
import { TargetToggle } from "./TargetToggle";

export function ControlsPanel(props: {
  open: boolean;
  onClose: () => void;

  // file
  file: File | null;
  onPickFile: (f: File | null) => void;

  // color
  mode: ColorMode;
  setMode: (m: ColorMode) => void;

  presetIndex: number;
  setPresetIndex: (n: number) => void;

  customName: string;
  setCustomName: (s: string) => void;

  customHex: string;
  setCustomHex: (s: string) => void;

  activeColor: ActiveColor;

  // target
  target: PreviewTarget;
  setTarget: (t: PreviewTarget) => void;

  // strength
  strength: number;
  setStrength: (n: number) => void;

  // actions
  canGenerate: boolean;
  onGenerate: () => void;

  hasResult: boolean;
  onDownload: () => void;
  onShare: () => void;
  onTryAnother: () => void;
  onReset: () => void;

  // status/error
  error: string;
  status: "ready" | "generating" | "error";
}) {
  const { open, onClose } = props;

  return (
    <div className="relative">
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            key="panel"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="max-h-[calc(100vh-140px)] overflow-y-auto rounded-3xl bg-white p-4 ring-1 ring-black/5 dark:bg-neutral-900 dark:ring-white/10"
          >
            <div className="flex items-center justify-between">
              <div className="text-sm font-semibold">Controls</div>
              <button
                onClick={onClose}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/5 ring-1 ring-black/5 transition hover:bg-black/10 dark:bg-white/10 dark:ring-white/10 dark:hover:bg-white/15"
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            <FilePicker file={props.file} onPickFile={props.onPickFile} />

            <div className="mt-4">
              <div className="mb-2 text-xs font-semibold text-neutral-600 dark:text-neutral-300">
                What are we painting?
              </div>
              <TargetToggle target={props.target} setTarget={props.setTarget} />
            </div>

            <div className="mt-5">
              <div className="mb-2 text-xs font-semibold text-neutral-600 dark:text-neutral-300">
                Color
              </div>
              <ColorModeToggle mode={props.mode} setMode={props.setMode} />

              {props.mode === "preset" ? (
                <PresetList
                  presetIndex={props.presetIndex}
                  setPresetIndex={props.setPresetIndex}
                />
              ) : (
                <CustomColorFields
                  customName={props.customName}
                  setCustomName={props.setCustomName}
                  customHex={props.customHex}
                  setCustomHex={props.setCustomHex}
                />
              )}
            </div>

            <StrengthSlider
              strength={props.strength}
              setStrength={props.setStrength}
            />

            <Actions
              canGenerate={props.canGenerate}
              onGenerate={props.onGenerate}
              hasResult={props.hasResult}
              onDownload={props.onDownload}
              onShare={props.onShare}
              onTryAnother={props.onTryAnother}
              onReset={props.onReset}
            />

            {props.status === "error" && props.error && (
              <div className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700 ring-1 ring-red-200 dark:bg-red-950 dark:text-red-200 dark:ring-red-800">
                {props.error}
              </div>
            )}

            {/* <div className="mt-5 text-xs text-neutral-500 dark:text-neutral-400">
              Backend later: POST photo + color to your serverless function.
            </div> */}
          </motion.div>
        ) : (
          <motion.div
            key="collapsed"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="rounded-3xl bg-white p-4 ring-1 ring-black/5 dark:bg-neutral-900 dark:ring-white/10"
          >
            <div className="flex items-center justify-between">
              <div className="text-sm font-semibold">Controls hidden</div>
              <button
                onClick={() => props.onReset()}
                className="inline-flex h-11 items-center justify-center rounded-full bg-black/5 px-5 text-sm font-semibold ring-1 ring-black/5 transition hover:bg-black/10 dark:bg-white/10 dark:text-neutral-100 dark:ring-white/10 dark:hover:bg-white/15"
              >
                Reset
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
