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
    <div className="bg-card border border-border rounded-2xl p-6 w-full max-w-md">
      <h2 className="text-base font-semibold mb-4 flex items-center gap-2">
        <span>📷</span> Upload QR Code
      </h2>

      {/* Drop zone */}
      <div
        onClick={() => fileInputRef.current?.click()}
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
        className="border-2 border-dashed border-border rounded-xl p-10 text-center cursor-pointer transition-colors hover:border-accent hover:bg-accent/5"
      >
        <p className="text-text2 text-sm leading-relaxed">
          <strong className="text-accent">Tap to upload</strong> or drag & drop
          <br />
          your Outfit QR Code screenshot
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
        className="block w-full mt-4 py-3 bg-accent text-bg border-none rounded-xl text-sm font-semibold cursor-pointer transition-opacity hover:opacity-85 disabled:opacity-40 disabled:cursor-not-allowed"
      >
        📸 Take Photo
      </button>
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={handleFileChange}
      />

      {/* Divider */}
      <div className="flex items-center gap-3 my-5 text-text2 text-xs uppercase tracking-wider">
        <span className="flex-1 h-px bg-border" />
        or paste link
        <span className="flex-1 h-px bg-border" />
      </div>

      {/* URL input */}
      <div className="flex gap-2.5">
        <input
          ref={urlInputRef}
          type="text"
          placeholder="https://sky.thatg.co/o=..."
          onKeyDown={(e) => e.key === 'Enter' && handleURLSubmit()}
          className="flex-1 bg-card2 border border-border rounded-lg px-3.5 py-2.5 text-text text-sm outline-none transition-colors focus:border-accent placeholder:text-text2"
        />
      </div>

      {/* Status */}
      {(error || loading) && (
        <div
          className={`text-center py-2 px-3 rounded-lg text-sm mt-3 ${
            error
              ? 'bg-[rgba(255,82,82,0.1)] text-error'
              : 'bg-[rgba(245,197,66,0.1)] text-accent'
          }`}
        >
          {error || 'Scanning QR Code...'}
        </div>
      )}
    </div>
  );
}