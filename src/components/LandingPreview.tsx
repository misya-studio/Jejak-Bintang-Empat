import { useState } from 'react';
import {
  Anchor,
  ArrowRight,
  ChevronRight,
  Plane,
  RotateCcw,
  Shield,
  ShieldCheck,
} from 'lucide-react';
import {
  getMatraRankLadder,
  MATRA_LIST,
  MATRA_META,
} from '../data/matraProfile';
import type { MatraTNI } from '../types/game';
import { publicAsset } from '../utils/assetPath';
import { tacticalAudio } from '../utils/audio';
import { RankInsignia } from './RankInsignia';

interface DilemmaChoice {
  kode: 'A' | 'B' | 'C';
  teks: string;
  hasil: string;
  deltas: Array<{ label: string; value: number }>;
}

interface ForceShowcaseItem {
  id: MatraTNI;
  image: string;
  startRank: string;
  roleTitle: string;
  hookQuote: string;
  dilemmaTitle: string;
  dilemmaContext: string;
  choices: DilemmaChoice[];
  gradientFallback: string;
}

export const FORCE_SHOWCASE: Record<MatraTNI, ForceShowcaseItem> = {
  'TNI AD': {
    id: 'TNI AD',
    image: publicAsset('assets/landing/matra_tni_ad.jpg'),
    startRank: 'Letda',
    roleTitle: 'Komandan Peleton Infanteri',
    hookQuote: 'Perbatasan berkabut. Satu perintah salah, nyawa satu peleton taruhannya.',
    dilemmaTitle: 'Selisih BBM Batalyon',
    dilemmaContext:
      'Kamu baru dilantik Letda. Sebelum patroli perbatasan, senior menyuruhmu menandatangani laporan BBM fiktif agar anggaran dapur pasukan tetap aman.',
    gradientFallback: 'from-[#1c2b20] via-[#131d15] to-[#0b0f0c]',
    choices: [
      {
        kode: 'A',
        teks: 'Tolak tanda tangan & lapor jalur resmi sesuai aturan.',
        hasil:
          'Senior menatapmu dingin, tapi nama baikmu bersih. Pasukan menghormati ketegasanmu menjaga amanah.',
        deltas: [
          { label: 'INT', value: 12 },
          { label: 'LOY', value: 6 },
          { label: 'POL', value: -8 },
        ],
      },
      {
        kode: 'B',
        teks: 'Tanda tangani diam-diam agar hubungan dengan atasan aman.',
        hasil:
          'Rapat berjalan mulus dan kamu langsung diberi proyek empuk. Namun satu dokumen itu bisa jadi bom waktu di pangkat Kolonel nanti.',
        deltas: [
          { label: 'INT', value: -14 },
          { label: 'POL', value: 10 },
          { label: 'TAK', value: 0 },
        ],
      },
      {
        kode: 'C',
        teks: 'Audit internal cepat bersama bintara logistik tanpa bocor ke luar.',
        hasil:
          'Solusi taktis: kebutuhan makan prajurit tetap terpenuhi lewat efisiensi resmi tanpa melanggar sumpah prajurit.',
        deltas: [
          { label: 'TAK', value: 10 },
          { label: 'LOY', value: 8 },
          { label: 'INT', value: 4 },
        ],
      },
    ],
  },
  'TNI AL': {
    id: 'TNI AL',
    image: publicAsset('assets/landing/matra_tni_al.jpg'),
    startRank: 'Letda',
    roleTitle: 'Perwira Jaga KRI',
    hookQuote: 'Laut Natuna memanas. Radar menangkap kapal asing tanpa identitas.',
    dilemmaTitle: 'Sinyal Gelap di ZEE',
    dilemmaContext:
      'Pukul 02.15 WIB, sonar mendeteksi dua kapal ikan asing memutus jalur patroli. Komandan KRI sedang istirahat, keputusan awal di tanganmu.',
    gradientFallback: 'from-[#132538] via-[#0e1a26] to-[#091017]',
    choices: [
      {
        kode: 'A',
        teks: 'Bunyikan alarm tempur & lakukan pencegatan langsung.',
        hasil:
          'Aksi tegas membuat kapal asing putar balik, tapi insiden ini memicu protes diplomatik yang harus kamu pertanggungjawabkan.',
        deltas: [
          { label: 'TAK', value: 10 },
          { label: 'LOY', value: 8 },
          { label: 'POL', value: -6 },
        ],
      },
      {
        kode: 'B',
        teks: 'Kunci koordinat, dokumentasikan visual, & bangunkan Komandan.',
        hasil:
          'Prosedur buku biru dieksekusi sempurna. Bukti kuat dikirim ke Mabesal tanpa memicu eskalasi gegabah.',
        deltas: [
          { label: 'INT', value: 8 },
          { label: 'TAK', value: 10 },
          { label: 'POL', value: 4 },
        ],
      },
      {
        kode: 'C',
        teks: 'Lepas tembakan peringatan tanpa izin untuk unjuk kekuatan.',
        hasil:
          'Awak kapal bersorak, namun rekaman viral di media sosial internasional dan memicu sidang evaluasi keras.',
        deltas: [
          { label: 'LOY', value: 6 },
          { label: 'INT', value: -8 },
          { label: 'POL', value: -10 },
        ],
      },
    ],
  },
  'TNI AU': {
    id: 'TNI AU',
    image: publicAsset('assets/landing/matra_tni_au.jpg'),
    startRank: 'Letda',
    roleTitle: 'Perwira Skadron Tempur',
    hookQuote: 'Langit Nusantara dijaga dalam hitungan detik dari radar hingga kokpit.',
    dilemmaTitle: 'Scrambled Jet di Cuaca Buruk',
    dilemmaContext:
      'Radar mendeteksi pelanggaran wilayah udara saat badai petir menutup ujung landasan. Kesiapan teknis satu pesawat baru 85%.',
    gradientFallback: 'from-[#1b293b] via-[#121c27] to-[#0a1016]',
    choices: [
      {
        kode: 'A',
        teks: 'Tetap berangkatkan pesawat cadangan yang lolos inspeksi penuh.',
        hasil:
          'Keterlambatan 4 menit, namun keselamatan penerbang dan alutsista terjaga mutlak tanpa risiko fatal.',
        deltas: [
          { label: 'INT', value: 8 },
          { label: 'TAK', value: 8 },
          { label: 'LOY', value: 6 },
        ],
      },
      {
        kode: 'B',
        teks: 'Paksa take-off segera demi mencatat waktu respons tercepat.',
        hasil:
          'Pesawat asing terusir cepat, tapi mesin mengalami overheat saat mendarat. Tim teknik geleng kepala.',
        deltas: [
          { label: 'POL', value: 8 },
          { label: 'LOY', value: -10 },
          { label: 'TAK', value: -4 },
        ],
      },
      {
        kode: 'C',
        teks: 'Alihkan intersepsi ke pangkalan terdekat dengan panduan radar terpadu.',
        hasil:
          'Koordinasi lintas Lanud berjalan mulus. Atasan memuji ketenanganmu membaca situasi strategis.',
        deltas: [
          { label: 'TAK', value: 12 },
          { label: 'POL', value: 6 },
          { label: 'INT', value: 4 },
        ],
      },
    ],
  },
  Polri: {
    id: 'Polri',
    image: publicAsset('assets/landing/matra_polri.jpg'),
    startRank: 'Ipda',
    roleTitle: 'Kanit Reserse Kriminal',
    hookQuote: 'Hujan malam di ibu kota. Satu kasus viral, tekanan datang dari semua arah.',
    dilemmaTitle: 'Rekaman CCTV Kasus Viral',
    dilemmaContext:
      'Kamu baru dilantik Ipda. Tersangka kasus tabrak lari ternyata anak tokoh berpengaruh, sementara video kejadian sudah tembus jutaan views di TikTok.',
    gradientFallback: 'from-[#18212f] via-[#111722] to-[#090d14]',
    choices: [
      {
        kode: 'A',
        teks: 'Proses hukum terbuka & rilis konferensi pers berbasis bukti.',
        hasil:
          'Publik memujimu habis-habisan. Kepercayaan masyarakat melonjak meski beberapa elit mulai gerah.',
        deltas: [
          { label: 'INT', value: 14 },
          { label: 'LOY', value: 8 },
          { label: 'POL', value: -10 },
        ],
      },
      {
        kode: 'B',
        teks: 'Tunda pemeriksaan & terima arahan mediasi tertutup.',
        hasil:
          'Jalur kekuasaan terbuka lebar, tapi warganet langsung menyerbu akun resmi dan menurunkan reputasi satuan.',
        deltas: [
          { label: 'POL', value: 12 },
          { label: 'INT', value: -15 },
          { label: 'LOY', value: -6 },
        ],
      },
      {
        kode: 'C',
        teks: 'Amankan CCTV ke server propam agar tak bisa dimanipulasi siapa pun.',
        hasil:
          'Langkah cerdas mengunci barang bukti sebelum ada intervensi. Kasus berlanjut profesional dan kariermu diperhitungkan.',
        deltas: [
          { label: 'TAK', value: 10 },
          { label: 'INT', value: 10 },
          { label: 'LOY', value: 4 },
        ],
      },
    ],
  },
};

const MATRA_ICONS: Record<MatraTNI, typeof Shield> = {
  'TNI AD': Shield,
  'TNI AL': Anchor,
  'TNI AU': Plane,
  Polri: ShieldCheck,
};

interface ForceCardImageProps {
  src: string;
  alt: string;
  gradientFallback: string;
}

function ForceCardImage({ src, alt, gradientFallback }: ForceCardImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`w-full h-full bg-gradient-to-b ${gradientFallback} flex items-center justify-center`}
      >
        <Shield className="w-12 h-12 text-[#c8a24b]/35" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
    />
  );
}

interface InteractiveForceCardsProps {
  selectedMatra: MatraTNI;
  isMobileMode: boolean;
  onSelectForce: (matra: MatraTNI, openForm?: boolean) => void;
}

export function InteractiveForceCards({
  selectedMatra,
  isMobileMode,
  onSelectForce,
}: InteractiveForceCardsProps) {
  return (
    <section aria-labelledby="pilih-institusi-heading" className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-xs font-medium text-[#c8a24b]">
            01. Pilih Korps Pengabdian
          </p>
          <h2
            id="pilih-institusi-heading"
            className={`font-display font-bold text-[#f5f6f2] tracking-tight ${
              isMobileMode ? 'text-2xl' : 'text-3xl sm:text-4xl'
            }`}
          >
            Mau Jadi Tentara atau Polisi?
          </h2>
        </div>
        <p className="text-xs text-[#9ea8a0]">
          {isMobileMode ? 'Geser untuk pilih angkatan' : 'Klik kartu untuk mencoba dilema & mulai'}
        </p>
      </div>

      <div
        className={
          isMobileMode
            ? 'flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory -mx-4 px-4'
            : 'grid grid-cols-2 lg:grid-cols-4 gap-4 items-stretch'
        }
      >
        {MATRA_LIST.map((m) => {
          const item = FORCE_SHOWCASE[m];
          const meta = MATRA_META[m];
          const Icon = MATRA_ICONS[m];
          const active = selectedMatra === m;

          return (
            <button
              key={m}
              type="button"
              onClick={() => {
                tacticalAudio.playClick();
                onSelectForce(m, false);
              }}
              aria-pressed={active}
              className={`group relative overflow-hidden rounded-2xl border text-left transition-transform duration-200 active:scale-[0.98] ${
                isMobileMode ? 'w-[74vw] max-w-[270px] shrink-0 snap-center' : 'w-full'
              } aspect-[3/4] ${
                active
                  ? 'border-[#c8a24b] ring-1 ring-[#c8a24b]/60'
                  : 'border-white/10 hover:border-white/30'
              }`}
            >
              <ForceCardImage
                src={item.image}
                alt={`Perwira ${meta.namaLengkap}`}
                gradientFallback={item.gradientFallback}
              />

              {/* Measured cinematic scrim ensuring high text contrast */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#090c0b] via-[#090c0b]/45 to-black/15" />

              {/* Top quiet force identifier */}
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-[11px] font-medium text-[#f5f6f2]/90">
                <span className="inline-flex items-center gap-1.5 drop-shadow">
                  <Icon className={`w-3.5 h-3.5 ${active ? 'text-[#e8c66e]' : 'text-white/80'}`} />
                  <span>{active ? 'Dipilih' : meta.akademiSingkat}</span>
                </span>
                <span className="font-mono tabular-nums text-[#e8c66e] drop-shadow">
                  {item.startRank} → ★4
                </span>
              </div>

              {/* Bottom title & hook */}
              <div className="absolute inset-x-0 bottom-0 p-4 space-y-1.5">
                <div className="text-[11px] font-medium text-[#e4c26f]">
                  {meta.semboyan}
                </div>
                <h3 className="font-display text-2xl font-bold text-white leading-none tracking-tight">
                  {m}
                </h3>
                <p className="text-xs text-[#d6dcd7] leading-snug line-clamp-2">
                  {item.hookQuote}
                </p>
                <div className="pt-2 flex items-center justify-between text-xs font-semibold text-[#f5e3b0]">
                  <span>{active ? 'Lihat Dilema ↓' : 'Pilih Jalur Ini'}</span>
                  <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

interface InteractiveDilemmaPreviewProps {
  matra: MatraTNI;
  isMobileMode: boolean;
  onStartWithMatra: (matra: MatraTNI) => void;
}

export function InteractiveDilemmaPreview({
  matra,
  isMobileMode,
  onStartWithMatra,
}: InteractiveDilemmaPreviewProps) {
  const [chosenMap, setChosenMap] = useState<Partial<Record<MatraTNI, 'A' | 'B' | 'C'>>>({});
  const data = FORCE_SHOWCASE[matra];
  const chosenCode = chosenMap[matra] ?? null;
  const chosenResult = chosenCode
    ? data.choices.find((c) => c.kode === chosenCode) ?? null
    : null;

  const handlePick = (kode: 'A' | 'B' | 'C') => {
    tacticalAudio.playDecision();
    setChosenMap((prev) => ({ ...prev, [matra]: kode }));
  };

  const handleReset = () => {
    tacticalAudio.playClick();
    setChosenMap((prev) => {
      const next = { ...prev };
      delete next[matra];
      return next;
    });
  };

  return (
    <section
      aria-labelledby="dilema-preview-heading"
      className={`rounded-2xl border border-white/10 bg-[#141a17] overflow-hidden ${
        isMobileMode ? 'p-4 space-y-4' : 'p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center'
      }`}
    >
      <div className={`${isMobileMode ? 'space-y-2' : 'lg:col-span-5 space-y-3'}`}>
        <div className="text-xs font-medium text-[#c8a24b]">
          02. Simulasi Cepat · {matra} · {data.roleTitle}
        </div>
        <h2
          id="dilema-preview-heading"
          className={`font-display font-bold text-[#f5f6f2] leading-tight [text-wrap:balance] ${
            isMobileMode ? 'text-2xl' : 'text-3xl'
          }`}
        >
          POV: {data.dilemmaTitle}
        </h2>
        <p className="text-sm text-[#c7d0c8] leading-relaxed">
          {data.dilemmaContext}
        </p>
        {!isMobileMode && (
          <p className="text-xs text-[#919c93] pt-1">
            Setiap keputusan mengubah 4 indikator utama kariermu: Integritas, Loyalitas Pasukan, Kemampuan Taktis, dan Dukungan Elit.
          </p>
        )}
      </div>

      <div className={`${isMobileMode ? '' : 'lg:col-span-7'}`}>
        {!chosenResult ? (
          <div className="space-y-2.5">
            {data.choices.map((choice) => (
              <button
                key={choice.kode}
                type="button"
                onClick={() => handlePick(choice.kode)}
                className="w-full min-h-[54px] text-left rounded-xl border border-white/12 bg-[#0e1311] hover:border-[#c8a24b] hover:bg-[#19221c] active:scale-[0.98] p-3.5 transition flex items-start justify-between gap-3 group"
              >
                <div className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-md bg-[#c8a24b]/15 border border-[#c8a24b]/35 font-mono text-xs font-bold text-[#f3d88e] flex items-center justify-center shrink-0 mt-0.5">
                    {choice.kode}
                  </span>
                  <span className="text-sm font-medium text-[#edf1ec] leading-snug">
                    {choice.teks}
                  </span>
                </div>
                <ChevronRight className="w-4 h-4 text-[#7c867e] group-hover:text-[#c8a24b] shrink-0 mt-1" />
              </button>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-[#c8a24b]/55 bg-[#101613] p-4 sm:p-5 space-y-4 tab-fade-in">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-[#f5e3b0]">
                Dampak Pilihan {chosenResult.kode}
              </span>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 text-[#a6b0a8] hover:text-white transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Coba opsi lain</span>
              </button>
            </div>

            <p className="text-sm text-[#e4eae5] leading-relaxed">
              {chosenResult.hasil}
            </p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 font-mono tabular-nums text-sm">
              {chosenResult.deltas.map((d) => (
                <div key={d.label} className="inline-flex items-baseline gap-1.5">
                  <span className="text-xs text-[#8e9890]">{d.label}</span>
                  <span
                    className={`font-bold ${
                      d.value > 0
                        ? 'text-[#7be0ab]'
                        : d.value < 0
                          ? 'text-[#f29b9b]'
                          : 'text-[#a6b0a8]'
                    }`}
                  >
                    {d.value > 0 ? `+${d.value}` : d.value}
                  </span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onStartWithMatra(matra)}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#c8a24b] text-[#0e1211] text-sm font-semibold hover:bg-[#d8b45e] active:scale-[0.98] transition"
            >
              <span>Lanjut Mainkan Karier Penuh {matra}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

interface RankProgressionShowcaseProps {
  matra: MatraTNI;
  isMobileMode: boolean;
}

export function RankProgressionShowcase({
  matra,
  isMobileMode,
}: RankProgressionShowcaseProps) {
  const ladder = getMatraRankLadder(matra);
  const meta = MATRA_META[matra];

  // Filter to officer progression (skip Taruna or keep key officer steps cleanly)
  const previewRanks = ladder.filter(
    (r) =>
      !r.pangkat.toLowerCase().includes('taruna') &&
      !r.pangkat.toLowerCase().includes('capratar') &&
      !r.pangkat.toLowerCase().includes('sertar') &&
      !r.pangkat.toLowerCase().includes('sermatutar'),
  );

  return (
    <section aria-labelledby="jenjang-heading" className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-xs font-medium text-[#c8a24b]">
            03. Tangga Kepangkatan {matra}
          </p>
          <h2
            id="jenjang-heading"
            className={`font-display font-bold text-[#f5f6f2] tracking-tight ${
              isMobileMode ? 'text-2xl' : 'text-3xl'
            }`}
          >
            Dari Nol Sampai Bintang Empat
          </h2>
        </div>
        <span className="text-xs text-[#9ea8a0]">
          Target puncak: <strong className="text-[#f5e3b0] font-semibold">{meta.jabatanPuncak}</strong>
        </span>
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#141a17] p-4">
        <div className="flex items-stretch gap-3 overflow-x-auto pb-1 snap-x">
          {previewRanks.map((rank, index) => {
            const isPeak = index === previewRanks.length - 1;
            return (
              <div
                key={rank.pangkat}
                className={`snap-start shrink-0 rounded-xl border px-3 py-3 flex flex-col items-center justify-between gap-2 min-w-[92px] ${
                  isPeak
                    ? 'border-[#c8a24b]/60 bg-[#1d2217]'
                    : 'border-white/8 bg-[#0e1311]'
                }`}
              >
                <RankInsignia pangkat={rank.pangkat} matra={matra} size="sm" />
                <div className="text-center leading-tight">
                  <div
                    className={`text-xs font-semibold whitespace-nowrap ${
                      isPeak ? 'text-[#f5e3b0]' : 'text-[#eceee9]'
                    }`}
                  >
                    {rank.singkat}
                  </div>
                  <div className="text-[10px] font-mono tabular-nums text-[#8e9890] mt-0.5">
                    Lv.{index + 1}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
