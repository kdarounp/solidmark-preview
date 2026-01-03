import { useState } from "react";
import { TopBar } from "../components/TopBar";
import { PreviewCanvas } from "../components/PreviewCanvas";
import { ControlsPanel } from "../components/ControlsPanel/ControlsPanel";
import { usePreview } from "../hooks/usePreview";
import { downloadOrShareImage } from "../lib/image";

export default function App() {
  const p = usePreview();
  const [theme, setTheme] = useState<"light" | "dark">("light");

  return (
    <div className={theme === "dark" ? "dark" : ""}>
      <div className="min-h-screen bg-white text-neutral-900 transition-colors duration-200 dark:bg-neutral-950 dark:text-neutral-100">
        <div className="mx-auto flex min-h-screen w-full max-w-screen-2xl flex-col">
          <TopBar
            activeColor={p.activeColor}
            onToggleControls={() => p.setDrawerOpen((v) => !v)}
            theme={theme}
            onToggleTheme={(next) => setTheme(next)}
          />

          <div className="grid flex-1 grid-cols-1 gap-5 px-5 pb-6 md:auto-rows-[minmax(520px,1fr)] md:grid-cols-[minmax(0,1.1fr)_360px]">
            <PreviewCanvas
              baseUrl={p.baseUrl}
              resultUrl={p.resultUrl}
              reveal={p.reveal}
              setReveal={p.setReveal}
              isGenerating={p.status === "generating"}
            />

            <ControlsPanel
              open={p.drawerOpen}
              onClose={() => p.setDrawerOpen(false)}
              file={p.file}
              onPickFile={p.pickFile}
              mode={p.mode}
              setMode={p.setMode}
              target={p.target}
              setTarget={p.setTarget}
              presetIndex={p.presetIndex}
              setPresetIndex={p.setPresetIndex}
              customName={p.customName}
              setCustomName={p.setCustomName}
              customHex={p.customHex}
              setCustomHex={p.setCustomHex}
              activeColor={p.activeColor}
              strength={p.strength}
              setStrength={p.setStrength}
              canGenerate={p.canGenerate}
              onGenerate={p.generatePreview}
              hasResult={!!p.resultUrl}
              onDownload={() =>
                p.resultUrl &&
                downloadOrShareImage({
                  dataUrl: p.resultUrl,
                  kind: "download",
                  label: p.activeColor.label,
                })
              }
              onShare={() =>
                p.resultUrl &&
                downloadOrShareImage({
                  dataUrl: p.resultUrl,
                  kind: "share",
                  label: p.activeColor.label,
                })
              }
              onTryAnother={p.tryAnotherColor}
              onReset={p.resetAll}
              error={p.error}
              status={p.status}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
