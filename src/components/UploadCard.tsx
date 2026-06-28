import { useRef, useCallback, useState } from 'react';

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
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;
      if (files?.length) onFile(files[0]);
      if (e.target === fileInputRef.current) e.target.value = '';
    },
    [onFile],
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
  }, []);

  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      if (e.dataTransfer.files.length) onFile(e.dataTransfer.files[0]);
    },
    [onFile],
  );

  const handleDropClick = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleDropKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        fileInputRef.current?.click();
      }
    },
    [],
  );

  const handleURLSubmit = useCallback(() => {
    if (urlInputRef.current) onURL(urlInputRef.current.value);
  }, [onURL]);

  return (
    <div className="w-full max-w-md">
      <div
        role="button"
        tabIndex={0}
        aria-label="Upload QR code image"
        onClick={handleDropClick}
        onKeyDown={handleDropKeyDown}
        onDragOver={handleDragOver}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
          isDragging
            ? 'border-accent bg-accent/5'
            : 'border-border hover:border-accent'
        }`}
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

      <button
        type="button"
        onClick={() => cameraInputRef.current?.click()}
        disabled={loading}
        className="block w-full mt-3 py-2.5 bg-surface border border-border rounded-lg text-sm text-text cursor-pointer transition-colors hover:bg-border disabled:opacity-40 disabled:cursor-not-allowed"
        aria-label="Take a photo with your camera"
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
        aria-hidden="true"
      />

      <div className="mt-3 flex gap-2.5">
        <label htmlFor="url-input" className="sr-only">Outfit QR URL</label>
        <input
          ref={urlInputRef}
          id="url-input"
          type="text"
          placeholder="https://sky.thatg.co/o=..."
          onKeyDown={(e) => e.key === 'Enter' && handleURLSubmit()}
          className="flex-1 bg-surface border border-border rounded-lg px-3.5 py-2.5 text-text text-sm outline-none transition-colors focus:border-accent placeholder:text-text2"
        />
        <button
          type="button"
          onClick={handleURLSubmit}
          disabled={loading}
          className="px-4 py-2.5 bg-accent text-white text-sm font-medium rounded-lg hover:bg-accent2 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Decode
        </button>
      </div>

      {(error || loading) && (
        <div
          className={`flex items-center justify-center gap-2 py-2 px-3 text-sm mt-3 ${
            error ? 'text-error' : 'text-accent'
          }`}
        >
          {loading ? (
            <>
              <span className="inline-block w-3.5 h-3.5 border-2 border-current border-r-transparent rounded-full animate-spin" />
              Scanning QR Code...
            </>
          ) : (
            error
          )}
        </div>
      )}
    </div>
  );
}
