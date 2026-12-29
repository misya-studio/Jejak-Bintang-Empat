import { useState } from 'react';
import { ArrowRight, CheckCircle2, Compass, Download, Landmark, Lock, Zap, X } from 'lucide-react';
import {
  canUsePoliticalOverride,
  computePoliticalNetwork,
  getPoliticalOverrideRequirements,
} from '../data/politicalNetwork';
import { MATRA_META, normalizeMatra } from '../data/matraProfile';
import {
  getNextPromotionTarget,
  getProjectedUsiaLabel,
  getPromotionSpecsForMatra,
} from '../data/promotionRoadmap';
import type {
  DukunganPolitikSummary,
  MatraTNI,
  ProfilPemain,
  RelasiKomando,
  StatistikPemain,
} from '../types/game';
import { RankInsignia } from './RankInsignia';
import { TikTokCardModal } from './TikTokCardModal';

interface PromotionRoadmapModalProps {
  open: boolean;
  matra?: MatraTNI;
  profil: ProfilPemain;
  statistik: StatistikPemain;
  relasi: RelasiKomando;
  dukunganDetail?: DukunganPolitikSummary;
  flags: string[];
  korupsiCount: number;
  nepotismeCount: number;
  jalurAwal: 'PRASPA_LETDA' | 'TARUNA_AKMIL';
  onOpenPolitics?: () => void;
  onClose: () => void;
}

export function PromotionRoadmapModal({
  open,
  matra,
  profil,
  statistik,
  relasi,
  dukunganDetail,
  flags,
  korupsiCount,
  nepotismeCount,
  jalurAwal,
  onOpenPolitics,
  onClose,
}: PromotionRoadmapModalProps) {
  const [exportOpen, setExportOpen] = useState(false);

  if (!open) return null;

  const activeMatra = normalizeMatra(matra ?? profil.matra);
  const matraMeta = MATRA_META[activeMatra];
  const matraSpecs = getPromotionSpecsForMatra(activeMatra);

  const provisionalSpec = matraSpecs.find(
    (s) => s.pangkat.toLowerCase() === profil.pangkat.toLowerCase(),
  );
  const network =
    dukunganDetail ??
    computePoliticalNetwork({
      stats: statistik,
      relasi,
      flags,
      korupsiCount,
      nepotismeCount,
      rankIndex: provisionalSpec?.rankIndex ?? 3,
      matra: activeMatra,
    });

  const { currentSpec, nextSpec, checks, allMet } = getNextPromotionTarget({
    currentPangkat: profil.pangkat,
    jabatan: profil.jabatan,
    stats: statistik,
    relasi,
    korupsiCount,
    nepotismeCount,
    network,
    promosiTerhambat: profil.promosi_terhambat,
    matra: activeMatra,
  });

  const overrideReq = getPoliticalOverrideRequirements(nextSpec?.rankIndex ?? currentSpec.rankIndex);
  const politicalOverrideActive = canUsePoliticalOverride({
    stats: statistik,
    relasi,
    network,
    korupsiCount,
    nepotismeCount,
    rankIndex: nextSpec?.rankIndex ?? currentSpec.rankIndex,
  });

  const visibleSpecs =
    jalurAwal === 'TARUNA_AKMIL'
      ? matraSpecs
      : matraSpecs.filter((s) => s.rankIndex >= 3);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Peta Target Promosi dan Jabatan Karier"
    >
      <div className="w-full max-w-4xl max-h-[90vh] flex flex-col rounded-lg border border-white/15 bg-[#151b18] text-[#eceee9] overflow-hidden">
        <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/10 bg-[#111614]">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#f5f6f2]">
              Peta Target Promosi &amp; Proyeksi Jabatan
            </h2>
            <p className="text-xs text-[#98a299] mt-0.5">
              {(profil.usia_percepatan ?? 0) > 0
                ? activeMatra === 'Polri'
                  ? `Jalur percepatan aktif (-${profil.usia_percepatan} thn): proyeksi Wakapolri ${56 - (profil.usia_percepatan ?? 0)} thn · Kapolri ${58 - (profil.usia_percepatan ?? 0)} thn`
                  : `Jalur percepatan aktif (-${profil.usia_percepatan} thn): proyeksi ${matraMeta.kepalaStafSingkat} ${55 - (profil.usia_percepatan ?? 0)} thn · Panglima TNI ${58 - (profil.usia_percepatan ?? 0)} thn`
                : `Mengetahui pangkat tujuan (${activeMatra}), jabatan strategis, wilayah tugas, dan syarat penilaian`}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setExportOpen(true)}
              title="Unduh peta target promosi format 9:16 untuk TikTok"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#c8a24b]/50 bg-[#151b18] text-xs font-semibold text-[#f5e3b0] hover:border-[#c8a24b] hover:bg-[#1e261f] transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5 text-[#c8a24b]" />
              <span className="hidden sm:inline">Unduh 9:16</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup peta target promosi"
              className="p-2 rounded-md text-[#9ea8a0] hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-5 sm:p-6 overflow-y-auto space-y-6">
          {/* Active Target Summary */}
          <section className="rounded-lg border border-[#c8a24b]/50 bg-[#111714] p-4 sm:p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
              <div className="flex items-start gap-3">
                <RankInsignia pangkat={currentSpec.pangkat} matra={activeMatra} size="sm" />
                <div>
                  <div className="text-xs text-[#98a299]">Posisi Saat Ini ({activeMatra})</div>
                  <div className="text-sm font-bold text-[#f5f6f2]">
                    {profil.pangkat}
                  </div>
                  <div className="text-xs text-[#cfd6d0] mt-0.5 leading-snug">
                    {profil.jabatan}
                  </div>
                </div>
              </div>

              {nextSpec && (
                <>
                  <ArrowRight className="w-4 h-4 text-[#c8a24b] hidden sm:block shrink-0" />
                  <div className="flex items-start gap-3">
                    <RankInsignia pangkat={nextSpec.pangkat} matra={activeMatra} size="sm" />
                    <div>
                      <div className="text-xs font-semibold text-[#e4c26f]">
                        Target Promosi Berikutnya ({getProjectedUsiaLabel(nextSpec, profil.usia_percepatan ?? 0)})
                      </div>
                      <div className="text-sm font-bold text-[#f5f6f2]">
                        {nextSpec.posisiLabel
                          ? `${nextSpec.pangkat} — ${nextSpec.posisiLabel}`
                          : nextSpec.pangkat}
                      </div>
                      <div className="text-xs text-[#cfd6d0] mt-0.5 leading-snug">
                        Menjadi: {nextSpec.menjadiJabatan}
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>

            {nextSpec ? (
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-xs font-semibold text-[#d4b05c]">
                    Syarat Kenaikan Menuju {nextSpec.posisiLabel ?? nextSpec.pangkat}
                  </span>
                  <span
                    className={`text-xs font-semibold ${
                      allMet ? 'text-[#7be0ab]' : 'text-[#f2bc7d]'
                    }`}
                  >
                    {allMet
                      ? 'Status: Memenuhi Syarat Evaluasi'
                      : 'Status: Masih Ada Syarat Belum Terpenuhi'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {checks.map((item) => (
                    <div
                      key={item.label}
                      className={`rounded-md border px-3.5 py-2.5 flex items-center justify-between gap-3 ${
                        item.met
                          ? 'border-[#36a66e]/40 bg-[#132018]'
                          : 'border-[#d9822b]/45 bg-[#201913]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-medium text-[#eceee9]">
                          {item.label}
                        </div>
                        <div className="font-mono text-[11px] tabular-nums text-[#a6b0a8] mt-0.5">
                          Saat ini: {item.currentText} · Target: {item.requiredText}
                        </div>
                      </div>
                      <span
                        className={`text-xs font-semibold shrink-0 ${
                          item.met ? 'text-[#7be0ab]' : 'text-[#f2bc7d]'
                        }`}
                      >
                        {item.met ? 'Lulus' : 'Kurang'}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="rounded-md border border-white/10 bg-[#101513] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-start gap-2 min-w-0 flex-1">
                    <Landmark className="w-4 h-4 text-[#c8a24b] shrink-0 mt-0.5" />
                    <span className="text-[#c3cbc4] leading-snug">
                      {politicalOverrideActive ? (
                        <>
                          <span className="font-semibold text-[#e4c26f]">
                            Jalur Patronase Politik Aktif ({network.skor_kekuatan_politik}/100):
                          </span>{' '}
                          Dukungan pengusaha, parlemen &amp; atasan dapat meloloskan promosi meski merit/integritas kurang, dengan konsekuensi{' '}
                          <span className="text-[#f29b9b] font-medium">
                            {network.status_masyarakat}
                          </span>.
                        </>
                      ) : (
                        <>
                          <span className="font-semibold text-[#eceee9]">
                            Jalur Alternatif (Dukungan Politik Kuat):
                          </span>{' '}
                          Hanya terbuka bila POL ≥ {overrideReq.minPol}, Koalisi ≥ {overrideReq.minPower}, Atasan ≥ {overrideReq.minAtasan}, INT ≥ {overrideReq.minInt}, TAK ≥ {overrideReq.minTak}, dan maks. {overrideReq.maxKorupsi} korupsi (saat ini Koalisi {network.skor_kekuatan_politik}/100).
                        </>
                      )}
                    </span>
                  </div>
                  {onOpenPolitics && (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenPolitics();
                      }}
                      className="font-semibold text-[#c8a24b] hover:text-[#e6c46d] transition-colors whitespace-nowrap"
                    >
                      Lihat Pendukung Politik
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-sm text-[#7be0ab]">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>
                  Anda telah mencapai puncak komando tertinggi ({matraMeta.jabatanPuncak} — {matraMeta.panglimaBintangEmpat} Bintang Empat).
                </span>
              </div>
            )}
          </section>

          {/* Full Career Roadmap Ladder */}
          <section className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#c8a24b]">
              <Compass className="w-4 h-4" />
              <span>
                Peta Lengkap Jenjang Karier (
                {jalurAwal === 'TARUNA_AKMIL'
                  ? `Jalur Taruna ${matraMeta.akademiSingkat} hingga ${matraMeta.jabatanPuncak}`
                  : `Jalur Praspa ${activeMatra === 'Polri' ? 'Ipda Polri' : `Letda ${activeMatra}`} hingga ${matraMeta.jabatanPuncak}`}
                )
              </span>
            </div>

            <ol className="space-y-3">
              {visibleSpecs.map((spec) => {
                const isPast = spec.stepOrder < currentSpec.stepOrder;
                const isCurrent = spec.stepOrder === currentSpec.stepOrder;
                const isNext = nextSpec?.stepOrder === spec.stepOrder;

                const statusLabel = isCurrent
                  ? 'Posisi Anda Saat Ini'
                  : isNext
                    ? 'Target Promosi Terdekat'
                    : isPast
                      ? 'Sudah Tercapai'
                      : 'Tahap Mendatang';

                const reqParts: string[] = [];
                if (spec.minAvg > 0) reqParts.push(`Rata-rata ${spec.minAvg}`);
                if (spec.minStat > 0) reqParts.push(`Min Pilar ${spec.minStat}`);
                if (spec.minInt) reqParts.push(`INT ${spec.minInt}`);
                if (spec.minTak) reqParts.push(`TAK ${spec.minTak}`);
                if (spec.minLoy) reqParts.push(`LOY ${spec.minLoy}`);
                if (spec.minPol) reqParts.push(`POL ${spec.minPol}`);
                if (spec.minAtasan > 0) reqParts.push(`Atasan ${spec.minAtasan}`);
                if (spec.minSejawat) reqParts.push(`Sejawat ${spec.minSejawat}`);
                if (spec.minBawahan) reqParts.push(`Bawahan ${spec.minBawahan}`);
                if (spec.minMasyarakat) reqParts.push(`Publik ${spec.minMasyarakat}`);
                if (spec.maxKorupsi !== undefined) {
                  reqParts.push(spec.maxKorupsi === 0 ? '0 Korupsi' : `Maks ${spec.maxKorupsi} Korupsi`);
                }

                return (
                  <li
                    key={spec.stepId}
                    className={`rounded-lg border p-4 transition-colors ${
                      isCurrent
                        ? 'border-[#c8a24b] bg-[#1b231b]'
                        : isNext
                          ? 'border-[#7be0ab]/50 bg-[#121c17]'
                          : isPast
                            ? 'border-white/10 bg-[#101513]/85 opacity-85'
                            : 'border-white/10 bg-[#101513]'
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <RankInsignia pangkat={spec.pangkat} matra={activeMatra} size="sm" />
                      <div className="min-w-0 flex-1 space-y-1.5">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <div className="flex flex-wrap items-baseline gap-2">
                            <span className="text-base font-bold text-[#f5f6f2]">
                              {spec.posisiLabel
                                ? `${spec.pangkat} — ${spec.posisiLabel}`
                                : spec.pangkat}
                            </span>
                            <span className="text-xs text-[#98a299]">
                              · {spec.kategori} · {getProjectedUsiaLabel(spec, profil.usia_percepatan ?? 0)} · Seleksi {spec.tingkatSeleksi}
                            </span>
                          </div>
                          <span
                            className={`inline-flex items-center gap-1 text-xs font-semibold ${
                              isCurrent
                                ? 'text-[#e4c26f]'
                                : isNext
                                  ? 'text-[#7be0ab]'
                                  : isPast
                                    ? 'text-[#9eb5a8]'
                                    : 'text-[#8e9890]'
                            }`}
                          >
                            {isPast && <CheckCircle2 className="w-3.5 h-3.5" />}
                            {!isPast && !isCurrent && !isNext && <Lock className="w-3 h-3" />}
                            {statusLabel}
                          </span>
                        </div>

                        <div className="text-xs sm:text-sm font-semibold text-[#e6ece7]">
                          Menjadi: {spec.menjadiJabatan}
                        </div>

                        <p className="text-xs text-[#b2bcb4] leading-relaxed">
                          {spec.peranDanTugas}
                        </p>

                        <div className="pt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#98a299]">
                          <span>Wilayah: {spec.wilayahUmum}</span>
                          {reqParts.length > 0 && (
                            <span className="font-mono tabular-nums text-[#c8a24b]">
                              · Syarat: {reqParts.join(' · ')}
                            </span>
                          )}
                        </div>

                        {spec.jalurPercepatan && (
                          <div className="pt-1 flex items-start gap-1.5 text-[11px] text-[#7be0ab]">
                            <Zap className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                            <span>Jalur Percepatan: {spec.jalurPercepatan}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>
        </div>
      </div>

      <TikTokCardModal
        open={exportOpen}
        payload={{
          kind: 'roadmap',
          matra: activeMatra,
          profil: {
            nama: profil.nama,
            pangkat: profil.pangkat,
            jabatan: profil.jabatan,
            usia: profil.usia,
            usia_percepatan: profil.usia_percepatan,
          },
          jalurLabel:
            jalurAwal === 'TARUNA_AKMIL'
              ? `Jalur Taruna ${matraMeta.akademiSingkat} hingga ${matraMeta.jabatanPuncak}`
              : `Jalur Praspa ${activeMatra === 'Polri' ? 'Ipda Polri' : `Letda ${activeMatra}`} hingga ${matraMeta.jabatanPuncak}`,
          jabatanPuncak: matraMeta.jabatanPuncak,
          allMetForNext: allMet,
          steps: visibleSpecs.map((spec) => {
            const isPast = spec.stepOrder < currentSpec.stepOrder;
            const isCurrent = spec.stepOrder === currentSpec.stepOrder;
            const isNext = nextSpec?.stepOrder === spec.stepOrder;
            const reqParts: string[] = [];
            if (spec.minAvg > 0) reqParts.push(`Rata ${spec.minAvg}`);
            if (spec.minStat > 0) reqParts.push(`Min ${spec.minStat}`);
            if (spec.minInt) reqParts.push(`INT ${spec.minInt}`);
            if (spec.minTak) reqParts.push(`TAK ${spec.minTak}`);
            if (spec.minLoy) reqParts.push(`LOY ${spec.minLoy}`);
            if (spec.minPol) reqParts.push(`POL ${spec.minPol}`);
            if (spec.minAtasan > 0) reqParts.push(`Ats ${spec.minAtasan}`);
            return {
              stepOrder: spec.stepOrder,
              pangkat: spec.pangkat,
              posisiLabel: spec.posisiLabel,
              kategori: spec.kategori,
              usiaLabel: getProjectedUsiaLabel(spec, profil.usia_percepatan ?? 0),
              menjadiJabatan: spec.menjadiJabatan,
              wilayahUmum: spec.wilayahUmum,
              status: isCurrent ? 'current' : isNext ? 'next' : isPast ? 'past' : 'future',
              syaratSingkat: reqParts.length > 0 ? reqParts.join(' · ') : undefined,
            };
          }),
        }}
        onClose={() => setExportOpen(false)}
      />
    </div>
  );
}
