import { Check } from 'lucide-react';

export default function Toast({ message }: { message: string | null }) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className={`pointer-events-none fixed bottom-6 left-1/2 z-[200] -translate-x-1/2 transition-all duration-200 ${
        message ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
      }`}
    >
      {message && (
        <div className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-surface-elevated/95 px-4 py-2.5 text-xs font-medium text-white shadow-2xl shadow-black/60 backdrop-blur-xl">
          <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
          <span>{message}</span>
        </div>
      )}
    </div>
  );
}
