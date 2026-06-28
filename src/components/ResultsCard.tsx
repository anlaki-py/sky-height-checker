import { HeightBar } from './HeightBar';
import type { HeightResult } from '../types';

interface ResultsCardProps {
  result: HeightResult;
}

export function ResultsCard({ result }: ResultsCardProps) {
  return (
    <div className="w-full max-w-md">
      <div className="flex gap-4 mb-4">
        <div className="flex-1 border border-border rounded-lg p-3.5">
          <div className="text-[0.65rem] uppercase tracking-wider text-text2 mb-0.5">
            CURRENT HEIGHT
          </div>
          <div className="text-xl font-bold font-mono text-accent">
            {result.height_raw.toFixed(4)}
          </div>
          <div className="text-[0.6rem] text-text2 mt-0.5">
            Changeable by spells
          </div>
        </div>
        <div className="flex-1 border border-border rounded-lg p-3.5">
          <div className="text-[0.65rem] uppercase tracking-wider text-text2 mb-0.5">
            RAW SCALE
          </div>
          <div className="text-xl font-bold font-mono text-accent">
            {String(result.scale)}
          </div>
          <div className="text-[0.6rem] text-text2 mt-0.5">
            Permanently set at account creation
          </div>
        </div>
      </div>

      <HeightBar value={result.height_raw} />
    </div>
  );
}
