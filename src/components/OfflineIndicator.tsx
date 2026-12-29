import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 left-1/2 -translate-x-1/2 z-[60] inline-flex items-center gap-2 rounded-full border border-[#d9822b]/50 bg-[#251b14]/95 backdrop-blur-md px-3.5 py-2 text-xs font-medium text-[#f5c794] shadow-lg whitespace-nowrap"
    >
      <WifiOff className="w-3.5 h-3.5 shrink-0" />
      <span>Mode Offline — Progres tersimpan lokal</span>
    </div>
  );
}
