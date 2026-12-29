import { useEffect, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  ChevronRight,
  Info,
  Maximize2,
  Minimize2,
  Monitor,
  Play,
  Shield,
  Smartphone,
} from 'lucide-react';
import { normalizeMatra } from '../data/matraProfile';
import { isAdminUser } from '../lib/adminService';
import type { CareerArchiveRecord } from '../lib/careerCloudSync';
import type { MatraTNI, PlayerInitConfig, TurnPayload } from '../types/game';
import { publicAsset } from '../utils/assetPath';
import { tacticalAudio } from '../utils/audio';
import { CareerSetupPage } from './CareerSetupPage';
import {
  InteractiveDilemmaPreview,
  InteractiveForceCards,
  RankProgressionShowcase,
} from './LandingPreview';
import { PWAInstallButton } from './PWAInstallButton';

interface TitleScreenProps {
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
  onOpenAdmin?: () => void;
}

export function TitleScreen({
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
  onOpenAdmin,
}: TitleScreenProps) {
  const [pageView, setPageView] = useState<'landing' | 'setup'>('landing');
  const [matra, setMatra] = useState<MatraTNI>('TNI AD');
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const dilemmaSectionRef = useRef<HTMLDivElement | null>(null);

  const savedMatra = savedGame ? normalizeMatra(savedGame.profil_pemain.matra) : null;

  // Support Android hardware/gesture Back button from Career Setup back to Landing Page
  useEffect(() => {
    if (pageView !== 'setup') return;
    window.history.pushState({ komandoPage: 'setup' }, '');
    const onPopState = () => {
      setPageView('landing');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [pageView]);

  const openSetupPage = (targetMatra?: MatraTNI) => {
    if (targetMatra) {
      setMatra(targetMatra);
    }
    setPageView('setup');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleForceCardSelect = (nextMatra: MatraTNI) => {
    setMatra(nextMatra);
    requestAnimationFrame(() => {
      dilemmaSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  };

  if (pageView === 'setup') {
    return (
      <CareerSetupPage
        initialMatra={matra}
        onBack={() => {
          setPageView('landing');
          window.scrollTo({ top: 0, behavior: 'auto' });
        }}
        onStartNew={onStartNew}
        onResumeSaved={onResumeSaved}
        savedGame={savedGame}
        savedSource={savedSource}
        isLoading={isLoading}
        errorMsg={errorMsg}
        playMode={playMode}
        onChangePlayMode={onChangePlayMode}
        isMaximized={isMaximized}
        onToggleMaximize={onToggleMaximize}
        user={user}
        authReady={authReady}
        authBusy={authBusy}
        authError={authError}
        archives={archives}
        onSignInGoogle={onSignInGoogle}
        onSignOutGoogle={onSignOutGoogle}
        onOpenAccountModal={onOpenAccountModal}
      />
    );
  }

  const isMobileMode = playMode === 'hp';
  const containerClass = isMaximized
    ? 'max-w-none px-4 sm:px-8'
    : isMobileMode
      ? 'w-full max-w-[440px] px-4'
      : 'max-w-6xl px-6';

  return (
    <div className="min-h-screen bg-[#0c100f] text-[#eceee9] flex flex-col">
      {/* Compact Sticky Top Bar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0c100f]/90 backdrop-blur-md pt-safe">
        <div
          className={`${containerClass} mx-auto ${
            isMobileMode ? 'md:border-x md:border-white/10' : ''
          } h-14 flex items-center justify-between gap-2`}
        >
          <a href="#beranda" className="flex items-center gap-2 min-w-0 shrink">
            <img
              src={publicAsset('assets/aistudio/1797873806202_3cf56fb0.jpg')}
              alt="Logo Jejak Bintang Empat"
              referrerPolicy="no-referrer"
              className="w-8 h-8 rounded-lg object-contain bg-[#0e1417] border border-[#c8a24b]/40 shrink-0"
            />
            <span className="font-display text-base sm:text-lg font-bold tracking-wide text-[#f5f6f2] whitespace-nowrap truncate">
              Jejak Bintang Empat
            </span>
          </a>

          <div className="flex items-center gap-1.5 shrink-0">
            {onOpenAdmin && isAdminUser(user) && (
              <button
                type="button"
                onClick={() => {
                  tacticalAudio.playClick();
                  onOpenAdmin();
                }}
                aria-label="Panel Admin Game"
                title="Panel Admin Game"
                className={`inline-flex items-center justify-center rounded-lg border border-[#c8a24b]/60 bg-[#2a2415] text-[#f5e3b0] hover:bg-[#352d1a] transition-colors ${
                  isMobileMode ? 'w-9 h-9' : 'w-9 h-9'
                }`}
              >
                <Shield className="w-4 h-4" />
              </button>
            )}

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
                aria-label={isMaximized ? 'Perkecil layar game' : 'Perbesar layar game (Maximize)'}
                title={isMaximized ? 'Perkecil layar' : 'Maximize layar game'}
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
        id="beranda"
        className={`flex-1 w-full pb-safe ${
          isMaximized
            ? 'max-w-none'
            : isMobileMode
              ? 'max-w-[440px] mx-auto md:border-x md:border-white/10 md:shadow-2xl'
              : ''
        }`}
      >
        {/* Full-Bleed Cinematic Hero Section */}
        <section className="relative overflow-hidden border-b border-white/10 bg-[#0b0f0e]">
          {!heroImgFailed ? (
            <img
              src={publicAsset('assets/landing/hero_komando.jpg')}
              alt="Empat perwira TNI AD, TNI AL, TNI AU, dan Polri berdiri di helipad komando saat fajar"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className={`absolute inset-0 w-full h-full object-cover ${
                isMobileMode ? 'object-[52%_25%]' : 'object-[50%_28%]'
              }`}
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-[#19231c] via-[#0e1417] to-[#0a0d0c]" />
          )}

          {/* Measured directional scrim for crisp readability */}
          <div
            className={
              isMobileMode
                ? 'absolute inset-0 bg-gradient-to-t from-[#0c100f] via-[#0c100f]/65 to-[#0c100f]/35'
                : 'absolute inset-0 bg-gradient-to-r from-[#0c100f]/95 via-[#0c100f]/65 to-[#0c100f]/25'
            }
          />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0c100f] to-transparent" />

          <div
            className={`relative z-10 mx-auto ${
              isMaximized
                ? 'max-w-none px-4 sm:px-8 py-14 lg:py-24'
                : isMobileMode
                  ? 'px-4 pt-36 pb-7'
                  : 'max-w-6xl px-6 py-16 lg:py-24'
            }`}
          >
            <div className={isMobileMode ? 'space-y-4 text-center' : 'max-w-2xl space-y-5'}>
              <p className="text-xs font-medium tracking-wide text-[#e8c66e]">
                Simulasi Karier RPG · TNI AD · TNI AL · TNI AU · Polri
              </p>

              <h1
                className={`font-display font-bold tracking-tight text-white leading-[1.06] [text-wrap:balance] ${
                  isMobileMode ? 'text-[34px]' : 'text-5xl lg:text-6xl'
                }`}
              >
                Jadi Letda atau Ipda. Tembus Bintang Empat.
              </h1>

              <p
                className={`text-[#d9e0da] leading-relaxed ${
                  isMobileMode ? 'text-sm' : 'text-base lg:text-lg max-w-xl'
                }`}
              >
                Satu keputusan salah, karier tamat. Hadapi operasi lapangan, intrik elit, dan ujian integritas sampai merebut kursi{' '}
                {matra === 'Polri' ? 'Kapolri RI' : 'Panglima TNI'}.
              </p>

              {/* Primary CTA Stack */}
              <div
                className={`pt-1 flex gap-2.5 ${
                  isMobileMode ? 'flex-col' : 'flex-wrap items-center'
                }`}
              >
                {savedGame && savedMatra ? (
                  <>
                    <button
                      type="button"
                      disabled={isLoading}
                      onClick={onResumeSaved}
                      className={`${
                        isMobileMode ? 'w-full' : ''
                      } min-h-[52px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#c8a24b] text-[#0c100f] text-sm font-bold hover:bg-[#dcb964] active:scale-[0.98] disabled:opacity-60 transition shadow-lg shadow-black/40`}
                    >
                      <Play className="w-4 h-4 fill-current shrink-0" />
                      <span className="truncate">
                        Lanjutkan {savedMatra} · {savedGame.profil_pemain.pangkat}
                      </span>
                    </button>
                    <button
                      type="button"
                      disabled={isLoading}
                      onClick={() => {
                        tacticalAudio.playClick();
                        openSetupPage();
                      }}
                      className={`${
                        isMobileMode ? 'w-full' : ''
                      } min-h-[52px] inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-white/25 bg-[#121815]/85 backdrop-blur-sm text-[#f5f6f2] text-sm font-semibold hover:border-[#c8a24b] active:scale-[0.98] transition`}
                    >
                      <span>Mulai Karier Baru</span>
                      <ChevronRight className="w-4 h-4 shrink-0" />
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      disabled={isLoading}
                      onClick={() => {
                        tacticalAudio.playClick();
                        openSetupPage();
                      }}
                      className={`${
                        isMobileMode ? 'w-full' : ''
                      } min-h-[52px] inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#c8a24b] text-[#0c100f] text-sm font-bold hover:bg-[#dcb964] active:scale-[0.98] disabled:opacity-60 transition shadow-lg shadow-black/40`}
                    >
                      <Play className="w-4 h-4 fill-current shrink-0" />
                      <span>Mulai Karier Sekarang</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        tacticalAudio.playClick();
                        dilemmaSectionRef.current?.scrollIntoView({
                          behavior: 'smooth',
                          block: 'center',
                        });
                      }}
                      className={`${
                        isMobileMode ? 'w-full' : ''
                      } min-h-[52px] inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-white/25 bg-[#121815]/80 backdrop-blur-sm text-[#f5f6f2] text-sm font-semibold hover:border-[#c8a24b] active:scale-[0.98] transition`}
                    >
                      <span>Coba Simulasi Dilema</span>
                    </button>
                  </>
                )}
              </div>

              {/* Clean unboxed highlights */}
              <div
                className={`pt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#b7c2b9] ${
                  isMobileMode ? 'justify-center' : ''
                }`}
              >
                <span className="font-mono tabular-nums text-[#f3f4ef]">4 Institusi</span>
                <span aria-hidden="true" className="text-white/25">·</span>
                <span className="font-mono tabular-nums text-[#f3f4ef]">3 Kasus / Tahun</span>
                <span aria-hidden="true" className="text-white/25">·</span>
                <span>Kartu 9:16 TikTok</span>
                <span aria-hidden="true" className="text-white/25">·</span>
                <span>Gratis &amp; Offline</span>
              </div>
            </div>
          </div>
        </section>

        {/* Focused Landing Showcase Flow */}
        <div
          className={`${containerClass} mx-auto ${
            isMobileMode ? 'py-7 space-y-8' : 'py-12 space-y-12'
          }`}
        >
          {/* 01. Interactive Force Poster Selection */}
          <InteractiveForceCards
            selectedMatra={matra}
            isMobileMode={isMobileMode}
            onSelectForce={(m) => handleForceCardSelect(m)}
          />

          {/* 02. Playable POV Dilemma Preview */}
          <div ref={dilemmaSectionRef}>
            <InteractiveDilemmaPreview
              matra={matra}
              isMobileMode={isMobileMode}
              onStartWithMatra={(m) => {
                tacticalAudio.playClick();
                openSetupPage(m);
              }}
            />
          </div>

          {/* 03. Authentic Rank Progression Rail */}
          <RankProgressionShowcase matra={matra} isMobileMode={isMobileMode} />

          {/* 04. Key Game Features */}
          <section
            aria-label="Keunggulan permainan"
            className={`grid gap-4 ${isMobileMode ? 'grid-cols-1' : 'grid-cols-3'}`}
          >
            <div className="rounded-2xl border border-white/10 bg-[#141a17] p-5 space-y-2">
              <div className="text-xs font-mono tabular-nums text-[#c8a24b]">01. Realisme Karier</div>
              <h3 className="font-display text-xl font-semibold text-[#f5f6f2]">
                Dilema Operasi &amp; Politik
              </h3>
              <p className="text-xs sm:text-sm text-[#a6b0a8] leading-relaxed">
                Hadapi mutasi lintas daerah, godaan korupsi proyek, nepotisme senior, hingga uji kelayakan menuju puncak komando.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#141a17] p-5 space-y-2">
              <div className="text-xs font-mono tabular-nums text-[#c8a24b]">02. Siap Konten FYP</div>
              <h3 className="font-display text-xl font-semibold text-[#f5f6f2]">
                Ekspor Kartu 9:16 TikTok
              </h3>
              <p className="text-xs sm:text-sm text-[#a6b0a8] leading-relaxed">
                Unduh kartu profil pangkat, tanda kehormatan, atau soal pilihan ganda langsung dalam format vertikal 9:16.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#141a17] p-5 space-y-2">
              <div className="text-xs font-mono tabular-nums text-[#c8a24b]">03. Android &amp; Cloud</div>
              <h3 className="font-display text-xl font-semibold text-[#f5f6f2]">
                Pasang di HP, Simpan Otomatis
              </h3>
              <p className="text-xs sm:text-sm text-[#a6b0a8] leading-relaxed">
                Mainkan layar penuh seperti aplikasi native, tetap jalan saat offline, dan sinkronkan arsip tamat lewat akun Google.
              </p>
            </div>
          </section>

          {/* Compact Closing CTA Block (routes to separate CareerSetupPage) */}
          <section className="rounded-2xl border border-[#c8a24b]/35 bg-[#141a17] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="space-y-1.5 max-w-xl">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f5f6f2] [text-wrap:balance]">
                Siap Dilantik Menjadi Perwira {matra}?
              </h2>
              <p className="text-xs sm:text-sm text-[#a6b0a8]">
                Lanjutkan ke halaman berkas untuk isi nama, pilih kecabangan, dan masuk akun Google sebelum mulai.
              </p>
            </div>
            <div className={`flex flex-col gap-2.5 shrink-0 ${isMobileMode ? 'w-full' : 'sm:w-[260px]'}`}>
              <button
                type="button"
                onClick={() => {
                  tacticalAudio.playClick();
                  openSetupPage(matra);
                }}
                className="w-full min-h-[50px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#c8a24b] text-[#0c100f] text-sm font-bold hover:bg-[#dcb964] active:scale-[0.98] transition whitespace-nowrap"
              >
                <span>Lanjut Mulai Karier</span>
                <ChevronRight className="w-4 h-4 shrink-0" />
              </button>
              <PWAInstallButton variant="banner" />
            </div>
          </section>
          {/* Disclaimer & Fiction Notice */}
          <section
            aria-label="Disclaimer permainan"
            className="rounded-2xl border border-white/10 bg-[#101513] p-5 sm:p-6 space-y-3"
          >
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#c8a24b]">
              <Info className="w-4 h-4 shrink-0" />
              <span>Disclaimer</span>
            </div>
            <p className="text-xs sm:text-sm text-[#c3cbc4] leading-relaxed">
              <strong className="text-[#f5f6f2]">Jejak Bintang Empat</strong> adalah permainan
              simulasi fiksi yang dibuat sepenuhnya untuk hiburan. Game ini tidak memiliki
              hubungan resmi, afiliasi, maupun dukungan dari Tentara Nasional Indonesia (TNI AD,
              TNI AL, TNI AU) atau Kepolisian Negara Republik Indonesia (Polri).
            </p>
            <ul className="space-y-1.5 text-xs text-[#9ea8a0] leading-relaxed list-disc pl-4">
              <li>
                Seluruh tokoh, nama perwira, kasus, dialog, dan dinamika organisasi di dalam game
                bersifat fiktif. Apabila terdapat kesamaan nama, jabatan, atau peristiwa, hal
                tersebut murni kebetulan.
              </li>
              <li>
                Seluruh angka gaji, tunjangan, dan tabungan yang ditampilkan hanyalah data simulasi
                untuk kebutuhan mekanisme permainan — bukan nominal gaji atau tunjangan resmi TNI
                maupun Polri yang sebenarnya.
              </li>
            </ul>
          </section>
        </div>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-white/10 bg-[#0a0e0d]">
        <div
          className={`${containerClass} mx-auto ${
            isMobileMode ? 'md:border-x md:border-white/10 text-center' : 'flex items-center justify-between'
          } py-5 text-xs text-[#869188] space-y-1 sm:space-y-0`}
        >
          <div>Jejak Bintang Empat · Simulasi Strategi Karier Perwira</div>
          <div>Simulasi fiksi independen · Tidak berafiliasi dengan TNI maupun Polri.</div>
        </div>
      </footer>
    </div>
  );
}
