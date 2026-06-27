import { useQR } from './hooks/useQR';
import { UploadCard } from './components/UploadCard';
import { ResultsCard } from './components/ResultsCard';

export default function App() {
  const { canvasRef, result, error, loading, processFile, processURL } = useQR();

  return (
    <div
      className="min-h-screen flex flex-col items-center px-4 py-6 pb-12"
      style={{
        backgroundImage: 'radial-gradient(ellipse at 50% 0%, #1a2240 0%, transparent 70%)',
      }}
    >
      <h1
        className="text-[1.6rem] font-bold mb-1"
        style={{
          background: 'linear-gradient(135deg, #f5c542, #ffe0a0)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}
      >
        ✨ Sky: CotL Height Tool
      </h1>
      <p className="text-sm text-text2 mb-7">Decode your Sky kid's height from the Outfit QR Code</p>

      <UploadCard onFile={processFile} onURL={processURL} error={error} loading={loading} />

      {result && <div className="mt-5 w-full max-w-md"><ResultsCard result={result} /></div>}

      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}