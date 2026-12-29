import { useState } from 'react';
import { Download, X } from 'lucide-react';
import { formatRupiah, getMonthlySalaryForRank } from '../data/finance';
import { getMatraRankLadder, MATRA_META, normalizeMatra } from '../data/matraProfile';
import type { CareerLogEntry, MatraTNI } from '../types/game';
import { findRankInfo, RankInsignia } from './RankInsignia';
import { TikTokCardModal } from './TikTokCardModal';

interface CareerHistoryModalProps {
  open: boolean;
  mode: 'history' | 'ranks';
  matra?: MatraTNI;
  currentRank: string;
  history: CareerLogEntry[];
  onClose: () => void;
}

export function CareerHistoryModal({
  open,
  mode,
  matra = 'TNI AD',
  currentRank,
  history,
  onClose,
}: CareerHistoryModalProps) {
  const [exportOpen, setExportOpen] = useState(false);

  if (!open) return null;

  const activeMatra = normalizeMatra(matra);
  const matraMeta = MATRA_META[activeMatra];
  const rankLadder = getMatraRankLadder(activeMatra);
  const activeRank = findRankInfo(currentRank);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={mode === 'history' ? 'Arsip Riwayat Karier' : `Hierarki Kepangkatan ${activeMatra}`}
    >
      <div className="w-full max-w-2xl max-h-[85vh] flex flex-col rounded-lg border border-white/15 bg-[#151b18] text-[#eceee9] overflow-hidden">
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-white/10 bg-[#111614]">
          <h2 className="font-display text-xl font-semibold text-[#f5f6f2]">
            {mode === 'history' ? 'Arsip Riwayat Penugasan' : `Hierarki Kepangkatan ${activeMatra}`}
          </h2>
          <div className="flex items-center gap-2 shrink-0">
            {mode === 'ranks' && (
              <button
                type="button"
                onClick={() => setExportOpen(true)}
                title="Unduh hierarki kepangkatan (tanpa gaji) format 9:16 untuk TikTok"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#c8a24b]/50 bg-[#151b18] text-xs font-semibold text-[#f5e3b0] hover:border-[#c8a24b] hover:bg-[#1e261f] transition-colors whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5 text-[#c8a24b]" />
                <span className="hidden sm:inline">Unduh 9:16</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup jendela"
              className="p-1.5 rounded-md text-[#9ea8a0] hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 overflow-y-auto space-y-4">
          {mode === 'history' ? (
            history.length === 0 ? (
              <p className="text-sm text-[#9ea8a0]">
                Belum ada catatan penugasan sebelumnya. Selesaikan giliran pertama untuk mencatat riwayat.
              </p>
            ) : (
              <ol className="divide-y divide-white/10">
                {[...history].reverse().map((item) => (
                  <li key={`${item.turn}-${item.tahun_dinas}`} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-sm font-semibold text-[#f3f4ef]">
                        Babak {item.turn} · {item.pangkat}
                      </span>
                      <span className="font-mono text-xs tabular-nums text-[#c8a24b]">
                        Tahun {item.tahun_dinas}
                        {item.kasus_tahun ? ` · Kasus ${item.kasus_tahun}/3` : ''}
                      </span>
                    </div>
                    <p className="text-xs text-[#9ea8a0] mt-1">
                      {item.jabatan}
                      {item.lokasi_kerja ? ` · ${item.lokasi_kerja}` : ''} · {item.judul_adegan}
                    </p>
                    {item.keputusan_diambil && (
                      <p className="text-sm text-[#d4dbd5] mt-2">
                        Perintah diambil: {item.keputusan_diambil}
                      </p>
                    )}
                    {item.hasil_dampak && (
                      <p className="text-xs text-[#b7c2b9] mt-1.5 leading-relaxed">
                        Respon lapangan: {item.hasil_dampak}
                      </p>
                    )}
                    <div className="mt-2 font-mono text-xs tabular-nums text-[#8e9890]">
                      INT {item.statistik.integritas} · LOY {item.statistik.loyalitas_pasukan} · TAK{' '}
                      {item.statistik.kemampuan_taktis} · POL {item.statistik.dukungan_politik}
                    </div>
                    {item.relasi && (
                      <div className="mt-1 font-mono text-xs tabular-nums text-[#9eb5a8]">
                        Kesukaan: Atasan {item.relasi.atasan} · Sejawat {item.relasi.sejawat} · Bawahan{' '}
                        {item.relasi.bawahan}
                      </div>
                    )}
                    {item.saldo_tabungan !== undefined && (
                      <div className="mt-1 font-mono text-xs tabular-nums text-[#d9c07c]">
                        Saldo: {formatRupiah(item.saldo_tabungan)}
                        {item.perubahan_saldo !== undefined
                          ? ` (${formatRupiah(item.perubahan_saldo, true)})`
                          : ''}
                      </div>
                    )}
                  </li>
                ))}
              </ol>
            )
          ) : (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {rankLadder.map((rank, idx) => {
                  const isCurrent =
                    rank.pangkat.toLowerCase() === currentRank.toLowerCase() ||
                    rank.singkat.toLowerCase() === activeRank.singkat.toLowerCase() ||
                    (idx === rankLadder.length - 1 &&
                      ['jenderal', 'laksamana', 'marsekal', 'jenderal polisi'].includes(
                        currentRank.toLowerCase(),
                      ));
                  return (
                    <div
                      key={rank.pangkat}
                      className={`flex items-center gap-3 p-3 rounded-md border ${
                        isCurrent
                          ? 'border-[#c8a24b] bg-[#c8a24b]/10'
                          : 'border-white/10 bg-[#101513]'
                      }`}
                    >
                      <RankInsignia pangkat={rank.pangkat} matra={activeMatra} size="sm" />
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-[#f3f4ef] truncate">
                          {rank.pangkat}
                          {isCurrent && (
                            <span className="ml-2 text-xs font-medium text-[#e4c26f]">
                              (Saat Ini)
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-[#959f97]">{rank.kategori}</div>
                        <div className="text-[11px] font-mono tabular-nums text-[#c8a24b] mt-0.5">
                          Gaji: {formatRupiah(getMonthlySalaryForRank(rank.pangkat))}/bln
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-white/10 space-y-2.5">
                <h3 className="text-xs font-semibold text-[#c8a24b]">
                  {activeMatra === 'Polri'
                    ? 'Jenjang Jabatan Strategis Puncak Polri (Komjen – Jenderal Polisi)'
                    : `Jenjang Jabatan Strategis Bintang Empat (${matraMeta.panglimaBintangEmpat} TNI)`}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {(activeMatra === 'Polri'
                    ? [
                        {
                          jabatan: 'Kepala Bareskrim Polri (Kabareskrim)',
                          peran: 'Pimpinan operasional penyidikan dan penindakan utama di Mabes Polri Trunojoyo',
                          gaji: getMonthlySalaryForRank('Komisaris Jenderal Polisi', 'Kepala Bareskrim Polri'),
                        },
                        {
                          jabatan: 'Wakil Kepala Kepolisian Negara RI (Wakapolri)',
                          peran: 'Pengendali utama seluruh Polda, Irwasum & Baharkam di Mabes Polri Trunojoyo',
                          gaji: getMonthlySalaryForRank('Jenderal Polisi', 'Wakapolri'),
                        },
                        {
                          jabatan: 'Kepala Kepolisian Negara RI (Kapolri)',
                          peran: 'Pucuk pimpinan tertinggi Kepolisian Negara Republik Indonesia',
                          gaji: getMonthlySalaryForRank('Jenderal Polisi', 'Kapolri'),
                        },
                      ]
                    : [
                        {
                          jabatan: matraMeta.kepalaStafLengkap,
                          peran: `Pimpinan puncak ${matraMeta.namaLengkap} di ${matraMeta.markasSingkat}`,
                          gaji: getMonthlySalaryForRank(
                            matraMeta.panglimaBintangEmpat,
                            matraMeta.kepalaStafLengkap,
                          ),
                        },
                        {
                          jabatan: 'Wakil Panglima TNI',
                          peran: 'Koordinator lintas matra AD–AL–AU di Mabes TNI Cilangkap',
                          gaji: getMonthlySalaryForRank(
                            matraMeta.panglimaBintangEmpat,
                            'Wakil Panglima TNI',
                          ),
                        },
                        {
                          jabatan: 'Panglima TNI',
                          peran: 'Pucuk pimpinan tertinggi seluruh TNI (AD, AL, AU)',
                          gaji: getMonthlySalaryForRank(
                            matraMeta.panglimaBintangEmpat,
                            'Panglima TNI',
                          ),
                        },
                      ]
                  ).map((pos) => (
                    <div
                      key={pos.jabatan}
                      className="p-3 rounded-md border border-[#c8a24b]/35 bg-[#101513] space-y-1"
                    >
                      <div className="text-xs font-semibold text-[#f5e3b0] leading-snug">
                        {pos.jabatan}
                      </div>
                      <div className="text-[11px] text-[#9ea8a0] leading-snug">
                        {pos.peran}
                      </div>
                      <div className="text-[11px] font-mono tabular-nums text-[#c8a24b] pt-0.5">
                        Gaji: {formatRupiah(pos.gaji)}/bln
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 space-y-3">
                <h3 className="text-xs font-semibold text-[#c8a24b]">
                  Kepangkatan Bintara &amp; Tamtama {activeMatra} (Jajaran Bawahan)
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {(activeMatra === 'Polri'
                    ? [
                        { pangkat: 'Aiptu', label: 'Ajun Inspektur Polisi Satu' },
                        { pangkat: 'Aipda', label: 'Ajun Inspektur Polisi Dua' },
                        { pangkat: 'Bripka', label: 'Brigadir Polisi Kepala' },
                        { pangkat: 'Brigadir', label: 'Brigadir Polisi' },
                        { pangkat: 'Briptu', label: 'Brigadir Polisi Satu' },
                        { pangkat: 'Bripda', label: 'Brigadir Polisi Dua' },
                        { pangkat: 'Abripka', label: 'Ajun Brigadir Polisi Kepala' },
                        { pangkat: 'Abriptu', label: 'Ajun Brigadir Polisi Satu' },
                        { pangkat: 'Abripda', label: 'Ajun Brigadir Polisi Dua' },
                        { pangkat: 'Bharaka', label: 'Bhayangkara Kepala' },
                        { pangkat: 'Bharatu', label: 'Bhayangkara Satu' },
                        { pangkat: 'Bharada', label: 'Bhayangkara Dua' },
                      ]
                    : activeMatra === 'TNI AL'
                      ? [
                          { pangkat: 'Peltu', label: 'Pembantu Letnan Satu' },
                          { pangkat: 'Pelda', label: 'Pembantu Letnan Dua' },
                          { pangkat: 'Serma', label: 'Sersan Mayor' },
                          { pangkat: 'Serka', label: 'Sersan Kepala' },
                          { pangkat: 'Sertu', label: 'Sersan Satu' },
                          { pangkat: 'Serda', label: 'Sersan Dua' },
                          { pangkat: 'Kopka', label: 'Kopral Kepala' },
                          { pangkat: 'Koptu', label: 'Kopral Satu' },
                          { pangkat: 'Kopda', label: 'Kopral Dua' },
                          { pangkat: 'Klk', label: 'Kelasi Kepala' },
                          { pangkat: 'Kls', label: 'Kelasi Satu' },
                          { pangkat: 'Kld', label: 'Kelasi Dua' },
                        ]
                      : [
                          { pangkat: 'Peltu', label: 'Pembantu Letnan Satu' },
                          { pangkat: 'Pelda', label: 'Pembantu Letnan Dua' },
                          { pangkat: 'Serma', label: 'Sersan Mayor' },
                          { pangkat: 'Serka', label: 'Sersan Kepala' },
                          { pangkat: 'Sertu', label: 'Sersan Satu' },
                          { pangkat: 'Serda', label: 'Sersan Dua' },
                          { pangkat: 'Kopka', label: 'Kopral Kepala' },
                          { pangkat: 'Koptu', label: 'Kopral Satu' },
                          { pangkat: 'Kopda', label: 'Kopral Dua' },
                          { pangkat: 'Praka', label: 'Prajurit Kepala' },
                          { pangkat: 'Pratu', label: 'Prajurit Satu' },
                          { pangkat: 'Prada', label: 'Prajurit Dua' },
                        ]
                  ).map((item) => (
                    <div
                      key={item.pangkat}
                      className="flex items-center gap-2.5 p-2.5 rounded-md border border-white/10 bg-[#101513]"
                    >
                      <RankInsignia pangkat={item.pangkat} matra={activeMatra} size="sm" />
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-[#f3f4ef] truncate">
                          {item.pangkat}
                        </div>
                        <div className="text-[11px] text-[#959f97] truncate">
                          {item.label}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {mode === 'ranks' && (
        <TikTokCardModal
          open={exportOpen}
          payload={{
            kind: 'ranks',
            matra: activeMatra,
            currentRank,
            bintangEmpatTitle: matraMeta.panglimaBintangEmpat,
            rankLadder: rankLadder.map((rank, idx) => ({
              pangkat: rank.pangkat,
              singkat: rank.singkat,
              kategori: rank.kategori,
              isCurrent:
                rank.pangkat.toLowerCase() === currentRank.toLowerCase() ||
                rank.singkat.toLowerCase() === activeRank.singkat.toLowerCase() ||
                (idx === rankLadder.length - 1 &&
                  ['jenderal', 'laksamana', 'marsekal', 'jenderal polisi'].includes(
                    currentRank.toLowerCase(),
                  )),
            })),
            apexPositions:
              activeMatra === 'Polri'
                ? [
                    {
                      jabatan: 'Kabareskrim Polri',
                      peran: 'Pimpinan operasional penyidikan & penindakan utama di Mabes Polri Trunojoyo.',
                    },
                    {
                      jabatan: 'Wakapolri',
                      peran: 'Pengendali utama Polda, Irwasum & Baharkam di Mabes Polri.',
                    },
                    {
                      jabatan: 'Kapolri',
                      peran: 'Pucuk pimpinan tertinggi Kepolisian Negara Republik Indonesia.',
                    },
                  ]
                : [
                    {
                      jabatan: matraMeta.kepalaStafLengkap,
                      peran: `Pimpinan puncak ${matraMeta.namaLengkap} di ${matraMeta.markasSingkat}.`,
                    },
                    {
                      jabatan: 'Wakil Panglima TNI',
                      peran: 'Koordinator lintas matra AD–AL–AU di Mabes TNI Cilangkap.',
                    },
                    {
                      jabatan: 'Panglima TNI',
                      peran: 'Pucuk pimpinan tertinggi seluruh TNI (AD, AL, AU).',
                    },
                  ],
          }}
          onClose={() => setExportOpen(false)}
        />
      )}
    </div>
  );
}
