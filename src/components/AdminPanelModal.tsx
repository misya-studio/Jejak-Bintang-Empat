import { useCallback, useEffect, useMemo, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  ArrowLeft,
  Award,
  Clock,
  Mail,
  RefreshCw,
  Search,
  Shield,
  Trophy,
  User as UserIcon,
  X,
} from 'lucide-react';
import { formatRupiah } from '../data/finance';
import {
  isAdminUser,
  loadAdminDashboardData,
  type AdminDashboardData,
  type AdminPlayerRow,
} from '../lib/adminService';
import { RankInsignia } from './RankInsignia';

interface AdminPanelModalProps {
  open: boolean;
  user: User | null;
  onClose: () => void;
}

type StatusFilter = 'ALL' | 'BERJALAN' | 'MENANG' | 'GAME_OVER' | 'BELUM';

function formatDateTime(ms: number): string {
  if (!ms) return '-';
  try {
    return new Intl.DateTimeFormat('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(ms));
  } catch {
    return '-';
  }
}

function formatAdminError(err: unknown): string {
  const msg = err instanceof Error ? err.message : String(err ?? '');
  if (msg.includes('Quota exceeded')) {
    return 'Kuota harian baca database cloud telah tercapai. Silakan coba lagi besok setelah reset.';
  }
  if (msg.includes('permission-denied') || msg.includes('Missing or insufficient permissions')) {
    return 'Akses ditolak. Pastikan Anda masuk dengan akun Google admin yang sudah terverifikasi.';
  }
  return 'Gagal memuat data pemain dari database cloud. Periksa koneksi internet lalu coba muat ulang.';
}

function getStatusBadge(status: StatusFilter | 'BERJALAN' | 'MENANG' | 'GAME_OVER' | 'BELUM') {
  if (status === 'MENANG') {
    return {
      label: 'Tamat',
      className: 'border-[#36a66e]/50 bg-[#142d22] text-[#7be0ab]',
    };
  }
  if (status === 'GAME_OVER') {
    return {
      label: 'Purna / Gugur',
      className: 'border-[#d64545]/50 bg-[#321717] text-[#f29b9b]',
    };
  }
  if (status === 'BERJALAN') {
    return {
      label: 'Aktif',
      className: 'border-[#c8a24b]/50 bg-[#2a2415] text-[#f3d991]',
    };
  }
  return {
    label: 'Belum Mulai',
    className: 'border-white/15 bg-[#1b221f] text-[#98a299]',
  };
}

function getPlayerStatus(row: AdminPlayerRow): 'BERJALAN' | 'MENANG' | 'GAME_OVER' | 'BELUM' {
  if (!row.activeCareer) return 'BELUM';
  return row.activeCareer.statusGame;
}

export function AdminPanelModal({ open, user, onClose }: AdminPanelModalProps) {
  const [data, setData] = useState<AdminDashboardData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('ALL');
  const [selectedUid, setSelectedUid] = useState<string | null>(null);

  const authorized = isAdminUser(user);

  const fetchData = useCallback(async () => {
    if (!authorized) return;
    setLoading(true);
    setError(null);
    try {
      const result = await loadAdminDashboardData();
      setData(result);
    } catch (err) {
      setError(formatAdminError(err));
    } finally {
      setLoading(false);
    }
  }, [authorized]);

  useEffect(() => {
    if (!open || !authorized) return;
    void fetchData();
  }, [open, authorized, fetchData]);

  const filteredPlayers = useMemo(() => {
    if (!data) return [];
    const q = search.trim().toLowerCase();
    return data.players.filter((row) => {
      const st = getPlayerStatus(row);
      if (statusFilter !== 'ALL' && st !== statusFilter) return false;
      if (!q) return true;
      return (
        row.email.toLowerCase().includes(q) ||
        row.displayName.toLowerCase().includes(q) ||
        row.uid.toLowerCase().includes(q) ||
        (row.activeCareer?.playerName.toLowerCase().includes(q) ?? false) ||
        (row.activeCareer?.rank.toLowerCase().includes(q) ?? false) ||
        (row.activeCareer?.matra.toLowerCase().includes(q) ?? false) ||
        (row.activeCareer?.jabatan.toLowerCase().includes(q) ?? false)
      );
    });
  }, [data, search, statusFilter]);

  const selectedPlayer = useMemo(() => {
    if (!selectedUid || !data) return null;
    return data.players.find((p) => p.uid === selectedUid) ?? null;
  }, [selectedUid, data]);

  if (!open || !authorized) return null;

  const filterChips: Array<{ id: StatusFilter; label: string }> = [
    { id: 'ALL', label: `Semua (${data?.stats.totalUsers ?? 0})` },
    { id: 'BERJALAN', label: `Aktif (${data?.stats.playingCount ?? 0})` },
    { id: 'MENANG', label: `Tamat (${data?.stats.wonCount ?? 0})` },
    { id: 'GAME_OVER', label: `Purna (${data?.stats.gameOverCount ?? 0})` },
    { id: 'BELUM', label: `Belum Mulai (${data?.stats.notStartedCount ?? 0})` },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-panel-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-2 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl h-[92vh] sm:h-[86vh] rounded-xl border border-[#c8a24b]/35 bg-[#0f1412] text-[#eceee9] shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#141a17] px-4 sm:px-5 py-3.5 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-9 h-9 rounded-lg bg-[#2a2415] border border-[#c8a24b]/45 flex items-center justify-center shrink-0">
              <Shield className="w-4 h-4 text-[#e4c26f]" />
            </span>
            <div className="min-w-0">
              <h2
                id="admin-panel-title"
                className="font-display text-lg sm:text-xl font-semibold text-[#f5f6f2] leading-tight truncate"
              >
                Panel Admin Game
              </h2>
              <p className="text-[11px] text-[#98a299] truncate">
                Akses khusus · {user?.email}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => void fetchData()}
              disabled={loading}
              aria-label="Muat ulang data pemain"
              title="Muat ulang data"
              className="inline-flex items-center justify-center gap-1.5 h-9 px-2.5 sm:px-3 rounded-lg border border-white/15 bg-[#19211d] text-xs font-medium text-[#dce2dd] hover:border-[#c8a24b]/60 hover:text-white disabled:opacity-50 transition-colors"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Muat Ulang</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup panel admin"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#98a299] hover:bg-white/10 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-hidden flex flex-col">
          {/* KPI Summary Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 p-3 sm:p-4 border-b border-white/10 bg-[#111715] shrink-0">
            <div className="rounded-lg border border-white/10 bg-[#161d1a] px-3 py-2.5">
              <div className="text-[11px] text-[#98a299]">Total Email Login</div>
              <div className="font-mono text-xl font-bold text-[#f5f6f2] tabular-nums">
                {data?.stats.totalUsers ?? 0}
              </div>
            </div>
            <div className="rounded-lg border border-[#c8a24b]/30 bg-[#1c1a13] px-3 py-2.5">
              <div className="text-[11px] text-[#c8a24b]">Karier Aktif</div>
              <div className="font-mono text-xl font-bold text-[#f3d991] tabular-nums">
                {data?.stats.playingCount ?? 0}
              </div>
            </div>
            <div className="rounded-lg border border-[#36a66e]/30 bg-[#121f19] px-3 py-2.5">
              <div className="text-[11px] text-[#7be0ab]">Tamat / Menang</div>
              <div className="font-mono text-xl font-bold text-[#7be0ab] tabular-nums">
                {data?.stats.wonCount ?? 0}
              </div>
            </div>
            <div className="rounded-lg border border-white/10 bg-[#161d1a] px-3 py-2.5">
              <div className="text-[11px] text-[#98a299]">Arsip Karier</div>
              <div className="font-mono text-xl font-bold text-[#eceee9] tabular-nums">
                {data?.stats.totalArchives ?? 0}
              </div>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="mx-3 sm:mx-4 mt-3 rounded-lg border border-[#d64545]/50 bg-[#3a1616]/60 px-4 py-3 text-xs text-[#f8b4b4] shrink-0"
            >
              {error}
            </div>
          )}

          {/* Split List / Detail Workspace */}
          <div className="flex-1 min-h-0 flex overflow-hidden">
            {/* Left: Player List */}
            <div
              className={`w-full lg:w-[58%] flex flex-col min-h-0 border-r border-white/10 ${
                selectedPlayer ? 'hidden lg:flex' : 'flex'
              }`}
            >
              {/* Search & Status Filters */}
              <div className="p-3 sm:px-4 border-b border-white/10 space-y-2.5 shrink-0">
                <div className="relative">
                  <Search className="w-4 h-4 text-[#8e9890] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Cari email, nama pemain, pangkat, atau matra..."
                    className="w-full h-10 pl-9 pr-3 rounded-lg border border-white/15 bg-[#151b18] text-xs sm:text-sm text-[#f5f6f2] placeholder:text-[#7c867e] focus:outline-none focus:border-[#c8a24b]"
                  />
                </div>
                <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
                  {filterChips.map((chip) => {
                    const active = statusFilter === chip.id;
                    return (
                      <button
                        key={chip.id}
                        type="button"
                        onClick={() => setStatusFilter(chip.id)}
                        className={`px-2.5 py-1.5 rounded-md text-[11px] font-semibold whitespace-nowrap border transition-colors ${
                          active
                            ? 'border-[#c8a24b] bg-[#c8a24b] text-[#0c100f]'
                            : 'border-white/12 bg-[#151b18] text-[#b4bdb6] hover:text-white'
                        }`}
                      >
                        {chip.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Scrollable List */}
              <div className="flex-1 overflow-y-auto p-3 sm:px-4 space-y-2">
                {loading && !data ? (
                  <div className="py-12 text-center text-xs text-[#98a299]">
                    Memuat daftar pemain dari server...
                  </div>
                ) : filteredPlayers.length === 0 ? (
                  <div className="py-12 text-center text-xs text-[#98a299]">
                    Tidak ada pemain yang cocok dengan pencarian atau filter ini.
                  </div>
                ) : (
                  filteredPlayers.map((row) => {
                    const st = getPlayerStatus(row);
                    const badge = getStatusBadge(st);
                    const selected = selectedPlayer?.uid === row.uid;
                    const ac = row.activeCareer;
                    return (
                      <button
                        key={row.uid}
                        type="button"
                        onClick={() => setSelectedUid(row.uid)}
                        className={`w-full text-left rounded-lg border p-3 transition-colors ${
                          selected
                            ? 'border-[#c8a24b] bg-[#1e2219]'
                            : 'border-white/10 bg-[#141a17] hover:border-white/25 hover:bg-[#18201c]'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5">
                              <Mail className="w-3.5 h-3.5 text-[#c8a24b] shrink-0" />
                              <span className="text-xs sm:text-sm font-semibold text-[#f5f6f2] truncate">
                                {row.email}
                              </span>
                            </div>
                            <div className="text-[11px] text-[#9ea8a0] truncate mt-0.5">
                              {row.displayName}
                              {row.archives.length > 0 && ` · ${row.archives.length} arsip tamat`}
                            </div>
                          </div>
                          <span
                            className={`px-2 py-0.5 rounded border text-[10px] font-semibold shrink-0 ${badge.className}`}
                          >
                            {badge.label}
                          </span>
                        </div>

                        {ac ? (
                          <div className="mt-2.5 pt-2 border-t border-white/8 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[11px]">
                            <div className="min-w-0 truncate text-[#dce2dd]">
                              <span className="font-semibold text-[#e4c26f]">{ac.rank}</span>
                              {' · '}
                              <span>{ac.playerName}</span>
                              {' · '}
                              <span className="text-[#98a299]">{ac.matra}</span>
                            </div>
                            <div className="font-mono text-[10px] text-[#a6b0a8] tabular-nums shrink-0">
                              Thn {ac.tahunDinas} · G{ac.turn} · {formatDateTime(row.lastActiveMs)}
                            </div>
                          </div>
                        ) : (
                          <div className="mt-2 pt-2 border-t border-white/8 flex items-center justify-between text-[11px] text-[#8e9890]">
                            <span>Sudah login, belum memulai karier cloud</span>
                            <span className="font-mono text-[10px]">
                              {formatDateTime(row.lastActiveMs)}
                            </span>
                          </div>
                        )}
                      </button>
                    );
                  })
                )}
              </div>
            </div>

            {/* Right: Player Detail Dossier */}
            <div
              className={`w-full lg:w-[42%] flex flex-col min-h-0 bg-[#111715] ${
                selectedPlayer ? 'flex' : 'hidden lg:flex'
              }`}
            >
              {!selectedPlayer ? (
                <div className="flex-1 flex flex-col items-center justify-center p-6 text-center text-[#8e9890] space-y-2">
                  <UserIcon className="w-8 h-8 opacity-40" />
                  <p className="text-xs max-w-xs">
                    Pilih salah satu akun pemain di sebelah kiri untuk melihat detail pangkat,
                    jabatan, statistik, riwayat keputusan, dan arsip kariernya.
                  </p>
                </div>
              ) : (
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  <button
                    type="button"
                    onClick={() => setSelectedUid(null)}
                    className="lg:hidden inline-flex items-center gap-1.5 text-xs font-semibold text-[#c8a24b] hover:text-[#f5e3b0]"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Kembali ke Daftar Pemain</span>
                  </button>

                  {/* Account Card */}
                  <div className="rounded-lg border border-white/10 bg-[#151b18] p-3.5 space-y-2">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#1d2521] border border-[#c8a24b]/35 flex items-center justify-center shrink-0">
                        <UserIcon className="w-5 h-5 text-[#c8a24b]" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-semibold text-[#f5f6f2] truncate">
                          {selectedPlayer.displayName}
                        </div>
                        <div className="text-xs text-[#e4c26f] break-all">
                          {selectedPlayer.email}
                        </div>
                        <div className="text-[10px] font-mono text-[#7c867e] mt-1 break-all">
                          UID: {selectedPlayer.uid}
                        </div>
                      </div>
                    </div>
                    <div className="pt-2 border-t border-white/8 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-[#98a299]">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        Daftar: {formatDateTime(selectedPlayer.registeredAtMs)}
                      </span>
                      <span>Aktif: {formatDateTime(selectedPlayer.lastActiveMs)}</span>
                    </div>
                  </div>

                  {/* Active Career Progress */}
                  {selectedPlayer.activeCareer ? (
                    <div className="rounded-lg border border-white/10 bg-[#151b18] p-3.5 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#c8a24b]">
                          Progres Karier Aktif
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded border text-[10px] font-semibold ${
                            getStatusBadge(selectedPlayer.activeCareer.statusGame).className
                          }`}
                        >
                          {getStatusBadge(selectedPlayer.activeCareer.statusGame).label}
                        </span>
                      </div>

                      <div className="flex items-start gap-3">
                        <RankInsignia
                          pangkat={selectedPlayer.activeCareer.rank}
                          matra={selectedPlayer.activeCareer.matra}
                          size="sm"
                        />
                        <div className="min-w-0 flex-1 space-y-0.5">
                          <div className="text-sm font-bold text-[#f5f6f2]">
                            {selectedPlayer.activeCareer.playerName}
                          </div>
                          <div className="text-xs font-semibold text-[#e4c26f]">
                            {selectedPlayer.activeCareer.rank} · {selectedPlayer.activeCareer.matra}
                          </div>
                          <div className="text-xs text-[#b4bdb6]">
                            {selectedPlayer.activeCareer.jabatan}
                          </div>
                          <div className="text-[11px] text-[#8e9890]">
                            {selectedPlayer.activeCareer.jalurKarier}
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className="rounded border border-white/8 bg-[#101513] px-2.5 py-2">
                          <div className="text-[10px] text-[#8e9890]">Tahun Dinas / Giliran</div>
                          <div className="font-mono font-semibold text-[#f3f4ef]">
                            Thn {selectedPlayer.activeCareer.tahunDinas} · G
                            {selectedPlayer.activeCareer.turn}
                          </div>
                        </div>
                        <div className="rounded border border-white/8 bg-[#101513] px-2.5 py-2">
                          <div className="text-[10px] text-[#8e9890]">Usia / Tanda Jasa</div>
                          <div className="font-mono font-semibold text-[#f3f4ef]">
                            {selectedPlayer.activeCareer.usia} thn ·{' '}
                            {selectedPlayer.activeCareer.honorsCount} medali
                          </div>
                        </div>
                        <div className="rounded border border-white/8 bg-[#101513] px-2.5 py-2 col-span-2">
                          <div className="text-[10px] text-[#8e9890]">Tabungan Pribadi</div>
                          <div className="font-mono font-semibold text-[#e4c26f]">
                            {formatRupiah(selectedPlayer.activeCareer.saldoTabungan)}
                          </div>
                        </div>
                      </div>

                      {/* 4 Core Stats */}
                      <div className="space-y-2 pt-1">
                        {(
                          [
                            ['Integritas', selectedPlayer.activeCareer.statistik.integritas],
                            ['Loyalitas Pasukan', selectedPlayer.activeCareer.statistik.loyalitas_pasukan],
                            ['Kemampuan Taktis', selectedPlayer.activeCareer.statistik.kemampuan_taktis],
                            ['Dukungan Elit & Politik', selectedPlayer.activeCareer.statistik.dukungan_politik],
                          ] as const
                        ).map(([label, val]) => (
                          <div key={label} className="space-y-1">
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="text-[#b4bdb6]">{label}</span>
                              <span className="font-mono font-semibold text-[#f3f4ef] tabular-nums">
                                {Math.round(val)}
                              </span>
                            </div>
                            <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                              <div
                                className={`h-full rounded-full ${
                                  val < 30
                                    ? 'bg-[#d64545]'
                                    : val >= 70
                                      ? 'bg-[#36a66e]'
                                      : 'bg-[#c8a24b]'
                                }`}
                                style={{ width: `${Math.max(0, Math.min(100, val))}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Recent Decisions */}
                      {selectedPlayer.activeCareer.recentHistory.length > 0 && (
                        <div className="pt-2 border-t border-white/8 space-y-1.5">
                          <div className="text-[11px] font-semibold text-[#c8a24b]">
                            Keputusan Terakhir
                          </div>
                          <ul className="space-y-1.5">
                            {selectedPlayer.activeCareer.recentHistory.map((h, i) => (
                              <li
                                key={`${h.turn}-${i}`}
                                className="rounded border border-white/8 bg-[#101513] px-2.5 py-2 text-[11px] space-y-0.5"
                              >
                                <div className="flex items-center justify-between gap-2 text-[#e4c26f] font-mono text-[10px]">
                                  <span>
                                    Thn {h.tahun_dinas} · G{h.turn}
                                  </span>
                                  <span className="truncate text-[#98a299]">{h.pangkat}</span>
                                </div>
                                <div className="font-medium text-[#dce2dd] line-clamp-2">
                                  {h.keputusan_diambil || h.judul_adegan}
                                </div>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="rounded-lg border border-white/10 bg-[#151b18] p-4 text-xs text-[#98a299]">
                      Akun ini sudah login menggunakan Google namun belum memiliki simpanan karier
                      aktif di cloud.
                    </div>
                  )}

                  {/* Completed Career Archives */}
                  <div className="rounded-lg border border-white/10 bg-[#151b18] p-3.5 space-y-2.5">
                    <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#c8a24b]">
                      <Trophy className="w-3.5 h-3.5" />
                      <span>Arsip Karier Tamat ({selectedPlayer.archives.length})</span>
                    </div>
                    {selectedPlayer.archives.length === 0 ? (
                      <p className="text-xs text-[#8e9890]">Belum ada karier yang diselesaikan.</p>
                    ) : (
                      <ul className="space-y-2">
                        {selectedPlayer.archives.map((arc) => (
                          <li
                            key={arc.archiveId}
                            className="rounded border border-white/8 bg-[#101513] px-3 py-2 text-[11px] space-y-0.5"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-semibold text-[#f3f4ef] truncate">
                                {arc.playerName} · {arc.finalRank}
                              </span>
                              <span
                                className={
                                  arc.statusGame === 'MENANG'
                                    ? 'text-[#7be0ab] font-semibold shrink-0'
                                    : 'text-[#f2bc7d] font-semibold shrink-0'
                                }
                              >
                                {arc.statusGame === 'MENANG' ? 'Tamat' : 'Purna'}
                              </span>
                            </div>
                            <div className="text-[#9ea8a0] truncate">{arc.finalJabatan}</div>
                            <div className="flex items-center justify-between text-[10px] text-[#7c867e]">
                              <span>
                                Usia {arc.finalUsia} thn · {arc.totalTurns} giliran · Nilai{' '}
                                {arc.avgStat}
                              </span>
                              <span className="inline-flex items-center gap-1 text-[#d4b05c]">
                                <Award className="w-3 h-3" />
                                {arc.honorsCount}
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
      </div>
    </div>
  );
}
