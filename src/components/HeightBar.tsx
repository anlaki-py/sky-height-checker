interface HeightBarProps {
  value: number;
}

export function HeightBar({ value }: HeightBarProps) {
  const pct = Math.max(0, Math.min(100, ((value + 2) / 4) * 100));

  return (
    <div>
      <div className="flex justify-between text-[0.6rem] text-text2 mb-1.5">
        <span>Short (-2.00)</span>
        <span>Tall (2.00)</span>
      </div>
      <div
        className="relative h-4 rounded-md overflow-hidden"
        style={{
          background:
            'linear-gradient(90deg, #93c5fd, #60a5fa, #3b82f6, #2563eb, #3b82f6, #60a5fa, #93c5fd)',
        }}
      >
        <div
          className="absolute -top-0.5 w-[2px] h-5 bg-white rounded-sm shadow-[0_0_6px_rgba(255,255,255,0.5)]"
          style={{
            left: `${pct}%`,
            transition: 'left 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <span className="absolute -top-[16px] left-1/2 -translate-x-1/2 text-[0.6rem] font-semibold whitespace-nowrap text-accent">
            {value.toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
}
