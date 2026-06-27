interface HeightBarProps {
  value: number;
}

export function HeightBar({ value }: HeightBarProps) {
  const pct = Math.max(0, Math.min(100, (value / 14) * 100));

  return (
    <div className="mt-4 px-1">
      <div className="flex justify-between text-[0.65rem] text-text2 mb-1">
        <span>0 — Short</span>
        <span>Tall — 14</span>
      </div>
      <div
        className="relative h-5 rounded-xl overflow-hidden"
        style={{
          background:
            'linear-gradient(90deg, #1a1a2e, #2d1b4e, #3b1f5e, #5c2d82, #8b3fa0, #c45ab0, #e87c7c, #f5a623, #f5c542, #ffe0a0)',
        }}
      >
        <div
          className="absolute -top-1 w-[3px] h-7 bg-white rounded-sm shadow-[0_0_8px_rgba(255,255,255,0.6)] transition-[left] duration-600 ease-out"
          style={{
            left: `${pct}%`,
            transition: 'left 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <span className="absolute -top-[18px] left-1/2 -translate-x-1/2 text-[0.65rem] font-semibold text-white whitespace-nowrap [text-shadow:0_1px_4px_rgba(0,0,0,0.8)]">
            {value.toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
}