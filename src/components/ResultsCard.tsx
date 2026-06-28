import { HeightBar } from './HeightBar';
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

interface ResultsCardProps {
  result: HeightData;
}

export function ResultsCard({ result }: ResultsCardProps) {
  return (
    <div className="w-full max-w-md">
      <div className="border border-border rounded-lg p-5 mb-3 text-center">
        <div className="text-[0.65rem] uppercase tracking-wider text-text2 mb-1">
          CURRENT HEIGHT
        </div>
        <div className="text-5xl font-bold font-mono text-accent tracking-tight">
          {result.height_raw.toFixed(4)}
        </div>
        <div className="text-xs font-medium text-accent mt-1">
          {heightLabel(result.height_raw)}
        </div>
      </div>

      <div className="border border-border rounded-lg p-3 mb-4 text-center">
        <div className="text-[0.6rem] uppercase tracking-wider text-text2">
          RAW SCALE: <span className="font-mono font-semibold text-text">{String(result.scale)}</span>
        </div>
      </div>

      <HeightBar value={result.height_raw} />
    </div>
  );
}
