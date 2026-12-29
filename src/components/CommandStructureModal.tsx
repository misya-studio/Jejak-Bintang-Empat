import { useState } from 'react';
import { ArrowDown, Download, Shield, Swords, Users, X } from 'lucide-react';
import { getCommandStructure } from '../data/commandStructure';
import type {
  CommandUnitNode,
  MatraTNI,
  ProfilPemain,
  RelasiKomando,
  StatistikPemain,
} from '../types/game';
import { RankInsignia } from './RankInsignia';
import { TikTokCardModal } from './TikTokCardModal';

interface CommandStructureModalProps {
  open: boolean;
  matra?: MatraTNI;
  profil: ProfilPemain;
  statistik: StatistikPemain;
  relasi: RelasiKomando;
  flags: string[];
  onClose: () => void;
}

function getRelasiTone(status?: CommandUnitNode['status_relasi']): string {
  if (status === 'Saingan Ketat') return 'text-[#f29b9b]';
  if (status === 'Waspada') return 'text-[#f2bc7d]';
  if (status === 'Sekutu') return 'text-[#7be0ab]';
  return 'text-[#a6b0a8]';
}

function getScoreBadge(score: number): { label: string; tone: string } {
  if (score < 30) return { label: 'Menolak', tone: 'text-[#f29b9b]' };
  if (score < 45) return { label: 'Kurang Setuju', tone: 'text-[#f2bc7d]' };
  if (score >= 75) return { label: 'Sangat Setuju', tone: 'text-[#7be0ab]' };
  if (score >= 55) return { label: 'Mendukung', tone: 'text-[#e4c26f]' };
  return { label: 'Netral', tone: 'text-[#b7c2b9]' };
}

export function CommandStructureModal({
  open,
  matra,
  profil,
  statistik,
  relasi,
  flags,
  onClose,
}: CommandStructureModalProps) {
  const [exportOpen, setExportOpen] = useState(false);

  if (!open) return null;

  const activeMatra: MatraTNI = matra ?? profil.matra ?? 'TNI AD';
  const atasanScore = getScoreBadge(relasi.atasan);
  const sejawatScore = getScoreBadge(relasi.sejawat);
  const bawahanScore = getScoreBadge(relasi.bawahan);

  const structure = getCommandStructure(
    profil.pangkat,
    profil.jabatan,
    profil.kecabangan,
    statistik,
    flags,
    activeMatra,
  );

  const peerLeft = structure.teman_sejawat[0];
  const peerRight = structure.teman_sejawat[1];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Struktur Komando Atasan, Teman Sejawat, dan Bawahan"
    >
      <div className="w-full max-w-5xl max-h-[90vh] flex flex-col rounded-lg border border-white/15 bg-[#151b18] text-[#eceee9] overflow-hidden">
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-white/10 bg-[#111614]">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#f5f6f2]">
              Strukturan &amp; Dinamika Jabatan
            </h2>
            <p className="text-xs text-[#98a299] mt-0.5">
              {structure.kesatuan} · {profil.lokasi_kerja} · Kendali: {structure.kendali_personel}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setExportOpen(true)}
              title="Unduh struktur & dinamika jabatan format 9:16 untuk TikTok"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#c8a24b]/50 bg-[#151b18] text-xs font-semibold text-[#f5e3b0] hover:border-[#c8a24b] hover:bg-[#1e261f] transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5 text-[#c8a24b]" />
              <span className="hidden sm:inline">Unduh 9:16</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup strukturan"
              className="p-1.5 rounded-md text-[#9ea8a0] hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 overflow-y-auto space-y-5">
          {/* Tier 1: Atasan Langsung */}
          <section className="space-y-3">
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-semibold tracking-wide text-[#d4b05c]">
              <Shield className="w-4 h-4" />
              <span>Atasan Langsung</span>
              <span aria-hidden="true" className="text-white/25">·</span>
              <span className={`font-mono tabular-nums ${atasanScore.tone}`}>
                Kesukaan {relasi.atasan}/100 ({atasanScore.label})
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-3xl mx-auto">
              {structure.atasan_langsung.map((node, index) => (
                <div
                  key={`${node.nama}-${index}`}
                  className="rounded-md border border-white/12 bg-[#101513] p-4 flex items-start gap-3.5"
                >
                  <RankInsignia pangkat={node.pangkat} size="sm" />
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-medium text-[#c8a24b]">
                      {node.pangkat} · {node.hubungan}
                    </div>
                    <div className="text-sm font-bold text-[#f5f6f2] mt-0.5">
                      {node.nama}
                    </div>
                    <div className="text-xs font-medium text-[#cfd6d0]">
                      {node.jabatan}
                    </div>
                    <p className="text-xs text-[#959f97] mt-1.5 leading-relaxed">
                      {node.peran}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Org-Chart Branching Connector */}
          <div className="hidden lg:flex flex-col items-center" aria-hidden="true">
            <div className="w-px h-4 bg-[#c8a24b]/45" />
            <div className="w-2/3 h-px bg-[#c8a24b]/45" />
            <div className="w-2/3 flex justify-between">
              <div className="w-px h-4 bg-[#c8a24b]/45" />
              <div className="w-px h-4 bg-[#c8a24b]/45" />
              <div className="w-px h-4 bg-[#c8a24b]/45" />
            </div>
          </div>

          <div className="flex lg:hidden justify-center" aria-hidden="true">
            <ArrowDown className="w-4 h-4 text-[#c8a24b]/60" />
          </div>

          {/* Tier 2: Horizontal Peer Row (Teman Sejawat + Posisi Anda + Teman Sejawat) */}
          <section className="space-y-3">
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-semibold tracking-wide text-[#c8a24b]">
              <Swords className="w-4 h-4" />
              <span>Jajaran Setingkat — Posisi Anda &amp; Persaingan Teman Sejawat</span>
              <span aria-hidden="true" className="text-white/25">·</span>
              <span className={`font-mono tabular-nums ${sejawatScore.tone}`}>
                Kesukaan Sejawat {relasi.sejawat}/100 ({sejawatScore.label})
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
              {/* Peer Left */}
              {peerLeft && (
                <div className="rounded-md border border-white/12 bg-[#101513] p-4 flex items-start gap-3">
                  <RankInsignia pangkat={peerLeft.pangkat} size="sm" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2 text-xs">
                      <span className="text-[#a6b0a8]">{peerLeft.pangkat}</span>
                      <span className={`font-semibold ${getRelasiTone(peerLeft.status_relasi)}`}>
                        {peerLeft.status_relasi ?? peerLeft.hubungan}
                      </span>
                    </div>
                    <div className="text-sm font-bold text-[#f3f4ef] mt-0.5">
                      {peerLeft.nama}
                    </div>
                    <div className="text-xs font-medium text-[#cfd6d0]">
                      {peerLeft.jabatan}
                    </div>
                    <p className="text-xs text-[#959f97] mt-1.5 leading-relaxed">
                      {peerLeft.peran}
                    </p>
                  </div>
                </div>
              )}

              {/* Center: Player */}
              <div className="rounded-lg border-2 border-[#c8a24b] bg-[#1a221b] p-4 flex items-start gap-3.5">
                <RankInsignia pangkat={profil.pangkat} matra={activeMatra} size="md" />
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-semibold text-[#e4c26f]">
                    Posisi Anda · {profil.pangkat}
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#f5f6f2] mt-0.5">
                    {profil.nama}
                  </h3>
                  <p className="text-xs font-medium text-[#dce3dd] mt-0.5 leading-snug">
                    {profil.jabatan}
                  </p>
                  <p className="text-xs text-[#a6b0a8] mt-1.5">
                    {profil.lokasi_kerja}
                  </p>
                  <p className="font-mono text-[11px] tabular-nums text-[#c8a24b] mt-1">
                    Usia {profil.usia ?? 22} / {profil.batas_pensiun ?? 58} thn
                    {profil.jalur_karier ? ` · ${profil.jalur_karier}` : ''}
                    {profil.promosi_terhambat ? ' · Promosi Terhambat' : ''}
                  </p>
                </div>
              </div>

              {/* Peer Right */}
              {peerRight && (
                <div className="rounded-md border border-white/12 bg-[#101513] p-4 flex items-start gap-3">
                  <RankInsignia pangkat={peerRight.pangkat} size="sm" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2 text-xs">
                      <span className="text-[#a6b0a8]">{peerRight.pangkat}</span>
                      <span className={`font-semibold ${getRelasiTone(peerRight.status_relasi)}`}>
                        {peerRight.status_relasi ?? peerRight.hubungan}
                      </span>
                    </div>
                    <div className="text-sm font-bold text-[#f3f4ef] mt-0.5">
                      {peerRight.nama}
                    </div>
                    <div className="text-xs font-medium text-[#cfd6d0]">
                      {peerRight.jabatan}
                    </div>
                    <p className="text-xs text-[#959f97] mt-1.5 leading-relaxed">
                      {peerRight.peran}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Vertical Connector Down from Center Player */}
          <div className="flex flex-col items-center" aria-hidden="true">
            <div className="w-px h-4 bg-[#7be0ab]/45" />
            <ArrowDown className="w-4 h-4 text-[#7be0ab]/75" />
          </div>

          {/* Tier 3: Bawahan Langsung */}
          <section className="space-y-3">
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-semibold tracking-wide text-[#7be0ab]">
              <Users className="w-4 h-4" />
              <span>Bawahan Langsung di Bawah Komando Anda</span>
              <span aria-hidden="true" className="text-white/25">·</span>
              <span className={`font-mono tabular-nums ${bawahanScore.tone}`}>
                Kesukaan {relasi.bawahan}/100 ({bawahanScore.label})
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {structure.bawahan_langsung.map((node, index) => (
                <div
                  key={`${node.nama}-${index}`}
                  className="rounded-md border border-white/12 bg-[#101513] p-4 flex items-start gap-3"
                >
                  <RankInsignia pangkat={node.pangkat} size="sm" />
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-medium text-[#7be0ab]">
                      {node.pangkat} · {node.hubungan}
                    </div>
                    <div className="text-sm font-bold text-[#f3f4ef] mt-0.5">
                      {node.nama}
                    </div>
                    <div className="text-xs font-medium text-[#cfd6d0]">
                      {node.jabatan}
                    </div>
                    <p className="text-xs text-[#959f97] mt-1.5 leading-relaxed">
                      {node.peran}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      <TikTokCardModal
        open={exportOpen}
        payload={{
          kind: 'structure',
          matra: activeMatra,
          profil: {
            nama: profil.nama,
            pangkat: profil.pangkat,
            jabatan: profil.jabatan,
            lokasi_kerja: profil.lokasi_kerja,
            usia: profil.usia,
            batas_pensiun: profil.batas_pensiun,
            jalur_karier: profil.jalur_karier,
            promosi_terhambat: profil.promosi_terhambat,
          },
          relasi,
          structure,
        }}
        onClose={() => setExportOpen(false)}
      />
    </div>
  );
}
