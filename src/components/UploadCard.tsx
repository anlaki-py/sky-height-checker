import { useRef, useCallback } from 'react';

interface UploadCardProps {
  onFile: (file: File) => void;
  onURL: (url: string) => void;
  error: string | null;
  loading: boolean;
}

export function UploadCard({ onFile, onURL, error, loading }: UploadCardProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const urlInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;
      if (files?.length) onFile(files[0]);
      if (e.target === fileInputRef.current) e.target.value = '';
    },
    [onFile],
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      if (e.dataTransfer.files.length) onFile(e.dataTransfer.files[0]);
    },
    [onFile],
  );

  const handleURLSubmit = useCallback(() => {
    if (urlInputRef.current) onURL(urlInputRef.current.value);
  }, [onURL]);

  return (
    <div className="w-full max-w-md">
      {/* Drop zone */}
      <div
        onClick={() => fileInputRef.current?.click()}
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
        className="border border-dashed border-border rounded-lg p-8 text-center cursor-pointer transition-colors hover:border-accent"
      >
        <p className="text-text2 text-sm">
          Tap to upload or drag & drop your Outfit QR Code screenshot
        </p>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/png,image/jpeg,image/jpg,image/gif,image/webp,image/bmp,image/avif"
          className="hidden"
          onChange={handleFileChange}
        />
      </div>

      {/* Camera button */}
      <button
        onClick={() => cameraInputRef.current?.click()}
        disabled={loading}
        className="block w-full mt-3 py-2.5 bg-surface border border-border rounded-lg text-sm text-text cursor-pointer transition-colors hover:bg-border disabled:opacity-40 disabled:cursor-not-allowed"
      >
        Take Photo
      </button>
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={handleFileChange}
      />

      {/* URL input */}
      <div className="mt-3 flex gap-2.5">
        <input
          ref={urlInputRef}
          type="text"
          placeholder="https://sky.thatg.co/o=..."
          onKeyDown={(e) => e.key === 'Enter' && handleURLSubmit()}
          className="flex-1 bg-surface border border-border rounded-lg px-3.5 py-2.5 text-text text-sm outline-none transition-colors focus:border-accent placeholder:text-text2"
        />
      </div>

      {/* Status */}
      {(error || loading) && (
        <div
          className={`text-center py-2 px-3 text-sm mt-3 ${
            error
              ? 'text-error'
              : 'text-accent'
          }`}
        >
          {error || 'Scanning QR Code...'}
        </div>
      )}
    </div>
  );
}
