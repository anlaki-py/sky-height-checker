export function ResultSkeleton() {
  const shimmer = 'bg-surface animate-pulse bg-[length:200%_100%] bg-[position:-200%_0]';
  const shimmerStyle = {
    backgroundImage:
      'linear-gradient(90deg, transparent 0%, color-mix(in srgb, var(--color-accent) 18%, transparent) 50%, transparent 100%)',
    animation: 'shimmer 1.6s ease-in-out infinite',
  };
  return (
    <div className="w-full max-w-md">
      <div className="border border-border rounded-lg p-5 mb-3 text-center bg-surface/70 backdrop-blur-sm">
        <div className="text-[0.65rem] uppercase tracking-wider text-text2 mb-1">
          CURRENT HEIGHT
        </div>
        <div className={`mx-auto h-12 w-40 rounded-md ${shimmer}`} style={shimmerStyle} />
        <div className={`mx-auto mt-2 h-3 w-28 rounded ${shimmer}`} style={shimmerStyle} />
      </div>

      <div className="border border-border rounded-lg p-3 mb-4">
        <div className={`h-3 w-40 rounded ${shimmer}`} style={shimmerStyle} />
      </div>

      <div className="space-y-2">
        <div className={`h-3 w-full rounded ${shimmer}`} style={shimmerStyle} />
        <div className={`h-4 w-full rounded ${shimmer}`} style={shimmerStyle} />
        <div className={`mx-auto h-8 w-2/3 rounded ${shimmer}`} style={shimmerStyle} />
      </div>
    </div>
  );
}
