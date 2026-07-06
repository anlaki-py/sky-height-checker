import { lazy, Suspense } from 'react';
import { useQR } from './hooks/useQR';
import { UploadCard } from './components/UploadCard';
import { ResultSkeleton } from './components/ResultSkeleton';

const ResultsCard = lazy(() =>
  import('./components/ResultsCard').then((m) => ({ default: m.ResultsCard })),
);

export default function App() {
  const { canvasRef, result, error, loading, previewUrl, processFile, processURL, reset } = useQR();

  return (
    <div className="min-h-screen flex flex-col items-center px-4 py-8">
      <h1 className="text-xl font-bold mb-1 text-text">
        Sky Height Checker
      </h1>
      <p className="text-sm text-text2 mb-6">Decode your Sky kid's height from the Outfit QR Code</p>

      <UploadCard
        onFile={processFile}
        onURL={processURL}
        error={error}
        loading={loading}
        previewUrl={previewUrl}
        onClear={reset}
      />

      <div className="mt-5 w-full max-w-md">
        {loading && <ResultSkeleton />}
        {result && !loading && (
          <Suspense fallback={<ResultSkeleton />}><ResultsCard result={result} /></Suspense>
        )}
      </div>

      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}
