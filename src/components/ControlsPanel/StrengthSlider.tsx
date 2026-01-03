export function StrengthSlider({
  strength,
  setStrength,
}: {
  strength: number;
  setStrength: (n: number) => void;
}) {
  return (
    <div className="mt-6 flex flex-col items-center">
      <div className="mb-2 flex items-center justify-center gap-3 text-xs font-semibold text-neutral-600 dark:text-neutral-300">
        <span>Preview strength</span>
        <span className="text-neutral-500 dark:text-neutral-400">
          {Math.round(strength * 100)}%
        </span>
      </div>
      <div className="w-full max-w-[320px]">
        <input
          type="range"
          min={0.2}
          max={0.6}
          step={0.01}
          value={strength}
          onChange={(e) => setStrength(parseFloat(e.target.value))}
          className="w-full"
        />
      </div>
    </div>
  );
}
