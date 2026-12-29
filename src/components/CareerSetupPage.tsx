import { useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  Anchor,
  ArrowLeft,
  ChevronRight,
  Cloud,
  Lock,
  LogOut,
  Maximize2,
  Minimize2,
  Monitor,
  Plane,
  RotateCcw,
  Shield,
  ShieldCheck,
  Smartphone,
  Trophy,
  User as UserIcon,
} from 'lucide-react';
import {
  MATRA_LIST,
  MATRA_META,
  normalizeMatra,
} from '../data/matraProfile';
import { publicAsset } from '../utils/assetPath';
import type { CareerArchiveRecord } from '../lib/careerCloudSync';
import type { MatraTNI, PlayerInitConfig, TurnPayload } from '../types/game';
import { tacticalAudio } from '../utils/audio';
import { GoogleLogoIcon } from './GoogleAccountModal';

interface CareerSetupPageProps {
  initialMatra: MatraTNI;
  onBack: () => void;
  onStartNew: (config: PlayerInitConfig) => void;
  onResumeSaved: () => void;
  savedGame: TurnPayload | null;
  savedSource: 'cloud' | 'local' | null;
  isLoading: boolean;
  errorMsg: string | null;
  playMode: 'pc' | 'hp';
  onChangePlayMode: (mode: 'pc' | 'hp') => void;
  isMaximized?: boolean;
  onToggleMaximize?: () => void;
  user: User | null;
  authReady: boolean;
  authBusy: boolean;
  authError: string | null;
  archives: CareerArchiveRecord[];
  onSignInGoogle: () => void;
  onSignOutGoogle: () => void;
  onOpenAccountModal: () => void;
}

const MATRA_ICONS: Record<MatraTNI, typeof Shield> = {
  'TNI AD': Shield,
  'TNI AL': Anchor,
  'TNI AU': Plane,
  Polri: ShieldCheck,
};

export function CareerSetupPage({
  initialMatra,
  onBack,
  onStartNew,
  onResumeSaved,
  savedGame,
  savedSource,
  isLoading,
  errorMsg,
  playMode,
  onChangePlayMode,
  isMaximized = false,
  onToggleMaximize,
  user,
  authReady,
  authBusy,
  authError,
  archives,
  onSignInGoogle,
  onSignOutGoogle,
  onOpenAccountModal,
}: CareerSetupPageProps) {
  const [nama, setNama] = useState('Pratama Wijaya');
  const [nameEdited, setNameEdited] = useState(false);
  const [matra, setMatra] = useState<MatraTNI>(initialMatra);
  const [kecabangan, setKecabangan] = useState<string>(
    MATRA_META[initialMatra].kecabanganList[0],
  );
  const [jalurAwal, setJalurAwal] = useState<'PRASPA_LETDA' | 'TARUNA_AKMIL'>(
    'PRASPA_LETDA',
  );
  const [loginHint, setLoginHint] = useState<string | null>(null);

  const meta = MATRA_META[matra];
  const savedMatra = savedGame ? normalizeMatra(savedGame.profil_pemain.matra) : null;

  useEffect(() => {
    setMatra(initialMatra);
    setKecabangan(MATRA_META[initialMatra].kecabanganList[0]);
  }, [initialMatra]);

  useEffect(() => {
    if (user?.displayName && !nameEdited && nama === 'Pratama Wijaya') {
      setNama(user.displayName.slice(0, 60));
    }
    if (user && loginHint) {
      setLoginHint(null);
    }
  }, [user, nameEdited, nama, loginHint]);

  const handleSelectMatra = (nextMatra: MatraTNI) => {
    tacticalAudio.playClick();
    setMatra(nextMatra);
    setKecabangan(MATRA_META[nextMatra].kecabanganList[0]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      tacticalAudio.playAlert();
      setLoginHint('Silakan masuk dengan akun Google terlebih dahulu agar data kariermu tersimpan otomatis.');
      return;
    }
    onStartNew({
      nama: nama.trim() || 'Pratama Wijaya',
      kecabangan,
      jalur_awal: jalurAwal,
      matra,
    });
  };

  const isMobileMode = playMode === 'hp';
  const containerClass = isMaximized
    ? 'max-w-none px-4 sm:px-8'
    : isMobileMode
      ? 'w-full max-w-[440px] px-4'
      : 'max-w-3xl px-6';

  return (
    <div className="min-h-screen bg-[#0c100f] text-[#eceee9] flex flex-col">
      {/* Compact Sticky Top Bar with Back Navigation */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0c100f]/95 backdrop-blur-md pt-safe">
        <div
          className={`${containerClass} mx-auto ${
            isMobileMode ? 'md:border-x md:border-white/10' : ''
          } h-14 flex items-center justify-between gap-2`}
        >
          <button
            type="button"
            onClick={() => {
              tacticalAudio.playClick();
              onBack();
            }}
            className="min-h-[40px] inline-flex items-center gap-1.5 -ml-1 px-2 rounded-lg text-sm font-semibold text-[#eceee9] hover:text-[#f5e3b0] hover:bg-white/5 active:scale-[0.98] transition whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>Kembali</span>
          </button>

          <div className="flex items-center gap-1.5 shrink-0">
            <div
              role="group"
              aria-label="Pilihan tampilan Android atau PC"
              className="inline-flex items-center p-0.5 rounded-lg border border-white/15 bg-[#141a17] shrink-0"
            >
              <button
                type="button"
                onClick={() => onChangePlayMode('hp')}
                aria-pressed={playMode === 'hp'}
                aria-label="Mode Android"
                title="Mode Android"
                className={`inline-flex items-center justify-center rounded-md transition-colors ${
                  isMobileMode ? 'w-9 h-[34px]' : 'w-8 h-8'
                } ${
                  playMode === 'hp'
                    ? 'bg-[#c8a24b] text-[#0c100f]'
                    : 'text-[#a6b0a8] hover:text-white'
                }`}
              >
                <Smartphone className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onChangePlayMode('pc')}
                aria-pressed={playMode === 'pc'}
                aria-label="Mode PC"
                title="Mode PC"
                className={`inline-flex items-center justify-center rounded-md transition-colors ${
                  isMobileMode ? 'w-9 h-[34px]' : 'w-8 h-8'
                } ${
                  playMode === 'pc'
                    ? 'bg-[#c8a24b] text-[#0c100f]'
                    : 'text-[#a6b0a8] hover:text-white'
                }`}
              >
                <Monitor className="w-4 h-4" />
              </button>
            </div>

            {onToggleMaximize && !isMobileMode && (
              <button
                type="button"
                onClick={onToggleMaximize}
                aria-pressed={isMaximized}
                aria-label={isMaximized ? 'Perkecil layar game' : 'Perbesar layar game'}
                className={`inline-flex items-center justify-center w-9 h-9 rounded-lg border transition-colors ${
                  isMaximized
                    ? 'border-[#c8a24b] bg-[#c8a24b]/20 text-[#f5e3b0]'
                    : 'border-white/15 bg-[#141a17] text-[#a6b0a8] hover:text-white hover:border-white/30'
                }`}
              >
                {isMaximized ? (
                  <Minimize2 className="w-4 h-4" />
                ) : (
                  <Maximize2 className="w-4 h-4" />
                )}
              </button>
            )}
          </div>
        </div>
      </header>

      <main
        className={`flex-1 w-full mx-auto pb-safe ${containerClass} ${
          isMobileMode ? 'py-5 md:border-x md:border-white/10 md:shadow-2xl' : 'py-10'
        }`}
      >
        <div className="space-y-5 tab-fade-in">
          {/* Page Header */}
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-medium text-[#c8a24b]">
                Langkah Terakhir Sebelum Pelantikan
              </p>
              <h1 className={`font-display font-bold text-[#f5f6f2] ${isMobileMode ? 'text-2xl' : 'text-3xl'}`}>
                Berkas Pengangkatan Perwira
              </h1>
              <p className="text-xs sm:text-sm text-[#9ea8a0] leading-relaxed">
                Atur nama, institusi, kecabangan, dan jalur masuk. Masuk dengan Google di bagian bawah untuk menyimpan data karier.
              </p>
            </div>
            <img
              src={publicAsset('assets/aistudio/1797873806202_3cf56fb0.jpg')}
              alt="Logo Jejak Bintang Empat"
              referrerPolicy="no-referrer"
              className="w-12 h-12 rounded-xl object-contain bg-[#0e1417] border border-[#c8a24b]/40 p-0.5 shrink-0"
            />
          </div>

          {/* Resume Existing Career Banner (if present) */}
          {savedGame && savedMatra && (
            <div className="rounded-2xl border border-[#c8a24b]/40 bg-[#171e19] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="text-xs font-semibold text-[#f5e3b0]">
                  {savedSource === 'cloud' ? 'Karier Tersimpan di Cloud' : 'Karier Tersimpan di Perangkat'}
                </div>
                <div className="text-xs text-[#a6b0a8] truncate mt-0.5">
                  {savedMatra} · {savedGame.profil_pemain.pangkat} · Giliran {savedGame.turn}
                </div>
              </div>
              <button
                type="button"
                disabled={isLoading}
                onClick={onResumeSaved}
                className="min-h-[42px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl border border-[#c8a24b]/60 bg-[#0e1311] text-xs font-semibold text-[#f5e3b0] hover:bg-[#1e261f] active:scale-[0.98] transition whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Lanjutkan Karier</span>
              </button>
            </div>
          )}

          {/* Main Commissioning Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-white/10 bg-[#141a17] p-5 sm:p-7 space-y-5"
          >
            {/* 1. Officer Name */}
            <div>
              <label
                htmlFor="officer-name"
                className="block text-sm font-medium text-[#dce2dd] mb-2"
              >
                Nama Lengkap Perwira
              </label>
              <input
                id="officer-name"
                type="text"
                value={nama}
                onChange={(e) => {
                  setNameEdited(true);
                  setNama(e.target.value);
                }}
                placeholder="Contoh: Pratama Wijaya"
                maxLength={60}
                className="w-full min-h-[48px] rounded-xl bg-[#0c100f] border border-white/15 px-4 py-2.5 text-sm text-[#f3f4ef] placeholder-[#68726a] focus:outline-none focus:border-[#c8a24b] transition-colors"
              />
            </div>

            {/* 2. Choose Force */}
            <div>
              <span className="block text-sm font-medium text-[#dce2dd] mb-2">
                Institusi / Angkatan
              </span>
              <div
                className={`grid gap-2.5 ${
                  isMobileMode ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-4'
                }`}
              >
                {MATRA_LIST.map((m) => {
                  const itemMeta = MATRA_META[m];
                  const MatraIcon = MATRA_ICONS[m];
                  const selected = matra === m;
                  return (
                    <button
                      key={m}
                      type="button"
                      onClick={() => handleSelectMatra(m)}
                      aria-pressed={selected}
                      className={`p-3 rounded-xl border text-left transition active:scale-[0.98] ${
                        selected
                          ? 'bg-[#c8a24b]/15 border-[#c8a24b] text-[#f3f4ef]'
                          : 'bg-[#0c100f] border-white/10 text-[#a7b1a8] hover:border-white/25 hover:text-white'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1.5">
                        <span
                          className={`text-sm font-bold whitespace-nowrap ${
                            selected ? 'text-[#f3d88e]' : 'text-[#eceee9]'
                          }`}
                        >
                          {m}
                        </span>
                        <MatraIcon
                          className={`w-4 h-4 shrink-0 ${
                            selected ? 'text-[#c8a24b]' : 'text-[#7e8a81]'
                          }`}
                        />
                      </div>
                      <div className="text-[11px] text-[#98a299] truncate mt-1">
                        {itemMeta.jabatanPuncak}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Choose Branch */}
            <div>
              <span className="block text-sm font-medium text-[#dce2dd] mb-2">
                {matra === 'Polri'
                  ? 'Fungsi Teknis Polri'
                  : matra === 'TNI AD'
                    ? 'Kecabangan TNI AD'
                    : `Korps & Kecabangan ${matra}`}
              </span>
              <div
                className={`grid gap-2 ${
                  isMobileMode ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-3'
                }`}
              >
                {meta.kecabanganList.map((branch) => {
                  const selected = kecabangan === branch;
                  return (
                    <button
                      key={branch}
                      type="button"
                      onClick={() => {
                        tacticalAudio.playClick();
                        setKecabangan(branch);
                      }}
                      className={`min-h-[44px] px-3 py-2 text-sm font-medium rounded-xl border text-left active:scale-[0.98] transition whitespace-nowrap truncate ${
                        selected
                          ? 'bg-[#c8a24b]/15 border-[#c8a24b] text-[#f3d88e]'
                          : 'bg-[#0c100f] border-white/10 text-[#b7c0b8] hover:border-white/25 hover:text-white'
                      }`}
                    >
                      {branch}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. Starting Track */}
            <div>
              <span className="block text-sm font-medium text-[#dce2dd] mb-2">
                Jalur Awal Pengabdian
              </span>
              <div
                className={`grid gap-2.5 ${
                  isMobileMode ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    tacticalAudio.playClick();
                    setJalurAwal('PRASPA_LETDA');
                  }}
                  className={`p-3.5 rounded-xl border text-left transition active:scale-[0.98] ${
                    jalurAwal === 'PRASPA_LETDA'
                      ? 'bg-[#c8a24b]/15 border-[#c8a24b] text-[#f3f4ef]'
                      : 'bg-[#0c100f] border-white/10 text-[#a7b1a8] hover:border-white/25'
                  }`}
                >
                  <div className="text-sm font-semibold">
                    {matra === 'Polri'
                      ? 'Pelantikan Ipda'
                      : 'Pelantikan Letnan Dua'}
                  </div>
                  <div className="text-xs text-[#98a299] mt-0.5">
                    Langsung upacara Praspa Perwira Remaja {matra}.
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    tacticalAudio.playClick();
                    setJalurAwal('TARUNA_AKMIL');
                  }}
                  className={`p-3.5 rounded-xl border text-left transition active:scale-[0.98] ${
                    jalurAwal === 'TARUNA_AKMIL'
                      ? 'bg-[#c8a24b]/15 border-[#c8a24b] text-[#f3f4ef]'
                      : 'bg-[#0c100f] border-white/10 text-[#a7b1a8] hover:border-white/25'
                  }`}
                >
                  <div className="text-sm font-semibold">
                    Taruna Akademi ({meta.akademiSingkat})
                  </div>
                  <div className="text-xs text-[#98a299] mt-0.5">
                    Mulai dari tingkat dasar di {meta.lokasiAkademi}.
                  </div>
                </button>
              </div>
            </div>

            {/* 5. Mandatory Google Login Gate (Directly Above Start Button) */}
            <div className="pt-4 border-t border-white/10 space-y-3">
              <div className="rounded-xl border border-white/12 bg-[#0e1311] p-4 space-y-3">
                {!authReady ? (
                  <div className="text-xs text-[#98a299]">
                    Memeriksa status akun Google...
                  </div>
                ) : !user ? (
                  <div className="space-y-3">
                    <div className="flex items-start gap-2.5">
                      <Cloud className="w-4 h-4 text-[#c8a24b] shrink-0 mt-0.5" />
                      <div className="space-y-0.5">
                        <div className="text-sm font-semibold text-[#f5f6f2]">
                          Wajib Login Google untuk Simpan Data
                        </div>
                        <p className="text-xs text-[#9ea8a0] leading-relaxed">
                          Masuk dengan akun Google agar pangkat, tanda kehormatan, dan arsip tamatmu tersimpan aman lintas perangkat.
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={authBusy}
                      onClick={onSignInGoogle}
                      className="w-full min-h-[48px] inline-flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-xl bg-white text-[#111513] text-sm font-semibold hover:bg-[#eef1ec] active:scale-[0.98] disabled:opacity-60 transition"
                    >
                      <GoogleLogoIcon className="w-4 h-4 shrink-0" />
                      <span>
                        {authBusy ? 'Menghubungkan ke Google...' : 'Masuk dengan Google'}
                      </span>
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-lg bg-[#1a221e] border border-[#c8a24b]/40 flex items-center justify-center shrink-0">
                        <UserIcon className="w-4 h-4 text-[#c8a24b]" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-[#f5f6f2] truncate">
                          <span>{user.displayName || 'Perwira Google'}</span>
                          <span className="text-[#7be0ab] font-medium">· Terhubung</span>
                        </div>
                        <div className="text-[11px] text-[#98a299] truncate">
                          {user.email}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={onOpenAccountModal}
                        className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/15 bg-[#151b18] text-xs font-medium text-[#eceee9] hover:border-[#c8a24b]/60 transition-colors"
                      >
                        <Trophy className="w-3.5 h-3.5 text-[#c8a24b]" />
                        <span>Arsip ({archives.length})</span>
                      </button>
                      <button
                        type="button"
                        disabled={authBusy}
                        onClick={onSignOutGoogle}
                        className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/15 bg-[#151b18] text-xs font-medium text-[#cfd6d0] hover:border-[#d64545]/60 hover:text-[#f8b4b4] disabled:opacity-60 transition-colors"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>Keluar</span>
                      </button>
                    </div>
                  </div>
                )}

                {authError && (
                  <div
                    role="alert"
                    className="rounded-lg border border-[#d64545]/50 bg-[#3a1616]/60 px-3 py-2 text-xs text-[#f8b4b4]"
                  >
                    {authError}
                  </div>
                )}
              </div>

              {(loginHint || errorMsg) && (
                <div
                  role="alert"
                  className="rounded-xl border border-[#d64545]/50 bg-[#3a1616]/60 px-4 py-3 text-xs sm:text-sm text-[#f8b4b4]"
                >
                  {errorMsg || loginHint}
                </div>
              )}

              {/* Primary Start CTA */}
              <button
                type="submit"
                disabled={isLoading || authBusy || !authReady}
                aria-disabled={!user}
                className={`w-full min-h-[52px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold transition whitespace-nowrap ${
                  user
                    ? 'bg-[#c8a24b] text-[#0c100f] hover:bg-[#dcb964] active:scale-[0.98] disabled:opacity-60'
                    : 'bg-[#1b221e] border border-white/15 text-[#98a299] cursor-not-allowed'
                }`}
              >
                {user ? (
                  <>
                    <span>
                      {isLoading ? 'Menyiapkan Pelantikan...' : `Mulai Karier ${matra}`}
                    </span>
                    <ChevronRight className="w-4 h-4 shrink-0" />
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4 shrink-0" />
                    <span>Login Google untuk Memulai</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
