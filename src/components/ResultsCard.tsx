import { HeightBar } from './HeightBar';
import { useCountUp } from '../hooks/useCountUp';
import type { HeightData } from '../types';

function heightLabel(h: number): string {
  if (h < 0.5) return 'Very Short';
  if (h < 0.8) return 'Short';
  if (h < 0.95) return 'Below Average';
  if (h <= 1.05) return 'Average (~1.000)';
  if (h < 1.2) return 'Above Average';
  if (h < 1.5) return 'Tall';
  return 'Very Tall';
}

function nextSteps(h: number): string {
  if (h < 0.5) return 'Extreme height — verify by re-scanning a fresh screenshot.';
  if (h > 1.5) return 'Extreme height — verify by re-scanning a fresh screenshot.';
  if (h <= 1.05 && h >= 0.95) return 'Your kid is at baseline height.';
  return 'Height is within a normal range.';
}

interface ResultsCardProps {
  result: HeightData;
}

export function ResultsCard({ result }: ResultsCardProps) {
  const animated = useCountUp(result.height_raw, 700);
  const showValue = animated > 0.0001 || result.height_raw === 0;

  return (
    <div className="w-full max-w-md">
      <div
        className="border border-border rounded-lg p-5 mb-3 text-center backdrop-blur-sm bg-surface/70 shadow-lg shadow-accent/10"
        style={{ animation: 'revealUp 0.5s cubic-bezier(0.22, 1, 0.36, 1) both' }}
      >
        <div className="text-[0.65rem] uppercase tracking-wider text-text2 mb-1">
          CURRENT HEIGHT
        </div>
        <div
          className="text-5xl font-bold font-mono text-accent tracking-tight"
          style={{ textShadow: '0 0 30px color-mix(in srgb, var(--color-accent) 30%, transparent)' }}
        >
          {showValue ? animated.toFixed(4) : '0.0000'}
        </div>
        <div
          className="text-sm font-medium text-accent mt-1 opacity-0"
          style={{ animation: 'revealUp 0.4s cubic-bezier(0.22, 1, 0.36, 1) 0.2s both' }}
        >
          {heightLabel(result.height_raw)}
        </div>
      </div>

      <div
        className="border border-border rounded-lg p-3 mb-4 text-center opacity-0"
        style={{ animation: 'revealUp 0.4s cubic-bezier(0.22, 1, 0.36, 1) 0.3s both' }}
      >
        <div className="text-[0.6rem] uppercase tracking-wider text-text2">
          RAW SCALE: <span className="font-mono font-semibold text-text">{String(result.scale)}</span>
        </div>
      </div>

      <div
        className="opacity-0"
        style={{ animation: 'revealUp 0.4s cubic-bezier(0.22, 1, 0.36, 1) 0.45s both' }}
      >
        <HeightBar value={result.height_raw} />
        <div className="mt-3 text-xs text-text2 text-center px-3 py-2 rounded-md bg-surface/60 border border-border">
          {nextSteps(result.height_raw)}
        </div>
      </div>
    </div>
  );
}
