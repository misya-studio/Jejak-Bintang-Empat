import { Award, Cloud, LogOut, RotateCcw, Shield, Trophy, User as UserIcon, X } from 'lucide-react';
import type { User } from 'firebase/auth';
import { isAdminUser } from '../lib/adminService';
import type { CareerArchiveRecord, SavedCareerPayload } from '../lib/careerCloudSync';
import { publicAsset } from '../utils/assetPath';

export function GoogleLogoIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

interface GoogleAccountModalProps {
  open: boolean;
  user: User | null;
  authBusy: boolean;
  authError: string | null;
  cloudSave: SavedCareerPayload | null;
  archives: CareerArchiveRecord[];
  hasActiveLocalGame: boolean;
  onSignIn: () => void;
  onSignOut: () => void;
  onLoadCloudSave: () => void;
  onUploadCurrentToCloud: () => void;
  onOpenAdmin?: () => void;
  onClose: () => void;
}

export function GoogleAccountModal({
  open,
  user,
  authBusy,
  authError,
  cloudSave,
  archives,
  hasActiveLocalGame,
  onSignIn,
  onSignOut,
  onLoadCloudSave,
  onUploadCurrentToCloud,
  onOpenAdmin,
  onClose,
}: GoogleAccountModalProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="google-account-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-lg border border-white/15 bg-[#151b18] text-[#eceee9] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <img
              src={publicAsset('assets/aistudio/1797873806202_3cf56fb0.jpg')}
              alt="Logo Jejak Bintang Empat"
              className="w-7 h-7 rounded object-contain bg-[#0e1417] border border-[#c8a24b]/35 shrink-0"
            />
            <h2
              id="google-account-modal-title"
              className="font-display text-xl font-semibold text-[#f5f6f2]"
            >
              Akun Google &amp; Simpan Cloud
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup panel akun Google"
            className="rounded-md p-1.5 text-[#98a299] hover:bg-white/10 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-5 overflow-y-auto">
          {authError && (
            <div
              role="alert"
              className="rounded-md border border-[#d64545]/50 bg-[#3a1616]/60 px-4 py-3 text-xs text-[#f8b4b4]"
            >
              {authError}
            </div>
          )}

          {!user ? (
            <div className="space-y-4">
              <div className="rounded-md border border-white/10 bg-[#101513] p-4 flex flex-col items-center text-center space-y-3">
                <img
                  src={publicAsset('assets/aistudio/1797873806202_3cf56fb0.jpg')}
                  alt="Cover Jejak Bintang Empat"
                  className="w-28 h-28 rounded-lg object-contain bg-[#0e1417] drop-shadow-[0_8px_20px_rgba(0,0,0,0.5)]"
                />
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#f3f4ef]">
                    <Cloud className="w-4 h-4 text-[#c8a24b]" />
                    <span>Main dengan Akun Google</span>
                  </div>
                  <p className="text-xs text-[#a6b0a8] leading-relaxed">
                    Masuk dengan Google agar progres pangkat, relasi komando, dan catatan karier
                    tamat tersimpan otomatis di akun Anda dan bisa dilanjutkan dari HP maupun PC.
                  </p>
                </div>
              </div>

              <button
                type="button"
                disabled={authBusy}
                onClick={onSignIn}
                className="w-full inline-flex items-center justify-center gap-2.5 px-4 py-3 rounded-md bg-white text-[#111513] text-sm font-semibold hover:bg-[#eef1ec] disabled:opacity-60 transition-colors"
              >
                <GoogleLogoIcon className="w-4 h-4" />
                <span>{authBusy ? 'Menghubungkan Akun...' : 'Masuk dengan Google'}</span>
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Signed-in Google Profile */}
              <div className="flex items-center justify-between gap-3 rounded-md border border-white/10 bg-[#101513] p-3.5">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-md bg-[#1e2823] border border-[#c8a24b]/40 flex items-center justify-center shrink-0">
                    <UserIcon className="w-5 h-5 text-[#c8a24b]" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[#f5f6f2] truncate">
                      {user.displayName || 'Perwira Google'}
                    </div>
                    <div className="text-xs text-[#98a299] truncate">
                      {user.email}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  disabled={authBusy}
                  onClick={onSignOut}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-white/15 bg-[#171e1a] text-xs font-medium text-[#d4dad5] hover:border-[#d64545]/60 hover:text-[#f8b4b4] disabled:opacity-60 transition-colors shrink-0"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Keluar</span>
                </button>
              </div>

              {onOpenAdmin && isAdminUser(user) && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenAdmin();
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md border border-[#c8a24b]/60 bg-[#2a2415] text-[#f5e3b0] text-xs font-semibold hover:bg-[#352d1a] transition-colors"
                >
                  <Shield className="w-4 h-4 text-[#e4c26f]" />
                  <span>Buka Panel Admin Game</span>
                </button>
              )}

              {/* Cloud Save Actions */}
              <div className="rounded-md border border-white/10 bg-[#101513] p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#c8a24b]">
                    Simpanan Karier Cloud
                  </span>
                  <Cloud className="w-4 h-4 text-[#c8a24b]" />
                </div>

                {cloudSave ? (
                  <div className="space-y-3">
                    <div className="text-xs text-[#d6dcd7] leading-relaxed">
                      Tersimpan atas nama{' '}
                      <span className="font-semibold text-white">
                        {cloudSave.campaign.payload.profil_pemain.nama}
                      </span>{' '}
                      —{' '}
                      <span className="font-semibold text-[#e4c26f]">
                        {cloudSave.campaign.payload.profil_pemain.pangkat}
                      </span>{' '}
                      (Tahun {cloudSave.campaign.payload.tahun_dinas} · Giliran{' '}
                      {cloudSave.campaign.payload.turn})
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        disabled={authBusy}
                        onClick={onLoadCloudSave}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#c8a24b] text-[#0e1211] text-xs font-semibold hover:bg-[#d8b45e] disabled:opacity-60 transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Muat Karier Cloud Ini</span>
                      </button>
                      {hasActiveLocalGame && (
                        <button
                          type="button"
                          disabled={authBusy}
                          onClick={onUploadCurrentToCloud}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-white/15 bg-[#151b18] text-xs font-medium text-[#eceee9] hover:border-[#c8a24b]/60 disabled:opacity-60 transition-colors"
                        >
                          <Cloud className="w-3.5 h-3.5 text-[#c8a24b]" />
                          <span>Timpa dengan Sesi Sekarang</span>
                        </button>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    <p className="text-xs text-[#98a299]">
                      Belum ada simpanan karier di akun Google ini.
                    </p>
                    {hasActiveLocalGame && (
                      <button
                        type="button"
                        disabled={authBusy}
                        onClick={onUploadCurrentToCloud}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#c8a24b] text-[#0e1211] text-xs font-semibold hover:bg-[#d8b45e] disabled:opacity-60 transition-colors"
                      >
                        <Cloud className="w-3.5 h-3.5" />
                        <span>Simpan Sesi Sekarang ke Akun Google</span>
                      </button>
                    )}
                  </div>
                )}
              </div>

              {/* Completed Career Archives */}
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#c8a24b]">
                  <Trophy className="w-3.5 h-3.5" />
                  <span>Arsip Karier Tamat ({archives.length})</span>
                </div>

                {archives.length === 0 ? (
                  <p className="text-xs text-[#98a299] rounded-md border border-white/10 bg-[#101513] p-3.5">
                    Belum ada riwayat karier yang diselesaikan pada akun ini. Tuntaskan masa dinas hingga akhir untuk mencatat rekor Anda di sini.
                  </p>
                ) : (
                  <ul className="space-y-2 max-h-52 overflow-y-auto pr-1">
                    {archives.map((item) => (
                      <li
                        key={item.archiveId}
                        className="rounded-md border border-white/10 bg-[#101513] px-3.5 py-2.5 text-xs space-y-1"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-[#f3f4ef] truncate">
                            {item.playerName} · {item.finalRank}
                          </span>
                          <span
                            className={`font-semibold shrink-0 ${
                              item.statusGame === 'MENANG'
                                ? 'text-[#7be0ab]'
                                : 'text-[#f2bc7d]'
                            }`}
                          >
                            {item.statusGame === 'MENANG'
                              ? item.finalJabatan.toLowerCase().includes('kapolri')
                                ? 'Kapolri'
                                : 'Panglima TNI'
                              : 'Purna Tugas'}
                          </span>
                        </div>
                        <div className="text-[#9ea8a0] truncate">{item.finalJabatan}</div>
                        <div className="flex items-center justify-between text-[11px] text-[#8e9890]">
                          <span>
                            Usia {item.finalUsia} thn · {item.totalTurns} giliran · Nilai {item.avgStat}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[#d4b05c]">
                            <Award className="w-3 h-3" />
                            {item.honorsCount} tanda jasa
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
