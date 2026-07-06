interface ErrorBannerProps {
  message: string;
  onClear: () => void;
}

export function ErrorBanner({ message, onClear }: ErrorBannerProps) {
  return (
    <div
      role="alert"
      className="flex items-start gap-3 p-3.5 mt-3 rounded-lg border border-error/40 bg-error/10 text-error text-sm"
      style={{ animation: 'revealUp 0.3s ease-out both' }}
    >
      <svg
        viewBox="0 0 24 24"
        className="shrink-0 w-5 h-5 mt-0.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <circle cx="12" cy="16" r="0.5" fill="currentColor" />
      </svg>
      <p className="flex-1 leading-relaxed">{message}</p>
      <button
        type="button"
        onClick={onClear}
        aria-label="Dismiss error"
        className="shrink-0 text-error/70 hover:text-error transition-colors p-0.5 -mt-0.5"
      >
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
    </div>
  );
}
