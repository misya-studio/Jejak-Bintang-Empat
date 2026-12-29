import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Landmark,
  Network,
  Search,
  ShieldAlert,
  Users,
  X,
} from 'lucide-react';
import {
  computePoliticalNetwork,
  canUsePoliticalOverride,
  getPoliticalOverrideRequirements,
} from '../data/politicalNetwork';
import { MATRA_META, normalizeMatra } from '../data/matraProfile';
import type {
  DukunganPolitikSummary,
  MatraTNI,
  PoliticalSupporterFigure,
  RelasiKomando,
  StatistikPemain,
} from '../types/game';

interface PoliticalSupportModalProps {
  open: boolean;
  matra?: MatraTNI;
  dukunganDetail?: DukunganPolitikSummary;
  statistik: StatistikPemain;
  relasi: RelasiKomando;
  previousRelasi?: RelasiKomando | null;
  flags: string[];
  korupsiCount: number;
  nepotismeCount: number;
  rankIndex: number;
  onOpenStructure?: () => void;
  onClose: () => void;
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

function getSupporterColor(
  kategori: string,
  skor: number,
): { bar: string; text: string; border: string } {
  const isCivicOrTroop = kategori === 'Masyarakat' || kategori === 'Bawahan';

  if (skor < 35) {
    return {
      bar: 'bg-[#d64545]',
      text: 'text-[#f29b9b]',
      border: isCivicOrTroop ? 'border-[#d64545]/55 bg-[#221414]' : 'border-white/10 bg-[#101513]',
    };
  }
  if (skor < 52) {
    return {
      bar: 'bg-[#d9822b]',
      text: 'text-[#f2bc7d]',
      border: 'border-white/10 bg-[#101513]',
    };
  }
  if (skor >= 72) {
    return {
      bar: isCivicOrTroop ? 'bg-[#36a66e]' : 'bg-[#c8a24b]',
      text: isCivicOrTroop ? 'text-[#7be0ab]' : 'text-[#f5e3b0]',
      border: isCivicOrTroop
        ? 'border-[#36a66e]/40 bg-[#121e17]'
        : 'border-[#c8a24b]/45 bg-[#1a1f16]',
    };
  }
  return {
    bar: 'bg-[#c8a24b]',
    text: 'text-[#e4c26f]',
    border: 'border-white/10 bg-[#101513]',
  };
}

function getFigureStyle(sikap: PoliticalSupporterFigure['sikap']): {
  text: string;
  bar: string;
} {
  switch (sikap) {
    case 'Mendukung Kuat':
      return { text: 'text-[#7be0ab]', bar: 'bg-[#36a66e]' };
    case 'Mendukung':
      return { text: 'text-[#e4c26f]', bar: 'bg-[#c8a24b]' };
    case 'Netral':
      return { text: 'text-[#b7c2b9]', bar: 'bg-[#7d8f85]' };
    case 'Waspada':
      return { text: 'text-[#f2bc7d]', bar: 'bg-[#d9822b]' };
    case 'Menolak':
      return { text: 'text-[#f29b9b]', bar: 'bg-[#d64545]' };
  }
}

export function PoliticalSupportModal({
  open,
  matra,
  dukunganDetail,
  statistik,
  relasi,
  previousRelasi,
  flags,
  korupsiCount,
  nepotismeCount,
  rankIndex,
  onOpenStructure,
  onClose,
}: PoliticalSupportModalProps) {
  const activeMatra = normalizeMatra(matra);
  const matraMeta = MATRA_META[activeMatra];
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [stanceFilter, setStanceFilter] = useState<'ALL' | 'SUPPORT' | 'NEUTRAL' | 'OPPOSE'>('ALL');
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) {
      setSelectedSlotId(null);
      setSearchQuery('');
      setStanceFilter('ALL');
    }
  }, [open]);

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [selectedSlotId]);

  const network = useMemo(() => {
    const hasRoster =
      dukunganDetail &&
      dukunganDetail.pendukung.length > 0 &&
      dukunganDetail.pendukung.every(
        (p) =>
          typeof p.totalPotensiTokoh === 'number' &&
          Array.isArray(p.tokoh) &&
          p.tokoh.every((t) => typeof t.asalPertemuan === 'string'),
      );

    if (hasRoster && dukunganDetail) {
      return dukunganDetail;
    }
    return computePoliticalNetwork({
      stats: statistik,
      relasi,
      flags,
      korupsiCount,
      nepotismeCount,
      rankIndex,
      matra: activeMatra,
    });
  }, [dukunganDetail, statistik, relasi, flags, korupsiCount, nepotismeCount, rankIndex, activeMatra]);

  if (!open) return null;

  const overrideReq = getPoliticalOverrideRequirements(rankIndex);
  const politicalOverrideActive = canUsePoliticalOverride({
    stats: statistik,
    relasi,
    network,
    korupsiCount,
    nepotismeCount,
    rankIndex,
  });

  const isHostileToPublic = network.kepercayaan_masyarakat < 35;
  const bawahanItem = network.pendukung.find((p) => p.id === 'bawahan');
  const isHostileToTroops = (bawahanItem?.skor ?? 50) < 38;

  const activeSlotIndex = selectedSlotId
    ? network.pendukung.findIndex((p) => p.id === selectedSlotId)
    : -1;
  const activeSlot = activeSlotIndex >= 0 ? network.pendukung[activeSlotIndex] : null;
  const roster = activeSlot?.tokoh ?? [];

  const supportCount = roster.filter(
    (f) => f.sikap === 'Mendukung Kuat' || f.sikap === 'Mendukung',
  ).length;
  const neutralCount = roster.filter((f) => f.sikap === 'Netral').length;
  const opposeCount = roster.filter(
    (f) => f.sikap === 'Waspada' || f.sikap === 'Menolak',
  ).length;

  const q = searchQuery.trim().toLowerCase();
  const filteredRoster = roster.filter((fig) => {
    const matchesSearch =
      !q ||
      fig.nama.toLowerCase().includes(q) ||
      fig.jabatan.toLowerCase().includes(q) ||
      fig.instansi.toLowerCase().includes(q);
    if (!matchesSearch) return false;
    if (stanceFilter === 'SUPPORT') {
      return fig.sikap === 'Mendukung Kuat' || fig.sikap === 'Mendukung';
    }
    if (stanceFilter === 'NEUTRAL') {
      return fig.sikap === 'Netral';
    }
    if (stanceFilter === 'OPPOSE') {
      return fig.sikap === 'Waspada' || fig.sikap === 'Menolak';
    }
    return true;
  });

  const relasiItems: Array<{
    key: keyof RelasiKomando;
    label: string;
    value: number;
  }> = [
    { key: 'atasan', label: 'Atasan Langsung', value: relasi.atasan },
    { key: 'sejawat', label: 'Teman Sejawat', value: relasi.sejawat },
    { key: 'bawahan', label: 'Bawahan Langsung', value: relasi.bawahan },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Kesukaan Relasi dan Dukungan Politik"
    >
      <div className="w-full max-w-5xl max-h-[90vh] flex flex-col rounded-lg border border-white/15 bg-[#151b18] text-[#eceee9] overflow-hidden">
        <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/10 bg-[#111614]">
          <div className="flex items-start gap-3">
            <Landmark className="w-5 h-5 text-[#c8a24b] shrink-0 mt-0.5" />
            <div>
              <h2 className="font-display text-xl font-semibold text-[#f5f6f2]">
                {activeSlot
                  ? `Daftar Tokoh: ${activeSlot.kategori}`
                  : 'Kesukaan Relasi & Peta Pendukung Politik'}
              </h2>
              <p className="text-xs text-[#98a299] mt-0.5">
                {activeSlot
                  ? `${activeSlot.nama} · ${roster.length} dari ${
                      activeSlot.totalPotensiTokoh ?? roster.length
                    } tokoh jaringan dikenal pada pangkat ini`
                  : 'Klik masing-masing kotak pendukung untuk membuka slide daftar tokoh & jabatannya'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup kesukaan relasi dan dukungan politik"
            className="p-2 rounded-md text-[#9ea8a0] hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div ref={scrollContainerRef} className="p-5 sm:p-6 overflow-y-auto space-y-6">
          {activeSlot ? (
            /* Slide Detail View for Clicked Supporter Box */
            <div key={activeSlot.id} className="panel-slide-in space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedSlotId(null);
                    setSearchQuery('');
                    setStanceFilter('ALL');
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-white/15 bg-[#101513] hover:border-[#c8a24b] text-xs font-semibold text-[#eceee9] hover:text-[#f5e3b0] transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Kembali ke 6 Kotak Pendukung</span>
                </button>

                <div className="inline-flex items-center gap-1.5 text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      const prevIdx =
                        (activeSlotIndex - 1 + network.pendukung.length) %
                        network.pendukung.length;
                      setSelectedSlotId(network.pendukung[prevIdx].id);
                      setSearchQuery('');
                      setStanceFilter('ALL');
                    }}
                    aria-label="Slide kotak sebelumnya"
                    className="p-1.5 rounded border border-white/15 bg-[#101513] text-[#c3cbc4] hover:border-[#c8a24b] hover:text-white transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="font-mono tabular-nums px-2 text-[#a6b0a8]">
                    Kotak {activeSlotIndex + 1}/{network.pendukung.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const nextIdx = (activeSlotIndex + 1) % network.pendukung.length;
                      setSelectedSlotId(network.pendukung[nextIdx].id);
                      setSearchQuery('');
                      setStanceFilter('ALL');
                    }}
                    aria-label="Slide kotak berikutnya"
                    className="p-1.5 rounded border border-white/15 bg-[#101513] text-[#c3cbc4] hover:border-[#c8a24b] hover:text-white transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <section className="rounded-lg border border-[#c8a24b]/45 bg-[#101513] p-4 sm:p-5 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-3 border-b border-white/10">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-semibold text-[#c8a24b]">
                        {activeSlot.kategori}
                      </span>
                      <span aria-hidden="true" className="text-white/25">
                        ·
                      </span>
                      <span
                        className={`font-semibold ${
                          getSupporterColor(activeSlot.kategori, activeSlot.skor).text
                        }`}
                      >
                        {activeSlot.status}
                      </span>
                      <span aria-hidden="true" className="text-white/25">
                        ·
                      </span>
                      <span className="font-mono tabular-nums text-[#cfd6d0]">
                        {roster.length} Dikenal / {activeSlot.totalPotensiTokoh ?? roster.length} Jaringan
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-[#f5f6f2]">
                      {activeSlot.nama}
                    </h3>
                    <p className="text-xs text-[#aeb8b0]">{activeSlot.sumber}</p>
                    {roster.length < (activeSlot.totalPotensiTokoh ?? roster.length) && (
                      <p className="text-[11px] text-[#9eb0a3]">
                        Jaringan bertambah bertahap: tokoh lokal/awal ikut mendampingi, sementara
                        pejabat daerah hingga elit nasional terbuka seiring kenaikan pangkat &amp;
                        jalur tugas Anda.
                      </p>
                    )}
                  </div>

                  <div className="sm:text-right shrink-0 space-y-1">
                    <div className="font-mono text-2xl font-bold tabular-nums text-[#f5f6f2]">
                      {activeSlot.skor}
                      <span className="text-xs font-normal text-[#78827a]">/100</span>
                    </div>
                    <div className="flex flex-wrap sm:justify-end items-center gap-2 text-[11px] font-mono tabular-nums">
                      <span className="text-[#7be0ab]">Dukung {supportCount}</span>
                      <span aria-hidden="true" className="text-white/20">
                        ·
                      </span>
                      <span className="text-[#b7c2b9]">Netral {neutralCount}</span>
                      <span aria-hidden="true" className="text-white/20">
                        ·
                      </span>
                      <span className="text-[#f29b9b]">Tolak {opposeCount}</span>
                    </div>
                  </div>
                </div>

                {roster.length === 0 ? (
                  <div className="rounded-md border border-white/10 bg-[#151b18] p-6 text-center space-y-1.5">
                    <div className="text-sm font-semibold text-[#eceee9]">
                      Belum Ada Tokoh yang Dikenal di Pangkat Ini
                    </div>
                    <p className="text-xs text-[#98a299] max-w-lg mx-auto leading-relaxed">
                      Pada fase pendidikan atau awal dinas, jaringan pada kategori ini belum
                      terbentuk secara pribadi. Tokoh pertama akan mulai Anda kenal saat penugasan
                      lapangan dimulai dan terus meluas hingga ke tingkat nasional.
                    </p>
                  </div>
                ) : (
                  <>
                    {/* Filter Controls */}
                    <div className="flex flex-col sm:flex-row gap-2.5 sm:items-center justify-between">
                      <div className="relative flex-1 max-w-sm">
                        <Search className="w-3.5 h-3.5 text-[#8e9890] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Cari nama tokoh, jabatan, atau instansi..."
                          className="w-full pl-8 pr-3 py-1.5 rounded-md border border-white/15 bg-[#151b18] text-xs text-[#f5f6f2] placeholder:text-[#78827a] focus:outline-none focus:border-[#c8a24b]"
                        />
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5 text-xs">
                        {(
                          [
                            { id: 'ALL', label: `Semua (${roster.length})` },
                            { id: 'SUPPORT', label: `Mendukung (${supportCount})` },
                            { id: 'NEUTRAL', label: `Netral (${neutralCount})` },
                            { id: 'OPPOSE', label: `Menolak (${opposeCount})` },
                          ] as const
                        ).map((tab) => (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => setStanceFilter(tab.id)}
                            className={`px-2.5 py-1 rounded border font-medium transition-colors ${
                              stanceFilter === tab.id
                                ? 'border-[#c8a24b] bg-[#1e261d] text-[#f5e3b0]'
                                : 'border-white/10 bg-[#151b18] text-[#9ea8a0] hover:text-white'
                            }`}
                          >
                            {tab.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Roster Grid inside Slide */}
                    {filteredRoster.length === 0 ? (
                      <div className="py-8 text-center text-xs text-[#8e9890]">
                        Tidak ada tokoh yang cocok dengan pencarian atau filter ini.
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                        {filteredRoster.map((fig, idx) => {
                          const style = getFigureStyle(fig.sikap);
                          return (
                            <article
                              key={fig.id}
                              className="rounded-md border border-white/10 bg-[#151b18] p-3 space-y-1.5"
                            >
                              <div className="flex items-start justify-between gap-2">
                                <div className="min-w-0">
                                  <div className="text-[11px] font-mono text-[#8e9890]">
                                    #{String(idx + 1).padStart(2, '0')} · Pengaruh {fig.bobotPengaruh}
                                  </div>
                                  <h4 className="text-xs sm:text-sm font-semibold text-[#f5f6f2] leading-snug">
                                    {fig.nama}
                                  </h4>
                                  <div className="text-[11px] font-medium text-[#d4b05c] leading-snug">
                                    {fig.jabatan}
                                  </div>
                                  <div className="text-[11px] text-[#98a299]">
                                    {fig.instansi}
                                  </div>
                                  {(fig.statusPerjalanan || fig.asalPertemuan) && (
                                    <div className="text-[11px] text-[#8fa093] pt-0.5 leading-snug">
                                      {fig.statusPerjalanan && (
                                        <span className="font-semibold text-[#c5d1c7]">
                                          {fig.statusPerjalanan}
                                        </span>
                                      )}
                                      {fig.statusPerjalanan && fig.asalPertemuan && (
                                        <span aria-hidden="true" className="text-white/25">
                                          {' '}
                                          ·{' '}
                                        </span>
                                      )}
                                      {fig.asalPertemuan && <span>{fig.asalPertemuan}</span>}
                                    </div>
                                  )}
                                </div>

                                <div className="text-right shrink-0">
                                  <div className="font-mono text-sm font-bold tabular-nums text-[#f5f6f2]">
                                    {fig.skorDukungan}
                                    <span className="text-[10px] font-normal text-[#78827a]">/100</span>
                                  </div>
                                  <div className={`text-[11px] font-semibold ${style.text}`}>
                                    {fig.sikap}
                                  </div>
                                </div>
                              </div>

                              <div className="h-1.5 w-full rounded-full bg-[#0b0f0d] overflow-hidden">
                                <div
                                  className={`h-full rounded-full transition-all duration-300 ${style.bar}`}
                                  style={{ width: `${fig.skorDukungan}%` }}
                                />
                              </div>

                              <p className="text-[11px] text-[#c3cbc4] leading-relaxed">
                                {fig.catatan}
                              </p>
                            </article>
                          );
                        })}
                      </div>
                    )}
                  </>
                )}
              </section>
            </div>
          ) : (
            /* Main Overview Slide: Summary, Relasi, and 6 Clickable Supporter Boxes */
            <div className="space-y-6">
              {/* Summary Strip */}
              <section className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-lg border border-white/10 bg-[#101513] p-4 space-y-1">
                  <div className="text-xs text-[#8e9890]">Kekuatan Koalisi Politik</div>
                  <div className="font-mono text-2xl font-bold tabular-nums text-[#f5e3b0]">
                    {network.skor_kekuatan_politik}
                    <span className="text-xs font-normal text-[#78827a]">/100</span>
                  </div>
                  <div className="text-[11px] text-[#c3cbc4]">
                    {politicalOverrideActive
                      ? `Status: Koalisi Mampu Menembus Pangkat ${matraMeta.panglimaBintangEmpat}`
                      : `Target Patronase: Koalisi ≥ ${overrideReq.minPower}, POL ≥ ${overrideReq.minPol}, Atasan ≥ ${overrideReq.minAtasan}`}
                  </div>
                </div>

                <div
                  className={`rounded-lg border p-4 space-y-1 ${
                    isHostileToPublic
                      ? 'border-[#d64545]/55 bg-[#231414]'
                      : 'border-white/10 bg-[#101513]'
                  }`}
                >
                  <div className="text-xs text-[#8e9890]">Kepercayaan Masyarakat Sipil</div>
                  <div
                    className={`font-mono text-2xl font-bold tabular-nums ${
                      isHostileToPublic
                        ? 'text-[#f29b9b]'
                        : network.kepercayaan_masyarakat >= 70
                          ? 'text-[#7be0ab]'
                          : 'text-[#e4c26f]'
                    }`}
                  >
                    {network.kepercayaan_masyarakat}
                    <span className="text-xs font-normal text-[#78827a]">/100</span>
                  </div>
                  <div
                    className={`text-[11px] font-semibold ${
                      isHostileToPublic ? 'text-[#f29b9b]' : 'text-[#cfd6d0]'
                    }`}
                  >
                    {network.status_masyarakat}
                  </div>
                </div>

                <div className="rounded-lg border border-[#c8a24b]/40 bg-[#141a15] p-4 space-y-1">
                  <div className="text-xs text-[#8e9890]">
                    Status Jalur Menuju {matraMeta.jabatanPuncak} ({matraMeta.panglimaBintangEmpat})
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-[#f5f6f2] leading-snug pt-0.5">
                    {network.status_jalur_jenderal}
                  </div>
                  <div className="text-[11px] text-[#a6b0a8] pt-0.5">
                    Catatan Korupsi: {korupsiCount} · Nepotisme: {nepotismeCount}
                  </div>
                </div>
              </section>

              {/* Merged Section 1: Poin Kesukaan Relasi Komando */}
              <section className="rounded-lg border border-white/10 bg-[#101513] p-4 sm:p-5 space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#c8a24b]">
                    <Network className="w-4 h-4" />
                    <span>Poin Kesukaan &amp; Persetujuan Relasi Komando</span>
                  </div>
                  {onOpenStructure && (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenStructure();
                      }}
                      className="text-xs font-semibold text-[#c8a24b] hover:text-[#e6c46d] transition-colors whitespace-nowrap"
                    >
                      Lihat Strukturan Jabatan
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  {relasiItems.map((rel) => {
                    const status = getRelasiStatus(rel.value);
                    const prevVal = previousRelasi ? previousRelasi[rel.key] : null;
                    const delta = prevVal !== null ? rel.value - prevVal : 0;

                    return (
                      <div
                        key={rel.key}
                        className="rounded-md border border-white/10 bg-[#151b18] p-3.5 space-y-2"
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-xs font-semibold text-[#eceee9]">{rel.label}</span>
                          <div className="flex items-baseline gap-1.5 font-mono text-xs tabular-nums">
                            {delta !== 0 && (
                              <span className={delta > 0 ? 'text-[#7be0ab]' : 'text-[#f29b9b]'}>
                                {delta > 0 ? `+${delta}` : delta}
                              </span>
                            )}
                            <span className="text-sm font-bold text-[#f5f6f2]">{rel.value}</span>
                            <span className="text-[#6d776f]">/100</span>
                          </div>
                        </div>

                        <div className="h-2 w-full rounded-full bg-[#0b0f0d] overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${status.barColor}`}
                            style={{ width: `${rel.value}%` }}
                          />
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-1 text-[11px]">
                          <span className={status.textColor}>Sikap: {status.label}</span>
                          {rel.key === 'atasan' && rel.value < 28 && (
                            <span className="text-[#f29b9b]">Risiko tahan promosi</span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Hostility / Oligarchy Trade-off Warning */}
              {(isHostileToPublic || isHostileToTroops || politicalOverrideActive) && (
                <section
                  className={`rounded-lg border p-4 flex items-start gap-3 text-xs leading-relaxed ${
                    isHostileToPublic || isHostileToTroops
                      ? 'border-[#d64545]/55 bg-[#221414] text-[#f4d4d4]'
                      : 'border-[#c8a24b]/45 bg-[#1b2016] text-[#ece2c2]'
                  }`}
                >
                  {isHostileToPublic || isHostileToTroops ? (
                    <ShieldAlert className="w-5 h-5 text-[#f29b9b] shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-[#e4c26f] shrink-0 mt-0.5" />
                  )}
                  <div className="space-y-1">
                    <div className="font-semibold text-sm">
                      {isHostileToPublic && isHostileToTroops
                        ? 'Peringatan Politik: Dicap Musuh Masyarakat & Musuh Prajurit Bawah'
                        : isHostileToPublic
                          ? 'Peringatan Legitimasi: Dimusuhi Masyarakat Sipil'
                          : isHostileToTroops
                            ? 'Peringatan Moral Pasukan: Dimusuhi Bawahan'
                            : 'Jalur Patronase Politik Siap Dipakai'}
                    </div>
                    <p>
                      Kenaikan pangkat hingga {matraMeta.panglimaBintangEmpat} Bintang Empat menuntut kecerdasan, integritas, dan dukungan politik yang kuat. Bila dukungan pengusaha, fraksi parlemen, dan atasan
                      sangat solid (POL ≥ {overrideReq.minPol}, Kekuatan Koalisi ≥ {overrideReq.minPower}, Atasan ≥ {overrideReq.minAtasan}, INT ≥ {overrideReq.minInt}, TAK ≥ {overrideReq.minTak}, maks. {overrideReq.maxKorupsi} korupsi), koalisi elit dapat membantu promosi—namun skandal berat tetap menggugurkan karier dan merusak nama baik di mata masyarakat serta prajurit.
                    </p>
                  </div>
                </section>
              )}

              {/* Merged Section 2: 6 Slot Boxes (Click any box to open its Slide Roster) */}
              <section className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 font-semibold text-[#c8a24b]">
                    <Users className="w-4 h-4" />
                    <span>6 Kotak Jaringan Pendukung Politik &amp; Pengimbang Publik</span>
                  </div>
                  <span className="text-[#8e9890]">
                    Klik kotak untuk membuka slide daftar tokoh &amp; jabatannya
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {network.pendukung.map((item) => {
                    const palette = getSupporterColor(item.kategori, item.skor);
                    const count = item.tokoh?.length ?? 0;
                    const totalPotensi = item.totalPotensiTokoh ?? count;
                    const countLabel =
                      totalPotensi > count ? `${count}/${totalPotensi} Tokoh` : `${count} Tokoh`;

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setSelectedSlotId(item.id);
                          setSearchQuery('');
                          setStanceFilter('ALL');
                        }}
                        className={`group text-left rounded-lg border p-3.5 space-y-2 transition-all hover:border-[#c8a24b] hover:bg-[#192018] ${palette.border}`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-[#98a299]">
                              <span className="font-semibold text-[#c8a24b]">{item.kategori}</span>
                              <span aria-hidden="true">·</span>
                              <span className={`font-semibold ${palette.text}`}>{item.status}</span>
                            </div>
                            <h3 className="text-sm font-semibold text-[#f5f6f2] mt-0.5 leading-snug group-hover:text-white">
                              {item.nama}
                            </h3>
                          </div>

                          <div className="font-mono text-base font-bold tabular-nums text-[#f5f6f2] shrink-0">
                            {item.skor}
                            <span className="text-[11px] font-normal text-[#78827a]">/100</span>
                          </div>
                        </div>

                        <div className="h-1.5 w-full rounded-full bg-[#0b0f0d] overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${palette.bar}`}
                            style={{ width: `${item.skor}%` }}
                          />
                        </div>

                        <div className="flex items-center justify-between gap-2 text-[11px]">
                          <span className="text-[#9ea8a0] truncate">{item.peran}</span>
                          <span className="inline-flex items-center gap-0.5 font-mono tabular-nums font-semibold text-[#c8a24b] shrink-0">
                            <span>{countLabel}</span>
                            <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Dual Path Reminder */}
              <section className="rounded-lg border border-white/10 bg-[#101513] p-4 flex items-start gap-3 text-xs text-[#b7c1b9] leading-relaxed">
                <CheckCircle2 className="w-4 h-4 text-[#7be0ab] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-[#eceee9]">Standar Ketat Menuju Bintang Empat:</span>{' '}
                  (1) <span className="text-[#7be0ab] font-medium">Jalur Merit Utama</span> menuntut
                  rata-rata ≥ 88, pilar terendah ≥ 74, INT ≥ 82, TAK ≥ 80, LOY ≥ 76, POL ≥ 76, Atasan ≥ 82,
                  Publik ≥ 70, dan bersih dari korupsi (0 catatan), atau{' '}
                  (2) <span className="text-[#e4c26f] font-medium">Jalur Patronase Elit</span> (sangat selektif:
                  POL ≥ 82, Koalisi ≥ 78, Atasan ≥ 70, INT ≥ 55, TAK ≥ 60, maks. 1 korupsi &amp; 2 nepotisme).
                </div>
              </section>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
