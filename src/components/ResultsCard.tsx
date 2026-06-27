import { HeightBar } from './HeightBar';
import type { HeightResult } from '../types';

interface ResultsCardProps {
  result: HeightResult;
}

function ResultItem({ label, value, full = false }: { label: string; value: string; full?: boolean }) {
  return (
    <div
      className={`bg-card2 border border-border rounded-xl p-4 ${full ? 'col-span-full' : ''}`}
    >
      <div className="text-[0.7rem] uppercase tracking-[0.8px] text-text2 mb-1.5">
        {label}
      </div>
      <div className={`text-accent font-bold font-mono ${full ? 'text-2xl' : 'text-xl'}`}>
        {value}
      </div>
    </div>
  );
}

export function ResultsCard({ result }: ResultsCardProps) {
  return (
    <div className="bg-card border border-border rounded-2xl p-6 w-full max-w-md">
      <h2 className="text-base font-semibold mb-4 flex items-center gap-2">
        <span>📏</span> Height Results
      </h2>

      <div className="grid grid-cols-2 gap-3 max-[500px]:grid-cols-1">
        <ResultItem label="Current Height" value={result.current.toFixed(4)} full />
        <ResultItem label="Raw Height" value={String(result.height_raw)} />
        <ResultItem label="Raw Scale" value={String(result.scale)} />
        <ResultItem label="Tallest Possible" value={result.tallest.toFixed(4)} />
        <ResultItem label="Shortest Possible" value={result.shortest.toFixed(4)} />
      </div>

      <HeightBar value={result.current} />
    </div>
  );
}