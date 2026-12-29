import { useState } from 'react';
import { Download, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { tacticalAudio } from '../utils/audio';

interface PWAInstallButtonProps {
  variant?: 'banner' | 'menu-row' | 'compact';
  className?: string;
}

export function PWAInstallButton({
  variant = 'banner',
  className = '',
}: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, isAndroid, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handlePress = async () => {
    tacticalAudio.playClick();
    if (isInstallable) {
      await install();
      return;
    }
    setShowGuide(true);
  };

  const buttonLabel = isIOS
    ? 'Pasang di iPhone / iPad'
    : 'Pasang Game di Android';

  return (
    <>
      {variant === 'menu-row' ? (
        <button
          type="button"
          onClick={handlePress}
          className={`w-full min-h-[48px] flex items-center gap-3 rounded-xl border border-[#c8a24b]/40 bg-[#18201b] px-4 py-3 text-left text-sm font-semibold text-[#f5e3b0] active:scale-[0.99] transition-transform ${className}`}
        >
          <span className="w-9 h-9 rounded-lg bg-[#c8a24b]/20 flex items-center justify-center shrink-0">
            <Download className="w-4 h-4 text-[#c8a24b]" />
          </span>
          <span className="flex-1 min-w-0">
            <span className="block truncate">{buttonLabel}</span>
            <span className="block text-[11px] font-normal text-[#a6b0a8]">
              Main layar penuh &amp; tetap berjalan offline
            </span>
          </span>
        </button>
      ) : variant === 'compact' ? (
        <button
          type="button"
          onClick={handlePress}
          className={`inline-flex items-center justify-center gap-1.5 min-h-[36px] px-3 rounded-lg border border-[#c8a24b]/50 bg-[#18201b] text-xs font-semibold text-[#f5e3b0] hover:border-[#c8a24b] active:scale-[0.98] transition ${className}`}
        >
          <Download className="w-3.5 h-3.5 text-[#c8a24b] shrink-0" />
          <span className="whitespace-nowrap">Pasang</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={handlePress}
          className={`w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-[#c8a24b]/45 bg-[#161e19] text-sm font-semibold text-[#f5e3b0] hover:border-[#c8a24b] hover:bg-[#1c2620] active:scale-[0.98] transition ${className}`}
        >
          <Smartphone className="w-4 h-4 text-[#c8a24b] shrink-0" />
          <span>{buttonLabel}</span>
        </button>
      )}

      {showGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Panduan pemasangan aplikasi"
          className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-xs"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="w-full max-w-md rounded-t-3xl sm:rounded-2xl border border-white/15 bg-[#151b18] p-5 pb-safe text-[#eceee9] sheet-slide-up shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-white/20 sm:hidden" />
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-xl font-semibold text-[#f5f6f2]">
                  {isIOS
                    ? 'Pasang di Layar Utama iOS'
                    : 'Pasang ke Layar Utama Android'}
                </h3>
                <p className="mt-1 text-xs text-[#9ea8a0]">
                  Mainkan seperti aplikasi game Android layar penuh tanpa bilah browser.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="Tutup panduan"
                className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-xl text-[#9ea8a0] hover:text-white hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {isIOS ? (
              <ol className="mt-4 space-y-2.5 text-sm text-[#d7ded8] list-decimal list-inside">
                <li>
                  Ketuk tombol <strong className="text-[#f5e3b0]">Bagikan (Share)</strong> di Safari.
                </li>
                <li>
                  Gulir ke bawah lalu pilih <strong className="text-[#f5e3b0]">Tambahkan ke Layar Utama</strong>.
                </li>
                <li>
                  Ketuk <strong className="text-[#f5e3b0]">Tambah</strong> untuk membuat ikon game Jejak Bintang Empat.
                </li>
              </ol>
            ) : (
              <ol className="mt-4 space-y-2.5 text-sm text-[#d7ded8] list-decimal list-inside">
                <li>
                  {isAndroid
                    ? 'Buka menu titik tiga (⋮) di pojok kanan atas Chrome Android.'
                    : 'Buka game ini di Google Chrome Android untuk pemasangan otomatis.'}
                </li>
                <li>
                  Pilih <strong className="text-[#f5e3b0]">Instal aplikasi</strong> atau{' '}
                  <strong className="text-[#f5e3b0]">Tambahkan ke layar utama</strong>.
                </li>
                <li>
                  Ketuk <strong className="text-[#f5e3b0]">Instal</strong> — ikon Jejak Bintang Empat siap dimainkan layar penuh &amp; offline.
                </li>
              </ol>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-5 w-full min-h-[48px] rounded-xl bg-[#c8a24b] text-[#0e1211] text-sm font-semibold active:scale-[0.98] transition-transform"
            >
              Mengerti
            </button>
          </div>
        </div>
      )}
    </>
  );
}
