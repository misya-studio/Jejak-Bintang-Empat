import { useState } from 'react';
import { Award, CheckCircle2, Lock, Medal, X } from 'lucide-react';
import {
  getHonorForMatra,
  HONORS_CATALOG,
  type HonorCategory,
} from '../data/honorsCatalog';
import type { EarnedAwardRecord, MatraTNI } from '../types/game';
import { HonorRibbon } from './HonorRibbon';

interface HonorsModalProps {
  open: boolean;
  matra?: MatraTNI;
  earnedRecords: EarnedAwardRecord[];
  onClose: () => void;
}

type FilterMode = 'ALL' | 'EARNED' | 'LOCKED';

const CATEGORIES: HonorCategory[] = [
  'Bintang Kehormatan',
  'Satyalancana',
  'Tanda Bakti',
  'Piagam',
];

export function HonorsModal({
  open,
  matra = 'TNI AD',
  earnedRecords,
  onClose,
}: HonorsModalProps) {
  const [filter, setFilter] = useState<FilterMode>('ALL');

  if (!open) return null;

  const localizedCatalog = HONORS_CATALOG.map((h) => getHonorForMatra(h, matra));
  const earnedMap = new Map<string, EarnedAwardRecord>(
    earnedRecords.map((rec) => [rec.id, rec]),
  );

  const earnedCount = localizedCatalog.filter((h) => earnedMap.has(h.id)).length;
  const lockedCount = localizedCatalog.length - earnedCount;

  const visibleHonors = localizedCatalog.filter((honor) => {
    const isEarned = earnedMap.has(honor.id);
    if (filter === 'EARNED') return isEarned;
    if (filter === 'LOCKED') return !isEarned;
    return true;
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Daftar Piagam, Tanda Kehormatan, Tanda Bakti, dan Satyalancana"
    >
      <div className="w-full max-w-4xl max-h-[90vh] flex flex-col rounded-lg border border-white/15 bg-[#151b18] text-[#eceee9] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/10 bg-[#111614]">
          <div className="flex items-center gap-3 min-w-0">
            <Medal className="w-6 h-6 text-[#e4c26f] shrink-0" />
            <div className="min-w-0">
              <h2 className="font-display text-lg sm:text-xl font-semibold text-[#f5f6f2] leading-snug">
                Piagam, Tanda Kehormatan &amp; Satyalancana
              </h2>
              <p className="text-xs text-[#98a299] mt-0.5">
                Rekap tanda jasa, tanda bakti, dan penghargaan kehormatan sepanjang karier perwira
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup daftar tanda kehormatan"
            className="p-2 rounded-md text-[#9ea8a0] hover:text-white hover:bg-white/10 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Summary & Filter Bar */}
        <div className="px-5 py-3.5 border-b border-white/10 bg-[#121815] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
            <div className="font-mono tabular-nums font-semibold text-[#f5e3b0]">
              Total Diraih: {earnedCount} / {localizedCatalog.length}
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[#98a299] font-mono tabular-nums">
              {CATEGORIES.map((cat) => {
                const catTotal = localizedCatalog.filter(
                  (h) => h.kategori === cat,
                ).length;
                const catEarned = localizedCatalog.filter(
                  (h) => h.kategori === cat && earnedMap.has(h.id),
                ).length;
                return (
                  <span key={cat}>
                    {cat}: <strong className="text-[#dce3de]">{catEarned}/{catTotal}</strong>
                  </span>
                );
              })}
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Filter pencapaian penghargaan"
            className="inline-flex items-center p-0.5 rounded-md border border-white/15 bg-[#0e1211] self-start sm:self-auto"
          >
            {[
              { id: 'ALL' as const, label: `Semua (${localizedCatalog.length})` },
              { id: 'EARNED' as const, label: `Diraih (${earnedCount})` },
              { id: 'LOCKED' as const, label: `Belum (${lockedCount})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-2.5 py-1.5 rounded text-xs font-medium transition-colors whitespace-nowrap font-mono tabular-nums ${
                  filter === tab.id
                    ? 'bg-[#c8a24b] text-[#0e1211] font-semibold'
                    : 'text-[#a6b0a8] hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Honors Grid */}
        <div className="p-5 overflow-y-auto space-y-3">
          {visibleHonors.length === 0 ? (
            <div className="rounded-md border border-white/10 bg-[#101513] p-6 text-center text-sm text-[#98a299]">
              {filter === 'EARNED'
                ? 'Belum ada tanda kehormatan atau piagam yang diraih pada karier berjalan. Teruskan pengabdian untuk membukanya.'
                : 'Seluruh tanda kehormatan dan piagam pada daftar telah berhasil diraih.'}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {visibleHonors.map((honor) => {
                const record = earnedMap.get(honor.id);
                const isEarned = Boolean(record);

                return (
                  <article
                    key={honor.id}
                    className={`rounded-md border p-4 space-y-2.5 transition-colors ${
                      isEarned
                        ? 'border-[#c8a24b]/60 bg-[#182019]'
                        : 'border-white/10 bg-[#101513]'
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="pt-0.5">
                        <HonorRibbon
                          colors={honor.pitaWarna}
                          bintangPita={honor.bintangPita}
                          locked={!isEarned}
                          size="md"
                          label={`Pita ${honor.nama}`}
                        />
                      </div>

                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                          <span className="font-semibold text-[#c8a24b]">
                            {honor.kategori}
                          </span>
                          {isEarned && record ? (
                            <span className="inline-flex items-center gap-1 font-medium text-[#7be0ab] font-mono tabular-nums">
                              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                              Diraih · {record.tahun_dinas}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 font-medium text-[#8e9890]">
                              <Lock className="w-3 h-3 shrink-0" />
                              Belum Tercapai
                            </span>
                          )}
                        </div>

                        <h3
                          className={`font-display text-sm font-semibold leading-snug ${
                            isEarned ? 'text-[#f5f6f2]' : 'text-[#b5beb7]'
                          }`}
                        >
                          {honor.nama}
                        </h3>
                      </div>
                    </div>

                    <p className="text-xs leading-relaxed text-[#cfd6d0]">
                      {honor.deskripsi}
                    </p>

                    <div className="pt-2 border-t border-white/10 text-[11px] leading-relaxed flex flex-col gap-1">
                      <div className="text-[#98a299]">
                        <span className="font-semibold text-[#c3cbc4]">
                          Kriteria Penganugerahan:{' '}
                        </span>
                        {honor.syarat}
                      </div>
                      {isEarned && record && (
                        <div className="text-[#e4c26f] font-medium flex items-center gap-1.5">
                          <Award className="w-3.5 h-3.5 shrink-0" />
                          <span>
                            Disematkan saat berpangkat {record.pangkat} (Tahun{' '}
                            <span className="font-mono tabular-nums">
                              {record.tahun_dinas}
                            </span>
                            )
                          </span>
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
