import { useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  ArrowRight,
  Award,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  Crosshair,
  Download,
  History,
  Landmark,
  LayoutGrid,
  Maximize2,
  Medal,
  Minimize2,
  Monitor,
  Network,
  RotateCcw,
  Shield,
  ShieldAlert,
  Smartphone,
  Target,
  User as UserIcon,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { AdminPanelModal } from './components/AdminPanelModal';
import { AndroidMenuSheet } from './components/AndroidMenuSheet';
import { CareerHistoryModal } from './components/CareerHistoryModal';
import { CommandStructureModal } from './components/CommandStructureModal';
import { GoogleAccountModal, GoogleLogoIcon } from './components/GoogleAccountModal';
import { HonorRibbon } from './components/HonorRibbon';
import { HonorsModal } from './components/HonorsModal';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PoliticalSupportModal } from './components/PoliticalSupportModal';
import { PromotionRoadmapModal } from './components/PromotionRoadmapModal';
import { findRankInfo, RankInsignia } from './components/RankInsignia';
import { TikTokCardModal } from './components/TikTokCardModal';
import { TitleScreen } from './components/TitleScreen';
import {
  resolveDecision,
  startCampaign,
  type CampaignState,
  type DecisionResolution,
} from './data/campaignEngine';
import {
  formatRupiah,
  getMonthlySalaryForRank,
  getSavingsStatus,
} from './data/finance';
import { findHonorById, getHonorForMatra, HONORS_CATALOG } from './data/honorsCatalog';
import { MATRA_META, normalizeMatra } from './data/matraProfile';
import { computePoliticalNetwork } from './data/politicalNetwork';
import { getNextPromotionTarget } from './data/promotionRoadmap';
import { publicAsset } from './utils/assetPath';
import { isAdminUser } from './lib/adminService';
import {
  archiveCompletedCareer,
  loadCareerArchives,
  loadCloudCareerSave,
  saveCloudCareer,
  syncUserProfile,
  type CareerArchiveRecord,
  type SavedCareerPayload,
} from './lib/careerCloudSync';
import {
  signInWithGoogle,
  signOutGoogle,
  subscribeToAuth,
} from './lib/firebase';
import type {
  CareerLogEntry,
  PlayerInitConfig,
  RelasiKomando,
  StatistikPemain,
} from './types/game';
import type { TikTokExportPayload } from './utils/tiktokExportTypes';
import { tacticalAudio } from './utils/audio';

const STORAGE_KEY = 'komando_karier_tni_v2';
const PLAY_MODE_KEY = 'komando_play_mode_v1';

type SavedCareerData = SavedCareerPayload;

function formatFirebaseUiError(err: unknown): string | null {
  const code =
    typeof err === 'object' && err !== null && 'code' in err
      ? String((err as { code?: unknown }).code)
      : '';
  const msg = err instanceof Error ? err.message : String(err ?? '');

  if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
    return null;
  }
  if (code === 'auth/popup-blocked') {
    return 'Jendela login Google diblokir oleh browser. Izinkan popup untuk situs ini lalu coba lagi.';
  }
  if (msg.includes('Quota exceeded')) {
    return 'Kuota harian database cloud telah tercapai. Progres Anda tetap tersimpan di perangkat ini dan kuota akan pulih besok.';
  }
  return 'Gagal menyambung ke akun Google atau penyimpanan cloud. Silakan coba lagi.';
}

function getRelasiStatus(value: number): {
  label: string;
  barColor: string;
  textColor: string;
} {
  if (value < 30) {
    return {
      label: 'Menolak',
      barColor: 'bg-[#d64545]',
      textColor: 'text-[#f29b9b]',
    };
  }
  if (value < 45) {
    return {
      label: 'Kurang Setuju',
      barColor: 'bg-[#d9822b]',
      textColor: 'text-[#f2bc7d]',
    };
  }
  if (value >= 75) {
    return {
      label: 'Sangat Setuju',
      barColor: 'bg-[#36a66e]',
      textColor: 'text-[#7be0ab]',
    };
  }
  if (value >= 55) {
    return {
      label: 'Mendukung',
      barColor: 'bg-[#c8a24b]',
      textColor: 'text-[#e4c26f]',
    };
  }
  return {
    label: 'Netral',
    barColor: 'bg-[#7d8f85]',
    textColor: 'text-[#b7c2b9]',
  };
}

function getStatStatus(value: number): {
  label: string;
  barColor: string;
  textColor: string;
} {
  if (value < 25) {
    return {
      label: value < 15 ? 'Bahaya (<15)' : 'Kritis',
      barColor: 'bg-[#d64545]',
      textColor: 'text-[#f29b9b]',
    };
  }
  if (value < 45) {
    return {
      label: 'Waspada',
      barColor: 'bg-[#d9822b]',
      textColor: 'text-[#f2bc7d]',
    };
  }
  if (value >= 75) {
    return {
      label: 'Prima',
      barColor: 'bg-[#36a66e]',
      textColor: 'text-[#7be0ab]',
    };
  }
  return {
    label: 'Stabil',
    barColor: 'bg-[#c8a24b]',
    textColor: 'text-[#d9c07c]',
  };
}

function formatDelta(delta: number): string {
  if (delta > 0) return `+${delta}`;
  return `${delta}`;
}

export default function App() {
  const [screen, setScreen] = useState<'TITLE_MENU' | 'PLAYING'>('TITLE_MENU');
  const [campaign, setCampaign] = useState<CampaignState | null>(null);
  const [pendingResolution, setPendingResolution] = useState<DecisionResolution | null>(null);
  const [previousStats, setPreviousStats] = useState<StatistikPemain | null>(null);
  const [previousRelasi, setPreviousRelasi] = useState<RelasiKomando | null>(null);
  const [savedGame, setSavedGame] = useState<SavedCareerData | null>(null);
  const [history, setHistory] = useState<CareerLogEntry[]>([]);
  const [muted, setMuted] = useState(false);
  const [playMode, setPlayMode] = useState<'pc' | 'hp'>(() => {
    try {
      const savedMode = localStorage.getItem(PLAY_MODE_KEY);
      if (savedMode === 'hp' || savedMode === 'pc') return savedMode;
    } catch {
      // Ignore storage error
    }
    return 'hp';
  });
  const [androidTab, setAndroidTab] = useState<'misi' | 'profil' | 'status'>('misi');
  const [menuSheetOpen, setMenuSheetOpen] = useState(false);
  const [modalMode, setModalMode] = useState<
    'history' | 'ranks' | 'structure' | 'roadmap' | 'honors' | 'politics' | null
  >(null);
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [cloudSave, setCloudSave] = useState<SavedCareerData | null>(null);
  const [archives, setArchives] = useState<CareerArchiveRecord[]>([]);
  const [accountModalOpen, setAccountModalOpen] = useState(false);
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [tiktokPayload, setTiktokPayload] = useState<TikTokExportPayload | null>(null);
  const [isMaximized, setIsMaximized] = useState(false);

  // Android hardware/gesture back button closes active modal or menu sheet first
  const hasAnyOverlay = Boolean(
    modalMode || accountModalOpen || adminModalOpen || tiktokPayload || menuSheetOpen,
  );
  useEffect(() => {
    if (!hasAnyOverlay) return;
    window.history.pushState({ komandoOverlay: true }, '');
    const onPopState = () => {
      if (tiktokPayload) {
        setTiktokPayload(null);
      } else if (adminModalOpen) {
        setAdminModalOpen(false);
      } else if (accountModalOpen) {
        setAccountModalOpen(false);
      } else if (modalMode) {
        setModalMode(null);
      } else if (menuSheetOpen) {
        setMenuSheetOpen(false);
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [hasAnyOverlay, modalMode, accountModalOpen, adminModalOpen, tiktokPayload, menuSheetOpen]);

  useEffect(() => {
    const onFullscreenChange = () => {
      if (!document.fullscreenElement) {
        setIsMaximized(false);
      }
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  const handleToggleMaximize = () => {
    tacticalAudio.playClick();
    setIsMaximized((prev) => {
      const next = !prev;
      try {
        if (next) {
          if (
            typeof document.documentElement.requestFullscreen === 'function' &&
            !document.fullscreenElement
          ) {
            void document.documentElement.requestFullscreen().catch(() => {
              // Fullscreen API may be restricted inside an iframe; expanded layout still applies.
            });
          }
        } else if (
          typeof document.exitFullscreen === 'function' &&
          document.fullscreenElement
        ) {
          void document.exitFullscreen().catch(() => {
            // Ignore exit fullscreen errors
          });
        }
      } catch {
        // Ignore fullscreen API errors and rely on expanded viewport layout
      }
      return next;
    });
  };

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedCareerData;
        if (
          parsed?.campaign?.payload?.profil_pemain &&
          typeof parsed.campaign.rankIndex === 'number' &&
          typeof parsed.campaign.korupsiCount === 'number' &&
          typeof parsed.campaign.payload.kasus_tahun === 'number' &&
          typeof parsed.campaign.payload.profil_pemain.lokasi_kerja === 'string' &&
          typeof parsed.campaign.payload.relasi?.atasan === 'number'
        ) {
          setSavedGame(parsed);
        }
      }
    } catch {
      // Ignore malformed local storage
    }
  }, []);

  useEffect(() => {
    let active = true;
    const unsubscribe = subscribeToAuth((nextUser) => {
      if (!active) return;
      setUser(nextUser);
      setAuthReady(true);
      setAuthError(null);

      if (!nextUser) {
        setCloudSave(null);
        setArchives([]);
        return;
      }

      void (async () => {
        try {
          await syncUserProfile(nextUser);
          const [loadedCloud, loadedArchives] = await Promise.all([
            loadCloudCareerSave(nextUser.uid),
            loadCareerArchives(nextUser.uid),
          ]);
          if (!active) return;
          setCloudSave(loadedCloud);
          setArchives(loadedArchives);
        } catch (err) {
          if (!active) return;
          setAuthError(formatFirebaseUiError(err));
        }
      })();
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const persistCareer = (
    nextCampaign: CampaignState,
    prevStats: StatistikPemain | null,
    prevRelasi: RelasiKomando | null,
    nextHistory: CareerLogEntry[],
    archiveIfFinished = false,
  ) => {
    const payload: SavedCareerData = {
      campaign: nextCampaign,
      previousStats: prevStats,
      previousRelasi: prevRelasi,
      history: nextHistory,
    };
    setSavedGame(payload);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore quota errors
    }

    if (user && user.emailVerified) {
      setCloudSave(payload);
      void (async () => {
        try {
          await saveCloudCareer(user, payload);
          const status = nextCampaign.payload.status_game;
          if (archiveIfFinished && (status === 'MENANG' || status === 'GAME_OVER')) {
            await archiveCompletedCareer(user, nextCampaign, nextHistory.length);
            const updatedArchives = await loadCareerArchives(user.uid);
            setArchives(updatedArchives);
          }
        } catch (err) {
          setAuthError(formatFirebaseUiError(err));
        }
      })();
    }
  };

  const handleSignInGoogle = async () => {
    tacticalAudio.playClick();
    setAuthBusy(true);
    setAuthError(null);
    try {
      await signInWithGoogle();
    } catch (err) {
      setAuthError(formatFirebaseUiError(err));
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSignOutGoogle = async () => {
    tacticalAudio.playClick();
    setAuthBusy(true);
    setAuthError(null);
    try {
      await signOutGoogle();
      setCloudSave(null);
      setArchives([]);
    } catch (err) {
      setAuthError(formatFirebaseUiError(err));
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLoadCloudSave = () => {
    if (!cloudSave) return;
    tacticalAudio.playClick();
    setCampaign(cloudSave.campaign);
    setPendingResolution(null);
    setPreviousStats(cloudSave.previousStats);
    setPreviousRelasi(cloudSave.previousRelasi ?? null);
    setHistory(cloudSave.history);
    setSavedGame(cloudSave);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cloudSave));
    } catch {
      // Ignore local quota errors
    }
    setAccountModalOpen(false);
    setScreen('PLAYING');
  };

  const handleUploadCurrentToCloud = async () => {
    const activePayload: SavedCareerData | null = campaign
      ? {
          campaign,
          previousStats,
          previousRelasi,
          history,
        }
      : savedGame;
    if (!user || !activePayload) return;

    tacticalAudio.playClick();
    setAuthBusy(true);
    setAuthError(null);
    try {
      await saveCloudCareer(user, activePayload);
      setCloudSave(activePayload);
    } catch (err) {
      setAuthError(formatFirebaseUiError(err));
    } finally {
      setAuthBusy(false);
    }
  };

  const toggleMute = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    tacticalAudio.muted = nextMuted;
    if (!nextMuted) {
      tacticalAudio.playClick();
    }
  };

  const handleChangePlayMode = (mode: 'pc' | 'hp') => {
    tacticalAudio.playClick();
    setPlayMode(mode);
    try {
      localStorage.setItem(PLAY_MODE_KEY, mode);
    } catch {
      // Ignore storage error
    }
  };

  const handleStartNew = (config: PlayerInitConfig) => {
    if (!user) {
      return;
    }
    const initialCampaign = startCampaign(config);
    setCampaign(initialCampaign);
    setPendingResolution(null);
    setPreviousStats(null);
    setPreviousRelasi(null);
    setHistory([]);
    persistCareer(initialCampaign, null, null, []);
    setAndroidTab('misi');
    setScreen('PLAYING');
    tacticalAudio.playPromotion();
  };

  const handleResumeSaved = () => {
    const targetSave = user && cloudSave ? cloudSave : savedGame;
    if (!targetSave) return;
    tacticalAudio.playClick();
    setCampaign(targetSave.campaign);
    setPendingResolution(null);
    setPreviousStats(targetSave.previousStats);
    setPreviousRelasi(targetSave.previousRelasi ?? null);
    setHistory(targetSave.history);
    setAndroidTab('misi');
    setScreen('PLAYING');
  };

  const handleResetToTitle = () => {
    tacticalAudio.playClick();
    setPendingResolution(null);
    setMenuSheetOpen(false);
    setAndroidTab('misi');
    setScreen('TITLE_MENU');
  };

  const submitDecision = (decisionText: string) => {
    if (!campaign || campaign.payload.status_game !== 'BERJALAN' || pendingResolution) return;
    const trimmed = decisionText.trim();
    if (!trimmed) return;

    const currentState = campaign.payload;
    const resolution = resolveDecision(campaign, trimmed);

    const newLogEntry: CareerLogEntry = {
      turn: currentState.turn,
      tahun_dinas: currentState.tahun_dinas,
      kasus_tahun: currentState.kasus_tahun,
      pangkat: currentState.profil_pemain.pangkat,
      jabatan: currentState.profil_pemain.jabatan,
      lokasi_kerja: currentState.profil_pemain.lokasi_kerja,
      judul_adegan: currentState.scene_animation.judul_adegan,
      keputusan_diambil: resolution.decisionLabel,
      hasil_dampak: resolution.outcomeText,
      perubahan_statistik: resolution.deltas,
      perubahan_relasi: resolution.relasiDeltas,
      perubahan_saldo: resolution.saldoDelta,
      saldo_tabungan: resolution.newSaldo,
      statistik: resolution.newStats,
      relasi: resolution.newRelasi,
    };
    const nextHistory = [...history, newLogEntry];

    setPreviousStats(currentState.statistik);
    setPreviousRelasi(currentState.relasi);
    setPendingResolution(resolution);
    setHistory(nextHistory);
    persistCareer(
      resolution.nextState,
      currentState.statistik,
      currentState.relasi,
      nextHistory,
      true,
    );

    if (resolution.nextState.payload.status_game === 'GAME_OVER') {
      tacticalAudio.playAlert();
    } else {
      tacticalAudio.playDecision();
    }
  };

  const handleContinueNextTurn = () => {
    if (!campaign || !pendingResolution) return;
    const currentState = campaign.payload;
    const nextCampaign = pendingResolution.nextState;
    const nextState = nextCampaign.payload;

    const oldRank = findRankInfo(currentState.profil_pemain.pangkat).pangkat;
    const newRank = findRankInfo(nextState.profil_pemain.pangkat).pangkat;

    setCampaign(nextCampaign);
    setPendingResolution(null);
    setAndroidTab('misi');

    if (
      nextState.status_game === 'GAME_OVER' ||
      nextState.scene_animation.mood_lighting === 'darurat_merah'
    ) {
      tacticalAudio.playAlert();
    } else if (oldRank !== newRank || nextState.status_game === 'MENANG') {
      tacticalAudio.playPromotion();
    } else {
      tacticalAudio.playClick();
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (screen === 'TITLE_MENU' || !campaign) {
    const effectiveSaved = user && cloudSave ? cloudSave : savedGame;
    const savedSource = user && cloudSave ? 'cloud' : savedGame ? 'local' : null;
    return (
      <>
        <TitleScreen
          onStartNew={handleStartNew}
          onResumeSaved={handleResumeSaved}
          savedGame={effectiveSaved?.campaign.payload ?? null}
          savedSource={savedSource}
          isLoading={false}
          errorMsg={null}
          playMode={playMode}
          onChangePlayMode={handleChangePlayMode}
          isMaximized={isMaximized}
          onToggleMaximize={handleToggleMaximize}
          user={user}
          authReady={authReady}
          authBusy={authBusy}
          authError={authError}
          archives={archives}
          onSignInGoogle={handleSignInGoogle}
          onSignOutGoogle={handleSignOutGoogle}
          onOpenAccountModal={() => {
            tacticalAudio.playClick();
            setAccountModalOpen(true);
          }}
          onOpenAdmin={() => {
            tacticalAudio.playClick();
            setAdminModalOpen(true);
          }}
        />
        <GoogleAccountModal
          open={accountModalOpen}
          user={user}
          authBusy={authBusy}
          authError={authError}
          cloudSave={cloudSave}
          archives={archives}
          hasActiveLocalGame={Boolean(savedGame)}
          onSignIn={handleSignInGoogle}
          onSignOut={handleSignOutGoogle}
          onLoadCloudSave={handleLoadCloudSave}
          onUploadCurrentToCloud={handleUploadCurrentToCloud}
          onOpenAdmin={() => {
            tacticalAudio.playClick();
            setAdminModalOpen(true);
          }}
          onClose={() => setAccountModalOpen(false)}
        />
        <AdminPanelModal
          open={adminModalOpen}
          user={user}
          onClose={() => setAdminModalOpen(false)}
        />
        <OfflineIndicator />
      </>
    );
  }

  const currentState = campaign.payload;
  const { scene_animation } = currentState;
  const justPromoted =
    pendingResolution &&
    (pendingResolution.promotionStatus === 'PROMOTED' ||
      pendingResolution.promotionStatus === 'ACCELERATED' ||
      pendingResolution.nextState.payload.status_game === 'MENANG');
  const profil_pemain = justPromoted
    ? pendingResolution.nextState.payload.profil_pemain
    : currentState.profil_pemain;
  const activeMatra = normalizeMatra(profil_pemain.matra ?? campaign.matra);
  const matraMeta = MATRA_META[activeMatra];
  const activeStats = pendingResolution ? pendingResolution.newStats : currentState.statistik;
  const activeRelasi = pendingResolution
    ? pendingResolution.newRelasi
    : currentState.relasi;

  const statItems: Array<{
    key: keyof StatistikPemain;
    label: string;
    short: string;
    value: number;
  }> = [
    { key: 'integritas', label: 'Integritas', short: 'INT', value: activeStats.integritas },
    {
      key: 'loyalitas_pasukan',
      label: 'Loyalitas Pasukan',
      short: 'LOY',
      value: activeStats.loyalitas_pasukan,
    },
    {
      key: 'kemampuan_taktis',
      label: 'Kemampuan Taktis',
      short: 'TAK',
      value: activeStats.kemampuan_taktis,
    },
    {
      key: 'dukungan_politik',
      label: 'Dukungan Elit & Politik',
      short: 'POL',
      value: activeStats.dukungan_politik,
    },
  ];

  const narrativeParagraphs = currentState.laporan_situasi
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  const usia = profil_pemain.usia ?? 22;
  const batasPensiun = profil_pemain.batas_pensiun ?? 58;
  const sisaMasaDinas = Math.max(0, batasPensiun - usia);
  const gajiBulanan =
    profil_pemain.gaji_bulanan ??
    getMonthlySalaryForRank(profil_pemain.pangkat, profil_pemain.jabatan);
  const saldoTabungan = pendingResolution
    ? pendingResolution.newSaldo
    : (profil_pemain.saldo_tabungan ?? 24_000_000);
  const savingsStatus = getSavingsStatus(saldoTabungan, campaign.korupsiCount);
  const isMobileMode = playMode === 'hp';

  const activeCampaign = pendingResolution ? pendingResolution.nextState : campaign;
  const activeNetwork =
    activeCampaign.payload.dukungan_politik_detail ??
    computePoliticalNetwork({
      stats: activeStats,
      relasi: activeRelasi,
      flags: activeCampaign.flags,
      korupsiCount: activeCampaign.korupsiCount,
      nepotismeCount: activeCampaign.nepotismeCount,
      rankIndex: activeCampaign.rankIndex,
      matra: activeMatra,
    });
  const isHostilePublic = activeNetwork.kepercayaan_masyarakat < 35;

  const promoProjection = getNextPromotionTarget({
    currentPangkat: profil_pemain.pangkat,
    jabatan: profil_pemain.jabatan,
    stats: activeStats,
    relasi: activeRelasi,
    korupsiCount: activeCampaign.korupsiCount,
    nepotismeCount: activeCampaign.nepotismeCount,
    network: activeNetwork,
    promosiTerhambat: profil_pemain.promosi_terhambat,
    matra: activeMatra,
  });

  const earnedRecords = pendingResolution
    ? (pendingResolution.nextState.payload.profil_pemain.penghargaan ?? [])
    : (profil_pemain.penghargaan ?? []);
  const earnedHonors = earnedRecords
    .map((rec) => {
      const baseDef = findHonorById(rec.id);
      return {
        record: rec,
        def: baseDef ? getHonorForMatra(baseDef, activeMatra) : undefined,
      };
    })
    .filter(
      (item): item is { record: (typeof earnedRecords)[number]; def: NonNullable<ReturnType<typeof findHonorById>> } =>
        Boolean(item.def),
    );

  const navLogoButtons: Array<{
    id: 'structure' | 'politics' | 'roadmap' | 'honors' | 'history' | 'ranks';
    label: string;
    icon: typeof Network;
  }> = [
    { id: 'structure', label: 'Strukturan', icon: Network },
    { id: 'politics', label: 'Kesukaan Relasi & Dukungan Politik', icon: Landmark },
    { id: 'roadmap', label: 'Peta Target Promosi', icon: Target },
    { id: 'honors', label: 'Tanda Kehormatan & Piagam', icon: Medal },
    { id: 'history', label: 'Riwayat Karier', icon: History },
    { id: 'ranks', label: 'Hierarki Pangkat', icon: Award },
  ];

  const isDangerStat = statItems.some((s) => s.value < 25);

  return (
    <div className="min-h-screen bg-[#0e1211] text-[#eceee9] flex flex-col">
      {/* Compact Android App Top Bar (<=48px) OR Full Desktop Header */}
      {isMobileMode ? (
        <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0e1211]/95 backdrop-blur-md pt-safe">
          <div className="w-full max-w-[440px] mx-auto md:border-x md:border-white/10 h-12 px-3.5 flex items-center justify-between gap-2.5">
            <button
              type="button"
              onClick={() => {
                tacticalAudio.playClick();
                setAndroidTab('profil');
              }}
              className="flex items-center gap-2 min-w-0 text-left active:opacity-80"
            >
              <img
                src={publicAsset('assets/aistudio/1797873806202_3cf56fb0.jpg')}
                alt="Jejak Bintang Empat"
                className="w-7 h-7 rounded-md object-contain bg-[#0e1417] border border-[#c8a24b]/35 shrink-0"
              />
              <div className="min-w-0 leading-tight">
                <div className="text-xs font-bold text-[#f5f6f2] truncate">
                  {profil_pemain.pangkat} · {profil_pemain.nama}
                </div>
                <div className="text-[10px] font-mono tabular-nums text-[#c8a24b] truncate">
                  {activeMatra} · Thn {currentState.tahun_dinas} · K{currentState.kasus_tahun}/{currentState.total_kasus_tahun}
                </div>
              </div>
            </button>

            <div className="flex items-center gap-1 shrink-0">
              {isAdminUser(user) && (
                <button
                  type="button"
                  onClick={() => {
                    tacticalAudio.playClick();
                    setAdminModalOpen(true);
                  }}
                  aria-label="Panel Admin Game"
                  title="Panel Admin Game"
                  className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-xl text-[#e4c26f] hover:bg-white/10 active:bg-white/15"
                >
                  <Shield className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={toggleMute}
                aria-label={muted ? 'Aktifkan suara & getar' : 'Bisukan suara & getar'}
                className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-xl text-[#c3cbc4] hover:text-white active:bg-white/10"
              >
                {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </header>
      ) : (
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0e1211]/95 backdrop-blur-sm">
        <div
          className={`${
            isMaximized
              ? 'max-w-none px-3 sm:px-6'
              : 'max-w-7xl px-4 sm:px-6'
          } mx-auto py-2.5 flex items-center justify-between gap-1 sm:gap-4`}
        >
          <a
            href="#panggung"
            className="inline-flex items-center gap-2 font-display font-bold tracking-wide text-[#f3f4ef] whitespace-nowrap shrink-0 text-base sm:text-xl"
          >
            <img
              src={publicAsset('assets/aistudio/1797873806202_3cf56fb0.jpg')}
              alt="Logo Jejak Bintang Empat"
              className="w-8 h-8 rounded-md object-contain bg-[#0e1417] border border-[#c8a24b]/35 shrink-0"
            />
            <span>Jejak Bintang Empat</span>
          </a>

          {/* Frozen Logo Navigation Buttons: Strukturan, Relasi & Politik, Target Promosi, Tanda Kehormatan, Karier, Hierarki Pangkat */}
          <nav
            aria-label="Menu utama komando"
            className={`flex items-center shrink-0 ${
              isMobileMode ? 'gap-1' : 'gap-1.5 sm:gap-2.5'
            }`}
          >
            {navLogoButtons.map((item) => {
              const Icon = item.icon;
              const active = modalMode === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    tacticalAudio.playClick();
                    setModalMode(item.id);
                  }}
                  aria-label={item.label}
                  title={item.label}
                  className={`group relative inline-flex items-center justify-center rounded-md border transition-colors ${
                    isMobileMode ? 'w-7 h-7' : 'w-9 h-9 sm:w-10 sm:h-10'
                  } ${
                    active
                      ? 'border-[#c8a24b] bg-[#c8a24b]/20 text-[#f5e3b0]'
                      : 'border-white/12 bg-[#151b18] text-[#c3cbc4] hover:border-[#c8a24b]/70 hover:text-white'
                  }`}
                >
                  <Icon className={isMobileMode ? 'w-3.5 h-3.5' : 'w-4 h-4 sm:w-[18px] sm:h-[18px]'} />
                  <span className="pointer-events-none hidden sm:group-hover:block absolute top-full mt-1.5 left-1/2 -translate-x-1/2 px-2 py-1 rounded bg-[#0a0d0c] border border-white/15 text-[11px] font-medium text-[#f5f6f2] whitespace-nowrap shadow-lg z-50">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Right Controls: HP/PC Mode Switcher + Sound + New Career */}
          <div className="flex items-center gap-1 sm:gap-2.5 shrink-0">
            <div
              role="group"
              aria-label="Mode tampilan HP atau PC"
              className="inline-flex items-center p-0.5 rounded-md border border-white/15 bg-[#151b18]"
            >
              <button
                type="button"
                onClick={() => handleChangePlayMode('hp')}
                aria-pressed={false}
                aria-label="Mode Android"
                title="Main di Android (tampilan vertikal ringkas)"
                className="inline-flex items-center justify-center w-8 h-8 rounded transition-colors text-[#a6b0a8] hover:text-white"
              >
                <Smartphone className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleChangePlayMode('pc')}
                aria-pressed={true}
                aria-label="Mode PC"
                title="Main di PC (tampilan layar lebar)"
                className="inline-flex items-center justify-center w-8 h-8 rounded transition-colors bg-[#c8a24b] text-[#0e1211]"
              >
                <Monitor className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleToggleMaximize}
              aria-pressed={isMaximized}
              aria-label={isMaximized ? 'Perkecil layar game' : 'Perbesar layar game (Maximize)'}
              title={isMaximized ? 'Perkecil layar' : 'Maximize layar game'}
              className={`inline-flex items-center justify-center rounded-md border transition-colors ${
                isMaximized
                  ? 'border-[#c8a24b] bg-[#c8a24b]/20 text-[#f5e3b0]'
                  : 'border-white/12 bg-[#151b18] text-[#a6b0a8] hover:text-white hover:border-white/25'
              } ${isMobileMode ? 'w-7 h-7' : 'w-9 h-9'}`}
            >
              {isMaximized ? (
                <Minimize2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              ) : (
                <Maximize2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              )}
            </button>

            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? 'Aktifkan suara taktis' : 'Bisukan suara taktis'}
              title={muted ? 'Aktifkan suara' : 'Bisukan suara'}
              className={`inline-flex items-center justify-center rounded-md border border-white/12 bg-[#151b18] text-[#a6b0a8] hover:text-white hover:border-white/25 transition-colors ${
                isMobileMode ? 'w-7 h-7' : 'w-9 h-9'
              }`}
            >
              {muted ? <VolumeX className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
            </button>

            <button
              type="button"
              onClick={() => {
                tacticalAudio.playClick();
                setAccountModalOpen(true);
              }}
              aria-label={user ? `Akun Google (${user.displayName ?? user.email})` : 'Masuk Akun Google'}
              title={user ? `Akun Google: ${user.displayName ?? user.email}` : 'Main dengan Akun Google'}
              className={`inline-flex items-center justify-center gap-1.5 rounded-md border transition-colors ${
                user
                  ? 'border-[#c8a24b]/50 bg-[#18201b] text-[#f5f6f2] hover:border-[#c8a24b]'
                  : 'border-white/12 bg-[#151b18] text-[#cfd6d0] hover:border-white/30 hover:text-white'
              } ${isMobileMode ? 'w-7 h-7' : 'px-2.5 h-9 text-xs font-medium'}`}
            >
              {user ? (
                <UserIcon className="w-3.5 h-3.5 text-[#c8a24b]" />
              ) : (
                <GoogleLogoIcon className={isMobileMode ? 'w-3.5 h-3.5' : 'w-4 h-4'} />
              )}
              {!isMobileMode && (
                <span className="max-w-[96px] truncate">
                  {user ? (user.displayName?.split(' ')[0] || 'Akun') : 'Google'}
                </span>
              )}
            </button>

            {isAdminUser(user) && (
              <button
                type="button"
                onClick={() => {
                  tacticalAudio.playClick();
                  setAdminModalOpen(true);
                }}
                aria-label="Panel Admin Game"
                title="Panel Admin Game"
                className={`inline-flex items-center justify-center rounded-md border border-[#c8a24b]/60 bg-[#2a2415] text-[#f5e3b0] hover:bg-[#352d1a] transition-colors ${
                  isMobileMode ? 'w-7 h-7' : 'w-9 h-9'
                }`}
              >
                <Shield className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
            )}

            <button
              type="button"
              onClick={handleResetToTitle}
              title="Mulai karier baru / kembali ke menu awal"
              aria-label="Karier Baru"
              className={`inline-flex items-center justify-center gap-1.5 rounded-md bg-[#c8a24b] text-[#0e1211] font-semibold hover:bg-[#d8b45e] transition-colors whitespace-nowrap ${
                isMobileMode ? 'w-7 h-7' : 'px-3 py-2 text-xs'
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {!isMobileMode && <span>Karier Baru</span>}
            </button>
          </div>
        </div>
      </header>
      )}

      {/* Main Tactical Workspace */}
      <main
        id="panggung"
        className={`flex-1 w-full mx-auto ${
          isMaximized
            ? 'max-w-none px-4 sm:px-6 py-4 space-y-5'
            : isMobileMode
              ? 'max-w-[440px] px-3.5 pt-3 pb-24 space-y-4 md:border-x md:border-white/10 md:shadow-2xl'
              : 'max-w-7xl px-6 py-6 space-y-6'
        }`}
      >
        {/* Android Compact Live Stat Strip (visible on Misi tab only) */}
        {isMobileMode && androidTab === 'misi' && (
          <button
            type="button"
            onClick={() => {
              tacticalAudio.playClick();
              setAndroidTab('status');
            }}
            className={`w-full rounded-xl border px-3 py-2 flex items-center justify-between gap-2 text-[11px] font-mono tabular-nums active:scale-[0.99] transition ${
              isDangerStat
                ? 'border-[#d64545]/60 bg-[#241414]'
                : 'border-white/10 bg-[#151b18]'
            }`}
          >
            {statItems.map((item) => {
              const danger = item.value < 25;
              return (
                <span key={item.key} className="inline-flex items-baseline gap-1">
                  <span className="text-[#8e9890]">{item.short}</span>
                  <span className={danger ? 'font-bold text-[#f29b9b]' : 'font-semibold text-[#f3f4ef]'}>
                    {item.value}
                  </span>
                </span>
              );
            })}
            <span className="font-sans text-[10px] font-semibold text-[#c8a24b]">
              Saldo {formatRupiah(saldoTabungan).replace(',00', '').replace('Rp ', '')}
            </span>
          </button>
        )}

        {/* Top Player Profile Card — Unclipped & Clear Position */}
        <section
          aria-label="Profil Perwira"
          className={`rounded-2xl border border-white/10 bg-[#151b18] p-4 sm:p-5 space-y-4 ${
            isMobileMode && androidTab !== 'profil' ? 'hidden' : 'tab-fade-in'
          }`}
        >
          <div className="flex items-start gap-4">
            <RankInsignia
              key={`${activeMatra}-${profil_pemain.pangkat}`}
              pangkat={profil_pemain.pangkat}
              matra={activeMatra}
              size={isMobileMode ? 'md' : 'lg'}
            />
            <div className="min-w-0 flex-1 space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-xs">
                <span className="font-semibold text-[#eceee9]">
                  {activeMatra}
                </span>
                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>
                <span className="font-semibold text-[#c8a24b]">
                  {profil_pemain.pangkat}
                </span>
                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>
                <span className="font-mono tabular-nums text-[#a6b0a8]">
                  Tahun {currentState.tahun_dinas} · Kasus {currentState.kasus_tahun}/{currentState.total_kasus_tahun}
                </span>
                {profil_pemain.jalur_karier && profil_pemain.jalur_karier !== 'Jalur Reguler' && (
                  <>
                    <span aria-hidden="true" className="text-white/25">
                      ·
                    </span>
                    <span
                      className={`font-semibold ${
                        profil_pemain.jalur_karier.includes('Patronase')
                          ? 'text-[#e4c26f]'
                          : 'text-[#7be0ab]'
                      }`}
                    >
                      {profil_pemain.jalur_karier}
                    </span>
                  </>
                )}
                {profil_pemain.promosi_terhambat && (
                  <>
                    <span aria-hidden="true" className="text-white/25">
                      ·
                    </span>
                    <span className="font-semibold text-[#f2bc7d]">
                      Promosi Terhambat
                    </span>
                  </>
                )}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    tacticalAudio.playClick();
                    setTiktokPayload({
                      kind: 'profile',
                      matra: activeMatra,
                      tahunDinas: currentState.tahun_dinas,
                      kasusTahun: currentState.kasus_tahun,
                      totalKasusTahun: currentState.total_kasus_tahun,
                      profil: {
                        nama: profil_pemain.nama,
                        pangkat: profil_pemain.pangkat,
                        jabatan: profil_pemain.jabatan,
                        kecabangan: profil_pemain.kecabangan,
                        lokasi_kerja: profil_pemain.lokasi_kerja,
                        jalur_karier: profil_pemain.jalur_karier,
                        usia,
                        batas_pensiun: batasPensiun,
                        usia_percepatan: profil_pemain.usia_percepatan,
                        promosi_terhambat: profil_pemain.promosi_terhambat,
                      },
                      targetPromosiLabel: promoProjection.nextSpec
                        ? (promoProjection.nextSpec.posisiLabel ?? promoProjection.nextSpec.pangkat)
                        : `Puncak ${matraMeta.jabatanPuncak}`,
                      gajiBulanan,
                      saldoTabungan,
                      savingsStatusLabel: savingsStatus.label,
                      statistik: activeStats,
                      relasi: activeRelasi,
                      koalisiSkor: activeNetwork.skor_kekuatan_politik,
                      statusMasyarakat: activeNetwork.status_masyarakat,
                      totalHonorsCatalog: HONORS_CATALOG.length,
                      earnedHonors: earnedHonors.map(({ record, def }) => ({
                        id: def.id,
                        nama: def.nama,
                        singkat: def.singkat,
                        tahunDinas: record.tahun_dinas,
                        pitaWarna: def.pitaWarna,
                        bintangPita: def.bintangPita,
                      })),
                    });
                  }}
                  title="Unduh kartu profil hingga tanda kehormatan format 9:16 untuk TikTok"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[#c8a24b]/45 bg-[#101513] text-[11px] font-semibold text-[#f5e3b0] hover:border-[#c8a24b] hover:bg-[#1a221d] transition-colors whitespace-nowrap shrink-0"
                >
                  <Download className="w-3.5 h-3.5 text-[#c8a24b]" />
                  <span>{isMobileMode ? '9:16' : 'Unduh 9:16'}</span>
                </button>
              </div>

              <h1
                className={`font-display font-bold text-[#f5f6f2] leading-snug break-words ${
                  isMobileMode ? 'text-xl' : 'text-2xl'
                }`}
              >
                {profil_pemain.nama}
              </h1>

              <div className="rounded-md border border-white/10 bg-[#101513] px-3 py-2 text-xs sm:text-sm leading-snug">
                <span className="text-[#8e9890] font-medium">Posisi / Jabatan Saat Ini: </span>
                <span className="text-[#f3f4ef] font-semibold break-words">
                  {profil_pemain.jabatan}
                </span>
              </div>
            </div>
          </div>

          <div
            className={`pt-3.5 border-t border-white/10 grid gap-3.5 ${
              isMobileMode ? 'grid-cols-2' : 'grid-cols-2 lg:grid-cols-4'
            }`}
          >
            <div className="text-xs">
              <div className="text-[#8e9890]">Lokasi Penugasan</div>
              <div className="font-medium text-[#eceee9] mt-0.5 leading-snug break-words">
                {profil_pemain.lokasi_kerja}
              </div>
            </div>

            <div className="text-xs">
              <div className="text-[#8e9890]">Usia / Batas Pensiun</div>
              <div className="font-mono font-semibold tabular-nums text-[#eceee9] mt-0.5">
                {usia} / {batasPensiun} thn{' '}
                <span
                  className={
                    sisaMasaDinas <= 6 ? 'text-[#f2bc7d]' : 'text-[#9ea8a0]'
                  }
                >
                  (Sisa {sisaMasaDinas} thn)
                </span>
                {(profil_pemain.usia_percepatan ?? 0) > 0 && (
                  <span className="text-[#7be0ab] font-sans font-semibold">
                    {' '}
                    · Cepat -{profil_pemain.usia_percepatan} thn
                  </span>
                )}
              </div>
            </div>

            <div className="text-xs">
              <div className="text-[#8e9890]">
                {activeMatra === 'Polri'
                  ? 'Fungsi Teknis'
                  : activeMatra === 'TNI AD'
                    ? 'Kecabangan'
                    : 'Korps / Kecabangan'}
              </div>
              <div className="font-medium text-[#eceee9] mt-0.5">
                {profil_pemain.kecabangan}
              </div>
            </div>

            <div className="text-xs">
              <div className="text-[#8e9890]">Target Promosi Berikutnya</div>
              <button
                type="button"
                onClick={() => {
                  tacticalAudio.playClick();
                  setModalMode('roadmap');
                }}
                className="mt-0.5 text-left font-semibold text-[#c8a24b] hover:text-[#e6c46d] transition-colors leading-snug"
              >
                {promoProjection.nextSpec
                  ? `${promoProjection.nextSpec.posisiLabel ?? promoProjection.nextSpec.pangkat} · Lihat Peta`
                  : `Puncak ${matraMeta.jabatanPuncak}`}
              </button>
            </div>
          </div>

          {/* Keuangan Pribadi: Gaji Bulanan & Saldo Tabungan */}
          <div
            className={`pt-3.5 border-t border-white/10 grid gap-3.5 ${
              isMobileMode ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'
            }`}
          >
            <div className="text-xs flex items-baseline justify-between gap-3">
              <div>
                <div className="text-[#8e9890]">Gaji &amp; Tunjangan Bulanan</div>
                <div className="font-mono text-sm font-semibold tabular-nums text-[#f3f4ef] mt-0.5">
                  {formatRupiah(gajiBulanan)}{' '}
                  <span className="text-xs font-normal text-[#98a299]">/ bulan</span>
                </div>
              </div>
              <span className="text-[11px] text-[#9ea8a0] whitespace-nowrap">
                Resmi Negara
              </span>
            </div>

            <div className="text-xs flex items-baseline justify-between gap-3">
              <div>
                <div className="text-[#8e9890]">Saldo Tabungan Pribadi</div>
                <div
                  className={`font-mono text-sm font-semibold tabular-nums mt-0.5 ${
                    saldoTabungan < 0 ? 'text-[#f29b9b]' : 'text-[#f5e3b0]'
                  }`}
                >
                  {formatRupiah(saldoTabungan)}
                </div>
              </div>
              <span className={`text-[11px] font-medium whitespace-nowrap ${savingsStatus.textColor}`}>
                {savingsStatus.label}
              </span>
            </div>
          </div>

          {/* Ringkasan Relasi, Politik & Sikap Masyarakat */}
          <div className="pt-3.5 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <Landmark className="w-3.5 h-3.5 text-[#c8a24b] shrink-0" />
                <span className="text-[#8e9890]">Koalisi:</span>
                <span className="font-mono font-semibold tabular-nums text-[#f5e3b0]">
                  {activeNetwork.skor_kekuatan_politik}/100
                </span>
              </div>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <div className="flex items-center gap-1">
                <span className="text-[#8e9890]">Atasan:</span>
                <span className="font-mono font-semibold tabular-nums text-[#eceee9]">
                  {activeRelasi.atasan}
                </span>
              </div>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <div className="flex items-center gap-1.5">
                <span className="text-[#8e9890]">Publik:</span>
                <span
                  className={`font-semibold ${
                    isHostilePublic
                      ? 'text-[#f29b9b]'
                      : activeNetwork.kepercayaan_masyarakat >= 70
                        ? 'text-[#7be0ab]'
                        : 'text-[#e4c26f]'
                  }`}
                >
                  {activeNetwork.status_masyarakat}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                tacticalAudio.playClick();
                setModalMode('politics');
              }}
              className="font-semibold text-[#c8a24b] hover:text-[#e6c46d] transition-colors whitespace-nowrap"
            >
              Relasi &amp; Politik
            </button>
          </div>

          {/* Tanda Kehormatan, Satyalancana & Piagam Rack inside Officer Profile */}
          <div className="pt-3.5 border-t border-white/10 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2">
                <Medal className="w-4 h-4 text-[#c8a24b] shrink-0" />
                <span className="font-semibold text-[#eceee9]">
                  Tanda Kehormatan, Satyalancana &amp; Piagam
                </span>
                <span className="font-mono tabular-nums text-[#a6b0a8]">
                  ({earnedHonors.length}/{HONORS_CATALOG.length} Diraih)
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  tacticalAudio.playClick();
                  setModalMode('honors');
                }}
                className="font-semibold text-[#c8a24b] hover:text-[#e6c46d] transition-colors whitespace-nowrap"
              >
                Lihat Pencapaian
              </button>
            </div>

            {earnedHonors.length === 0 ? (
              <p className="text-xs text-[#8e9890] leading-relaxed">
                Belum ada tanda kehormatan atau piagam dinas. Laksanakan tugas operasi, pengabdian kemanusiaan, dan jaga integritas untuk membukanya.
              </p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {earnedHonors.map(({ record, def }) => (
                  <button
                    key={def.id}
                    type="button"
                    onClick={() => {
                      tacticalAudio.playClick();
                      setModalMode('honors');
                    }}
                    title={`${def.nama} (Diraih ${record.tahun_dinas} · ${record.pangkat})`}
                    className="inline-flex items-center gap-2 rounded-md border border-white/12 bg-[#101513] hover:border-[#c8a24b]/70 px-2.5 py-1.5 text-left transition-colors"
                  >
                    <HonorRibbon
                      colors={def.pitaWarna}
                      bintangPita={def.bintangPita}
                      size="sm"
                    />
                    <div className="leading-tight">
                      <div className="text-[11px] font-semibold text-[#f3f4ef] whitespace-nowrap">
                        {def.singkat}
                      </div>
                      <div className="text-[10px] font-mono tabular-nums text-[#98a299]">
                        {record.tahun_dinas}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>

        <div
          className={
            isMobileMode
              ? 'grid grid-cols-1 gap-5 items-start'
              : 'grid grid-cols-1 lg:grid-cols-12 gap-6 items-start'
          }
        >
        {/* Left Primary Narrative & Decisions */}
        <div
          className={`${isMobileMode ? '' : 'lg:col-span-8'} space-y-4 sm:space-y-6 ${
            isMobileMode && androidTab !== 'misi' ? 'hidden' : 'tab-fade-in'
          }`}
        >
          {/* Narrative Briefing */}
          <section className={`rounded-lg border border-white/10 bg-[#151b18] ${isMobileMode ? 'p-4' : 'p-6'}`}>
            <div className="flex flex-wrap items-start justify-between gap-2 pb-4 border-b border-white/10">
              <div className="min-w-0 flex-1">
                <h2 className="font-display text-xl font-semibold text-[#f3f4ef]">
                  {scene_animation.judul_adegan}
                </h2>
                <p className="text-xs text-[#98a299] mt-0.5">
                  {scene_animation.lokasi_visual} · {profil_pemain.pendidikan_terakhir}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <div className="font-mono text-xs tabular-nums text-[#c8a24b]">
                  Tahun {currentState.tahun_dinas} · Kasus {currentState.kasus_tahun}/{currentState.total_kasus_tahun} · Babak {currentState.turn}
                  {currentState.is_kasus_hambatan && (
                    <span className="text-[#f2bc7d] font-sans font-semibold">
                      {' '}
                      · Kasus Hambatan &amp; Pemulihan
                    </span>
                  )}
                </div>
                {currentState.opsi_keputusan.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      tacticalAudio.playClick();
                      setTiktokPayload({
                        kind: 'question',
                        matra: activeMatra,
                        turn: currentState.turn,
                        tahunDinas: currentState.tahun_dinas,
                        kasusTahun: currentState.kasus_tahun,
                        totalKasusTahun: currentState.total_kasus_tahun,
                        pangkat: currentState.profil_pemain.pangkat,
                        jabatan: currentState.profil_pemain.jabatan,
                        lokasiVisual: scene_animation.lokasi_visual,
                        judulAdegan: scene_animation.judul_adegan,
                        laporanSituasi: currentState.laporan_situasi,
                        opsiKeputusan: currentState.opsi_keputusan.map(({ kode, teks }) => ({
                          kode,
                          teks,
                        })),
                      });
                    }}
                    title="Unduh soal & pilihan ganda format 9:16 untuk TikTok"
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-[#c8a24b]/45 bg-[#101513] text-[11px] font-semibold text-[#f5e3b0] hover:border-[#c8a24b] hover:bg-[#1a221d] transition-colors whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5 text-[#c8a24b]" />
                    <span>{isMobileMode ? '9:16' : 'Unduh 9:16 TikTok'}</span>
                  </button>
                )}
              </div>
            </div>

            <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-[#d7ded8] max-w-[75ch]">
              {narrativeParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </section>

          {/* Immediate Decision Response Panel OR End State OR Active Decision Options */}
          {pendingResolution ? (
              <section
              aria-live="polite"
              className={`rounded-lg border border-[#c8a24b]/70 bg-[#161e18] ${isMobileMode ? 'p-4' : 'p-6'} space-y-5`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10">
                <div>
                  <h2 className="font-display text-xl font-semibold text-[#f5e3b0]">
                    Respon &amp; Dampak Keputusan
                  </h2>
                  <span className="text-xs font-medium text-[#c8a24b]">
                    Hasil Tindakan Babak {currentState.turn}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    tacticalAudio.playClick();
                    setTiktokPayload({
                      kind: 'outcome',
                      matra: activeMatra,
                      turn: currentState.turn,
                      tahunDinas: currentState.tahun_dinas,
                      kasusTahun: currentState.kasus_tahun,
                      totalKasusTahun: currentState.total_kasus_tahun,
                      pangkat: currentState.profil_pemain.pangkat,
                      jabatan: currentState.profil_pemain.jabatan,
                      judulAdegan: scene_animation.judul_adegan,
                      decisionLabel: pendingResolution.decisionLabel,
                      outcomeText: pendingResolution.outcomeText,
                      deltas: pendingResolution.deltas,
                      newStats: pendingResolution.newStats,
                      relasiDeltas: pendingResolution.relasiDeltas,
                      newRelasi: pendingResolution.newRelasi,
                      gajiAkumulasi: pendingResolution.gajiAkumulasi,
                      proyekSaldoDelta: pendingResolution.proyekSaldoDelta,
                      newSaldo: pendingResolution.newSaldo,
                      mutasiLokasi: pendingResolution.mutasiLokasi,
                      promotionStatus: pendingResolution.promotionStatus,
                      promotionMessage: pendingResolution.promotionMessage,
                      nextRankName: pendingResolution.nextRankName,
                      newlyEarnedAwards: pendingResolution.newlyEarnedAwards.map((rawHonor) => {
                        const honor = getHonorForMatra(rawHonor, activeMatra);
                        return {
                          nama: honor.nama,
                          pitaWarna: honor.pitaWarna,
                          bintangPita: honor.bintangPita,
                        };
                      }),
                    });
                  }}
                  title="Unduh respon & dampak keputusan format 9:16 untuk TikTok"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-[#c8a24b]/50 bg-[#101513] text-[11px] font-semibold text-[#f5e3b0] hover:border-[#c8a24b] hover:bg-[#1a221d] transition-colors whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5 text-[#c8a24b]" />
                  <span>Unduh 9:16</span>
                </button>
              </div>

              <div className="text-xs text-[#a6b0a8]">
                Perintah dilaksanakan:{' '}
                <span className="font-semibold text-[#eceee9]">
                  {pendingResolution.decisionLabel}
                </span>
              </div>

              <p className="text-[15px] leading-relaxed text-[#e8ede9] max-w-[75ch]">
                {pendingResolution.outcomeText}
              </p>

              {/* 4-Column Stat Impact Grid */}
              <div className={`grid gap-3 pt-1 ${isMobileMode ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-4'}`}>
                {[
                  { label: 'Integritas', val: pendingResolution.deltas.integritas },
                  { label: 'Loyalitas', val: pendingResolution.deltas.loyalitas_pasukan },
                  { label: 'Taktis', val: pendingResolution.deltas.kemampuan_taktis },
                  { label: 'Politik', val: pendingResolution.deltas.dukungan_politik },
                ].map((d) => (
                  <div
                    key={d.label}
                    className="rounded-md border border-white/10 bg-[#101513] px-3.5 py-2.5"
                  >
                    <div className="text-xs text-[#98a299]">{d.label}</div>
                    <div
                      className={`font-mono text-base font-semibold tabular-nums mt-0.5 ${
                        d.val > 0
                          ? 'text-[#7be0ab]'
                          : d.val < 0
                            ? 'text-[#f29b9b]'
                            : 'text-[#9ea8a0]'
                      }`}
                    >
                      {formatDelta(d.val)}
                    </div>
                  </div>
                ))}
              </div>

              {/* Financial Impact Summary */}
              <div className="space-y-2 pt-1">
                <div className="text-xs font-medium text-[#b8c1b9]">
                  Perubahan Keuangan &amp; Tabungan Pribadi
                </div>
                <div className={`grid gap-3 ${isMobileMode ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-3'}`}>
                  <div className="rounded-md border border-white/10 bg-[#101513] px-3.5 py-2.5">
                    <div className="text-xs text-[#98a299]">Akumulasi Gaji Bersih</div>
                    <div className="font-mono text-sm font-semibold tabular-nums text-[#7be0ab] mt-0.5">
                      {formatRupiah(pendingResolution.gajiAkumulasi, true)}
                    </div>
                  </div>
                  <div className="rounded-md border border-white/10 bg-[#101513] px-3.5 py-2.5">
                    <div className="text-xs text-[#98a299]">Proyek / Kebutuhan Hidup</div>
                    <div
                      className={`font-mono text-sm font-semibold tabular-nums mt-0.5 ${
                        pendingResolution.proyekSaldoDelta > 0
                          ? 'text-[#e4c26f]'
                          : pendingResolution.proyekSaldoDelta < 0
                            ? 'text-[#f29b9b]'
                            : 'text-[#9ea8a0]'
                      }`}
                    >
                      {pendingResolution.proyekSaldoDelta === 0
                        ? 'Rp 0'
                        : formatRupiah(pendingResolution.proyekSaldoDelta, true)}
                    </div>
                  </div>
                  <div className="rounded-md border border-white/10 bg-[#101513] px-3.5 py-2.5">
                    <div className="text-xs text-[#98a299]">Saldo Tabungan Akhir</div>
                    <div
                      className={`font-mono text-sm font-semibold tabular-nums mt-0.5 ${
                        pendingResolution.newSaldo < 0 ? 'text-[#f29b9b]' : 'text-[#f5f6f2]'
                      }`}
                    >
                      {formatRupiah(pendingResolution.newSaldo)}
                    </div>
                  </div>
                </div>
              </div>

              {/* 3-Column Approval / Kesukaan Relasi Impact Grid */}
              <div className="space-y-2 pt-1">
                <div className="text-xs font-medium text-[#b8c1b9]">
                  Respon Kesukaan &amp; Persetujuan Pihak Terkait
                </div>
                <div className={`grid gap-3 ${isMobileMode ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-3'}`}>
                  {[
                    {
                      label: 'Atasan Langsung',
                      delta: pendingResolution.relasiDeltas.atasan,
                      total: pendingResolution.newRelasi.atasan,
                    },
                    {
                      label: 'Teman Sejawat',
                      delta: pendingResolution.relasiDeltas.sejawat,
                      total: pendingResolution.newRelasi.sejawat,
                    },
                    {
                      label: 'Bawahan Langsung',
                      delta: pendingResolution.relasiDeltas.bawahan,
                      total: pendingResolution.newRelasi.bawahan,
                    },
                  ].map((r) => {
                    const relStatus = getRelasiStatus(r.total);
                    return (
                      <div
                        key={r.label}
                        className="rounded-md border border-white/10 bg-[#101513] px-3.5 py-2.5"
                      >
                        <div className="flex items-baseline justify-between gap-2 text-xs">
                          <span className="text-[#98a299]">{r.label}</span>
                          <span className={`font-medium ${relStatus.textColor}`}>
                            {relStatus.label}
                          </span>
                        </div>
                        <div className="flex items-baseline justify-between gap-2 mt-1 font-mono tabular-nums">
                          <span
                            className={`text-base font-semibold ${
                              r.delta > 0
                                ? 'text-[#7be0ab]'
                                : r.delta < 0
                                  ? 'text-[#f29b9b]'
                                  : 'text-[#9ea8a0]'
                            }`}
                          >
                            {formatDelta(r.delta)}
                          </span>
                          <span className="text-xs text-[#cfd6d0]">
                            Poin {r.total}/100
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {pendingResolution.mutasiLokasi && (
                <div className="rounded-md border border-white/15 bg-[#111715] px-4 py-3 text-xs text-[#dce3dd]">
                  <span className="font-semibold text-[#7be0ab]">
                    Mutasi Wilayah Kerja:
                  </span>{' '}
                  Penugasan berikutnya berpindah ke{' '}
                  <span className="font-semibold text-white">
                    {pendingResolution.mutasiLokasi}
                  </span>
                  .
                </div>
              )}

              {pendingResolution.promotionMessage && (
                <div
                  className={`rounded-md border px-4 py-3 text-xs leading-relaxed ${
                    pendingResolution.promotionStatus === 'ACCELERATED'
                      ? 'border-[#36a66e]/60 bg-[#14231b] text-[#a7f0cb]'
                      : pendingResolution.promotionStatus === 'PROMOTED'
                        ? 'border-[#c8a24b]/50 bg-[#1e261b] text-[#f0dca2]'
                        : pendingResolution.promotionStatus === 'BLOCKED'
                          ? 'border-[#d9822b]/50 bg-[#251b14] text-[#f5c794]'
                          : 'border-white/10 bg-[#121815] text-[#c3cbc4]'
                  }`}
                >
                  <div className="font-semibold mb-0.5">
                    {pendingResolution.promotionStatus === 'ACCELERATED'
                      ? `Status Kepangkatan: Jalur Percepatan — Naik ke ${pendingResolution.nextRankName}`
                      : pendingResolution.promotionStatus === 'PROMOTED'
                        ? `Status Kepangkatan: Naik Pangkat ke ${pendingResolution.nextRankName}`
                        : pendingResolution.promotionStatus === 'BLOCKED'
                          ? 'Status Kepangkatan: Promosi Terhambat'
                          : 'Status Kepangkatan: Evaluasi Tahunan Berjalan'}
                  </div>
                  <p>{pendingResolution.promotionMessage}</p>
                </div>
              )}

              {pendingResolution.newlyEarnedAwards.length > 0 && (
                <div className="rounded-md border border-[#c8a24b]/65 bg-[#1b2116] p-4 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#f5e3b0]">
                    <Medal className="w-4 h-4 text-[#e4c26f] shrink-0" />
                    <span>
                      Penganugerahan Baru ({pendingResolution.newlyEarnedAwards.length}{' '}
                      Penghargaan Disematkan ke Profil)
                    </span>
                  </div>
                  <div className="space-y-2.5">
                    {pendingResolution.newlyEarnedAwards.map((rawHonor) => {
                      const honor = getHonorForMatra(rawHonor, activeMatra);
                      return (
                        <div
                          key={honor.id}
                          className="flex items-start gap-3 rounded-md border border-white/10 bg-[#111713] p-3"
                        >
                          <div className="pt-0.5">
                            <HonorRibbon
                              colors={honor.pitaWarna}
                              bintangPita={honor.bintangPita}
                              size="md"
                              label={honor.nama}
                            />
                          </div>
                          <div className="min-w-0 flex-1 space-y-0.5">
                            <div className="text-[11px] font-semibold text-[#c8a24b]">
                              {honor.kategori}
                            </div>
                            <div className="text-sm font-semibold text-[#f5f6f2] leading-snug">
                              {honor.nama}
                            </div>
                            <p className="text-xs text-[#cfd6d0] leading-relaxed">
                              {honor.deskripsi}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handleContinueNextTurn}
                  className={`${
                    isMobileMode ? 'w-full min-h-[50px] justify-center rounded-xl' : 'rounded-md'
                  } inline-flex items-center gap-2 px-5 py-2.5 bg-[#c8a24b] text-[#0e1211] text-sm font-semibold hover:bg-[#d8b45e] active:scale-[0.98] transition whitespace-nowrap`}
                >
                  {pendingResolution.nextState.payload.status_game === 'BERJALAN'
                    ? 'Lanjutkan ke Babak Berikutnya'
                    : 'Lihat Penentuan Akhir Karier'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </section>
          ) : currentState.status_game !== 'BERJALAN' ? (
            <section
              className={`rounded-lg border p-6 sm:p-8 ${
                currentState.status_game === 'MENANG'
                  ? 'border-[#c8a24b] bg-[#1b2217]'
                  : 'border-[#d64545]/60 bg-[#231515]'
              }`}
            >
              <div className="flex items-start gap-4">
                {currentState.status_game === 'MENANG' ? (
                  <Award className="w-9 h-9 text-[#e4c26f] shrink-0" />
                ) : (
                  <ShieldAlert className="w-9 h-9 text-[#f08b8b] shrink-0" />
                )}
                <div className="space-y-3">
                  <h2 className="font-display text-2xl font-bold text-[#f5f6f2]">
                    {currentState.status_game === 'MENANG'
                      ? profil_pemain.jalur_karier?.includes('Patronase')
                        ? `${matraMeta.jabatanPuncak} (Jalur Patronase Politik · Usia ${usia} Thn)`
                        : usia < batasPensiun
                          ? `Pengabdian Puncak: ${matraMeta.jabatanPuncak} Muda (Usia ${usia} Thn)`
                          : `Pengabdian Puncak: ${matraMeta.jabatanPuncak}`
                      : 'Akhir Masa Dinas'}
                  </h2>
                  <p className="text-sm text-[#d9dfd9] leading-relaxed max-w-2xl">
                    {currentState.pesan_akhir_game ||
                      'Masa pengabdian perwira telah mencapai babak penutup.'}
                  </p>
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleResetToTitle}
                      className="px-5 py-2.5 rounded-md bg-[#c8a24b] text-[#0e1211] text-sm font-semibold hover:bg-[#d8b45e] transition-colors whitespace-nowrap"
                    >
                      Mulai Karier Baru
                    </button>
                    <button
                      type="button"
                      onClick={() => setModalMode('politics')}
                      className="px-4 py-2.5 rounded-md border border-[#c8a24b]/50 bg-[#121715] text-sm font-medium text-[#f5e3b0] hover:border-[#c8a24b] transition-colors whitespace-nowrap"
                    >
                      Relasi &amp; Dukungan Politik
                    </button>
                    <button
                      type="button"
                      onClick={() => setModalMode('honors')}
                      className="px-4 py-2.5 rounded-md border border-[#c8a24b]/50 bg-[#121715] text-sm font-medium text-[#f5e3b0] hover:border-[#c8a24b] transition-colors whitespace-nowrap font-mono tabular-nums"
                    >
                      Tanda Kehormatan ({earnedHonors.length}/{HONORS_CATALOG.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setModalMode('history')}
                      className="px-4 py-2.5 rounded-md border border-white/15 bg-[#121715] text-sm font-medium text-[#eceee9] hover:border-white/30 transition-colors whitespace-nowrap"
                    >
                      Tinjau Arsip Karier
                    </button>
                  </div>
                </div>
              </div>
            </section>
          ) : (
            <section className={`rounded-lg border border-white/10 bg-[#151b18] ${isMobileMode ? 'p-4' : 'p-6'} space-y-5`}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-display text-xl font-semibold text-[#f3f4ef]">
                  Putusan Komando
                </h2>
                <span className="text-xs text-[#98a299]">
                  Pilih 1 dari 4 putusan sesuai pertimbangan Anda
                </span>
              </div>

              <div className="space-y-3">
                {currentState.opsi_keputusan.map((opsi) => (
                  <button
                    key={opsi.kode}
                    type="button"
                    onClick={() => submitDecision(`${opsi.kode}: ${opsi.teks}`)}
                    className={`w-full text-left p-4 border border-white/10 bg-[#101513] hover:border-[#c8a24b] hover:bg-[#18201b] active:scale-[0.98] active:border-[#c8a24b] transition group ${
                      isMobileMode ? 'rounded-xl min-h-[58px]' : 'rounded-md'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3.5">
                      <div className="flex items-start gap-3">
                        <span className="w-6 h-6 rounded-md bg-[#c8a24b]/15 border border-[#c8a24b]/35 font-mono text-xs font-bold text-[#f3d88e] flex items-center justify-center shrink-0 mt-0.5">
                          {opsi.kode}
                        </span>
                        <span className="text-sm font-medium text-[#eef1ec] leading-relaxed group-hover:text-white">
                          {opsi.teks}
                        </span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-[#7c867e] group-hover:text-[#c8a24b] shrink-0 mt-1 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Right Indicators & Assignment Log Sidebar */}
        <aside
          className={`${isMobileMode ? '' : 'lg:col-span-4'} space-y-4 sm:space-y-6 ${
            isMobileMode && androidTab !== 'status' ? 'hidden' : 'tab-fade-in'
          }`}
        >

          <section className="rounded-lg border border-white/10 bg-[#151b18] p-6 space-y-4">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="font-display text-lg font-semibold text-[#f3f4ef]">
                Indikator Penilaian
              </h3>
              <button
                type="button"
                onClick={() => {
                  tacticalAudio.playClick();
                  setModalMode('politics');
                }}
                className="text-xs font-medium text-[#c8a24b] hover:text-[#e6c46d] transition-colors whitespace-nowrap"
              >
                Relasi &amp; Politik
              </button>
            </div>

            <div className="space-y-4">
              {statItems.map((item) => {
                const status = getStatStatus(item.value);
                const prevVal = previousStats ? previousStats[item.key] : null;
                const delta = prevVal !== null ? item.value - prevVal : 0;

                return (
                  <div key={item.key} className="space-y-1.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-medium text-[#dde3de]">
                        {item.label}{' '}
                        <span className="font-mono text-xs text-[#8e9890]">
                          ({item.short})
                        </span>
                      </span>
                      <div className="flex items-baseline gap-2 font-mono text-xs tabular-nums">
                        {delta !== 0 && (
                          <span
                            className={
                              delta > 0 ? 'text-[#7be0ab]' : 'text-[#f29b9b]'
                            }
                          >
                            {delta > 0 ? `+${delta}` : delta}
                          </span>
                        )}
                        <span className="text-sm font-semibold text-[#f5f6f2]">
                          {item.value}
                        </span>
                        <span className="text-[#6d776f]">/100</span>
                      </div>
                    </div>

                    <div className="h-2 w-full rounded-full bg-[#0b0f0d] overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${status.barColor}`}
                        style={{ width: `${item.value}%` }}
                      />
                    </div>

                    <div className="flex items-center justify-between text-[11px]">
                      <span className={status.textColor}>Status: {status.label}</span>
                      {item.value < 25 && (
                        <span className="text-[#f29b9b]">
                          {item.key === 'integritas' &&
                          activeStats.dukungan_politik >= 70 &&
                          activeRelasi.atasan >= 50
                            ? 'Dilindungi patron politik (Batas kritis: 15)'
                            : 'Waspadai batas kritis (<15)'}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-3 border-t border-white/10 space-y-1.5 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#8e9890]">Relasi (Atasan / Sejawat / Bawah)</span>
                <span className="font-mono font-semibold tabular-nums text-[#eceee9]">
                  {activeRelasi.atasan} / {activeRelasi.sejawat} / {activeRelasi.bawahan}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#8e9890]">Kekuatan Koalisi Politik</span>
                <span className="font-mono font-semibold tabular-nums text-[#f5e3b0]">
                  {activeNetwork.skor_kekuatan_politik}/100
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#8e9890]">Sikap Masyarakat Sipil</span>
                <span
                  className={`font-semibold text-right ${
                    isHostilePublic ? 'text-[#f29b9b]' : 'text-[#cfd6d0]'
                  }`}
                >
                  {activeNetwork.status_masyarakat}
                </span>
              </div>
            </div>
          </section>

          <section className="rounded-lg border border-white/10 bg-[#151b18] p-6">
            <div className="flex items-center justify-between gap-2 mb-3">
              <h3 className="font-display text-lg font-semibold text-[#f3f4ef]">
                Jejak Penugasan
              </h3>
              <button
                type="button"
                onClick={() => {
                  tacticalAudio.playClick();
                  setModalMode('history');
                }}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#c8a24b] hover:text-[#e6c46d] transition-colors whitespace-nowrap"
              >
                <History className="w-3.5 h-3.5" />
                Lihat Semua ({history.length})
              </button>
            </div>

            {history.length === 0 ? (
              <div className="flex items-start gap-2.5 text-xs text-[#98a299]">
                <CheckCircle2 className="w-4 h-4 text-[#c8a24b] shrink-0 mt-0.5" />
                <p>Penugasan perdana aktif. Keputusan Anda akan dicatat di arsip dinas.</p>
              </div>
            ) : (
              <ul className="divide-y divide-white/10">
                {[...history]
                  .slice(-3)
                  .reverse()
                  .map((entry) => (
                    <li key={entry.turn} className="py-2.5 first:pt-0 last:pb-0">
                      <div className="flex items-baseline justify-between gap-2 text-xs">
                        <span className="font-semibold text-[#eceee9]">
                          {entry.pangkat}
                        </span>
                        <span className="font-mono tabular-nums text-[#8e9890]">
                          {entry.tahun_dinas}
                        </span>
                      </div>
                      <p className="text-xs text-[#98a299] truncate mt-0.5">
                        {entry.jabatan}
                      </p>
                    </li>
                  ))}
              </ul>
            )}
          </section>
        </aside>
        </div>
      </main>

      <CareerHistoryModal
        open={modalMode === 'history' || modalMode === 'ranks'}
        mode={modalMode === 'ranks' ? 'ranks' : 'history'}
        matra={activeMatra}
        currentRank={profil_pemain.pangkat}
        history={history}
        onClose={() => setModalMode(null)}
      />

      <CommandStructureModal
        open={modalMode === 'structure'}
        matra={activeMatra}
        profil={profil_pemain}
        statistik={activeStats}
        relasi={activeRelasi}
        flags={campaign.flags}
        onClose={() => setModalMode(null)}
      />

      <PromotionRoadmapModal
        open={modalMode === 'roadmap'}
        matra={activeMatra}
        profil={profil_pemain}
        statistik={activeStats}
        relasi={activeRelasi}
        dukunganDetail={activeNetwork}
        flags={activeCampaign.flags}
        korupsiCount={activeCampaign.korupsiCount}
        nepotismeCount={activeCampaign.nepotismeCount}
        jalurAwal={campaign.jalurAwal}
        onOpenPolitics={() => setModalMode('politics')}
        onClose={() => setModalMode(null)}
      />

      <HonorsModal
        open={modalMode === 'honors'}
        matra={activeMatra}
        earnedRecords={earnedRecords}
        onClose={() => setModalMode(null)}
      />

      <PoliticalSupportModal
        open={modalMode === 'politics'}
        matra={activeMatra}
        dukunganDetail={activeNetwork}
        statistik={activeStats}
        relasi={activeRelasi}
        previousRelasi={previousRelasi}
        flags={activeCampaign.flags}
        korupsiCount={activeCampaign.korupsiCount}
        nepotismeCount={activeCampaign.nepotismeCount}
        rankIndex={activeCampaign.rankIndex}
        onOpenStructure={() => setModalMode('structure')}
        onClose={() => setModalMode(null)}
      />

      <GoogleAccountModal
        open={accountModalOpen}
        user={user}
        authBusy={authBusy}
        authError={authError}
        cloudSave={cloudSave}
        archives={archives}
        hasActiveLocalGame={Boolean(campaign)}
        onSignIn={handleSignInGoogle}
        onSignOut={handleSignOutGoogle}
        onLoadCloudSave={handleLoadCloudSave}
        onUploadCurrentToCloud={handleUploadCurrentToCloud}
        onOpenAdmin={() => {
          tacticalAudio.playClick();
          setAdminModalOpen(true);
        }}
        onClose={() => setAccountModalOpen(false)}
      />

      <AdminPanelModal
        open={adminModalOpen}
        user={user}
        onClose={() => setAdminModalOpen(false)}
      />

      {/* Android Fixed Bottom Navigation Bar (Thumb Zone, <=60px) */}
      {isMobileMode && (
        <nav
          aria-label="Navigasi utama Android"
          className="fixed bottom-0 left-0 right-0 z-40 border-t border-white/10 bg-[#0e1211]/95 backdrop-blur-md pb-safe"
        >
          <div className="w-full max-w-[440px] mx-auto grid grid-cols-4 h-[60px]">
            {(
              [
                { id: 'misi', label: 'Misi', icon: Crosshair },
                { id: 'profil', label: 'Profil', icon: UserIcon },
                { id: 'status', label: 'Status', icon: BarChart3 },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const active = androidTab === tab.id && !menuSheetOpen;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    tacticalAudio.playClick();
                    setMenuSheetOpen(false);
                    setAndroidTab(tab.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`relative flex flex-col items-center justify-center gap-0.5 min-h-[48px] transition-colors active:scale-95 ${
                    active ? 'text-[#f5e3b0]' : 'text-[#8e9890] hover:text-[#dce2dd]'
                  }`}
                >
                  {active && (
                    <span className="absolute top-0 h-0.5 w-8 rounded-full bg-[#c8a24b]" />
                  )}
                  <Icon className="w-5 h-5" />
                  <span className="text-[11px] font-medium leading-none">{tab.label}</span>
                  {tab.id === 'status' && isDangerStat && !active && (
                    <span className="sr-only">Peringatan indikator rendah</span>
                  )}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => {
                tacticalAudio.playClick();
                setMenuSheetOpen(true);
              }}
              aria-expanded={menuSheetOpen}
              className={`relative flex flex-col items-center justify-center gap-0.5 min-h-[48px] transition-colors active:scale-95 ${
                menuSheetOpen ? 'text-[#f5e3b0]' : 'text-[#8e9890] hover:text-[#dce2dd]'
              }`}
            >
              {menuSheetOpen && (
                <span className="absolute top-0 h-0.5 w-8 rounded-full bg-[#c8a24b]" />
              )}
              <LayoutGrid className="w-5 h-5" />
              <span className="text-[11px] font-medium leading-none">Menu</span>
            </button>
          </div>
        </nav>
      )}

      <AndroidMenuSheet
        open={menuSheetOpen}
        user={user}
        playMode={playMode}
        isMaximized={isMaximized}
        earnedHonorsCount={earnedHonors.length}
        totalHonorsCount={HONORS_CATALOG.length}
        historyCount={history.length}
        onClose={() => setMenuSheetOpen(false)}
        onOpenModal={(mode) => {
          tacticalAudio.playClick();
          setModalMode(mode);
        }}
        onOpenAccount={() => {
          tacticalAudio.playClick();
          setAccountModalOpen(true);
        }}
        onOpenAdmin={() => {
          tacticalAudio.playClick();
          setAdminModalOpen(true);
        }}
        onChangePlayMode={handleChangePlayMode}
        onToggleMaximize={handleToggleMaximize}
        onResetToTitle={handleResetToTitle}
      />

      <TikTokCardModal
        open={Boolean(tiktokPayload)}
        payload={tiktokPayload}
        onClose={() => setTiktokPayload(null)}
      />

      <OfflineIndicator />
    </div>
  );
}
