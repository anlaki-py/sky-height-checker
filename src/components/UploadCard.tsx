import { useRef, useCallback, useState } from 'react';

interface UploadCardProps {
  onFile: (file: File) => void;
  onURL: (url: string) => void;
  error: string | null;
  loading: boolean;
  previewUrl: string | null;
  onClear: () => void;
}

export function UploadCard({ onFile, onURL, error, loading, previewUrl, onClear }: UploadCardProps) {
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
    if (loading) return;
    fileInputRef.current?.click();
  }, [loading]);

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
          loading ? 'opacity-60 pointer-events-none' : ''
        } ${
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

      {loading && (
        <div className="flex items-center justify-center gap-2 py-2 px-3 text-sm mt-3 text-accent">
          <span className="inline-block w-3.5 h-3.5 border-2 border-current border-r-transparent rounded-full animate-spin" />
          Scanning QR Code...
        </div>
      )}

      {error && !loading && (
        <div className="flex items-start justify-between gap-3 py-2 px-3 text-sm mt-3 text-error">
          <span>{error}</span>
          <button
            type="button"
            onClick={onClear}
            className="shrink-0 text-text2 hover:text-text transition-colors underline underline-offset-2"
          >
            Clear
          </button>
        </div>
      )}

      {previewUrl && !loading && (
        <div className="mt-4">
          <div className="relative rounded-lg overflow-hidden border border-border bg-surface">
            <img
              src={previewUrl}
              alt="Uploaded QR code preview"
              className="block w-full max-h-64 object-contain"
            />
            <button
              type="button"
              onClick={onClear}
              aria-label="Remove preview"
              className="absolute top-2 right-2 inline-flex items-center justify-center w-7 h-7 rounded-full bg-black/60 text-white text-sm hover:bg-black/80 transition-colors"
            >
              ×
            </button>
          </div>
          <div className="text-[0.65rem] text-text2 text-center mt-1.5">
            Preview of the uploaded image
          </div>
        </div>
      )}
    </div>
  );
}
