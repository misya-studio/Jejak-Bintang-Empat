import {
  Award,
  ChevronRight,
  History,
  Landmark,
  Maximize2,
  Medal,
  Minimize2,
  Monitor,
  Network,
  RotateCcw,
  Shield,
  Smartphone,
  Target,
  User as UserIcon,
  X,
} from 'lucide-react';
import type { User } from 'firebase/auth';
import { isAdminUser } from '../lib/adminService';
import { GoogleLogoIcon } from './GoogleAccountModal';
import { PWAInstallButton } from './PWAInstallButton';

interface AndroidMenuSheetProps {
  open: boolean;
  user: User | null;
  playMode: 'pc' | 'hp';
  isMaximized: boolean;
  earnedHonorsCount: number;
  totalHonorsCount: number;
  historyCount: number;
  onClose: () => void;
  onOpenModal: (
    mode: 'history' | 'ranks' | 'structure' | 'roadmap' | 'honors' | 'politics',
  ) => void;
  onOpenAccount: () => void;
  onOpenAdmin?: () => void;
  onChangePlayMode: (mode: 'pc' | 'hp') => void;
  onToggleMaximize: () => void;
  onResetToTitle: () => void;
}

export function AndroidMenuSheet({
  open,
  user,
  playMode,
  isMaximized,
  earnedHonorsCount,
  totalHonorsCount,
  historyCount,
  onClose,
  onOpenModal,
  onOpenAccount,
  onOpenAdmin,
  onChangePlayMode,
  onToggleMaximize,
  onResetToTitle,
}: AndroidMenuSheetProps) {
  if (!open) return null;

  const commandLinks: Array<{
    id: 'structure' | 'politics' | 'roadmap' | 'honors' | 'history' | 'ranks';
    title: string;
    subtitle: string;
    icon: typeof Network;
  }> = [
    {
      id: 'structure',
      title: 'Strukturan Komando',
      subtitle: 'Bagan atasan, rekan sejawat, & bawahan',
      icon: Network,
    },
    {
      id: 'politics',
      title: 'Relasi & Dukungan Politik',
      subtitle: 'Koalisi elit & kepercayaan masyarakat',
      icon: Landmark,
    },
    {
      id: 'roadmap',
      title: 'Peta Target Promosi',
      subtitle: 'Syarat kenaikan pangkat berikutnya',
      icon: Target,
    },
    {
      id: 'honors',
      title: 'Tanda Kehormatan & Piagam',
      subtitle: `${earnedHonorsCount} dari ${totalHonorsCount} telah diraih`,
      icon: Medal,
    },
    {
      id: 'history',
      title: 'Riwayat Karier',
      subtitle: `${historyCount} keputusan tercatat`,
      icon: History,
    },
    {
      id: 'ranks',
      title: 'Hierarki Pangkat',
      subtitle: 'Tangga kepangkatan & tunjangan',
      icon: Award,
    },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Menu Komando Android"
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[440px] max-h-[86vh] flex flex-col rounded-t-3xl border-t border-x border-white/15 bg-[#121715] text-[#eceee9] shadow-2xl sheet-slide-up overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="pt-3 pb-2 px-5 flex flex-col items-center border-b border-white/10 shrink-0">
          <div className="h-1 w-10 rounded-full bg-white/20 mb-2.5" />
          <div className="w-full flex items-center justify-between gap-3">
            <h2 className="font-display text-xl font-semibold text-[#f5f6f2]">
              Menu Komando
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup menu"
              className="min-w-[44px] min-h-[44px] -mr-2 inline-flex items-center justify-center rounded-xl text-[#9ea8a0] hover:text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto px-4 py-4 space-y-4 pb-safe">
          {/* Install Android App Row */}
          <PWAInstallButton variant="menu-row" />

          {/* Main Command Features List */}
          <div className="rounded-2xl border border-white/10 bg-[#171e1a] divide-y divide-white/8 overflow-hidden">
            {commandLinks.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenModal(item.id);
                  }}
                  className="w-full min-h-[58px] px-4 py-3 flex items-center gap-3 text-left hover:bg-white/5 active:bg-white/8 transition-colors"
                >
                  <span className="w-9 h-9 rounded-xl bg-[#0f1412] border border-white/10 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-[#c8a24b]" />
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block text-sm font-semibold text-[#f3f4ef] truncate">
                      {item.title}
                    </span>
                    <span className="block text-xs text-[#98a299] truncate">
                      {item.subtitle}
                    </span>
                  </span>
                  <ChevronRight className="w-4 h-4 text-[#7c867e] shrink-0" />
                </button>
              );
            })}
          </div>

          {onOpenAdmin && isAdminUser(user) && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenAdmin();
              }}
              className="w-full min-h-[56px] px-4 py-3 rounded-2xl border border-[#c8a24b]/50 bg-[#211d13] flex items-center gap-3 text-left hover:bg-[#2a2415] active:scale-[0.99] transition"
            >
              <span className="w-9 h-9 rounded-xl bg-[#2f2817] border border-[#c8a24b]/40 flex items-center justify-center shrink-0">
                <Shield className="w-4 h-4 text-[#e4c26f]" />
              </span>
              <span className="flex-1 min-w-0">
                <span className="block text-sm font-semibold text-[#f5e3b0] truncate">
                  Panel Admin Game
                </span>
                <span className="block text-xs text-[#b9a774] truncate">
                  Pantau email login &amp; progres karier pemain
                </span>
              </span>
              <ChevronRight className="w-4 h-4 text-[#c8a24b] shrink-0" />
            </button>
          )}

          {/* Account Row */}
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenAccount();
            }}
            className="w-full min-h-[56px] px-4 py-3 rounded-2xl border border-white/10 bg-[#171e1a] flex items-center gap-3 text-left hover:bg-white/5 active:scale-[0.99] transition"
          >
            <span className="w-9 h-9 rounded-xl bg-[#0f1412] border border-white/10 flex items-center justify-center shrink-0">
              {user ? (
                <UserIcon className="w-4 h-4 text-[#c8a24b]" />
              ) : (
                <GoogleLogoIcon className="w-4 h-4" />
              )}
            </span>
            <span className="flex-1 min-w-0">
              <span className="block text-sm font-semibold text-[#f3f4ef] truncate">
                {user ? user.displayName || 'Akun Google' : 'Masuk Akun Google'}
              </span>
              <span className="block text-xs text-[#98a299] truncate">
                {user ? user.email : 'Sinkronisasi progres cloud & arsip tamat'}
              </span>
            </span>
            <ChevronRight className="w-4 h-4 text-[#7c867e] shrink-0" />
          </button>

          {/* Display Preferences */}
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => {
                const next = playMode === 'hp' ? 'pc' : 'hp';
                onChangePlayMode(next);
                onClose();
              }}
              className="min-h-[48px] px-3 py-2.5 rounded-xl border border-white/10 bg-[#171e1a] inline-flex items-center justify-center gap-2 text-xs font-semibold text-[#dce2dd] active:scale-[0.98] transition"
            >
              {playMode === 'hp' ? (
                <>
                  <Monitor className="w-4 h-4 text-[#c8a24b]" />
                  <span>Mode PC Lebar</span>
                </>
              ) : (
                <>
                  <Smartphone className="w-4 h-4 text-[#c8a24b]" />
                  <span>Mode Android</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onToggleMaximize}
              className="min-h-[48px] px-3 py-2.5 rounded-xl border border-white/10 bg-[#171e1a] inline-flex items-center justify-center gap-2 text-xs font-semibold text-[#dce2dd] active:scale-[0.98] transition"
            >
              {isMaximized ? (
                <>
                  <Minimize2 className="w-4 h-4 text-[#c8a24b]" />
                  <span>Keluar Full</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-4 h-4 text-[#c8a24b]" />
                  <span>Layar Penuh</span>
                </>
              )}
            </button>
          </div>

          {/* Return to Title / New Career */}
          <button
            type="button"
            onClick={() => {
              onClose();
              onResetToTitle();
            }}
            className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#c8a24b] text-[#0e1211] inline-flex items-center justify-center gap-2 text-sm font-semibold active:scale-[0.98] transition-transform"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Kembali ke Layar Awal / Karier Baru</span>
          </button>
        </div>
      </div>
    </div>
  );
}
