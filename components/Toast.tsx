import { CheckCircle2 } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      data-testid="toast-notification"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-full border border-black/[0.08] bg-white/95 px-4 py-2.5 text-xs sm:text-sm font-medium text-slate-900 shadow-lg backdrop-blur-md dark:border-white/[0.1] dark:bg-zinc-900/95 dark:text-zinc-50"
    >
      <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500 shrink-0" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}
