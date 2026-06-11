import { Loader2 } from 'lucide-react';

export function LoadingSpinner() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-bg">
      <Loader2 size={32} className="text-primary-600 animate-spin" />
    </div>
  );
}
