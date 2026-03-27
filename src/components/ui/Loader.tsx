interface LoaderProps {
  variant?: 'fullscreen' | 'inline' | 'button';
  label?: string;
}

export default function Loader({ variant = 'inline', label = 'Initializing' }: LoaderProps) {
  // Fullscreen Overlay for Page Transitions
  if (variant === 'fullscreen') {
    return (
      <div className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center gap-8">
        <div className="relative w-24 h-24">
          {/* Outer Rotating Ring */}
          <div className="absolute inset-0 border-t-2 border-r-2 border-blue-600 rounded-full animate-spin duration-700" />
          {/* Inner Pulsing Core */}
          <div className="absolute inset-4 bg-black rounded-full animate-pulse" />
        </div>
        <div className="flex flex-col items-center gap-2">
          <p className="text-[10px] font-black uppercase tracking-[0.5em] text-black animate-pulse">
            {label}
          </p>
          <div className="w-32 h-[1px] bg-gray-100 relative overflow-hidden">
            <div className="absolute inset-y-0 bg-blue-600 w-1/3 animate-shimmer" />
          </div>
        </div>
      </div>
    );
  }

  // Button Loader (Minimalist)
  if (variant === 'button') {
    return (
      <div className="flex items-center gap-3">
        <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        <span className="text-[8px] font-black uppercase tracking-widest">Processing</span>
      </div>
    );
  }

  // Default Inline Loader (For Cards or Tables)
  return (
    <div className="flex flex-col items-center justify-center p-12 gap-4">
      <div className="flex gap-1">
        <div className="w-1 h-4 bg-gray-100 animate-bounce [animation-delay:-0.3s]" />
        <div className="w-1 h-4 bg-blue-600 animate-bounce [animation-delay:-0.15s]" />
        <div className="w-1 h-4 bg-gray-100 animate-bounce" />
      </div>
      <p className="text-[9px] font-black uppercase tracking-[0.3em] text-gray-300">
        Syncing Data
      </p>
    </div>
  );
}