import {
  RANK_LADDER,
  type EarnedAwardRecord,
  type InteractiveHotspot,
  type MatraTNI,
  type MoodLighting,
  type OpsiKeputusan,
  type PlayerInitConfig,
  type RelasiKomando,
  type ScenePreset,
  type StatistikPemain,
  type TurnPayload,
} from '../types/game';
import {
  computeTurnSalarySavings,
  formatRupiah,
  getMonthlySalaryForRank,
} from './finance';
import {
  evaluateEarnedAwards,
  getHonorForMatra,
  type HonorDefinition,
} from './honorsCatalog';
import {
  canUsePoliticalOverride,
  computePoliticalNetwork,
  getPoliticalOverrideRequirements,
} from './politicalNetwork';
import {
  getRankDifficultyProfile,
  PROMOTION_SPECS,
  type PromotionStageSpec,
} from './promotionRoadmap';
import {
  buildBranchStageOverlay,
  getActiveBranchSummary,
} from './careerBranches';
import {
  buildStagnationStageOverlay,
  shouldUseStagnationCase,
} from './stagnationCases';
import {
  getStageExtraVariant,
  pickRandomInitialTrack,
  resolveDecisionMatrixMap,
  type MatrixTrack,
} from './matrix';
import { getNavalStageOverride } from './matraCasesAL';
import { getAirForceStageOverride } from './matraCasesAU';
import { getPoliceStageOverride } from './matraCasesPolri';
import {
  getMatraRankName,
  getMatraRivals,
  MATRA_META,
  normalizeMatra,
} from './matraProfile';
import { createSceneAnimation } from './svgScenes';

export const BATAS_USIA_PENSIUN = 58;
export const KASUS_PER_TAHUN = 3;
export const MAX_PERCEPATAN_TAHUN = 4;

export interface CampaignState {
  matra?: MatraTNI;
  stageIndex: number;
  rankIndex: number;
  promosiTerhambat: boolean;
  stagnationCount: number;
  korupsiCount: number;
  nepotismeCount: number;
  percepatanCount: number;
  usiaPercepatan?: number;
  yearBlockedCount: number;
  jalurKarierLabel: string;
  jalurAwal: 'PRASPA_LETDA' | 'TARUNA_AKMIL';
  nama: string;
  kecabangan: string;
  flags: string[];
  relasi: RelasiKomando;
  saldoTabungan: number;
  penghargaan: EarnedAwardRecord[];
  lastOutcomeParagraph: string;
  matrixTrack?: MatrixTrack;
  usedCaseKeys?: string[];
  usedStagnationIds?: string[];
  payload: TurnPayload;
}

interface ChoiceDefinition {
  kode: 'A' | 'B' | 'C' | 'D';
  teks: string;
  risiko_perkiraan: 'Tinggi' | 'Sedang' | 'Rendah';
  deltas: Partial<StatistikPemain>;
  relasiDeltas?: Partial<RelasiKomando>;
  saldoDelta?: number;
  addFlag?: string;
  blocksPromotion?: boolean;
  acceleratesPromotion?: boolean;
  percepatanTahun?: number;
  isKorupsi?: boolean;
  isNepotisme?: boolean;
  jalurLabel?: string;
  outcomeText: string;
}

interface StageTemplate {
  id: string;
  tahun_dinas: string;
  kasus_tahun: 1 | 2 | 3;
  usia: number;
  targetRankIndex: number;
  pangkat: string;
  jabatan: (kecabangan: string) => string;
  lokasi_kerja: (flags: string[]) => string;
  pendidikan: string;
  scene: {
    preset: ScenePreset;
    judul: string;
    lokasi: string;
    mood: MoodLighting;
    hotspots: InteractiveHotspot[];
  };
  buildSituation: (ctx: {
    nama: string;
    kecabangan: string;
    actualRank: string;
    usia: number;
    lokasiKerja: string;
    promosiTerhambat: boolean;
    korupsiCount: number;
    nepotismeCount: number;
    saldoTabungan: number;
    gajiBulanan: number;
    flags: string[];
    lastOutcomeParagraph: string;
  }) => string;
  choices: ChoiceDefinition[];
}

function clamp(val: number): number {
  return Math.max(0, Math.min(100, Math.round(val)));
}

function hasFlag(flags: string[], flag: string): boolean {
  return flags.includes(flag);
}

const AKADEMI_STAGES: StageTemplate[] = [
  {
    id: 'akmil_y0_c1',
    tahun_dinas: '2025',
    kasus_tahun: 1,
    usia: 21,
    targetRankIndex: 0,
    pangkat: 'Capratar',
    jabatan: () => 'Taruna Akademi — Resimen Chandradimuka Akmil',
    lokasi_kerja: () => 'Lembah Tidar, Magelang, Jawa Tengah',
    pendidikan: 'Pendidikan Dasar Keprajuritan (Akmil)',
    scene: {
      preset: 'UPACARA_ISTANA',
      judul: 'Apel Chandradimuka & Insiden Logistik Barak',
      lokasi: 'Lembah Tidar, Akademi Militer Magelang',
      mood: 'cerah_resmi',
      hotspots: [
        {
          id: 'hs_bendera',
          label: 'Periksa Panji Akademi',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'bendera_pusaka',
          efek_teks: 'Panji Akademi Militer berkibar tegak di Lembah Tidar.',
        },
      ],
    },
    buildSituation: ({ nama, kecabangan }) =>
      `Fajar menyingsing di Lembah Tidar saat Anda, Capratar ${nama} (kecabangan ${kecabangan}), menapaki tahun penentuan menuju kelulusan Akademi Militer. Persaingan antar-letting dan kerasnya tradisi barak langsung menguji watak Anda.\n\nPada malam latihan kedisiplinan, seorang rekan satu pleton kedapatan menyimpan logistik terlarang di barak setelah latihan berat. Senior pengasuh mengancam sanksi kolektif satu kompi bila pelanggar tidak melapor sebelum apel pukul 05.00.`,
    choices: [
      {
        kode: 'A',
        teks: 'Laporkan pelanggaran secara anonim ke piket taruna agar inspeksi berjalan sesuai aturan tertulis.',
        risiko_perkiraan: 'Sedang',
        deltas: { integritas: 5, loyalitas_pasukan: -5, dukungan_politik: 2 },
        outcomeText:
          'Pemeriksaan berjalan sesuai prosedur, tetapi kepercayaan antar-rekan seangkatan retak karena saling curiga.',
      },
      {
        kode: 'B',
        teks: 'Tutupi kesalahan rekan demi solidaritas letting dan buang barang bukti sebelum sidak pukul 05.00.',
        risiko_perkiraan: 'Tinggi',
        deltas: { integritas: -7, loyalitas_pasukan: 5, dukungan_politik: 3 },
        addFlag: 'akmil_tutup',
        outcomeText:
          'Barang bukti disingkirkan tepat waktu. Rekan satu letting berterima kasih, namun pengasuh menandai gerak-gerik mencurigakan di pleton Anda.',
      },
      {
        kode: 'C',
        teks: 'Tanggung bersama di hadapan pengasuh sebagai kelalaian kontrol pleton dengan konsekuensi hukuman fisik ekstra.',
        risiko_perkiraan: 'Sedang',
        deltas: { loyalitas_pasukan: 6, kemampuan_taktis: 3, integritas: 1, dukungan_politik: -3 },
        relasiDeltas: { atasan: -3, sejawat: 6, bawahan: 4 },
        outcomeText:
          'Anda ikut menjalani lari beban tambahan bersama pleton. Atasan menilai kontrol Anda lemah, tetapi solidaritas rekan menguat.',
      },
      {
        kode: 'D',
        teks: 'Bujuk rekan tersebut melapor jujur dan serahkan barang terlarang sebelum apel meski Anda ikut dibebani catatan pembinaan.',
        risiko_perkiraan: 'Sedang',
        deltas: { integritas: 6, loyalitas_pasukan: 2, kemampuan_taktis: 2, dukungan_politik: -3 },
        addFlag: 'akmil_jujur',
        outcomeText:
          'Pengasuh menghargai kejujuran terbuka Anda, walau sebagian taruna menilai langkah Anda terlalu keras terhadap rekan sendiri.',
      },
    ],
  },
  {
    id: 'akmil_y0_c2',
    tahun_dinas: '2025',
    kasus_tahun: 2,
    usia: 21,
    targetRankIndex: 1,
    pangkat: 'Sertar',
    jabatan: (kec) => `Komandan Regu Taruna — Peminatan ${kec}`,
    lokasi_kerja: () => 'Hutan Latihan Sanggabuana, Jawa Barat',
    pendidikan: 'Latihan Berganda & Taktik Regu',
    scene: {
      preset: 'LAPANGAN_HUTAN',
      judul: 'Navigasi Malam Latihan Hutan Sanggabuana',
      lokasi: 'Sektor Hutan Latihan Sanggabuana, Jawa Barat',
      mood: 'hujan_badai',
      hotspots: [
        {
          id: 'hs_radar',
          label: 'Cek Kompas & Titik Koordinat',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'peta_radar',
          efek_teks: 'Jalur lembah terputus banjir bandang kecil; batas waktu tersisa 40 menit.',
        },
      ],
    },
    buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nPada penugasan lapangan kedua tahun ini sebagai ${actualRank}, Anda dipindahkan sementara ke medan latihan Hutan Sanggabuana untuk memimpin regu navigasi malam di tengah badai. Jalur lembah terputus luapan sungai sementara batas waktu penilaian tinggal 40 menit.`,
    choices: [
      {
        kode: 'A',
        teks: 'Paksakan menyeberangi arus sungai deras dengan tali tunggal demi mengejar rekor waktu tercepat batalyon.',
        risiko_perkiraan: 'Tinggi',
        deltas: { kemampuan_taktis: -5, loyalitas_pasukan: -7, dukungan_politik: 2 },
        blocksPromotion: true,
        outcomeText:
          'Dua anggota regu nyaris terseret arus. Komandan latihan menegur keras kecerobohan Anda dan menahan kenaikan tingkat.',
      },
      {
        kode: 'B',
        teks: 'Ambil rute punggungan bukit curam dengan sistem tali pengaman regu meski dua personel kelelahan berat.',
        risiko_perkiraan: 'Sedang',
        deltas: { kemampuan_taktis: 7, loyalitas_pasukan: 3, integritas: 2, dukungan_politik: -2 },
        addFlag: 'taktik_punggungan',
        outcomeText:
          'Regu tiba tepat waktu melalui punggungan bukit tanpa korban jiwa, meski kondisi fisik anggota terkuras tajam.',
      },
      {
        kode: 'C',
        teks: 'Prioritaskan keselamatan regu, kirim sandi keterlambatan resmi, dan susuri jalur aman meski poin nilai dipotong.',
        risiko_perkiraan: 'Rendah',
        deltas: { integritas: 5, loyalitas_pasukan: 5, kemampuan_taktis: -2, dukungan_politik: -1 },
        outcomeText:
          'Seluruh anggota regu kembali utuh dengan respek tinggi, namun nilai navigasi taktis regu Anda merosot di klasemen kompi.',
      },
      {
        kode: 'D',
        teks: 'Bagi regu jadi dua tim: tim penentu cepat mengejar pos finis, tim lambat mengawal perlengkapan berat.',
        risiko_perkiraan: 'Sedang',
        deltas: { kemampuan_taktis: 5, dukungan_politik: 3, loyalitas_pasukan: -3, integritas: 1 },
        outcomeText:
          'Tim penentu tiba sebelum batas waktu dan menyelamatkan skor kompi, tetapi anggota pengawal perlengkapan merasa dikorbankan.',
      },
    ],
  },
  {
    id: 'akmil_y0_c3',
    tahun_dinas: '2025',
    kasus_tahun: 3,
    usia: 21,
    targetRankIndex: 2,
    pangkat: 'Sermatutar',
    jabatan: (kec) => `Komandan Batalyon Taruna / Korps ${kec}`,
    lokasi_kerja: () => 'Lembah Tidar, Magelang, Jawa Tengah',
    pendidikan: 'Tugas Akhir Strategi & Pembekalan Perwira',
    scene: {
      preset: 'RUANG_ATASAN',
      judul: 'Sidang Penempatan Lulusan & Tawaran Nepotisme Alumni',
      lokasi: 'Ruang Dewan Akademi Militer, Magelang',
      mood: 'wibawa_komando',
      hotspots: [
        {
          id: 'hs_berkas',
          label: 'Periksa Daftar Penempatan',
          aksi_visual: 'toggle_class',
          target_svg_id: 'berkas_intel',
          efek_teks: 'Penempatan awal menentukan batalyon tempur atau pos staf kota besar.',
        },
      ],
    },
    buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nMenjelang penutupan tahun akademi dengan pangkat ${actualRank}, seorang perwira penghubung keluarga pejabat menawarkan jalur nepotisme agar Anda langsung ditempatkan di satuan elite kota besar tanpa melalui daerah penugasan lapangan yang berat.`,
    choices: [
      {
        kode: 'A',
        teks: 'Serahkan penempatan sepenuhnya kepada dinas sambil menyusun kajian taktis di pos daerah biasa.',
        risiko_perkiraan: 'Rendah',
        deltas: { integritas: 4, kemampuan_taktis: 4, dukungan_politik: -2 },
        outcomeText:
          'Kajian taktis Anda dinilai matang oleh penguji, meski Anda melewatkan koneksi awal di markas pusat.',
      },
      {
        kode: 'B',
        teks: 'Terima bantuan koneksi alumni pejabat agar langsung masuk jaringan strategis kota besar.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 8, integritas: -8, loyalitas_pasukan: -3 },
        isNepotisme: true,
        addFlag: 'relasi_nepotisme_awal',
        outcomeText:
          'Jaringan elite langsung mencatat nama Anda sebagai perwira binaan, sementara rekan seangkatan mencibir jalur pintas itu.',
      },
      {
        kode: 'C',
        teks: 'Tolak tegas lobi keluarga pejabat dan ajukan diri ke batalyon tempur garis depan.',
        risiko_perkiraan: 'Sedang',
        deltas: { integritas: 7, kemampuan_taktis: 6, loyalitas_pasukan: 4, dukungan_politik: -5 },
        addFlag: 'tolak_lobi_akmil',
        outcomeText:
          'Gubernur Akmil memuji keteguhan Anda, namun perwira penghubung keluarga pejabat tersinggung oleh penolakan blak-blakan Anda.',
      },
      {
        kode: 'D',
        teks: 'Jalin silaturahmi sopan dengan perwira penghubung untuk bertukar gagasan tanpa meminta penempatan khusus.',
        risiko_perkiraan: 'Sedang',
        deltas: { dukungan_politik: 4, kemampuan_taktis: 2, integritas: -2 },
        outcomeText:
          'Hubungan dengan jejaring alumni tetap hangat, meski sebagian rekan menebak-nebak apakah Anda bermain di dua kaki.',
      },
    ],
  },
];

const OFFICER_STAGES: StageTemplate[] = [
  // ============================================================================
  // TAHUN 2026 (USIA 22) — LETNAN DUA — KARAWANG, JAWA BARAT (3 KASUS)
  // ============================================================================
  {
    id: 'y1_c1_praspa',
    tahun_dinas: '2026',
    kasus_tahun: 1,
    usia: 22,
    targetRankIndex: 3,
    pangkat: 'Letnan Dua',
    jabatan: (kec) => `Danton 2 — Batalyon ${kec} Kostrad`,
    lokasi_kerja: () => 'Karawang, Jawa Barat (Markas Batalyon Kostrad)',
    pendidikan: 'Akademi Militer (Akmil)',
    scene: {
      preset: 'UPACARA_ISTANA',
      judul: 'Praspa Istana & Selisih Inventaris Gudang Peleton',
      lokasi: 'Istana Merdeka & Kesatrian Kostrad Karawang',
      mood: 'cerah_resmi',
      hotspots: [
        {
          id: 'hs_pangkat',
          label: 'Inspeksi Pangkat Letda',
          aksi_visual: 'toggle_class',
          target_svg_id: 'bintang_pangkat',
          efek_teks: 'Satu balok emas Letnan Dua tersemat setelah Sumpah Prajurit di Istana.',
        },
      ],
    },
    buildSituation: ({ nama, kecabangan, actualRank, lokasiKerja, lastOutcomeParagraph }) => {
      const opening = lastOutcomeParagraph
        ? `${lastOutcomeParagraph}\n\nUsai upacara Prasetya Perwira (Praspa) di Istana Merdeka, Anda resmi menyandang pangkat ${actualRank} dan langsung dimutasi ke ${lokasiKerja}.`
        : `Mentari pagi menyinari Istana Merdeka saat Anda, ${actualRank} ${nama} dari kecabangan ${kecabangan}, mengucap sumpah Prasetya Perwira lalu langsung melapor ke satuan baru di ${lokasiKerja}.`;
      return `${opening}\n\nSetibanya di kompi, dua teropong malam dan cadangan ransum peleton tercatat selisih di gudang. Bintara Logistik senior berbisik agar Anda meneken berita acara apa adanya agar kompi lolos pemeriksaan inspektorat.`;
    },
    choices: [
      {
        kode: 'A',
        teks: 'Ajak Bintara senior berdialog empat mata dan beri tenggat 48 jam memulihkan selisih tanpa kegaduhan.',
        risiko_perkiraan: 'Sedang',
        deltas: { loyalitas_pasukan: 6, dukungan_politik: 3, integritas: -2 },
        addFlag: 'bina_bintara_senior',
        outcomeText:
          'Bintara senior berhasil melacak teropong yang terselip, namun pembinaan senyap tanpa catatan resmi membuat Anda ikut menutup celah prosedur.',
      },
      {
        kode: 'B',
        teks: 'Tunda tanda tangan dan laporkan selisih secara tertulis ke Pasi Logistik untuk audit fisik menyeluruh.',
        risiko_perkiraan: 'Sedang',
        deltas: { integritas: 7, kemampuan_taktis: 4, loyalitas_pasukan: -2, dukungan_politik: -3 },
        addFlag: 'audit_peleton_bersih',
        outcomeText:
          'Seluruh perlengkapan kembali lengkap 100%, meski Bintara senior dan Danki menganggap Anda kaku sejak hari pertama.',
      },
      {
        kode: 'C',
        teks: 'Tutup selisih biaya alat dari tabungan pribadi (-Rp 6 juta) agar berita acara bersih tanpa mempermalukan anggota.',
        risiko_perkiraan: 'Rendah',
        deltas: { loyalitas_pasukan: 5, integritas: 2, dukungan_politik: 2, kemampuan_taktis: -2 },
        saldoDelta: -6_000_000,
        outcomeText:
          'Anda mengorbankan Rp 6 juta tabungan demi menutup kekurangan pos cepat, membuat prajurit berhutang budi namun masalah tata kelola gudang tidak terselesaikan.',
      },
      {
        kode: 'D',
        teks: 'Teken berita acara serah terima apa adanya agar kompi cepat lolos pemeriksaan inspektorat.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 5, integritas: -8, kemampuan_taktis: -3 },
        blocksPromotion: true,
        addFlag: 'kompromi_inventaris',
        outcomeText:
          'Pemeriksaan awal lolos mulus, tetapi kekosongan dua teropong malam segera menjadi catatan merah permanen di berkas peleton Anda.',
      },
    ],
  },
  {
    id: 'y1_c2_korupsi_ransum',
    tahun_dinas: '2026',
    kasus_tahun: 2,
    usia: 22,
    targetRankIndex: 3,
    pangkat: 'Letnan Dua',
    jabatan: (kec) => `Danton 2 — Batalyon ${kec} Kostrad`,
    lokasi_kerja: () => 'Karawang, Jawa Barat (Markas Batalyon Kostrad)',
    pendidikan: 'Akademi Militer (Akmil)',
    scene: {
      preset: 'RUANG_ATASAN',
      judul: 'Ladang Korupsi Dini: Mark-Up BBM & Uang Makan Peleton',
      lokasi: 'Kantor Koperasi & Staf Logistik Batalyon, Karawang',
      mood: 'wibawa_komando',
      hotspots: [
        {
          id: 'hs_berkas',
          label: 'Periksa Nota Pengadaan BBM',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'berkas_intel',
          efek_teks: 'Terlihat selisih tagihan 20% pada kupon BBM truk dan jatah lauk prajurit.',
        },
      ],
    },
    buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nPada pertengahan tahun dinas pertama sebagai ${actualRank}, Anda ditunjuk menjadi perwira pemeriksa nota BBM latihan dan uang makan peleton. Pengurus koperasi serta oknum perwira lama menawarkan pembagian "uang lelah" bulanan jika Anda menutup mata atas pemotongan 15% porsi bahan bakar latihan dan lauk prajurit—suatu ladang korupsi kecil yang dianggap "lumrah".`,
    choices: [
      {
        kode: 'A',
        teks: 'Terima setoran "uang lelah" (+Rp 35 jt) sebagai modal pergaulan dengan oknum perwira lama.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 6, integritas: -10, loyalitas_pasukan: -6 },
        saldoDelta: 35_000_000,
        isKorupsi: true,
        blocksPromotion: true,
        addFlag: 'korupsi_bbm_awal',
        outcomeText:
          'Tabungan bertambah Rp 35 juta dan oknum senior menganggap Anda satu gerbong, namun prajurit mulai berbisik melihat jatah makan menyusut.',
      },
      {
        kode: 'B',
        teks: 'Tolak tegas bagi hasil dan serahkan bukti mark-up ke Pasi Logistik batalyon meski memicu permusuhan.',
        risiko_perkiraan: 'Tinggi',
        deltas: { integritas: 7, loyalitas_pasukan: 6, dukungan_politik: -6 },
        addFlag: 'anti_korupsi_danton',
        outcomeText:
          'Jatah makan prajurit pulih 100%, tetapi kelompok perwira lama menandai Anda sebagai ancaman dan mulai memblokade rekomendasi Anda.',
      },
      {
        kode: 'C',
        teks: 'Tolak uang lelah, batalkan nota fiktif diam-diam, dan biarkan pengurus lama mengundurkan diri tanpa laporan tertulis.',
        risiko_perkiraan: 'Sedang',
        deltas: { integritas: 3, kemampuan_taktis: 4, loyalitas_pasukan: 3, dukungan_politik: -2 },
        outcomeText:
          'Kebocoran dihentikan tanpa kegaduhan besar, walau beberapa rekan menilai Anda ragu-ragu menindak oknum.',
      },
      {
        kode: 'D',
        teks: 'Minta pengurus koperasi mengembalikan porsi lauk prajurit penuh dan biarkan selisih BBM ditutup sebagai kas seremonial kompi.',
        risiko_perkiraan: 'Sedang',
        deltas: { loyalitas_pasukan: 4, dukungan_politik: 4, integritas: -5 },
        outcomeText:
          'Prajurit puas jatah makan utuh dan Danki senang kas acara kompi terisi, tetapi secara etik Anda membiarkan penyimpangan BBM tetap berjalan.',
      },
    ],
  },
  {
    id: 'y1_c3_nepotisme_lomba',
    tahun_dinas: '2026',
    kasus_tahun: 3,
    usia: 22,
    targetRankIndex: 3,
    pangkat: 'Letnan Dua',
    jabatan: (kec) => `Danton 2 — Batalyon ${kec} Kostrad`,
    lokasi_kerja: () => 'Karawang, Jawa Barat (Markas Batalyon Kostrad)',
    pendidikan: 'Kursus Dasar Kecabangan (Sussarcab)',
    scene: {
      preset: 'LAPANGAN_HUTAN',
      judul: 'Ajang Nepotisme: Seleksi Lomba Peleton Tangkas',
      lokasi: 'Lapangan Tembak & Halang Rintang Batalyon, Karawang',
      mood: 'cerah_resmi',
      hotspots: [
        {
          id: 'hs_patroli',
          label: 'Pantau Catatan Waktu Regu',
          aksi_visual: 'toggle_class',
          target_svg_id: 'patroli_lapangan',
          efek_teks: 'Putra pejabat daerah menempati peringkat 14, jauh di bawah Kopda terbaik satuan.',
        },
      ],
    },
    buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nMenjelang akhir tahun dinas pertama, batalyon menyeleksi tim unggulan untuk lomba Peleton Tangkas tingkat Kostrad. Komandan Kompi meminta Anda memasukkan seorang anggota baru yang merupakan keponakan pejabat berpengaruh demi "kelancaran fasilitas kompi", menggantikan prajurit terbaik yang paling berkeringat saat latihan.`,
    choices: [
      {
        kode: 'A',
        teks: 'Pertahankan prajurit terbaik di tim inti, lalu masukkan keponakan pejabat sebagai cadangan administrasi.',
        risiko_perkiraan: 'Sedang',
        deltas: { kemampuan_taktis: 5, dukungan_politik: 3, integritas: -2, loyalitas_pasukan: 1 },
        outcomeText:
          'Kesiapan tim inti terjaga dan amarah Danki mereda, walau prajurit cadangan lain merasa jatah resminya diambil.',
      },
      {
        kode: 'B',
        teks: 'Masukkan keponakan pejabat ke tim inti agar Danki memberi rekomendasi mutasi nyaman tahun depan.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 7, loyalitas_pasukan: -7, integritas: -7 },
        isNepotisme: true,
        blocksPromotion: true,
        outcomeText:
          'Danki memuji keluwesan Anda, tetapi moral prajurit peleton terpukul melihat prestasi dikalahkan koneksi keluarga.',
      },
      {
        kode: 'C',
        teks: 'Buka uji seleksi ulang terbuka yang disaksikan seluruh anggota kompi agar Danki tak bisa menekan secara sepihak.',
        risiko_perkiraan: 'Sedang',
        deltas: { integritas: 5, kemampuan_taktis: 5, loyalitas_pasukan: 4, dukungan_politik: -3 },
        outcomeText:
          'Data catatan waktu terbuka mempermalukan lobi nepotisme; tim menang juara tingkat divisi meski Danki menaruh dendam dingin.',
      },
      {
        kode: 'D',
        teks: 'Tetapkan tim murni berdasar skor jasmani dan tembak, hadapi langsung keberatan Danki secara berjenjang.',
        risiko_perkiraan: 'Tinggi',
        deltas: { integritas: 7, loyalitas_pasukan: 6, kemampuan_taktis: 4, dukungan_politik: -6 },
        addFlag: 'anti_nepotisme_ton',
        outcomeText:
          'Peleton Anda meraih juara dan bawahan sangat setia. Namun Danki merasa wibawanya dilangkahi dan menyiapkan mutasi pos terpencil.',
      },
    ],
  },

  // ============================================================================
  // TAHUN 2028 (USIA 24) — LETNAN DUA -> LETNAN SATU — MUTASI PERBATASAN (3 KASUS)
  // ============================================================================
  {
    id: 'y2_c1_pamtas',
    tahun_dinas: '2028',
    kasus_tahun: 1,
    usia: 24,
    targetRankIndex: 3,
    pangkat: 'Letnan Dua',
    jabatan: (kec) => `Danpos Satgas Pamtas — Sektor ${kec}`,
    lokasi_kerja: (flags) =>
      hasFlag(flags, 'anti_korupsi_danton') && hasFlag(flags, 'anti_nepotisme_ton')
        ? 'Atambua, NTT — Pos Kering Perbatasan (Mutasi Hukuman)'
        : 'Nunukan, Kalimantan Utara — Pos Lintas Batas Pamtas',
    pendidikan: 'Kursus Dasar Kecabangan (Sussarcab)',
    scene: {
      preset: 'LAPANGAN_HUTAN',
      judul: 'Mutasi Perbatasan & Konvoi Penyelundup Lintas Batas',
      lokasi: 'Jalur Tikus Pos Pengamanan Perbatasan (Pamtas)',
      mood: 'tegang_malam',
      hotspots: [
        {
          id: 'hs_radar',
          label: 'Pindai Sektor Perbatasan',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'peta_radar',
          efek_teks: 'Tiga truk logistik tanpa pelat melintas pukul 02.15 di jalur hutan.',
        },
      ],
    },
    buildSituation: ({ actualRank, lokasiKerja, flags, lastOutcomeParagraph }) => {
      const mutasiNote =
        hasFlag(flags, 'anti_korupsi_danton') && hasFlag(flags, 'anti_nepotisme_ton')
          ? `Tidak semua integritas berbuah manis: karena memusuhi jaringan lama di batalyon, surat mutasi menempatkan Anda di pos terpencil dan serba terbatas (${lokasiKerja}).`
          : `Rotasi penugasan memindahkan lokasi kerja Anda sebagai ${actualRank} menuju pos perbatasan di ${lokasiKerja}.`;
      return `${lastOutcomeParagraph}\n\n${mutasiNote}\n\nDini hari ini, tim patroli Anda mencegat konvoi barang selundupan lintas negara. Pemilik konvoi membawa surat pengantar oknum lokal berpengaruh dan menawarkan "dana pembinaan pos" Rp150 juta agar truk dilewatkan.`;
    },
    choices: [
      {
        kode: 'A',
        teks: 'Paksa konvoi putar balik sambil mencatat pelat dan jaringan untuk bahan intelijen, tanpa penyitaan fisik.',
        risiko_perkiraan: 'Sedang',
        deltas: { kemampuan_taktis: 4, dukungan_politik: 4, integritas: -2 },
        outcomeText:
          'Jalur diblokade tanpa bentrok berdarah, tetapi sebagian prajurit curiga mengapa pelaku dilepas begitu saja.',
      },
      {
        kode: 'B',
        teks: 'Sita seluruh muatan, tahan pelaku sesuai hukum militer-kepabeanan, dan laporkan berjenjang ke Dansatgas.',
        risiko_perkiraan: 'Tinggi',
        deltas: { integritas: 7, kemampuan_taktis: 5, loyalitas_pasukan: 4, dukungan_politik: -5 },
        addFlag: 'tegas_penyelundup',
        outcomeText:
          'Penyitaan besar itu mendapat apresiasi Pangdam, walau jaringan pelindung penyelundup di provinsi mulai mengincar posisi Anda.',
      },
      {
        kode: 'C',
        teks: 'Terima "dana pembinaan" Rp 150 juta untuk renovasi pos yang kumuh asalkan truk hanya lewat sekali ini.',
        risiko_perkiraan: 'Tinggi',
        deltas: { integritas: -11, loyalitas_pasukan: 2, dukungan_politik: 5 },
        saldoDelta: 150_000_000,
        isKorupsi: true,
        blocksPromotion: true,
        addFlag: 'terima_upeti_pamtas',
        outcomeText:
          'Saldo melompat Rp 150 juta dan pos cepat direnovasi, tetapi kabar suap perbatasan segera tercium tim pengawas dan membayangi promosi Anda.',
      },
      {
        kode: 'D',
        teks: 'Tahan muatan untuk diserahkan ke Bea Cukai tapi lepas pemilik surat pengantar demi meredam reaksi oknum lokal.',
        risiko_perkiraan: 'Sedang',
        deltas: { integritas: 2, kemampuan_taktis: 3, dukungan_politik: 2, loyalitas_pasukan: -2 },
        outcomeText:
          'Barang sitaan masuk berita acara resmi, namun lepasnya dalang konvoi membuat pengawasan hukum dinilai setengah hati.',
      },
    ],
  },
  {
    id: 'y2_c2_tambang_ilegal',
    tahun_dinas: '2028',
    kasus_tahun: 2,
    usia: 24,
    targetRankIndex: 3,
    pangkat: 'Letnan Dua',
    jabatan: (kec) => `Danpos Satgas Pamtas — Sektor ${kec}`,
    lokasi_kerja: (flags) =>
      hasFlag(flags, 'anti_korupsi_danton') && hasFlag(flags, 'anti_nepotisme_ton')
        ? 'Atambua, NTT — Pos Kering Perbatasan (Mutasi Hukuman)'
        : 'Nunukan, Kalimantan Utara — Pos Lintas Batas Pamtas',
    pendidikan: 'Kursus Dasar Kecabangan (Sussarcab)',
    scene: {
      preset: 'DAERAH_KONFLIK',
      judul: 'Ladang Korupsi Pedalaman: Beking Tambang Ilegal',
      lokasi: 'Hulu Sungai Pedalaman Perbatasan',
      mood: 'darurat_merah',
      hotspots: [
        {
          id: 'hs_taktis',
          label: 'Pantau Akses Alat Berat',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'titik_taktis',
          efek_teks: 'Puluhan preman bersenjata tajam berjaga di pintu masuk tambang ilegal.',
        },
      ],
    },
    buildSituation: ({ lokasiKerja, lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nMasih di penugasan ${lokasiKerja}, tim pengintai menemukan tambang ilegal beromzet miliaran di kawasan lindung. Pemilik modal ternyata memiliki "setoran koordinasi" rutin ke beberapa oknum aparat dan mengancam mengerahkan massa bayaran jika pos Anda berani menyegel alat berat mereka.`,
    choices: [
      {
        kode: 'A',
        teks: 'Tutup mata terhadap tambang demi "uang keamanan" bulanan (+Rp 280 jt) untuk kas pribadi dan pos.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 6, integritas: -11, loyalitas_pasukan: -6 },
        saldoDelta: 280_000_000,
        isKorupsi: true,
        blocksPromotion: true,
        addFlag: 'beking_tambang',
        outcomeText:
          'Uang haram Rp 280 juta masuk tabungan terselubung, namun sebagian prajurit muak karena harus menjaga kepentingan cukong tambang.',
      },
      {
        kode: 'B',
        teks: 'Gelar operasi gabungan senyap bersama Polisi Militer untuk menyegel alat berat dan membekuk pemodal.',
        risiko_perkiraan: 'Tinggi',
        deltas: { kemampuan_taktis: 7, integritas: 6, loyalitas_pasukan: 4, dukungan_politik: -5 },
        addFlag: 'tutup_tambang_ilegal',
        outcomeText:
          'Operasi berjalan telak menyita 6 ekskavator ilegal. Namun pejabat backing di ibu kota provinsi berang karena aliran setoran terputus.',
      },
      {
        kode: 'C',
        teks: 'Amankan batas desa warga dari limbah tanpa menyentuh area inti tambang sambil mengirim sandi intelijen ke komando atas.',
        risiko_perkiraan: 'Sedang',
        deltas: { kemampuan_taktis: 4, integritas: 2, dukungan_politik: 3, loyalitas_pasukan: -2 },
        outcomeText:
          'Warga terlindungi dan laporan Anda terekam resmi, namun sebagian prajurit heran karena alat berat ilegal masih beroperasi.',
      },
      {
        kode: 'D',
        teks: 'Kerahkan peleton mengepung pintu tambang siang bolong demi pamer ketegasan tanpa dukungan Polisi Militer.',
        risiko_perkiraan: 'Tinggi',
        deltas: { loyalitas_pasukan: 3, integritas: 3, kemampuan_taktis: -4, dukungan_politik: -4 },
        blocksPromotion: true,
        outcomeText:
          'Bentrok dorong-mendorong dengan preman bayaran memicu kericuhan lintas batas yurisdiksi; Dansatgas menegur operasi sepihak tanpa koordinasi hukum.',
      },
    ],
  },
  {
    id: 'y2_c3_fitnah_sejawat',
    tahun_dinas: '2028',
    kasus_tahun: 3,
    usia: 24,
    targetRankIndex: 4,
    pangkat: 'Letnan Satu',
    jabatan: (kec) => `Danpos Satgas Pamtas — Evaluasi Promosi (${kec})`,
    lokasi_kerja: (flags) =>
      hasFlag(flags, 'anti_korupsi_danton') && hasFlag(flags, 'anti_nepotisme_ton')
        ? 'Atambua, NTT — Pos Kering Perbatasan (Mutasi Hukuman)'
        : 'Nunukan, Kalimantan Utara — Pos Lintas Batas Pamtas',
    pendidikan: 'Kursus Dasar Kecabangan (Sussarcab)',
    scene: {
      preset: 'RUANG_ATASAN',
      judul: 'Jalur Tidak Mulus: Fitnah Rival Menantu Pejabat',
      lokasi: 'Pos Komando Satgas Pamtas',
      mood: 'tegang_malam',
      hotspots: [
        {
          id: 'hs_berkas',
          label: 'Cek Log Patroli Harian',
          aksi_visual: 'toggle_class',
          target_svg_id: 'berkas_intel',
          efek_teks: 'Rekan letting Anda memelintir keterlambatan laporan koordinat untuk merebut kursi Danki.',
        },
      ],
    },
    buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nMenjelang penutupan tahun tugas perbatasan dan sidang kenaikan pangkat ke Letnan Satu, badai datang dari dalam: rekan sejawat Anda yang baru menikah dengan putri perwira tinggi di markas besar melaporkan secara sepihak bahwa pos Anda lalai mengawasi sektor selatan—demi merebut jatah promosi lebih dulu.`,
    choices: [
      {
        kode: 'A',
        teks: 'Kumpulkan log GPS, rekaman radio, dan kesaksian Bintara untuk membongkar fitnah rival di sidang Satgas.',
        risiko_perkiraan: 'Sedang',
        deltas: { integritas: 6, kemampuan_taktis: 5, loyalitas_pasukan: 5, dukungan_politik: -3 },
        outcomeText:
          'Bukti digital membungkam fitnah di ruang sidang, tetapi mertua sang rival mulai menandai Anda sebagai lawan politik internal.',
      },
      {
        kode: 'B',
        teks: 'Minta mediasi senior letting agar rival mencabut laporannya diam-diam tanpa sidang terbuka.',
        risiko_perkiraan: 'Sedang',
        deltas: { dukungan_politik: 5, loyalitas_pasukan: -2, kemampuan_taktis: 3, integritas: -1 },
        outcomeText:
          'Konflik internal diredam jalur senioritas, namun Bintara bawahan kecewa karena fitnah terhadap pos tidak dibersihkan secara terbuka.',
      },
      {
        kode: 'C',
        teks: 'Balas menyebar rumor kedekatan rival tersebut dan abaikan verifikasi data lapangan.',
        risiko_perkiraan: 'Tinggi',
        deltas: { kemampuan_taktis: -5, loyalitas_pasukan: -5, integritas: -6, dukungan_politik: -3 },
        blocksPromotion: true,
        outcomeText:
          'Dansatgas menilai kedua belah pihak tidak dewasa. Nama Anda dicoret sementara dari daftar prioritas Letnan Satu.',
      },
      {
        kode: 'D',
        teks: 'Akui saja keterlambatan teknis kecil untuk meredam gejolak sambil menuntut evaluasi menyeluruh semua pos termasuk pos rival.',
        risiko_perkiraan: 'Sedang',
        deltas: { kemampuan_taktis: 4, integritas: 2, dukungan_politik: 2, loyalitas_pasukan: 2 },
        outcomeText:
          'Sidang membuka audit silang semua pos; meski berkas Anda sempat tertunda pemeriksaan, integritas laporan keseluruhan teruji seimbang.',
      },
    ],
  },

  // ============================================================================
  // TAHUN 2030 (USIA 26) — LETNAN SATU -> JALUR PERCEPATAN KAPTEN — ACEH (3 KASUS)
  // ============================================================================
  {
    id: 'y3_c1_bencana_aceh',
    tahun_dinas: '2030',
    kasus_tahun: 1,
    usia: 26,
    targetRankIndex: 4,
    pangkat: 'Letnan Satu',
    jabatan: (kec) => `Danki Operasi & Binter — Satgas ${kec}`,
    lokasi_kerja: () => 'Pidie, Aceh — Wilayah Operasi Teritorial & Bencana',
    pendidikan: 'Sussarcab Lanjutan & Pembinaan Teritorial',
    scene: {
      preset: 'BENCANA_ALAM',
      judul: 'Mutasi ke Aceh: Banjir Bandang & Konflik Prioritas',
      lokasi: 'Lembah Terisolasi Pidie, Aceh',
      mood: 'hujan_badai',
      hotspots: [
        {
          id: 'hs_posko',
          label: 'Inspeksi Posko Pengungsian',
          aksi_visual: 'toggle_class',
          target_svg_id: 'posko_evakuasi',
          efek_teks: 'Lebih dari 400 warga bertahan di atap balai desa saat tanggul kedua retak.',
        },
      ],
    },
    buildSituation: ({ actualRank, lokasiKerja, promosiTerhambat, lastOutcomeParagraph }) => {
      const header = promosiTerhambat
        ? `Usia dinas menginjak 26 tahun, namun hambatan sebelumnya menahan pangkat Anda di ${actualRank}. Anda dimutasi ke lokasi tugas baru di ${lokasiKerja}.`
        : `Rotasi tugas memindahkan Anda sebagai ${actualRank} ke wilayah penugasan baru di ${lokasiKerja}.`;
      return `${lastOutcomeParagraph}\n\n${header}\n\nBanjir bandang memutus jembatan kabupaten. Puluhan lansia dan anak-anak terjebak di atap balai desa, sementara pejabat daerah mendesak pasukan Anda mengamankan kompleks gedung pemerintahan dan aset bisnis kota terlebih dahulu.`;
    },
    choices: [
      {
        kode: 'A',
        teks: 'Patuhi desakan kepala daerah mengamankan aset pemerintahan dan bisnis kota terlebih dahulu.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 7, loyalitas_pasukan: -7, integritas: -6 },
        blocksPromotion: true,
        outcomeText:
          'Pejabat daerah berterima kasih, tetapi keterlambatan evakuasi warga desa memicu kecaman luas dan teguran inspektorat.',
      },
      {
        kode: 'B',
        teks: 'Kerahkan seluruh perahu karet evakuasi desa terisolasi dan abaikan dulu desakan pengamanan gedung kota.',
        risiko_perkiraan: 'Sedang',
        deltas: { loyalitas_pasukan: 7, integritas: 6, kemampuan_taktis: 3, dukungan_politik: -3 },
        addFlag: 'pahlawan_evakuasi',
        outcomeText:
          'Ratusan warga diselamatkan sebelum tanggul kedua jebol. Rakyat dan prajurit memuja keberanian Anda, meski pejabat daerah gusar asetnya terendam.',
      },
      {
        kode: 'C',
        teks: 'Bagi kompi menjadi dua regu: regu serbu evakuasi desa dan regu pengaman logistik kota secara simultan.',
        risiko_perkiraan: 'Tinggi',
        deltas: { kemampuan_taktis: 7, dukungan_politik: 4, loyalitas_pasukan: -2, integritas: 1 },
        outcomeText:
          'Koordinasi dua regu berhasil mencegah penjarahan sekaligus mengevakuasi warga, walau kelelahan ekstrem memicu cedera ringan dua prajurit.',
      },
      {
        kode: 'D',
        teks: 'Tarik bantuan relawan sipil lokal untuk mengurus posko kota sementara pasukan berkonsentrasi penuh di tanggul desa.',
        risiko_perkiraan: 'Sedang',
        deltas: { integritas: 4, loyalitas_pasukan: 4, kemampuan_taktis: 4, dukungan_politik: -1 },
        outcomeText:
          'Sinergi relawan meredam ketegangan pemda sambil menyelamatkan pengungsi desa dengan kekuatan penuh.',
      },
    ],
  },
  {
    id: 'y3_c2_korupsi_bansos',
    tahun_dinas: '2030',
    kasus_tahun: 2,
    usia: 26,
    targetRankIndex: 4,
    pangkat: 'Letnan Satu',
    jabatan: (kec) => `Danki Operasi & Binter — Satgas ${kec}`,
    lokasi_kerja: () => 'Pidie, Aceh — Wilayah Operasi Teritorial & Bencana',
    pendidikan: 'Sussarcab Lanjutan & Pembinaan Teritorial',
    scene: {
      preset: 'RUANG_ATASAN',
      judul: 'Ladang Korupsi Bencana: Nota Fiktif Sembako Pengungsi',
      lokasi: 'Gudang Logistik Tanggap Darurat, Pidie',
      mood: 'wibawa_komando',
      hotspots: [
        {
          id: 'hs_berkas',
          label: 'Audit Manifes Bantuan',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'berkas_intel',
          efek_teks: 'Rekanan hanya mengirim 70% beras dari nilai kontrak yang ditagihkan penuh.',
        },
      ],
    },
    buildSituation: ({ lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nDi tengah operasi kemanusiaan, vendor logistik bencana meminta Anda menandatangani berita acara penerimaan 100% padahal barang yang turun baru 70%. Selisih 30% bernilai ratusan juta rupiah ditawarkan sebagai "dana pembinaan komandan" yang sulit dilacak saat situasi darurat.`,
    choices: [
      {
        kode: 'A',
        teks: 'Catat penerimaan sesuai jumlah riil 70% dan biarkan bagian keuangan daerah memproses denda vendor.',
        risiko_perkiraan: 'Sedang',
        deltas: { integritas: 4, kemampuan_taktis: 4, dukungan_politik: -2 },
        outcomeText:
          'Administrasi tercatat jujur dan aman secara hukum, walau pasokan di posko pengungsi sempat tersendat dua hari menunggu adendum.',
      },
      {
        kode: 'B',
        teks: 'Tolak nota fiktif, sita dokumen penagihan, dan paksa vendor melengkapi sisa 30% dalam 24 jam di bawah ancaman laporan pidana.',
        risiko_perkiraan: 'Tinggi',
        deltas: { integritas: 7, loyalitas_pasukan: 5, dukungan_politik: -5 },
        outcomeText:
          'Vendor terpaksa mengirim sisa sembako malam itu juga. Pengungsi menerima hak penuh, namun makelar proyek di ibu kota provinsi memusuhi Anda.',
      },
      {
        kode: 'C',
        teks: 'Negosiasi ulang di lokasi: tolak komisi pribadi, minta vendor mengonversi selisih 30% menjadi obat dan tenda darurat hari ini juga.',
        risiko_perkiraan: 'Sedang',
        deltas: { kemampuan_taktis: 5, loyalitas_pasukan: 4, dukungan_politik: 3, integritas: -2 },
        outcomeText:
          'Pengungsi cepat tertolong tenda dan obat, walau catatan perubahan kontrak tanpa tender resmi menjadi sorotan administratif.',
      },
      {
        kode: 'D',
        teks: 'Tanda tangani nota penuh 100% dan terima komisi (+Rp 320 jt) untuk mempercepat jaringan dukungan elite.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 7, integritas: -12, loyalitas_pasukan: -6 },
        saldoDelta: 320_000_000,
        isKorupsi: true,
        blocksPromotion: true,
        addFlag: 'korupsi_bansos_aceh',
        outcomeText:
          'Komisi Rp 320 juta cair cepat ke tabungan pribadi, namun keluhan pengungsi soal jatah kurang tercium tim pengawas pusat.',
      },
    ],
  },
  {
    id: 'y3_c3_percepatan_kapten',
    tahun_dinas: '2030',
    kasus_tahun: 3,
    usia: 26,
    targetRankIndex: 5,
    pangkat: 'Kapten',
    jabatan: (kec) => `Perwira Staf / Calon Pasiops ${kec}`,
    lokasi_kerja: () => 'Pidie, Aceh — Wilayah Operasi Teritorial & Bencana',
    pendidikan: 'Seleksi Penugasan & Pendidikan Lanjutan Perwira (Diklapa II)',
    scene: {
      preset: 'RUANG_ATASAN',
      judul: 'Persimpangan Karier Perwira Pertama: Pilih Arah Pengabdian Kapten',
      lokasi: 'Markas Komando Korem, Aceh',
      mood: 'cerah_resmi',
      hotspots: [
        {
          id: 'hs_peta',
          label: 'Tinjau Peta Cabang Penugasan',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'peta_situasi',
          efek_teks:
            'Terbuka jalur Prestasi Militer (Satuan Elit), Ajudan Bupati, Ajudan Gubernur, atau Jalur Reguler Tempur.',
        },
      ],
    },
    buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nMenutup tahun tugas di Aceh dengan pangkat ${actualRank}, Dewan Personel membuka persimpangan karier besar menuju jenjang **Kapten**. Pilihan penugasan Anda hari ini akan menentukan peta kasus, jaringan atasan, serta peluang percepatan usia promosi pada babak-babak berikutnya:\n• **Jalur Prestasi Militer (Satuan Tempur Elit)** — menguji taktik tempur tingkat tinggi dengan peluang percepatan karier (-1 tahun).\n• **Ajudan Bupati** — terjun ke dinamika Pendopo Kabupaten, proyek APBD, dan jaringan kepala daerah.\n• **Ajudan Gubernur** — mengawal kebijakan strategis provinsi dengan percepatan karier wilayah (-1 tahun).\n• **Jalur Reguler Tempur/Teritorial** — meniti komando batalyon secara bertahap bersama prajurit.`,
    choices: [
      {
        kode: 'A',
        teks: 'Masuk Jalur Prestasi Militer (Satuan Tempur Elit Kostrad) lewat uji kompetensi tempur ganda.',
        risiko_perkiraan: 'Sedang',
        deltas: { kemampuan_taktis: 7, integritas: 4, loyalitas_pasukan: 4, dukungan_politik: -2 },
        acceleratesPromotion: true,
        percepatanTahun: 1,
        jalurLabel: 'Jalur Prestasi Militer (Satuan Elit)',
        addFlag: 'branch_militer_prestasi',
        outcomeText:
          'Nilai uji kompetensi tempur Anda menembus peringkat teratas! Anda resmi masuk Jalur Prestasi Militer di Satuan Elit sekaligus memicu percepatan pangkat ke Kapten.',
      },
      {
        kode: 'B',
        teks: 'Ambil penugasan sebagai Ajudan Bupati di Pendopo Kabupaten Strategis.',
        risiko_perkiraan: 'Sedang',
        deltas: { dukungan_politik: 6, kemampuan_taktis: 2, loyalitas_pasukan: -2, integritas: 1 },
        jalurLabel: 'Jalur Ajudan Bupati (Pendopo Daerah)',
        addFlag: 'branch_ajudan_bupati',
        outcomeText:
          'Anda dilantik menjadi Kapten dan ditugaskan mendampingi Bupati di Pendopo—membuka babak dinamika birokrasi sekaligus menjauh sejenak dari pasukan lapangan.',
      },
      {
        kode: 'C',
        teks: 'Ambil jalur percepatan sebagai Ajudan Gubernur di Gedung Negara Provinsi.',
        risiko_perkiraan: 'Sedang',
        deltas: { dukungan_politik: 7, kemampuan_taktis: 3, loyalitas_pasukan: -3 },
        acceleratesPromotion: true,
        percepatanTahun: 1,
        jalurLabel: 'Jalur Ajudan Gubernur (Percepatan Provinsi)',
        addFlag: 'branch_ajudan_gubernur',
        outcomeText:
          'SK Ajudan Gubernur turun cepat! Anda promosi ke Kapten lebih awal dengan akses langsung ke jaringan pemerintahan provinsi, walau rekan tempur mulai mencibir.',
      },
      {
        kode: 'D',
        teks: 'Tempuh Jalur Reguler di batalyon tempur/teritorial meski kenaikan jenjang berjalan bertahap.',
        risiko_perkiraan: 'Rendah',
        deltas: { loyalitas_pasukan: 6, integritas: 5, kemampuan_taktis: 3, dukungan_politik: -2 },
        jalurLabel: 'Jalur Reguler Komando Lapangan',
        addFlag: 'branch_reguler',
        outcomeText:
          'Anda melangkah mantap bersama prajurit di jalur reguler tanpa utang budi politik, membangun fondasi pasukan yang kokoh.',
      },
    ],
  },

  // ============================================================================
  // TAHUN 2031 (USIA 27) — DILEMA BATIN: PERNIKAHAN, ORANG TUA SAKIT & RUMAH (3 KASUS)
  // ============================================================================
  {
    id: 'y3b_c1_nikah_keluarga',
    tahun_dinas: '2031',
    kasus_tahun: 1,
    usia: 27,
    targetRankIndex: 5,
    pangkat: 'Kapten',
    jabatan: (kec) => `Perwira Staf / Danki ${kec}`,
    lokasi_kerja: (flags) =>
      hasFlag(flags, 'fast_track_kapten') || hasFlag(flags, 'nepotisme_kapten')
        ? 'Jakarta — Asrama Perwira & Markas Staf Khusus'
        : 'Bandung, Jawa Barat — Satuan Pendidikan & Kompi',
    pendidikan: 'Pendidikan Lanjutan Perwira (Diklapa II)',
    scene: {
      preset: 'RUANG_ATASAN',
      judul: 'Ujian Batin: Biaya Pernikahan & Tawaran Proyek Koperasi',
      lokasi: 'Rumah Orang Tua & Aula Koperasi Batalyon',
      mood: 'cerah_resmi',
      hotspots: [
        {
          id: 'hs_berkas',
          label: 'Cek Rincian Biaya Pernikahan',
          aksi_visual: 'toggle_class',
          target_svg_id: 'berkas_intel',
          efek_teks: 'Kebutuhan mahar, adat, dan resepsi keluarga mencapai Rp 45 juta.',
        },
      ],
    },
    buildSituation: ({ actualRank, saldoTabungan, gajiBulanan, lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nDi balik seragam ${actualRank}, ujian rumah tangga mengetuk pintu. Dengan gaji bulanan ${formatRupiah(gajiBulanan)} dan saldo tabungan ${formatRupiah(saldoTabungan)}, Anda mempersiapkan pernikahan yang diminta keluarga besar tetap layak secara adat (minimal Rp 45 juta).\n\nTepat saat anggaran terasa sesak, seorang rekanan koperasi seragam menyodorkan kontrak fiktif senilai Rp 120 juta yang cukup Anda paraf agar biaya resepsi beres tanpa menguras tabungan.`,
    choices: [
      {
        kode: 'A',
        teks: 'Ajukan kredit resmi koperasi prajurit dengan potongan gaji transparan dan pangkas biaya seremonial (-Rp 25 jt).',
        risiko_perkiraan: 'Rendah',
        deltas: { integritas: 4, kemampuan_taktis: 2, dukungan_politik: -1 },
        saldoDelta: -25_000_000,
        outcomeText:
          'Cicilan koperasi resmi menjaga arus kas tetap terkendali tanpa melanggar aturan dinas, walau keluarga besar agak kecewa pesta dibuat ringkas.',
      },
      {
        kode: 'B',
        teks: 'Paraf proyek pengadaan seragam fiktif (+Rp 120 jt) agar pesta pernikahan tampil megah tanpa utang.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 5, integritas: -10, loyalitas_pasukan: -5 },
        saldoDelta: 120_000_000,
        isKorupsi: true,
        blocksPromotion: true,
        addFlag: 'korupsi_nikah',
        outcomeText:
          'Pesta berlangsung mewah dan tabungan bertambah Rp 120 juta, tetapi jejak tanda tangan fiktif tersimpan di arsip koperasi.',
      },
      {
        kode: 'C',
        teks: 'Tolak kontrak fiktif; gelar akad sederhana di aula satuan dengan menguras tabungan pribadi (-Rp 45 jt).',
        risiko_perkiraan: 'Rendah',
        deltas: { integritas: 7, loyalitas_pasukan: 4, dukungan_politik: -2 },
        saldoDelta: -45_000_000,
        addFlag: 'nikah_sederhana_bersih',
        outcomeText:
          'Tabungan pribadi Anda menipis Rp 45 juta, namun pernikahan berlangsung hangat dan terhormat tanpa sepeser pun uang kotor.',
      },
      {
        kode: 'D',
        teks: 'Minta bantuan patungan rekanan bisnis keluarga pasangan (non-TNI) agar resepsi adat tetap berjalan (-Rp 15 jt).',
        risiko_perkiraan: 'Sedang',
        deltas: { dukungan_politik: 4, integritas: -3, loyalitas_pasukan: 2 },
        saldoDelta: -15_000_000,
        outcomeText:
          'Resepsi adat terlaksana tanpa menyentuh proyek satuan, meski utang budi kepada kerabat pengusaha kelak menuntut balas.',
      },
    ],
  },
  {
    id: 'y3b_c2_keluarga_sakit',
    tahun_dinas: '2031',
    kasus_tahun: 2,
    usia: 27,
    targetRankIndex: 5,
    pangkat: 'Kapten',
    jabatan: (kec) => `Perwira Staf / Danki ${kec}`,
    lokasi_kerja: (flags) =>
      hasFlag(flags, 'fast_track_kapten') || hasFlag(flags, 'nepotisme_kapten')
        ? 'Jakarta — Asrama Perwira & Markas Staf Khusus'
        : 'Bandung, Jawa Barat — Satuan Pendidikan & Kompi',
    pendidikan: 'Pendidikan Lanjutan Perwira (Diklapa II)',
    scene: {
      preset: 'RUANG_ATASAN',
      judul: 'Dilema Terberat: Orang Tua Sakit Kritis & Biaya Operasi Rp 85 Juta',
      lokasi: 'Ruang Tunggu ICU Rumah Sakit Pusat',
      mood: 'tegang_malam',
      hotspots: [
        {
          id: 'hs_berkas',
          label: 'Periksa Tagihan Alat Medis',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'berkas_intel',
          efek_teks: 'Tindakan operasi darurat membutuhkan alat medis di luar plafon asuransi sebesar Rp 85 juta.',
        },
      ],
    },
    buildSituation: ({ saldoTabungan, lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nCobaan berat datang mendadak: orang tua Anda harus segera menjalani operasi bedah spesialis dengan selisih biaya alat medis impor Rp 85 juta yang tidak ditanggung asuransi—sementara saldo tabungan Anda saat ini ${formatRupiah(saldoTabungan)}.\n\nMalam itu juga, seorang broker suku cadang truk batalyon menghubungi Anda, menawarkan "dana darurat" Rp 150 juta asalkan Anda meloloskan suku cadang rekondisi dalam nota pengadaan minggu depan.`,
    choices: [
      {
        kode: 'A',
        teks: 'Terima uang "darurat" Rp 150 juta dari broker suku cadang demi melunasi RS VIP dan kebutuhan pasca-rawat.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 4, integritas: -12, loyalitas_pasukan: -6 },
        saldoDelta: 150_000_000,
        isKorupsi: true,
        blocksPromotion: true,
        addFlag: 'korupsi_medis_keluarga',
        outcomeText:
          'Biaya rumah sakit lunas seketika (+Rp 150 jt), namun dua truk pengangkut prajurit mogok di medan latihan bulan berikutnya akibat suku cadang palsu.',
      },
      {
        kode: 'B',
        teks: 'Ajukan skema bantuan sosial kesatuan dan patungan keluarga besar, tutup sisanya dari tabungan (-Rp 55 jt).',
        risiko_perkiraan: 'Rendah',
        deltas: { integritas: 5, loyalitas_pasukan: 4, dukungan_politik: -2 },
        saldoDelta: -55_000_000,
        outcomeText:
          'Solidaritas keluarga dan kesatuan meringankan beban Rp 55 juta tanpa menyentuh uang proyek, walau sebagian atasan menganggap Anda kurang mandiri finansial.',
      },
      {
        kode: 'C',
        teks: 'Jual aset keluarga atau ambil pinjaman bank berbunga tinggi (-Rp 85 jt) sambil tetap melaporkan broker ke staf pengawas.',
        risiko_perkiraan: 'Sedang',
        deltas: { integritas: 8, loyalitas_pasukan: 5, dukungan_politik: -4 },
        saldoDelta: -85_000_000,
        addFlag: 'pengorbanan_keluarga_bersih',
        outcomeText:
          'Operasi berjalan lancar dengan uang halal meski tabungan terkuras Rp 85 juta dan jejaring broker suku cadang mulai memusuhi Anda.',
      },
      {
        kode: 'D',
        teks: 'Minta bantuan pengurusan rujukan fasilitas kesehatan komando tingkat pusat lewat kenalan senior (-Rp 35 jt).',
        risiko_perkiraan: 'Sedang',
        deltas: { dukungan_politik: 4, integritas: -2, loyalitas_pasukan: 3 },
        saldoDelta: -35_000_000,
        outcomeText:
          'Akses rujukan khusus memangkas biaya pribadi jadi Rp 35 juta, meski Anda mencatat utang budi kepada senior berpengaruh.',
      },
    ],
  },
  {
    id: 'y3b_c3_rumah_proyek',
    tahun_dinas: '2031',
    kasus_tahun: 3,
    usia: 27,
    targetRankIndex: 5,
    pangkat: 'Kapten',
    jabatan: (kec) => `Perwira Staf / Calon Pasiops ${kec}`,
    lokasi_kerja: (flags) =>
      hasFlag(flags, 'fast_track_kapten') || hasFlag(flags, 'nepotisme_kapten')
        ? 'Jakarta — Asrama Perwira & Markas Staf Khusus'
        : 'Bandung, Jawa Barat — Satuan Pendidikan & Kompi',
    pendidikan: 'Pendidikan Lanjutan Perwira (Diklapa II)',
    scene: {
      preset: 'RUANG_ATASAN',
      judul: 'Kebutuhan Rumah Keluarga vs Tawaran Fee Proyek Rekanan',
      lokasi: 'Kompleks Rumah Dinas & Kantor Kontraktor Sipil',
      mood: 'wibawa_komando',
      hotspots: [
        {
          id: 'hs_peta',
          label: 'Periksa Kontrak Rumah & Usaha',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'peta_situasi',
          efek_teks: 'Tersedia opsi hidup hemat di asrama, usaha UMKM pasangan, atau fee kontraktor Rp 220 juta.',
        },
      ],
    },
    buildSituation: ({ saldoTabungan, lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nSetelah badai biaya pernikahan dan rumah sakit, Anda masih dihadapkan pada kebutuhan tempat tinggal layak untuk keluarga kecil Anda (saldo saat ini ${formatRupiah(saldoTabungan)}). Seorang kontraktor pembangunan gudang satuan menawarkan "fee pengawasan proyek" Rp 220 juta yang cukup untuk uang muka rumah kota.`,
    choices: [
      {
        kode: 'A',
        teks: 'Dukung pasangan membuka usaha katering/UMKM resmi di luar dinas (+Rp 28 jt bersih) dengan modal pribadi terpisah.',
        risiko_perkiraan: 'Sedang',
        deltas: { integritas: 4, dukungan_politik: 2, kemampuan_taktis: -1 },
        saldoDelta: 28_000_000,
        addFlag: 'usaha_halal_keluarga',
        outcomeText:
          'Usaha rumahan pasangan berjalan legal dan jujur (+Rp 28 juta), meski menyita waktu istirahat Anda di luar jam dinas.',
      },
      {
        kode: 'B',
        teks: 'Pilih antre rumah dinas sederhana (-Rp 15 jt perbaikan), hidup bersahaja dan tolak mentah komisi kontraktor.',
        risiko_perkiraan: 'Rendah',
        deltas: { integritas: 6, loyalitas_pasukan: 5, dukungan_politik: -3 },
        saldoDelta: -15_000_000,
        outcomeText:
          'Kesederhanaan di rumah dinas tipe kecil membuat bawahan kian segan, walau kontraktor kecewa berat.',
      },
      {
        kode: 'C',
        teks: 'Terima fee pengawasan proyek Rp 220 juta dari kontraktor demi membeli rumah pribadi di kawasan elite.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 5, integritas: -11, loyalitas_pasukan: -5 },
        saldoDelta: 220_000_000,
        isKorupsi: true,
        blocksPromotion: true,
        addFlag: 'korupsi_rumah_perwira',
        outcomeText:
          'Rumah elite langsung terbeli (+Rp 220 juta), tetapi gaya hidup mencolok Anda mulai dipertanyakan atasan dan sesama letting.',
      },
      {
        kode: 'D',
        teks: 'Ambil KPR subsidi prajurit jangka panjang (-Rp 30 jt uang muka) dengan cicilan ketat bulanan.',
        risiko_perkiraan: 'Rendah',
        deltas: { integritas: 5, kemampuan_taktis: 2, loyalitas_pasukan: 3, dukungan_politik: -1 },
        saldoDelta: -30_000_000,
        outcomeText:
          'Uang muka KPR resmi memangkas Rp 30 juta tabungan, tetapi keluarga mendapat kepastian hunian bersih jangka panjang.',
      },
    ],
  },

  // ============================================================================
  // TAHUN 2033 (USIA 29) — KAPTEN -> MAYOR — SEMARANG / JAKARTA (3 KASUS)
  // ============================================================================
  {
    id: 'y4_c1_anggaran_latihan',
    tahun_dinas: '2033',
    kasus_tahun: 1,
    usia: 29,
    targetRankIndex: 5,
    pangkat: 'Kapten',
    jabatan: (kec) => `Pasiops Batalyon ${kec}`,
    lokasi_kerja: (flags) =>
      hasFlag(flags, 'fast_track_kapten') || hasFlag(flags, 'nepotisme_kapten')
        ? 'Jakarta — Markas Staf Khusus & Satuan Pemukul'
        : 'Semarang, Jawa Tengah — Markas Batalyon Kodam IV',
    pendidikan: 'Pendidikan Lanjutan Perwira (Diklapa II)',
    scene: {
      preset: 'RUANG_ATASAN',
      judul: 'Mutasi Staf Operasi: Pemangkasan Amunisi Latihan',
      lokasi: 'Ruang Rapat Staf Operasi Batalyon',
      mood: 'wibawa_komando',
      hotspots: [
        {
          id: 'hs_berkas',
          label: 'Teliti Draf Anggaran Latihan',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'berkas_intel',
          efek_teks: 'Pemotongan 18% anggaran amunisi dialihkan untuk acara kunjungan pejabat.',
        },
      ],
    },
    buildSituation: ({ actualRank, lokasiKerja, lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nMutasi menempatkan Anda sebagai ${actualRank} Pasiops di ${lokasiKerja}. Dalam rapat tertutup staf, Komandan Batalyon meminta Anda menyetujui pemotongan 18% anggaran amunisi latihan tempur untuk membiayai acara seremonial kunjungan pejabat pusat.`,
    choices: [
      {
        kode: 'A',
        teks: 'Susun efisiensi logistik non-tempur agar jatah amunisi utuh meski kualitas akomodasi kunjungan pejabat terpangkas.',
        risiko_perkiraan: 'Sedang',
        deltas: { kemampuan_taktis: 5, integritas: 3, dukungan_politik: -1 },
        outcomeText:
          'Latihan tembak tetap maksimal, walau staf seremonial mengeluhkan penyambutan tamu pusat yang terlalu sederhana.',
      },
      {
        kode: 'B',
        teks: 'Tolak tegas pengalihan dana latihan dan ajukan pos acara terpisah secara sah meski Danyon tersinggung.',
        risiko_perkiraan: 'Tinggi',
        deltas: { integritas: 7, loyalitas_pasukan: 6, dukungan_politik: -5 },
        addFlag: 'jaga_dana_latihan',
        outcomeText:
          'Para komandan kompi menghormati keteguhan Anda menjaga hak latihan prajurit, namun Danyon mulai dingin dalam penilaian.',
      },
      {
        kode: 'C',
        teks: 'Tanda tangani revisi sesuai arahan komandan agar rekomendasi Seskoad keluar mulus.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 7, integritas: -9, loyalitas_pasukan: -6 },
        blocksPromotion: true,
        addFlag: 'potong_dana_latihan',
        outcomeText:
          'Latihan menembak prajurit terpangkas drastis. Kesiapan tempur kompi menurun dan tercatat dalam evaluasi kesiapan satuan.',
      },
      {
        kode: 'D',
        teks: 'Potong hanya 5% amunisi cadangan yang jarang dipakai untuk membiayai jamuan minimal pejabat pusat.',
        risiko_perkiraan: 'Sedang',
        deltas: { dukungan_politik: 4, kemampuan_taktis: 2, integritas: -3 },
        outcomeText:
          'Komandan menerima kompromi parsial tersebut, namun Anda tetap menyentuh pos anggaran tempur di luar peruntukan.',
      },
    ],
  },
  {
    id: 'y4_c2_nepotisme_seskoad',
    tahun_dinas: '2033',
    kasus_tahun: 2,
    usia: 29,
    targetRankIndex: 5,
    pangkat: 'Kapten',
    jabatan: (kec) => `Pasiops Batalyon ${kec}`,
    lokasi_kerja: (flags) =>
      hasFlag(flags, 'fast_track_kapten') || hasFlag(flags, 'nepotisme_kapten')
        ? 'Jakarta — Markas Staf Khusus & Satuan Pemukul'
        : 'Semarang, Jawa Tengah — Markas Batalyon Kodam IV',
    pendidikan: 'Seleksi Sekolah Staf dan Komando AD (Seskoad)',
    scene: {
      preset: 'RUANG_ATASAN',
      judul: 'Ajang Nepotisme Kuota Sekolah Komando (Seskoad)',
      lokasi: 'Panitia Seleksi Pendidikan Tingkat Kodam',
      mood: 'tegang_malam',
      hotspots: [
        {
          id: 'hs_berkas',
          label: 'Periksa Peringkat Seleksi',
          aksi_visual: 'toggle_class',
          target_svg_id: 'berkas_intel',
          efek_teks: 'Satu kuota terakhir diperebutkan Anda dan menantu jenderal senior.',
        },
      ],
    },
    buildSituation: ({ lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nUjian seleksi masuk Seskoad—tiket mutlak menuju pangkat Perwira Menengah (Mayor)—mengalami dinamika tidak sehat. Nilai ujian Anda berada di tiga besar, tetapi seorang pesaing yang merupakan menantu pejabat tinggi mendapat dorongan lobi. Seorang penghubung menawarkan Anda "paket dukungan gerbong" asal bersedia menandatangani surat pengakuan prestasi fiktif untuk proyek koperasi.`,
    choices: [
      {
        kode: 'A',
        teks: 'Galang rekomendasi resmi dari perwira senior profesional atas rekam jejak operasi Anda, meski harus bersaing ketat di nilai akhir.',
        risiko_perkiraan: 'Sedang',
        deltas: { dukungan_politik: 4, kemampuan_taktis: 4, integritas: 2, loyalitas_pasukan: -1 },
        outcomeText:
          'Dukungan koalisi perwira profesional mengimbangi lobi nepotisme tanpa Anda mengorbankan integritas.',
      },
      {
        kode: 'B',
        teks: 'Ikut menandatangani surat proyek fiktif (+Rp 180 jt) agar masuk "gerbong emas" tanpa hambatan.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 8, integritas: -11, loyalitas_pasukan: -5 },
        saldoDelta: 180_000_000,
        isKorupsi: true,
        isNepotisme: true,
        blocksPromotion: true,
        addFlag: 'gerbong_fiktif_seskoad',
        outcomeText:
          'Anda masuk lingkar elit disertai Rp 180 juta, namun arsip proyek fiktif tersimpan di tangan makelar politik.',
      },
      {
        kode: 'C',
        teks: 'Mundur sukarela satu gelombang demi menolak kecurangan sembari menyiapkan gugatan etik ke Irjen.',
        risiko_perkiraan: 'Tinggi',
        deltas: { integritas: 8, loyalitas_pasukan: 5, kemampuan_taktis: 2, dukungan_politik: -6 },
        blocksPromotion: true,
        outcomeText:
          'Sikap idealis Anda dihormati pengajar senior, tetapi penundaan sukarela membuat angkatan Seskoad Anda tertinggal satu tahun.',
      },
      {
        kode: 'D',
        teks: 'Tolak transaksi proyek fiktif dan hadapi seleksi ulang tertulis secara terbuka di hadapan dewan penguji.',
        risiko_perkiraan: 'Tinggi',
        deltas: { integritas: 7, kemampuan_taktis: 6, dukungan_politik: -4 },
        outcomeText:
          'Walau sempat diganjal secara administratif, nilai akademik puncak Anda memaksa panitia meloloskan nama Anda ke Seskoad.',
      },
    ],
  },
  {
    id: 'y4_c3_bongkar_sindikat',
    tahun_dinas: '2033',
    kasus_tahun: 3,
    usia: 29,
    targetRankIndex: 6,
    pangkat: 'Mayor',
    jabatan: (kec) => `Lulusan Seskoad / Calon Wadanyon ${kec}`,
    lokasi_kerja: (flags) =>
      hasFlag(flags, 'fast_track_kapten') || hasFlag(flags, 'nepotisme_kapten')
        ? 'Jakarta — Markas Staf Khusus & Satuan Pemukul'
        : 'Semarang, Jawa Tengah — Markas Batalyon Kodam IV',
    pendidikan: 'Sekolah Staf dan Komando Angkatan Darat (Seskoad)',
    scene: {
      preset: 'DAERAH_KONFLIK',
      judul: 'Pukulan Balik: Bongkar Sindikat atau Simpan Rapat',
      lokasi: 'Gudang Kendaraan & BBM Markas Batalyon',
      mood: 'darurat_merah',
      hotspots: [
        {
          id: 'hs_taktis',
          label: 'Cek Laporan Audit Bahan Bakar',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'titik_taktis',
          efek_teks: 'Jaringan penjualan solar dinas melibatkan oknum perwira senior satuan.',
        },
      ],
    },
    buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nMenjelang penutupan tahun di Seskoad dan penetapan promosi Mayor, tim Anda menemukan bukti jaringan pencurian solar kendaraan taktis yang melibatkan keluarga dekat pejabat logistik. Jika dibongkar total, Anda berisiko dimutasi ke pos konflik paling rawan di Timur; jika dibiarkan, satuan terus merugi.`,
    choices: [
      {
        kode: 'A',
        teks: 'Simpan berkas sebagai kartu tawar politik (+Rp 200 jt) agar pihak terkait mengamankan promosi Mayor Anda.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 7, integritas: -10, loyalitas_pasukan: -6 },
        saldoDelta: 200_000_000,
        isKorupsi: true,
        blocksPromotion: true,
        outcomeText:
          'Anda menerima "uang tutup mulut" Rp 200 juta dan janji pos aman, tetapi pencurian solar terus merusak wibawa Anda.',
      },
      {
        kode: 'B',
        teks: 'Laporkan terbatas kepada atasan bersih dan ganti sistem kupon ke kartu elektronik tanpa membuka nama pelaku.',
        risiko_perkiraan: 'Sedang',
        deltas: { kemampuan_taktis: 5, integritas: 3, dukungan_politik: 2, loyalitas_pasukan: -2 },
        outcomeText:
          'Kebocoran dihentikan secara senyap dan promosi Mayor aman, meski anggota heran tidak ada sanksi bagi pencuri sebelumnya.',
      },
      {
        kode: 'C',
        teks: 'Serahkan berkas lengkap ke Polisi Militer dan terima konsekuensi mutasi keras ke wilayah konflik Papua.',
        risiko_perkiraan: 'Tinggi',
        deltas: { integritas: 8, loyalitas_pasukan: 6, kemampuan_taktis: 3, dukungan_politik: -5 },
        addFlag: 'mutasi_papua_keras',
        outcomeText:
          'Sindikat dibekuk dan nama Anda harum di kalangan prajurit. Oknum tersinggung mendorong SK mutasi berat Anda ke pedalaman Papua.',
      },
      {
        kode: 'D',
        teks: 'Paksa keluarga pejabat logistik mengembalikan seluruh nilai kerugian solar secara diam-diam ke kas satuan.',
        risiko_perkiraan: 'Sedang',
        deltas: { integritas: 4, loyalitas_pasukan: 3, dukungan_politik: -2, kemampuan_taktis: 2 },
        outcomeText:
          'Kas BBM batalyon pulih tanpa kehebohan hukum, tetapi Anda memikul risiko jika kasus ini kembali diungkit di masa depan.',
      },
    ],
  },

  // ============================================================================
  // TAHUN 2036 (USIA 32) — MAYOR -> LETNAN KOLONEL — PAPUA PEGUNUNGAN (3 KASUS)
  // ============================================================================
  {
    id: 'y5_c1_sandera_papua',
    tahun_dinas: '2036',
    kasus_tahun: 1,
    usia: 32,
    targetRankIndex: 6,
    pangkat: 'Mayor',
    jabatan: (kec) => `Wadanyon Satgas — Operasi ${kec}`,
    lokasi_kerja: () => 'Wamena, Papua Pegunungan — Sektor Operasi Timur',
    pendidikan: 'Sekolah Staf dan Komando AD (Seskoad)',
    scene: {
      preset: 'DAERAH_KONFLIK',
      judul: 'Mutasi Wilayah Konflik: Pembebasan 6 Sandera Sipil',
      lokasi: 'Lembah Kabut Wamena, Papua Pegunungan',
      mood: 'darurat_merah',
      hotspots: [
        {
          id: 'hs_taktis',
          label: 'Kunci Sasaran Lereng Utara',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'titik_taktis',
          efek_teks: 'Kelompok bersenjata menahan 6 teknisi menara komunikasi; jendela kabut tinggal 2 jam.',
        },
      ],
    },
    buildSituation: ({ actualRank, lokasiKerja, flags, lastOutcomeParagraph }) => {
      const readiness = hasFlag(flags, 'jaga_dana_latihan')
        ? 'Kesiapan tembak pasukan berada pada level prima berkat latihan penuh yang dulu Anda pertahankan.'
        : 'Medan pegunungan terjal menuntut ketenangan komando ekstra dari satuan.';
      return `${lastOutcomeParagraph}\n\nMutasi memindahkan Anda ke medan operasi berat di ${lokasiKerja} dengan pangkat ${actualRank}. ${readiness}\n\nKelompok bersenjata menyandera enam teknisi menara komunikasi dan mengancam eksekusi dalam tiga jam.`;
    },
    choices: [
      {
        kode: 'A',
        teks: 'Kepung rapat rute pelarian sambil membuka negosiasi melalui tokoh gereja dan adat, meski memakan waktu hingga siang.',
        risiko_perkiraan: 'Sedang',
        deltas: { integritas: 5, dukungan_politik: 4, kemampuan_taktis: 2, loyalitas_pasukan: -2 },
        outcomeText:
          'Mediasi tokoh lokal memaksa kelompok bersenjata melepas sandera, walau satu teknisi mengalami kelelahan ekstrem selama pengepungan panjang.',
      },
      {
        kode: 'B',
        teks: 'Serbu langsung dengan tembakan kejut berat di siang bolong untuk memaksa lawan mundur cepat.',
        risiko_perkiraan: 'Tinggi',
        deltas: { kemampuan_taktis: -6, loyalitas_pasukan: -6, integritas: -5, dukungan_politik: 2 },
        blocksPromotion: true,
        outcomeText:
          'Baku tembak sengit melukai dua sandera dan memicu sorotan keras komando pusat.',
      },
      {
        kode: 'C',
        teks: 'Lakukan infiltrasi senyap sebelum fajar oleh regu pilihan untuk membebaskan sandera tanpa menembak area pemukiman.',
        risiko_perkiraan: 'Tinggi',
        deltas: { kemampuan_taktis: 9, loyalitas_pasukan: 6, integritas: 3, dukungan_politik: -2 },
        percepatanTahun: 1,
        addFlag: 'pembebas_sandera',
        outcomeText:
          'Operasi senyap presisi membebaskan keenam sandera hidup-hidup—mencatat poin percepatan prestasi lapangan meski seorang perwira staf menuding risiko terlalu tinggi.',
      },
      {
        kode: 'D',
        teks: 'Tawarkan tebusan logistik kemanusiaan dan jaminan koridor mundur melalui mediator distrik demi menghindari kontak senjata.',
        risiko_perkiraan: 'Sedang',
        deltas: { dukungan_politik: 3, integritas: -2, kemampuan_taktis: 3, loyalitas_pasukan: -3 },
        outcomeText:
          'Sandera dibebaskan utuh tanpa tembakan, tetapi prajurit geram melihat kelompok bersenjata lolos sambil membawa pasokan logistik.',
      },
    ],
  },
  {
    id: 'y5_c2_korupsi_heli',
    tahun_dinas: '2036',
    kasus_tahun: 2,
    usia: 32,
    targetRankIndex: 6,
    pangkat: 'Mayor',
    jabatan: (kec) => `Wadanyon Satgas — Operasi ${kec}`,
    lokasi_kerja: () => 'Wamena, Papua Pegunungan — Sektor Operasi Timur',
    pendidikan: 'Seskoad & Manajemen Logistik Udara',
    scene: {
      preset: 'BENCANA_ALAM',
      judul: 'Ladang Korupsi Logistik Udara & Sewa Helikopter',
      lokasi: 'Lanud & Posko Logistik Satgas, Wamena',
      mood: 'hujan_badai',
      hotspots: [
        {
          id: 'hs_heli',
          label: 'Periksa Log Jam Terbang',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'tim_evakuasi',
          efek_teks: 'Tagihan sewa helikopter sipil mencantumkan 14 jam terbang fiktif.',
        },
      ],
    },
    buildSituation: ({ lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nDi sektor pedalaman yang hanya terjangkau jalur udara, broker carter helikopter logistik menawarkan skema klasik: mencantumkan 14 jam terbang tambahan dalam laporan bulanan—bernilai ratusan juta rupiah—dan menyetor separuhnya untuk "dana taktis pribadi Wadanyon".`,
    choices: [
      {
        kode: 'A',
        teks: 'Setujui selisih jam terbang dan terima komisi (+Rp 450 jt) dengan dalih dana taktis medan berat.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 6, integritas: -12, loyalitas_pasukan: -6 },
        saldoDelta: 450_000_000,
        isKorupsi: true,
        blocksPromotion: true,
        addFlag: 'korupsi_heli_papua',
        outcomeText:
          'Komisi Rp 450 juta mengalir ke rekening perantara, sementara beberapa pos terpencil terlambat menerima pasokan baterai radio.',
      },
      {
        kode: 'B',
        teks: 'Ganti sistem verifikasi dengan tanda tangan ganda pilot dan Danpos penerima tanpa mengusut tagihan bulan sebelumnya.',
        risiko_perkiraan: 'Sedang',
        deltas: { integritas: 3, loyalitas_pasukan: 4, kemampuan_taktis: 3, dukungan_politik: -1 },
        outcomeText:
          'Celah manipulasi ke depan ditutup tertib, meski sebagian staf curiga tagihan bulan lalu diloloskan begitu saja.',
      },
      {
        kode: 'C',
        teks: 'Tolak mentah-mentah, verifikasi jam terbang lewat radar militer, dan laporkan broker ke staf logistik Kodam.',
        risiko_perkiraan: 'Tinggi',
        deltas: { integritas: 7, kemampuan_taktis: 5, dukungan_politik: -5 },
        outcomeText:
          'Anggaran logistik udara terhemat ratusan juta untuk pos terdepan, namun broker terkait menarik jaringan logistik cadangan sehingga penerbangan sempat tertunda.',
      },
      {
        kode: 'D',
        teks: 'Batalkan kontrak carter broker sipil itu diam-diam dan alihkan pengangkutan sepenuhnya ke jadwal heli dinas meski frekuensi berkurang.',
        risiko_perkiraan: 'Sedang',
        deltas: { integritas: 5, kemampuan_taktis: 2, loyalitas_pasukan: -2, dukungan_politik: 2 },
        outcomeText:
          'Satgas bersih dari broker rente, tetapi jatah kiriman logistik pos terpencil turun sementara menunggu giliran pesawat dinas.',
      },
    ],
  },
  {
    id: 'y5_c3_jebakan_fitnah',
    tahun_dinas: '2036',
    kasus_tahun: 3,
    usia: 32,
    targetRankIndex: 7,
    pangkat: 'Letnan Kolonel',
    jabatan: (kec) => `Calon Danyon — Evaluasi Akhir Satgas (${kec})`,
    lokasi_kerja: () => 'Wamena, Papua Pegunungan — Sektor Operasi Timur',
    pendidikan: 'Kursus Komandan Batalyon',
    scene: {
      preset: 'RUANG_ATASAN',
      judul: 'Tidak Selalu Mulus: Tekanan Politik & Fitnah Operasi',
      lokasi: 'Markas Komando Gabungan Wilayah',
      mood: 'tegang_malam',
      hotspots: [
        {
          id: 'hs_berkas',
          label: 'Periksa Berkas Investigasi',
          aksi_visual: 'toggle_class',
          target_svg_id: 'berkas_intel',
          efek_teks: 'Lawan politik internal memelintir rekaman kontak senjata untuk menjegal promosi Danyon.',
        },
      ],
    },
    buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nMenjelang penutupan penugasan Timur dan sidang promosi Letnan Kolonel, nama Anda diserang rumor sepihak dari kubu pesaing yang mengincar jabatan Danyon: potongan video kontak senjata dipelintir seolah-olah satuan Anda menyalahi prosedur HAM, membuat dewan sempat membekukan berkas promosi.`,
    choices: [
      {
        kode: 'A',
        teks: 'Minta bantuan pelobi politik membungkam media lokal dengan imbalan kesepakatan proyek masa depan.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 6, integritas: -10, loyalitas_pasukan: -5 },
        isKorupsi: true,
        blocksPromotion: true,
        outcomeText:
          'Berita mereda, tetapi Anda terjerat utang budi kepada pelobi dan gagal meyakinkan tim pemeriksa internal.',
      },
      {
        kode: 'B',
        teks: 'Lakukan konferensi klarifikasi bersama tokoh adat untuk meredam isu tanpa memaksa pembuktian balik terhadap kubu pesaing.',
        risiko_perkiraan: 'Sedang',
        deltas: { dukungan_politik: 5, loyalitas_pasukan: 2, integritas: -1 },
        outcomeText:
          'Pernyataan tokoh adat meredam badai opini dengan cepat, meski desas-desus di kalangan perwira tetap tersisa.',
      },
      {
        kode: 'C',
        teks: 'Hadapi sidang investigasi dengan bukti kamera helm utuh dan laporkan balik pemalsuan data oleh kubu pesaing.',
        risiko_perkiraan: 'Tinggi',
        deltas: { integritas: 7, kemampuan_taktis: 5, loyalitas_pasukan: 5, dukungan_politik: -4 },
        outcomeText:
          'Rekaman utuh memulihkan nama Anda telak, namun serangan balik terbuka membuat kubu pesaing di Jakarta kian memusuhi Anda.',
      },
      {
        kode: 'D',
        teks: 'Serahkan berkas kronologi langsung kepada Pangdam tanpa konferensi pers dan terima audit penuh selama masa tunggu.',
        risiko_perkiraan: 'Sedang',
        deltas: { integritas: 5, kemampuan_taktis: 4, dukungan_politik: 2, loyalitas_pasukan: 2 },
        outcomeText:
          'Audit senyap memakan waktu berminggu-minggu, tetapi akhirnya memulihkan reputasi profesional Anda di mata Dewan.',
      },
    ],
  },

  // ============================================================================
  // TAHUN 2039 (USIA 35) — LETNAN KOLONEL (DANYON) — SULAWESI SELATAN (3 KASUS)
  // ============================================================================
  {
    id: 'y6_c1_danyon_binter',
    tahun_dinas: '2039',
    kasus_tahun: 1,
    usia: 35,
    targetRankIndex: 7,
    pangkat: 'Letnan Kolonel',
    jabatan: (kec) => `Komandan Batalyon (Danyon) — Satuan ${kec}`,
    lokasi_kerja: () => 'Makassar, Sulawesi Selatan — Markas Batalyon Strategis',
    pendidikan: 'Seskoad & Kursus Komandan Batalyon',
    scene: {
      preset: 'LAPANGAN_HUTAN',
      judul: 'Mutasi ke Sulawesi: Pengamanan Konflik Lahan Warga',
      lokasi: 'Perbatasan Perkebunan & Permukiman, Sulawesi Selatan',
      mood: 'hujan_badai',
      hotspots: [
        {
          id: 'hs_patroli',
          label: 'Posisi Barisan Penyekat',
          aksi_visual: 'toggle_class',
          target_svg_id: 'patroli_lapangan',
          efek_teks: 'Dua kubu massa nyaris bentrok di tengah hujan deras.',
        },
      ],
    },
    buildSituation: ({ actualRank, lokasiKerja, lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nMutasi terbaru mengantar Anda menjadi ${actualRank} di ${lokasiKerja}. Malam ini dua kelompok warga terlibat ketegangan sengketa lahan perkebunan yang nyaris membakar fasilitas umum di tengah hujan lebat.`,
    choices: [
      {
        kode: 'A',
        teks: 'Tegakkan barikade kendaraan taktis berlapis dan gunakan tembakan peringatan gas air mata untuk membubarkan massa.',
        risiko_perkiraan: 'Sedang',
        deltas: { kemampuan_taktis: 6, dukungan_politik: 3, loyalitas_pasukan: -2 },
        outcomeText:
          'Kerumunan bubar sebelum pembakaran meluas, namun penggunaan gas air mata memicu keluhan warga sekitar.',
      },
      {
        kode: 'B',
        teks: 'Tahan pasukan di markas menunggu surat perintah tertulis berjenjang untuk menghindari risiko hukum.',
        risiko_perkiraan: 'Tinggi',
        deltas: { kemampuan_taktis: -6, loyalitas_pasukan: -6, dukungan_politik: -5 },
        blocksPromotion: true,
        outcomeText:
          'Keterlambatan respons membuat dua bangunan warga hangus terbakar dan memicu teguran keras Pangdam.',
      },
      {
        kode: 'C',
        teks: 'Berdiri di garis depan tanpa senjata laras panjang dan pimpin musyawarah kedua tetua di bawah guyuran hujan.',
        risiko_perkiraan: 'Tinggi',
        deltas: { loyalitas_pasukan: 7, integritas: 6, dukungan_politik: 4, kemampuan_taktis: -1 },
        addFlag: 'binter_teladan',
        outcomeText:
          'Keberanian berdiri di tengah dua kubu meredam emosi massa hingga sepakat berunding, walau perwira operasi menilai pendekatan tanpa tameng itu berisiko fatal.',
      },
      {
        kode: 'D',
        teks: 'Amankan dulu aset perusahaan perkebunan lalu panggil kepala desa kedua kubu ke aula Makodim keesokan pagi.',
        risiko_perkiraan: 'Sedang',
        deltas: { dukungan_politik: 5, integritas: -4, kemampuan_taktis: 3, loyalitas_pasukan: -2 },
        outcomeText:
          'Aset perusahaan terselamatkan dan pemilik modal berterima kasih, tetapi warga menuding batalyon berat sebelah.',
      },
    ],
  },
  {
    id: 'y6_c2_korupsi_nikel',
    tahun_dinas: '2039',
    kasus_tahun: 2,
    usia: 35,
    targetRankIndex: 7,
    pangkat: 'Letnan Kolonel',
    jabatan: (kec) => `Komandan Batalyon (Danyon) — Satuan ${kec}`,
    lokasi_kerja: () => 'Makassar, Sulawesi Selatan — Markas Batalyon Strategis',
    pendidikan: 'Kursus Komandan Batalyon',
    scene: {
      preset: 'RUANG_ATASAN',
      judul: 'Ladang Korupsi Korporasi: Tawaran Konglomerat Tambang',
      lokasi: 'Ruang Kerja Komandan Batalyon, Makassar',
      mood: 'wibawa_komando',
      hotspots: [
        {
          id: 'hs_berkas',
          label: 'Periksa Draf MoU Pengamanan',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'berkas_intel',
          efek_teks: 'Konsorsium tambang nikel menawarkan dana tak terbatas jika batalyon mengamankan penggusuran lahan.',
        },
      ],
    },
    buildSituation: ({ lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nSeorang pengusaha besar tambang nikel mendatangi markas Anda dan menawarkan dukungan renovasi seluruh barak prajurit serta bonus pribadi Rp1,5 miliar—dengan syarat pasukan Anda ikut menekan warga pengklaim lahan konsesi perusahaan tersebut.`,
    choices: [
      {
        kode: 'A',
        teks: 'Terima dukungan renovasi barak dan setujui nota pengamanan informal bersama korporasi (+Rp 1,5 M).',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 8, integritas: -12, loyalitas_pasukan: -6 },
        saldoDelta: 1_500_000_000,
        isKorupsi: true,
        blocksPromotion: true,
        addFlag: 'beking_nikel',
        outcomeText:
          'Bonus Rp 1,5 miliar masuk saldo dan barak tampak megah, tetapi video prajurit menjaga alat berat penggusuran viral memicu kecaman publik.',
      },
      {
        kode: 'B',
        teks: 'Terima hibah renovasi barak atas nama koperasi satuan tanpa menandatangani nota pengamanan lahan sama sekali.',
        risiko_perkiraan: 'Sedang',
        deltas: { dukungan_politik: 4, loyalitas_pasukan: 3, integritas: -4 },
        outcomeText:
          'Barak membaik tanpa mengerahkan pasukan ke lahan sengketa, tetapi penerimaan dana pengusaha tambang tetap menimbulkan persepsi konflik kepentingan.',
      },
      {
        kode: 'C',
        teks: 'Arahkan sengketa ke pengadilan dan tawarkan pengamanan netral hanya setelah ada putusan inkrah.',
        risiko_perkiraan: 'Rendah',
        deltas: { integritas: 4, kemampuan_taktis: 4, dukungan_politik: 1 },
        outcomeText:
          'Langkah legal menjaga institusi TNI dari tuduhan keberpihakan, meski lobi konglomerat berhenti mendukung anggaran teritorial Kodam.',
      },
      {
        kode: 'D',
        teks: 'Usir perwakilan pengusaha dari markas dan umumkan secara terbuka penolakan TNI menjadi centeng korporasi.',
        risiko_perkiraan: 'Tinggi',
        deltas: { integritas: 8, loyalitas_pasukan: 6, dukungan_politik: -6 },
        outcomeText:
          'Prajurit dan warga bersorak atas integritas Anda, tetapi konglomerat nikel langsung mengadu ke pelobi kementerian di Jakarta.',
      },
    ],
  },
  {
    id: 'y6_c3_nepotisme_menantu',
    tahun_dinas: '2039',
    kasus_tahun: 3,
    usia: 35,
    targetRankIndex: 7,
    pangkat: 'Letnan Kolonel',
    jabatan: (kec) => `Komandan Batalyon (Danyon) — Satuan ${kec}`,
    lokasi_kerja: () => 'Makassar, Sulawesi Selatan — Markas Batalyon Strategis',
    pendidikan: 'Seleksi Kursus Komandan Kodim (Susdandim)',
    scene: {
      preset: 'RUANG_ATASAN',
      judul: 'Ajang Nepotisme Jabatan: Titipan Menantu Panglima Wilayah',
      lokasi: 'Makodam Wilayah Sulawesi Selatan',
      mood: 'tegang_malam',
      hotspots: [
        {
          id: 'hs_lampu',
          label: 'Tinjau Daftar Jabatan Staf',
          aksi_visual: 'toggle_class',
          target_svg_id: 'lampu_komando',
          efek_teks: 'Menantu atasan Anda baru lulus kursus dengan nilai rata-rata, mengincar kursi Pasiops.',
        },
      ],
    },
    buildSituation: ({ lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nMenutup tahun tugas di Sulawesi, Panglima Wilayah menghubungi Anda secara pribadi. Beliau "menitipkan" menantunya yang berpangkat Kapten agar segera diangkat menjadi Pasiops utama batalyon menggantikan perwira pekerja keras yang selama ini menopang prestasi satuan Anda.`,
    choices: [
      {
        kode: 'A',
        teks: 'Bentuk mekanisme uji paparan staf terbuka sehingga kandidat berprestasi unggul objektif tanpa perlu konfrontasi langsung.',
        risiko_perkiraan: 'Sedang',
        deltas: { kemampuan_taktis: 5, integritas: 3, dukungan_politik: 1, loyalitas_pasukan: 2 },
        outcomeText:
          'Uji paparan menjaga objektivitas posisi Pasiops, walau Panglima Wilayah menangkap sindiran halus Anda.',
      },
      {
        kode: 'B',
        teks: 'Pertahankan perwira berprestasi sebagai Pasiops dan tolak mentah titipan Panglima di ruang rapat pimpinan.',
        risiko_perkiraan: 'Tinggi',
        deltas: { integritas: 7, loyalitas_pasukan: 7, dukungan_politik: -6 },
        outcomeText:
          'Perwira muda batalyon sangat hormat, namun Panglima tersinggung berat dan menandai rapor hubungan atasan Anda.',
      },
      {
        kode: 'C',
        teks: 'Langsung angkat menantu Panglima sebagai Pasiops demi mengamankan promosi Dandim dan Kolonel.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 8, loyalitas_pasukan: -8, integritas: -8 },
        isNepotisme: true,
        addFlag: 'nepotisme_pasiops',
        outcomeText:
          'Panglima puas dan membuka pintu mutasi kota besar, tetapi perwira pekerja keras di batalyon memilih mengajukan pindah.',
      },
      {
        kode: 'D',
        teks: 'Angkat menantu Panglima sebagai wakil Pasiops pendamping sambil tetap mempertahankan perwira lama di kendali operasi.',
        risiko_perkiraan: 'Sedang',
        deltas: { dukungan_politik: 5, integritas: -3, loyalitas_pasukan: -2, kemampuan_taktis: 2 },
        outcomeText:
          'Operasi batalyon tetap aman di tangan perwira senior, namun dualisme jabatan memicu gesekan di ruang staf.',
      },
    ],
  },

  // ============================================================================
  // TAHUN 2042 (USIA 38) — LETKOL (DANDIM) -> KOLONEL — SURABAYA (3 KASUS)
  // ============================================================================
  {
    id: 'y7_c1_dandim_pilkada',
    tahun_dinas: '2042',
    kasus_tahun: 1,
    usia: 38,
    targetRankIndex: 7,
    pangkat: 'Letnan Kolonel',
    jabatan: () => 'Komandan Kodim (Dandim) — Wilayah Ekonomi Strategis',
    lokasi_kerja: () => 'Surabaya, Jawa Timur — Makodim Kota Industri',
    pendidikan: 'Kursus Komandan Kodim (Susdandim)',
    scene: {
      preset: 'RUANG_ATASAN',
      judul: 'Mutasi ke Surabaya: Ujian Netralitas Pilkada & Proyek Koramil',
      lokasi: 'Markas Komando Distrik Militer, Surabaya',
      mood: 'wibawa_komando',
      hotspots: [
        {
          id: 'hs_berkas',
          label: 'Periksa Proposal Renovasi Koramil',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'berkas_intel',
          efek_teks: 'Tim sukses petahana menawarkan renovasi seluruh Koramil dengan syarat dukungan Babinsa.',
        },
      ],
    },
    buildSituation: ({ actualRank, lokasiKerja, lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nAnda dimutasi sebagai ${actualRank} Dandim ke pusat ekonomi di ${lokasiKerja}. Menjelang Pilkada panas, tim sukses petahana menawarkan proyek renovasi seluruh gedung Koramil secara cuma-cuma—dengan harapan Babinsa mengarahkan dukungan warga.`,
    choices: [
      {
        kode: 'A',
        teks: 'Terima hibah pemda murni sesuai prosedur aset negara tanpa keterlibatan politik aparat mana pun.',
        risiko_perkiraan: 'Sedang',
        deltas: { dukungan_politik: 4, kemampuan_taktis: 3, integritas: 1, loyalitas_pasukan: -1 },
        outcomeText:
          'Mekanisme hibah resmi menjaga pagar hukum, walau publik kota tetap mempertanyakan kedekatan waktu renovasi dengan Pilkada.',
      },
      {
        kode: 'B',
        teks: 'Tolak mentah proyek bersyarat, terbitkan instruksi Netralitas TNI tertulis, dan perketat patroli pos Babinsa.',
        risiko_perkiraan: 'Sedang',
        deltas: { integritas: 8, loyalitas_pasukan: 5, dukungan_politik: -5 },
        addFlag: 'benteng_netralitas',
        outcomeText:
          'Kodim Anda menjadi percontohan netralitas pemilu nasional, meski elite politik kota berbalik dingin dan menahan bantuan daerah.',
      },
      {
        kode: 'C',
        teks: 'Biarkan Danramil menjalin kedekatan informal dengan tim petahana (+Rp 400 jt dana taktis) demi kelancaran anggaran daerah.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 7, integritas: -13, loyalitas_pasukan: -6 },
        saldoDelta: 400_000_000,
        isKorupsi: true,
        blocksPromotion: true,
        addFlag: 'langgar_netralitas',
        outcomeText:
          'Dana taktis Rp 400 juta cair, tetapi rekaman pertemuan bocor ke media nasional dan Puspom menangguhkan berkas promosi Anda.',
      },
      {
        kode: 'D',
        teks: 'Gunakan dana koperasi Kodim sendiri (-Rp 35 jt pribadi/koperasi) untuk merenovasi Koramil yang bocor sebelum masa kampanye.',
        risiko_perkiraan: 'Rendah',
        deltas: { integritas: 6, loyalitas_pasukan: 5, kemampuan_taktis: 2, dukungan_politik: -2 },
        saldoDelta: -35_000_000,
        outcomeText:
          'Koramil membaik tanpa utang budi ke kubu politik mana pun, walau tabungan Anda terpangkas Rp 35 juta untuk menambal kekurangan.',
      },
    ],
  },
  {
    id: 'y7_c2_korupsi_lahan',
    tahun_dinas: '2042',
    kasus_tahun: 2,
    usia: 38,
    targetRankIndex: 7,
    pangkat: 'Letnan Kolonel',
    jabatan: () => 'Komandan Kodim (Dandim) — Wilayah Ekonomi Strategis',
    lokasi_kerja: () => 'Surabaya, Jawa Timur — Makodim Kota Industri',
    pendidikan: 'Kursus Komandan Kodim (Susdandim)',
    scene: {
      preset: 'RUANG_ATASAN',
      judul: 'Ladang Korupsi Kota Industri: Setoran Kawasan Pergudangan',
      lokasi: 'Makodim Wilayah Industri, Surabaya',
      mood: 'tegang_malam',
      hotspots: [
        {
          id: 'hs_peta',
          label: 'Periksa Peta Lahan sengketa',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'peta_situasi',
          efek_teks: 'Pengembang kawasan industri menawarkan dana pengamanan senilai Rp3 miliar.',
        },
      ],
    },
    buildSituation: ({ lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nDi kota industri yang penuh perputaran modal, seorang pengembang kawasan pergudangan raksasa menawarkan dana "pengamanan investasi" Rp3 miliar agar Kodim menutup mata atas pemagaran akses jalan kampung warga.`,
    choices: [
      {
        kode: 'A',
        teks: 'Tolak uang suap, bongkar paksa pagar ilegal yang menutup jalan kampung, dan fasilitasi mediasi hukum.',
        risiko_perkiraan: 'Tinggi',
        deltas: { integritas: 8, loyalitas_pasukan: 6, kemampuan_taktis: 3, dukungan_politik: -5 },
        outcomeText:
          'Akses jalan warga terbuka kembali dan rakyat mengelu-elukan Kodim, tetapi asosiasi pengembang industri melobi keras ke Jakarta menuntut pencopotan Anda.',
      },
      {
        kode: 'B',
        teks: 'Batasi peran Kodim pada koordinasi keamanan umum dan serahkan penuh sengketa tata ruang ke Pemkot.',
        risiko_perkiraan: 'Rendah',
        deltas: { kemampuan_taktis: 4, integritas: 3, dukungan_politik: 1, loyalitas_pasukan: -2 },
        outcomeText:
          'Anda terhindar dari jebakan konflik kepentingan, meski warga menilai Kodim pasif saat akses kampung ditutup.',
      },
      {
        kode: 'C',
        teks: 'Terima setoran "konsultasi keamanan" (+Rp 3 M) untuk melancarkan lobi kursi Kolonel di Jakarta.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 8, integritas: -13, loyalitas_pasukan: -6 },
        saldoDelta: 3_000_000_000,
        isKorupsi: true,
        blocksPromotion: true,
        addFlag: 'korupsi_industri_sby',
        outcomeText:
          'Dana Rp 3 miliar masuk melimpah, namun lonjakan transaksi mencurigakan mulai terpantau laporan PPATK.',
      },
      {
        kode: 'D',
        teks: 'Tahan pembongkaran sambil meminta pengembang membangun jalan lingkar pengganti sebelum akses lama ditutup.',
        risiko_perkiraan: 'Sedang',
        deltas: { kemampuan_taktis: 5, dukungan_politik: 3, integritas: 2 },
        outcomeText:
          'Kompromi tata ruang berjalan tertib: warga mendapat jalan pengganti beraspal tanpa bentrok maupun uang suap.',
      },
    ],
  },
  {
    id: 'y7_c3_audit_kodim',
    tahun_dinas: '2042',
    kasus_tahun: 3,
    usia: 38,
    targetRankIndex: 8,
    pangkat: 'Kolonel',
    jabatan: () => 'Komandan Korem (Danrem) — Evaluasi Seleksi Sesko TNI',
    lokasi_kerja: () => 'Surabaya, Jawa Timur — Makodim Kota Industri',
    pendidikan: 'Seleksi Sekolah Staf dan Komando TNI (Sesko TNI)',
    scene: {
      preset: 'RUANG_ATASAN',
      judul: 'Audit Mendadak Inspektorat & Uji Rekam Jejak Menuju Kolonel',
      lokasi: 'Ruang Pemeriksaan Inspektorat Kodam',
      mood: 'darurat_merah',
      hotspots: [
        {
          id: 'hs_berkas',
          label: 'Buka Arsip Pengawasan Irjen',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'berkas_intel',
          efek_teks: 'Tim Irjen memeriksa seluruh laporan keuangan, aset, dan rekam jejak sejak Letda.',
        },
      ],
    },
    buildSituation: ({ korupsiCount, nepotismeCount, lastOutcomeParagraph }) => {
      const auditAlert =
        korupsiCount >= 2 || nepotismeCount >= 2
          ? `PERINGATAN AUDIT: Tim Inspektorat menemukan ${korupsiCount} indikasi penyimpangan dana dan ${nepotismeCount} catatan patronase dalam rekam jejak Anda!`
          : 'Tim Inspektorat Jenderal melakukan pemeriksaan berkala yang cukup ketat terhadap seluruh kandidat Kolonel.';
      return `${lastOutcomeParagraph}\n\nMenjelang penutupan tahun di Surabaya dan penentuan promosi Kolonel, Tim Inspektorat menggelar audit menyeluruh. ${auditAlert} Kini Anda harus menentukan langkah menghadapi pemeriksaan sekaligus ancaman pemerasan data oleh makelar politik.`;
    },
    choices: [
      {
        kode: 'A',
        teks: 'Buka seluruh rekening, arsip proyek, dan dokumen dinas secara transparan di hadapan tim Irjen serta tolak intimidasi makelar.',
        risiko_perkiraan: 'Sedang',
        deltas: { integritas: 7, kemampuan_taktis: 4, loyalitas_pasukan: 3, dukungan_politik: -3 },
        outcomeText:
          'Keterbukaan penuh meyakinkan tim pemeriksa terhadap profesionalisme Anda, walau makelar yang dipermalukan berupaya menggagalkan dukungan politik Anda.',
      },
      {
        kode: 'B',
        teks: 'Perbaiki segera seluruh temuan administrasi staf bersama Kasdim dan serahkan laporan koreksi resmi dalam 7 hari.',
        risiko_perkiraan: 'Sedang',
        deltas: { kemampuan_taktis: 5, dukungan_politik: 3, integritas: 1 },
        outcomeText:
          'Temuan administratif diselesaikan tertib tanpa kegaduhan, meski catatan ketidaktelitian staf tetap tertulis di berita acara.',
      },
      {
        kode: 'C',
        teks: 'Minta bantuan patron elit untuk menekan tim auditor agar pemeriksaan dipercepat dan ditutup.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 4, integritas: -12, loyalitas_pasukan: -6 },
        isKorupsi: true,
        blocksPromotion: true,
        outcomeText:
          'Intervensi terhadap auditor memicu kecurigaan Irjen pusat dan menahan berkas promosi Kolonel Anda.',
      },
      {
        kode: 'D',
        teks: 'Korbankan staf keuangan yang lalai sebagai penanggung jawab tunggal agar nama Anda bersih di berkas promosi Kolonel.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 4, integritas: -6, loyalitas_pasukan: -6, kemampuan_taktis: 2 },
        outcomeText:
          'Berkas promosi Anda lolos dari sanksi langsung, tetapi staf dan bawahan kehilangan respek karena Anda melepas tanggung jawab komando.',
      },
    ],
  },

  // ============================================================================
  // TAHUN 2044 (USIA 40) — DILEMA BATIN PAMEN: KULIAH ANAK, OPERASI KELUARGA & USAHA (3 KASUS)
  // ============================================================================
  {
    id: 'y7b_c1_sekolah_anak',
    tahun_dinas: '2044',
    kasus_tahun: 1,
    usia: 40,
    targetRankIndex: 8,
    pangkat: 'Kolonel',
    jabatan: () => 'Komandan Korem (Danrem) — Pembinaan Wilayah',
    lokasi_kerja: () => 'Surabaya / Bandung — Kediaman Perwira Menengah',
    pendidikan: 'Sekolah Staf dan Komando TNI (Sesko TNI)',
    scene: {
      preset: 'RUANG_ATASAN',
      judul: 'Kebutuhan Pendidikan Anak: Biaya Kuliah & Godaan Komisi Daerah',
      lokasi: 'Ruang Kerja Korem & Ruang Keluarga',
      mood: 'wibawa_komando',
      hotspots: [
        {
          id: 'hs_berkas',
          label: 'Cek Tagihan Uang Pangkal Kuliah',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'berkas_intel',
          efek_teks: 'Biaya pangkal Fakultas Kedokteran/perguruan tinggi anak mencapai Rp 140 juta.',
        },
      ],
    },
    buildSituation: ({ actualRank, saldoTabungan, gajiBulanan, lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nMenjelang usia 40 tahun sebagai ${actualRank} (gaji ${formatRupiah(gajiBulanan)}/bulan, saldo ${formatRupiah(saldoTabungan)}), anak sulung Anda lulus seleksi Fakultas Kedokteran unggulan dengan tagihan uang pangkal dan semester awal Rp 140 juta.\n\nDi meja kerja Anda, seorang makelar proyek daerah menawari posisi "penasihat proyek infrastruktur" berhonor Rp 380 juta yang dibayar tunai minggu ini.`,
    choices: [
      {
        kode: 'A',
        teks: 'Manfaatkan pinjaman pendidikan bank pegawai & pangkas pengeluaran keluarga (-Rp 95 jt) meski cicilan menekan bertahun-tahun.',
        risiko_perkiraan: 'Rendah',
        deltas: { integritas: 4, kemampuan_taktis: 3, dukungan_politik: -1 },
        saldoDelta: -95_000_000,
        outcomeText:
          'Skema cicilan resmi menjaga anak masuk kampus tanpa utang budi kepada makelar, walau arus kas keluarga mengetat.',
      },
      {
        kode: 'B',
        teks: 'Bayar penuh dari tabungan pribadi (-Rp 140 jt) dan dorong anak mendaftar program beasiswa ikatan dinas tanpa sentuh makelar.',
        risiko_perkiraan: 'Rendah',
        deltas: { integritas: 7, loyalitas_pasukan: 4, dukungan_politik: -3 },
        saldoDelta: -140_000_000,
        outcomeText:
          'Tabungan terkuras Rp 140 juta dan makelar daerah tersinggung penolakan Anda, namun anak Anda melangkah terhormat.',
      },
      {
        kode: 'C',
        teks: 'Terima honor proyek makelar daerah (+Rp 380 jt) agar seluruh biaya kuliah dan kebutuhan keluarga terjamin lama.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 6, integritas: -12, loyalitas_pasukan: -5 },
        saldoDelta: 380_000_000,
        isKorupsi: true,
        blocksPromotion: true,
        addFlag: 'korupsi_pendidikan_anak',
        outcomeText:
          'Saldo bertambah Rp 380 juta dalam semalam, tetapi nama Anda masuk daftar penerima aliran dana makelar yang diawasi inspektorat.',
      },
      {
        kode: 'D',
        teks: 'Ajukan bantuan beasiswa yayasan mitra pemerintah daerah (-Rp 45 jt pribadi) agar beban tabungan jauh lebih ringan.',
        risiko_perkiraan: 'Sedang',
        deltas: { dukungan_politik: 4, integritas: -2, loyalitas_pasukan: 2 },
        saldoDelta: -45_000_000,
        outcomeText:
          'Kuota yayasan mitra memangkas biaya hingga Rp 45 juta saja, tetapi Anda kini berutang budi pada pengurus yayasan elite daerah.',
      },
    ],
  },
  {
    id: 'y7b_c2_operasi_keluarga',
    tahun_dinas: '2044',
    kasus_tahun: 2,
    usia: 40,
    targetRankIndex: 8,
    pangkat: 'Kolonel',
    jabatan: () => 'Komandan Korem (Danrem) — Pembinaan Wilayah',
    lokasi_kerja: () => 'Jakarta / Surabaya — Rumah Sakit Rujukan Nasional',
    pendidikan: 'Sekolah Staf dan Komando TNI (Sesko TNI)',
    scene: {
      preset: 'RUANG_ATASAN',
      judul: 'Ujian Batin: Operasi Jantung Pasangan & Amplop Rekanan Proyek',
      lokasi: 'Rumah Sakit Jantung Nasional',
      mood: 'tegang_malam',
      hotspots: [
        {
          id: 'hs_berkas',
          label: 'Periksa Selisih Biaya Tindakan',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'berkas_intel',
          efek_teks: 'Selisih biaya katup jantung & perawatan pasca-operasi sebesar Rp 165 juta.',
        },
      ],
    },
    buildSituation: ({ saldoTabungan, lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nUjian hidup kembali menghantam keras: pasangan Anda mengalami penyumbatan pembuluh darah jantung dan harus segera dipasangi ring/katup khusus dengan selisih biaya Rp 165 juta di luar jaminan dinas. Saldo tabungan Anda saat ini ${formatRupiah(saldoTabungan)}.\n\nDi lobi rumah sakit, Direktur kontraktor mitra Korem datang menjenguk dan menyelipkan amplop "bantuan simpati kemanusiaan" senilai Rp 320 juta sambil berbisik soal lelang proyek bulan depan.`,
    choices: [
      {
        kode: 'A',
        teks: 'Kembalikan amplop di lobi; kuras tabungan & gadai aset keluarga (-Rp 165 jt) demi tindakan cepat dengan uang halal.',
        risiko_perkiraan: 'Sedang',
        deltas: { integritas: 8, loyalitas_pasukan: 5, dukungan_politik: -4 },
        saldoDelta: -165_000_000,
        addFlag: 'tolak_amplop_rs',
        outcomeText:
          'Operasi jantung berhasil tanpa utang budi kepada kontraktor, walau keuangan keluarga menipis Rp 165 juta dan rekanan bisnis memusuhi Anda.',
      },
      {
        kode: 'B',
        teks: 'Urus klaim tambahan Asabri/kesehatan dinas dan himpun patungan keluarga besar menutup selisih (-Rp 110 jt).',
        risiko_perkiraan: 'Rendah',
        deltas: { integritas: 5, loyalitas_pasukan: 4, dukungan_politik: -1 },
        saldoDelta: -110_000_000,
        outcomeText:
          'Proses administrasi Asabri memangkas beban tunai tanpa gratifikasi, meski sempat menunda jadwal tindakan beberapa hari.',
      },
      {
        kode: 'C',
        teks: 'Terima "bantuan kemanusiaan" Rp 320 juta dari kontraktor demi ketenangan pemulihan pasangan di ruang VIP.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 5, integritas: -13, loyalitas_pasukan: -6 },
        saldoDelta: 320_000_000,
        isKorupsi: true,
        blocksPromotion: true,
        addFlag: 'korupsi_amplop_rs',
        outcomeText:
          'Saldo bertambah Rp 320 juta dan perawatan mewah terjamin, namun kontraktor tersebut kini memegang kendali atas keputusan tender Anda.',
      },
      {
        kode: 'D',
        teks: 'Minta bantuan fasilitas dokter rujukan melalui jaringan perwira tinggi senior tanpa menyentuh uang kontraktor (-Rp 70 jt).',
        risiko_perkiraan: 'Sedang',
        deltas: { dukungan_politik: 4, integritas: -1, loyalitas_pasukan: 3 },
        saldoDelta: -70_000_000,
        outcomeText:
          'Akses rujukan senior menghemat Rp 95 juta biaya pribadi, tetapi Anda berutang loyalitas politik kepada lingkaran pejabat tersebut.',
      },
    ],
  },
  {
    id: 'y7b_c3_usaha_keluarga',
    tahun_dinas: '2044',
    kasus_tahun: 3,
    usia: 40,
    targetRankIndex: 8,
    pangkat: 'Kolonel',
    jabatan: () => 'Komandan Korem (Danrem) — Evaluasi Menuju Mabes',
    lokasi_kerja: () => 'Surabaya / Bandung — Kediaman Perwira Menengah',
    pendidikan: 'Sekolah Staf dan Komando TNI (Sesko TNI)',
    scene: {
      preset: 'RUANG_ATASAN',
      judul: 'Pernikahan Keluarga Besar & Godaan Tender CV Kerabat',
      lokasi: 'Aula Pertemuan & Kantor Pengadaan Wilayah',
      mood: 'cerah_resmi',
      hotspots: [
        {
          id: 'hs_peta',
          label: 'Tinjau Batas Etika Usaha Keluarga',
          aksi_visual: 'toggle_class',
          target_svg_id: 'peta_situasi',
          efek_teks: 'Keluarga meminta dukungan biaya nikah adik serta peluang usaha proyek pengadaan.',
        },
      ],
    },
    buildSituation: ({ saldoTabungan, lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nMenutup tahun ujian keluarga dengan saldo ${formatRupiah(saldoTabungan)}, adik kandung Anda akan melangsungkan pernikahan dan kerabat mendesak Anda membantu ekonomi keluarga besar: ada pilihan menyumbang sewajarnya dari tabungan, membangun usaha agribisnis legal di luar satuan, atau meloloskan CV milik kerabat menjadi pemenang proyek logistik Korem senilai miliaran.`,
    choices: [
      {
        kode: 'A',
        teks: 'Modal usaha tani/koperasi sipil terpisah bersama keluarga besar bebas tender militer (+Rp 65 jt dividen bersih).',
        risiko_perkiraan: 'Sedang',
        deltas: { integritas: 4, kemampuan_taktis: 2, dukungan_politik: 1 },
        saldoDelta: 65_000_000,
        addFlag: 'agribisnis_halal_keluarga',
        outcomeText:
          'Usaha sipil keluarga berkembang sehat (+Rp 65 juta) tanpa konflik kepentingan, meski waktu fokus Anda pada persiapan Sesko TNI terbagi.',
      },
      {
        kode: 'B',
        teks: 'Bantu biaya nikah sewajarnya dari tabungan (-Rp 60 jt) dan blokir total CV kerabat dari daftar tender Korem.',
        risiko_perkiraan: 'Rendah',
        deltas: { integritas: 7, loyalitas_pasukan: 4, dukungan_politik: -2 },
        saldoDelta: -60_000_000,
        outcomeText:
          'Keluarga besar sempat dingin karena tidak diberi proyek, namun Anda menutup tahun dengan rapor integritas tanpa cela.',
      },
      {
        kode: 'C',
        teks: 'Izinkan CV kerabat ikut lelang sebagai sub-vendor kecil tanpa menyentuh jatah komando Anda.',
        risiko_perkiraan: 'Sedang',
        deltas: { dukungan_politik: 4, integritas: -4, loyalitas_pasukan: -2 },
        isNepotisme: true,
        outcomeText:
          'Kerabat mendapat porsi usaha tanpa suap tunai ke Anda, tetapi nama keluarga tetap tercatat dalam radar konflik kepentingan Irjen.',
      },
      {
        kode: 'D',
        teks: 'Loloskan CV kerabat pada tender pengadaan Korem dan terima bagian keuntungan proyek (+Rp 550 jt).',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 6, integritas: -12, loyalitas_pasukan: -6 },
        saldoDelta: 550_000_000,
        isKorupsi: true,
        isNepotisme: true,
        blocksPromotion: true,
        addFlag: 'tender_keluarga_korem',
        outcomeText:
          'Keuntungan Rp 550 juta masuk kantong keluarga besar, tetapi laporan konflik kepentingan segera dicatat tim pengawasan pusat.',
      },
    ],
  },

  // ============================================================================
  // TAHUN 2046 (USIA 42) — KOLONEL -> BRIGJEN (POSISI POLITIS) — JAKARTA (3 KASUS)
  // ============================================================================
  {
    id: 'y8_c1_alutsista',
    tahun_dinas: '2046',
    kasus_tahun: 1,
    usia: 42,
    targetRankIndex: 8,
    pangkat: 'Kolonel',
    jabatan: (kec) => `Kolonel — Seleksi Penugasan Strategis Menuju Pati (${kec})`,
    lokasi_kerja: () => 'Jakarta Pusat — Istana Negara, Mabes TNI & Kemhan',
    pendidikan: 'Sekolah Staf dan Komando TNI (Sesko TNI)',
    scene: {
      preset: 'ISTANA_PRESIDEN',
      judul: 'Persimpangan Kolonel: Ajudan Presiden, Komando Elit, atau Kemhan',
      lokasi: 'Kompleks Istana Merdeka & Kemhan RI, Jakarta Pusat',
      mood: 'cerah_resmi',
      hotspots: [
        {
          id: 'hs_draf',
          label: 'Tinjau Peta Jalur Perwira Tinggi',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'draf_kebijakan',
          efek_teks:
            'Penugasan Ajudan Presiden atau Danbrig Prestasi membuka percepatan hingga KASAD usia awal 50-an & Panglima di 54–55 thn.',
        },
      ],
    },
    buildSituation: ({ actualRank, usia, flags, lastOutcomeParagraph }) => {
      const priorNote = hasFlag(flags, 'branch_ajudan_gubernur') || hasFlag(flags, 'branch_ajudan_bupati')
        ? 'Pengalaman Anda sebagai mantan Ajudan Kepala Daerah memberi nilai tambah protokoler kenegaraan dalam seleksi Istana.'
        : hasFlag(flags, 'branch_militer_prestasi')
          ? 'Rekam jejak gemilang Anda di jalur Prestasi Militer membuat nama Anda menonjol di bursa Komandan Brigade Tempur Elit maupun seleksi Ajudan Presiden.'
          : 'Rekam jejak Anda di lapangan kini ditimbang Dewan Kepangkatan TNI.';
      return `${lastOutcomeParagraph}\n\nPada usia ${usia} tahun sebagai ${actualRank}, Anda tiba di persimpangan paling menentukan sebelum memasuki jajaran Jenderal (Perwira Tinggi). ${priorNote}\n\nEmpat jalur penugasan strategis Kolonel terbuka di depan Anda—masing-masing membawa kasus berbeda hingga perebutan kursi Jenderal:\n• **Ajudan Presiden RI (Istana Merdeka)** — masuk lingkaran inti Kepala Negara dengan jalur percepatan menuju KASAD usia awal 50-an.\n• **Danbrig / Danrem Prestasi Militer** — memimpin brigade pemukul elit dan operasi multinasional dengan jalur percepatan tempur.\n• **Tim Evaluasi Alutsista Kemhan** — menghadapi lobi pengadaan radar & parlemen Senayan (jalur reguler).\n• **Jalur Konsorsium & Patronase** — bersekutu dengan konglomerat dan fraksi elit demi percepatan berbasis modal politik.`;
    },
    choices: [
      {
        kode: 'A',
        teks: 'Ikuti seleksi ketat Ajudan Presiden RI di Istana Merdeka (Jalur Percepatan Istana).',
        risiko_perkiraan: 'Sedang',
        deltas: { dukungan_politik: 6, kemampuan_taktis: 5, integritas: 4 },
        relasiDeltas: { atasan: 7, sejawat: 2, bawahan: 2 },
        percepatanTahun: 1,
        jalurLabel: 'Jalur Percepatan Istana (Ajudan Presiden)',
        addFlag: 'branch_ajudan_presiden',
        outcomeText:
          'Anda lolos uji kelayakan ketat Istana dan resmi dilantik menjadi Ajudan Presiden RI! Jalur percepatan menuju Perwira Tinggi terbuka lebar.',
      },
      {
        kode: 'B',
        teks: 'Pimpin Brigade Tempur Elit / Danrem Jalur Prestasi Militer (Jalur Percepatan Operasi).',
        risiko_perkiraan: 'Sedang',
        deltas: { kemampuan_taktis: 7, loyalitas_pasukan: 6, integritas: 4 },
        relasiDeltas: { atasan: 5, sejawat: 4, bawahan: 7 },
        percepatanTahun: 1,
        jalurLabel: 'Jalur Percepatan Prestasi Militer',
        addFlag: 'branch_prestasi_pamen',
        outcomeText:
          'Dewan Kepangkatan mempercayakan komando Brigade Tempur Elit kepada Anda, membuka jalur cepat prestasi menuju Jenderal!',
      },
      {
        kode: 'C',
        teks: 'Pilih posisi Tim Evaluasi Alutsista & Kebijakan Kemhan (Jalur Reguler Strategis); veto vendor radar rentan.',
        risiko_perkiraan: 'Sedang',
        deltas: { integritas: 6, kemampuan_taktis: 6, dukungan_politik: -2 },
        jalurLabel: 'Jalur Reguler Kemhan & Strategis',
        addFlag: 'alutsista_mandiri',
        outcomeText:
          'Anda memilih bertugas di meja evaluasi alutsista Kemhan dan memveto radar rentan penyadapan demi kedaulatan komunikasi TNI.',
      },
      {
        kode: 'D',
        teks: 'Masuk Jalur Patronase Konsorsium & Fraksi DPR (+Rp 1,5 M) dengan menyetujui paket vendor pilihan elit.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 9, integritas: -10, loyalitas_pasukan: -5 },
        relasiDeltas: { atasan: 4, sejawat: -6, bawahan: -6 },
        saldoDelta: 1_500_000_000,
        isKorupsi: true,
        isNepotisme: true,
        percepatanTahun: 1,
        jalurLabel: 'Jalur Patronase Politik & Oligarki',
        addFlag: 'branch_patronase',
        outcomeText:
          'Komisi Rp 1,5 miliar masuk tabungan pribadi dan jaringan taipan-parlemen langsung mengawal promosi cepat Anda, meski prajurit bawah mulai mencibir.',
      },
    ],
  },
  {
    id: 'y8_c2_parlemen',
    tahun_dinas: '2046',
    kasus_tahun: 2,
    usia: 42,
    targetRankIndex: 8,
    pangkat: 'Kolonel',
    jabatan: (kec) => `Perwira Penghubung Anggaran & Kebijakan (${kec})`,
    lokasi_kerja: () => 'Jakarta Pusat — Kementerian Pertahanan & Senayan',
    pendidikan: 'Sekolah Staf dan Komando TNI (Sesko TNI)',
    scene: {
      preset: 'ISTANA_PRESIDEN',
      judul: 'Posisi Politis: Lobi Anggaran Komisi Pertahanan Parlemen',
      lokasi: 'Kompleks Parlemen & Kemhan, Jakarta',
      mood: 'wibawa_komando',
      hotspots: [
        {
          id: 'hs_meja',
          label: 'Cek Usulan Anggaran Daerah',
          aksi_visual: 'toggle_class',
          target_svg_id: 'meja_kabinet',
          efek_teks: 'Oknum anggota dewan meminta proyek markas dipindah ke dapilnya sebagai syarat ketok palu.',
        },
      ],
    },
    buildSituation: ({ lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nDalam posisi politis sebagai penghubung anggaran pertahanan, Anda menghadapi tawar-menawar tajam di parlemen: pimpinan fraksi siap menyetujui anggaran modernisasi alat tempur, asalkan proyek pembangunan fasilitas logistik dialihkan ke daerah pemilihan mitra bisnis mereka.`,
    choices: [
      {
        kode: 'A',
        teks: 'Tawarkan program pembinaan teritorial sipil yang sah di dapil tanpa mengubah titik strategis pangkalan tempur.',
        risiko_perkiraan: 'Sedang',
        deltas: { dukungan_politik: 5, kemampuan_taktis: 4, integritas: 1, loyalitas_pasukan: -1 },
        outcomeText:
          'Anggaran modernisasi ketok palu tepat waktu, walau beberapa perwira operasi menilai Anda terlalu banyak berkompromi dengan agenda dapil.',
      },
      {
        kode: 'B',
        teks: 'Pertahankan peta gelar pertahanan berdasar ancaman strategis murni meski pengesahan anggaran tertunda berbulan-bulan.',
        risiko_perkiraan: 'Tinggi',
        deltas: { integritas: 7, kemampuan_taktis: 5, dukungan_politik: -5 },
        outcomeText:
          'Pimpinan TNI menghargai keteguhan strategis Anda, namun pimpinan fraksi Senayan memusuhi Anda dan menahan persetujuan anggaran.',
      },
      {
        kode: 'C',
        teks: 'Setujui pengalihan proyek ke mitra anggota dewan (+Rp 1,8 M) demi mengamankan jaringan politik menuju bintang satu.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 9, integritas: -11, kemampuan_taktis: -4, loyalitas_pasukan: -4 },
        saldoDelta: 1_800_000_000,
        isKorupsi: true,
        blocksPromotion: true,
        outcomeText:
          'Fraksi politik merangkul Anda erat disertai fee konsorsium Rp 1,8 miliar, tetapi pengamat pertahanan mengkritik pembangunan pangkalan yang salah lokasi.',
      },
      {
        kode: 'D',
        teks: 'Minta Menhan memecah proyek fasilitas menjadi tender nasional terpisah agar komisi tidak bisa memaksakan lokasi dapil.',
        risiko_perkiraan: 'Sedang',
        deltas: { integritas: 5, kemampuan_taktis: 4, dukungan_politik: -2 },
        outcomeText:
          'Taktik birokrasi Anda menggagalkan pembajakan proyek di parlemen, meski hubungan pribadi Anda dengan pimpinan komisi menjadi dingin.',
      },
    ],
  },
  {
    id: 'y8_c3_percepatan_brigjen',
    tahun_dinas: '2046',
    kasus_tahun: 3,
    usia: 42,
    targetRankIndex: 9,
    pangkat: 'Brigadir Jenderal',
    jabatan: () => 'Kandidat Perwira Tinggi / Staf Ahli Bidang Strategis',
    lokasi_kerja: () => 'Jakarta Pusat — Kementerian Pertahanan & Mabesad',
    pendidikan: 'Seleksi Lemhannas RI',
    scene: {
      preset: 'ISTANA_PRESIDEN',
      judul: 'Jalur Percepatan Menuju Perwira Tinggi (Bintang Satu)',
      lokasi: 'Ruang Dewan Kepangkatan Mabes TNI',
      mood: 'cerah_resmi',
      hotspots: [
        {
          id: 'hs_draf',
          label: 'Tinjau Daftar Nominasi Pati',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'draf_kebijakan',
          efek_teks: 'Persaingan kursi bintang satu sangat ketat; hanya 15% Kolonel yang tembus menjadi Pati.',
        },
      ],
    },
    buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nMenjelang penutupan tahun di Jakarta, pintu gerbang menuju **Perwira Tinggi (Brigadir Jenderal)** terbuka tipis. Dari puluhan Kolonel seangkatan, hanya segelintir yang lolos. Anda dihadapkan pada empat pilihan sikap: mengajukan riset doktrin krisis siber (jalur percepatan prestasi), meniti antrean reguler, melobi lewat prestasi operasi terbuka, atau menerima tawaran patron politik masuk "paket promosi elite".`,
    choices: [
      {
        kode: 'A',
        teks: 'Ikuti mekanisme evaluasi reguler Lemhannas tanpa mendorong percepatan khusus atau mencari patron.',
        risiko_perkiraan: 'Rendah',
        deltas: { integritas: 5, loyalitas_pasukan: 4, dukungan_politik: -1 },
        outcomeText:
          'Anda menjaga kehormatan prosedur reguler, meski beberapa sejawat dengan dukungan patron politik melesat lebih dulu.',
      },
      {
        kode: 'B',
        teks: 'Terima paket promosi patron politik dengan komitmen meloloskan perwira titipan setelah naik pangkat.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 9, integritas: -11, loyalitas_pasukan: -5 },
        isNepotisme: true,
        acceleratesPromotion: true,
        jalurLabel: 'Jalur Nepotisme Pati',
        addFlag: 'nepotisme_brigjen',
        outcomeText:
          'Patron politik mendorong SK promosi Pati Anda lebih cepat, namun Anda kini terikat perjanjian politik yang berisiko meledak di kemudian hari.',
      },
      {
        kode: 'C',
        teks: 'Ajukan naskah doktrin peperangan siber terpadu dan hadapi langsung uji silang panel ahli di depan Mabes TNI.',
        risiko_perkiraan: 'Sedang',
        deltas: { kemampuan_taktis: 7, integritas: 5, dukungan_politik: 2, loyalitas_pasukan: 3 },
        acceleratesPromotion: true,
        percepatanTahun: 1,
        jalurLabel: 'Jalur Percepatan Doktrin Strategis',
        addFlag: 'fast_track_brigjen',
        outcomeText:
          'Panel ahli mengesahkan naskah Anda sebagai acuan nasional dan memprioritaskan Anda masuk jajaran Perwira Tinggi!',
      },
      {
        kode: 'D',
        teks: 'Tawarkan diri memimpin gugus tugas penertiban aset bermasalah Kemhan sebagai pembuktian eksekusi lapangan.',
        risiko_perkiraan: 'Tinggi',
        deltas: { integritas: 6, kemampuan_taktis: 5, loyalitas_pasukan: 2, dukungan_politik: -4 },
        outcomeText:
          'Kinerja penertiban aset berjalan tajam, tetapi banyak pihak berkepentingan di pusat berbalik tidak menyukai Anda.',
      },
    ],
  },

  // ============================================================================
  // TAHUN 2050 (USIA 46) — BRIGJEN -> MAYJEN — MEDAN / KODAM I (3 KASUS)
  // ============================================================================
  {
    id: 'y9_c1_opsgab_siber',
    tahun_dinas: '2050',
    kasus_tahun: 1,
    usia: 46,
    targetRankIndex: 9,
    pangkat: 'Brigadir Jenderal',
    jabatan: () => 'Kepala Staf Kodam (Kasdam) / Wakil Komandan Operasi Gabungan',
    lokasi_kerja: () => 'Medan, Sumatera Utara — Markas Kodam I / Selat Malaka',
    pendidikan: 'Lemhannas RI — Program Pendidikan Reguler',
    scene: {
      preset: 'DAERAH_KONFLIK',
      judul: 'Mutasi ke Medan: Sabotase Siber Latihan Operasi Gabungan',
      lokasi: 'Pusat Kendali Opsgab Wilayah Barat, Medan',
      mood: 'tegang_malam',
      hotspots: [
        {
          id: 'hs_taktis',
          label: 'Periksa Sandi Radio Darat',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'titik_taktis',
          efek_teks: 'Frekuensi digital mengalami penyadapan di tengah latihan lintas matra.',
        },
      ],
    },
    buildSituation: ({ actualRank, lokasiKerja, flags, lastOutcomeParagraph }) => {
      const tech = hasFlag(flags, 'alutsista_mandiri')
        ? 'Berkat penolakan Anda terhadap vendor rentan di Jakarta dulu, sistem enkripsi cadangan tetap aman!'
        : hasFlag(flags, 'alutsista_rentan')
          ? 'Peringatan terburuk terjadi: sistem komunikasi yang Anda setujui dulu mengalami gangguan siber fatal!'
          : 'Separuh jaringan mengalami gangguan perang elektronik.';
      return `${lastOutcomeParagraph}\n\nMutasi memindahkan Anda ke ${lokasiKerja} sebagai ${actualRank}. Saat mengendalikan Latihan Operasi Gabungan di selat strategis, serangan siber mengganggu koordinat tiga brigade. ${tech}`;
    },
    choices: [
      {
        kode: 'A',
        teks: 'Umpankan koordinat palsu untuk melacak sumber serangan sambil menunda pendaratan pasukan selama 6 jam.',
        risiko_perkiraan: 'Tinggi',
        deltas: { kemampuan_taktis: 7, dukungan_politik: 4, loyalitas_pasukan: -2 },
        outcomeText:
          'Tim kontra-siber melacak sumber gangguan, tetapi penundaan 6 jam membuat satuan pendarat kelelahan menunggu di kapal.',
      },
      {
        kode: 'B',
        teks: 'Hentikan latihan lebih awal dan tutup laporan gangguan dari media demi menjaga citra pimpinan.',
        risiko_perkiraan: 'Sedang',
        deltas: { dukungan_politik: 4, kemampuan_taktis: -7, integritas: -6 },
        blocksPromotion: true,
        outcomeText:
          'Penghentian mendadak membuat pasukan bingung dan Mabes TNI menunda penilaian kelayakan bintang dua Anda.',
      },
      {
        kode: 'C',
        teks: 'Alihkan segera ke jaringan radio sandi darat dan pimpin langsung manuver cadangan di sektor garis depan.',
        risiko_perkiraan: 'Sedang',
        deltas: { kemampuan_taktis: 8, loyalitas_pasukan: 6, integritas: 3, dukungan_politik: -2 },
        outcomeText:
          'Peralihan berjalan dalam 12 menit tanpa kebocoran posisi brigade, meski perwira staf siber merasa perannya dilangkahi.',
      },
      {
        kode: 'D',
        teks: 'Tetap lanjutkan skenario pendaratan dengan komunikasi komando suara terbuka demi mengejar jadwal kunjungan VIP.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 5, kemampuan_taktis: -5, loyalitas_pasukan: -5, integritas: -2 },
        blocksPromotion: true,
        outcomeText:
          'Kunjungan VIP memang berlangsung tepat waktu, tetapi posisi tiga brigade terbaca bebas dan Panglima Komando Gabungan menegur keras.',
      },
    ],
  },
  {
    id: 'y9_c2_korupsi_konstruksi',
    tahun_dinas: '2050',
    kasus_tahun: 2,
    usia: 46,
    targetRankIndex: 9,
    pangkat: 'Brigadir Jenderal',
    jabatan: () => 'Kepala Staf Kodam (Kasdam)',
    lokasi_kerja: () => 'Medan, Sumatera Utara — Markas Kodam I / Selat Malaka',
    pendidikan: 'Lemhannas RI — Program Pendidikan Reguler',
    scene: {
      preset: 'RUANG_ATASAN',
      judul: 'Ladang Korupsi Pangkalan: Komisi Saham Proyek Infrastruktur',
      lokasi: 'Makodam Wilayah Barat, Medan',
      mood: 'wibawa_komando',
      hotspots: [
        {
          id: 'hs_berkas',
          label: 'Periksa RAB Pembangunan Pangkalan',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'berkas_intel',
          efek_teks: 'Konsorsium konstruksi menawarkan 10% nilai kontrak melalui perusahaan cangkang.',
        },
      ],
    },
    buildSituation: ({ lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nProyek pembangunan pangkalan pertahanan dan jaringan fiber optik Kodam senilai ratusan miliar dibuka. Konsorsium kontraktor besar menawarkan "komisi saham senyap" bernilai puluhan miliar melalui perusahaan kerabat jika Anda meloloskan spesifikasi beton dan kabel kelas dua.`,
    choices: [
      {
        kode: 'A',
        teks: 'Terima saham senyap lewat perusahaan kerabat (+Rp 4,5 M) untuk memperkuat pundi politik menuju bintang dua.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 8, integritas: -14, loyalitas_pasukan: -6 },
        saldoDelta: 4_500_000_000,
        isKorupsi: true,
        blocksPromotion: true,
        addFlag: 'korupsi_pangkalan_medan',
        outcomeText:
          'Nilai saham Rp 4,5 miliar masuk via perusahaan kerabat, namun retakan dinding gedung pangkalan baru menjadi bisik-bisik di jajaran staf.',
      },
      {
        kode: 'B',
        teks: 'Black-list kontraktor penyuap dan wajibkan lelang elektronik terbuka yang diawasi penuh BPKP.',
        risiko_perkiraan: 'Tinggi',
        deltas: { integritas: 8, kemampuan_taktis: 4, dukungan_politik: -5 },
        outcomeText:
          'Pangkalan terbangun kokoh sesuai standar tempur, namun konsorsium besar yang diblack-list memobilisasi lobi politik menjegal langkah Anda.',
      },
      {
        kode: 'C',
        teks: 'Tolak komisi dan bentuk tim penguji mutu Zeni internal untuk menekan kontraktor bekerja sesuai spesifikasi tanpa membatalkan tender.',
        risiko_perkiraan: 'Sedang',
        deltas: { integritas: 4, loyalitas_pasukan: 4, dukungan_politik: 1, kemampuan_taktis: 2 },
        outcomeText:
          'Kualitas beton dan kabel terselamatkan tanpa proses tender ulang, walau pelobi menilai Anda terlalu sulit diajak kompromi.',
      },
      {
        kode: 'D',
        teks: 'Tolak saham pribadi, tapi setujui pelonggaran spesifikasi beton non-struktural demi mengejar target peresmian pangkalan.',
        risiko_perkiraan: 'Sedang',
        deltas: { dukungan_politik: 5, integritas: -5, kemampuan_taktis: -2 },
        outcomeText:
          'Peresmian berlangsung cepat di depan pejabat pusat, namun kualitas pangkalan di beberapa bangunan pendukung menurun.',
      },
    ],
  },
  {
    id: 'y9_c3_nepotisme_kolonel',
    tahun_dinas: '2050',
    kasus_tahun: 3,
    usia: 46,
    targetRankIndex: 10,
    pangkat: 'Mayor Jenderal',
    jabatan: () => 'Ketua Dewan Mutasi Wilayah / Calon Pangdam',
    lokasi_kerja: () => 'Medan, Sumatera Utara — Markas Kodam I / Selat Malaka',
    pendidikan: 'Lemhannas RI — Lulusan',
    scene: {
      preset: 'RUANG_ATASAN',
      judul: 'Politik Jabatan: Titipan Kolonel untuk Posisi Danrem Strategis',
      lokasi: 'Ruang Rapat Pimpinan Kodam, Medan',
      mood: 'tegang_malam',
      hotspots: [
        {
          id: 'hs_peta',
          label: 'Tinjau Peta Penempatan Korem',
          aksi_visual: 'toggle_class',
          target_svg_id: 'peta_situasi',
          efek_teks: 'Korem tipe A menentukan jalur promosi langsung ke jajaran Perwira Tinggi.',
        },
      ],
    },
    buildSituation: ({ flags, lastOutcomeParagraph }) => {
      const debtNote = hasFlag(flags, 'nepotisme_brigjen')
        ? 'Patron politik yang dulu membantu Anda naik menjadi Brigjen kini menagih janji agar kerabatnya diloloskan menjadi Danrem strategis!'
        : 'Salah satu faksi pejabat tinggi pusat meminta Anda menempatkan keponakannya sebagai Danrem wilayah strategis, mendahului Kolonel tempur yang lebih senior.';
      return `${lastOutcomeParagraph}\n\nMenjelang penutupan tahun di Medan dan pengusulan bintang dua (Mayor Jenderal), Anda memimpin rapat penentuan Danrem tipe A. ${debtNote}`;
    },
    choices: [
      {
        kode: 'A',
        teks: 'Berikan kursi Danrem A kepada perwira terbaik, dan tawarkan posisi staf perencanaan kepada kandidat titipan.',
        risiko_perkiraan: 'Sedang',
        deltas: { dukungan_politik: 4, kemampuan_taktis: 4, integritas: 1, loyalitas_pasukan: -1 },
        outcomeText:
          'Komando Korem tetap di tangan perwira cakap, meski beberapa perwira staf heran melihat kandidat titipan tetap mendapat kursi strategis.',
      },
      {
        kode: 'B',
        teks: 'Loloskan kandidat titipan sebagai Danrem agar jalan Anda menjadi Pangdam bintang dua mulus.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 8, integritas: -9, loyalitas_pasukan: -7 },
        isNepotisme: true,
        addFlag: 'nepotisme_danrem',
        outcomeText:
          'Patron politik menepuk bahu Anda di rapat tertutup, namun dua Kolonel berprestasi mengajukan pensiun dini karena kecewa.',
      },
      {
        kode: 'C',
        teks: 'Minta Mabesad langsung memutuskan melalui asesmen terpusat agar Anda tidak memikul konflik faksi wilayah.',
        risiko_perkiraan: 'Sedang',
        deltas: { integritas: 3, kemampuan_taktis: 2, dukungan_politik: -2, loyalitas_pasukan: 2 },
        outcomeText:
          'Anda lolos dari tuduhan memihak, tetapi patron dan sebagian perwira menganggap Anda menghindari tanggung jawab keputusan pimpinan.',
      },
      {
        kode: 'D',
        teks: 'Tetapkan Kolonel tempur berprestasi berdasar meritokrasi meski patron politik mengancam menjegal bintang dua Anda.',
        risiko_perkiraan: 'Tinggi',
        deltas: { integritas: 7, loyalitas_pasukan: 6, dukungan_politik: -6 },
        outcomeText:
          'Moral jajaran komandan Korem meningkat tajam, walau patron politik marah dan sempat menahan berkas bintang dua Anda.',
      },
    ],
  },

  // ============================================================================
  // TAHUN 2053 (USIA 49) — MAYOR JENDERAL -> LETJEN — MAKASSAR/JAYAPURA (3 KASUS)
  // ============================================================================
  {
    id: 'y10_c1_megathrust',
    tahun_dinas: '2053',
    kasus_tahun: 1,
    usia: 49,
    targetRankIndex: 10,
    pangkat: 'Mayor Jenderal',
    jabatan: () => 'Panglima Komando Daerah Militer (Pangdam)',
    lokasi_kerja: () => 'Makassar / Pesisir Selatan — Makodam XIV',
    pendidikan: 'Lemhannas RI & Komando Strategis Wilayah',
    scene: {
      preset: 'BENCANA_ALAM',
      judul: 'Mutasi Pangdam: Siaga Nasional Bencana Megathrust',
      lokasi: 'Posko Utama Kodam Pesisir Selatan',
      mood: 'darurat_merah',
      hotspots: [
        {
          id: 'hs_heli',
          label: 'Kendali Jembatan Udara',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'tim_evakuasi',
          efek_teks: '120.000 pengungsi butuh pasokan pangan dan BBM darurat.',
        },
      ],
    },
    buildSituation: ({ actualRank, lokasiKerja, lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nPromosi dan mutasi menempatkan Anda sebagai ${actualRank} di ${lokasiKerja}. Gempa megathrust melumpuhkan pelabuhan sementara pengusaha menimbun stok BBM di tengah kepanikan warga.`,
    choices: [
      {
        kode: 'A',
        teks: 'Kerahkan batalyon Zeni membuka tiga jembatan darurat agar pasokan berjalan cepat tanpa gesekan hukum dengan penimbun.',
        risiko_perkiraan: 'Sedang',
        deltas: { kemampuan_taktis: 7, loyalitas_pasukan: 5, dukungan_politik: 2, integritas: -2 },
        outcomeText:
          'Jembatan bailey terbangun dalam rekor waktu dan melancarkan arus bantuan, walau spekulan BBM sempat lolos dari penindakan.',
      },
      {
        kode: 'B',
        teks: 'Utamakan pengamanan kawasan industri besar mitra bisnis agar ekonomi wilayah tidak terganggu.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 7, loyalitas_pasukan: -7, integritas: -7, kemampuan_taktis: -2 },
        blocksPromotion: true,
        outcomeText:
          'Kelambanan bantuan ke posko pengungsi memicu protes luas dan catatan merah dari Jakarta.',
      },
      {
        kode: 'C',
        teks: 'Bentuk Posko Terpadu Sipil-Militer, buka paksa gudang penimbunan BBM sesuai hukum darurat, dan kawal rakyat.',
        risiko_perkiraan: 'Sedang',
        deltas: { integritas: 7, loyalitas_pasukan: 7, kemampuan_taktis: 6, dukungan_politik: -4 },
        outcomeText:
          'Dalam 72 jam jalur logistik pulih dan rakyat bersorak, namun jaringan penimbun berjejaring melancarkan serangan balik politik.',
      },
      {
        kode: 'D',
        teks: 'Gunakan dana darurat Kodam plus sumbangan pribadi Rp 120 juta untuk mencarter tongkang sipil pengangkut beras dan BBM segera.',
        risiko_perkiraan: 'Sedang',
        deltas: { loyalitas_pasukan: 6, dukungan_politik: 4, integritas: 3, kemampuan_taktis: 2 },
        saldoDelta: -120_000_000,
        outcomeText:
          'Armada laut darurat tiba tepat waktu menyelamatkan ribuan pengungsi berkat pengorbanan finansial Anda.',
      },
    ],
  },
  {
    id: 'y10_c2_psn_politis',
    tahun_dinas: '2053',
    kasus_tahun: 2,
    usia: 49,
    targetRankIndex: 10,
    pangkat: 'Mayor Jenderal',
    jabatan: () => 'Panglima Komando Daerah Militer (Pangdam)',
    lokasi_kerja: () => 'Makassar / Pesisir Selatan — Makodam XIV',
    pendidikan: 'Lemhannas RI & Komando Strategis Wilayah',
    scene: {
      preset: 'DAERAH_KONFLIK',
      judul: 'Posisi Politis Pangdam: Konflik Proyek Strategis Nasional',
      lokasi: 'Zona Proyek Strategis Nasional, Wilayah Kodam',
      mood: 'tegang_malam',
      hotspots: [
        {
          id: 'hs_barikade',
          label: 'Pantau Posisi Aparat & Warga',
          aksi_visual: 'toggle_class',
          target_svg_id: 'barikade_tempur',
          efek_teks: 'Desakan elite pusat meminta pembebasan lahan selesai dalam 48 jam.',
        },
      ],
    },
    buildSituation: ({ lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nDalam jabatan Pangdam yang sangat politis, seorang menteri koordinator mendesak Anda mengerahkan pasukan tempur agar proyek investasi strategis nasional di wilayah Kodam segera beroperasi minggu ini, meski ganti rugi tanah adat belum tuntas.`,
    choices: [
      {
        kode: 'A',
        teks: 'Posisikan TNI sebagai penengah keamanan dialog antara tim proyek, pemda, dan tokoh adat tanpa menurunkan pasukan bersenjata.',
        risiko_perkiraan: 'Sedang',
        deltas: { kemampuan_taktis: 5, dukungan_politik: 4, integritas: 2, loyalitas_pasukan: -2 },
        outcomeText:
          'Dialog tripartit berjalan tertib hingga kompensasi disepakati, meski menteri sempat kesal karena proyek tertunda dua pekan.',
      },
      {
        kode: 'B',
        teks: 'Tolak pengerahan pasukan untuk penggusuran dan desak penyelesaian ganti rugi tanah adat yang adil terlebih dahulu.',
        risiko_perkiraan: 'Tinggi',
        deltas: { integritas: 7, loyalitas_pasukan: 6, dukungan_politik: -6, kemampuan_taktis: 2 },
        outcomeText:
          'Wilayah tetap damai tanpa pertumpahan darah, namun menteri koordinator melobi keras Istana memprotes sikap Anda.',
      },
      {
        kode: 'C',
        teks: 'Turunkan pasukan menekan warga agar target pemerintah pusat tercapai cepat demi kursi bintang tiga.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 8, loyalitas_pasukan: -8, integritas: -9, kemampuan_taktis: -2 },
        blocksPromotion: true,
        outcomeText:
          'Proyek segera berjalan, tetapi bentrokan aparat-warga menjadi sorotan nasional dan merusak moral prajurit.',
      },
      {
        kode: 'D',
        teks: 'Kirimkan hanya tim Zeni dan kesehatan tanpa senjata untuk membangun fasilitas desa pengganti sambil membekukan alat berat proyek.',
        risiko_perkiraan: 'Sedang',
        deltas: { loyalitas_pasukan: 5, integritas: 4, kemampuan_taktis: 3, dukungan_politik: -3 },
        outcomeText:
          'Pendekatan teritorial lembut meluluhkan hati tetua adat tanpa benturan fisik, walau kontraktor PSN mengeluhkan pembekuan alat.',
      },
    ],
  },
  {
    id: 'y10_c3_uji_kpk_irjen',
    tahun_dinas: '2053',
    kasus_tahun: 3,
    usia: 49,
    targetRankIndex: 11,
    pangkat: 'Letnan Jenderal',
    jabatan: () => 'Kandidat Panglima Kostrad / Wakasad',
    lokasi_kerja: () => 'Makassar / Pesisir Selatan — Makodam XIV',
    pendidikan: 'Dewan Pertimbangan Tinggi TNI',
    scene: {
      preset: 'ISTANA_PRESIDEN',
      judul: 'Sidang Uji Integritas KPK & Irjen Menuju Bintang Tiga',
      lokasi: 'Pusat Pemeriksaan Integritas Pejabat Tinggi, Jakarta',
      mood: 'darurat_merah',
      hotspots: [
        {
          id: 'hs_draf',
          label: 'Tinjau LHKPN & Jejak Karier',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'draf_kebijakan',
          efek_teks: 'Seluruh harta kekayaan, riwayat proyek, dan laporan nepotisme diperiksa tuntas.',
        },
      ],
    },
    buildSituation: ({ korupsiCount, nepotismeCount, lastOutcomeParagraph }) => {
      const scan =
        korupsiCount >= 2
          ? `BADAI SKANDAL: Tim gabungan KPK dan Irjen TNI menemukan ${korupsiCount} jejak proyek bermasalah dan transaksi tidak wajar sepanjang karier Anda!`
          : nepotismeCount >= 2
            ? `SOROTAN DEWAN: Rekam jejak Anda mencatat ${nepotismeCount} kali kontroversi nepotisme penempatan jabatan!`
            : 'Berkas LHKPN dan rekam jejak Anda masuk meja uji akhir menuju pangkat Letnan Jenderal (Bintang Tiga).';
      return `${lastOutcomeParagraph}\n\nMenutup tahun ke-10 pengabdian menuju pangkat Letnan Jenderal, seluruh kandidat wajib lolos penyaringan bersih KPK, PPATK, dan Irjen TNI. ${scan}`;
    },
    choices: [
      {
        kode: 'A',
        teks: 'Paparkan capaian nyata pembangunan satuan dan sistem pengawasan baru di wilayah komando Anda.',
        risiko_perkiraan: 'Sedang',
        deltas: { dukungan_politik: 4, kemampuan_taktis: 4, integritas: 2, loyalitas_pasukan: -1 },
        outcomeText:
          'Dewan menimbang keseimbangan antara kinerja operasional dan catatan administratif tanpa gejolak berarti.',
      },
      {
        kode: 'B',
        teks: 'Lakukan penyelesaian administratif tertutup atas kekeliruan dokumen staf di masa lalu tanpa membuka nama pelaku ke publik.',
        risiko_perkiraan: 'Sedang',
        deltas: { kemampuan_taktis: 5, dukungan_politik: 2, integritas: -3, loyalitas_pasukan: 2 },
        outcomeText:
          'Berkas administratif dibereskan senyap, tetapi penyidik KPK menandai adanya pemutihan prosedural yang kurang tuntas.',
      },
      {
        kode: 'C',
        teks: 'Gunakan lobi tingkat tinggi untuk membatasi ruang pemeriksaan demi mengamankan SK bintang tiga.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 4, integritas: -12, loyalitas_pasukan: -5 },
        isKorupsi: true,
        blocksPromotion: true,
        outcomeText:
          'Langkah membendung pemeriksa bocor ke publik dan menutup peluang Anda naik ke pangkat Letnan Jenderal.',
      },
      {
        kode: 'D',
        teks: 'Buka LHKPN secara transparan dan undang audit forensik menyeluruh PPATK serta Irjen atas seluruh aset dan kontrak Kodam.',
        risiko_perkiraan: 'Sedang',
        deltas: { integritas: 7, kemampuan_taktis: 4, loyalitas_pasukan: 3, dukungan_politik: -4 },
        outcomeText:
          'Keterbukaan total meyakinkan KPK dan Irjen atas kebersihan Anda, meski sejumlah rekan seangkatan merasa terancam oleh standar baru itu.',
      },
    ],
  },

  // ============================================================================
  // TAHUN 2055 (USIA 53) — LETNAN JENDERAL — WAKASAD / PANGKOSTRAD (3 KASUS)
  // ============================================================================
  {
    id: 'y11_c1_mabes_transisi',
    tahun_dinas: '2055',
    kasus_tahun: 1,
    usia: 53,
    targetRankIndex: 11,
    pangkat: 'Letnan Jenderal',
    jabatan: () => 'Wakil Kepala Staf AD (Wakasad) / Pangkostrad',
    lokasi_kerja: () => 'Mabesad & Kostrad, Jakarta Pusat',
    pendidikan: 'Dewan Pertimbangan Tinggi TNI AD',
    scene: {
      preset: 'ISTANA_PRESIDEN',
      judul: 'Perebutan Kursi KASAD: Faksi Internal Matra Darat',
      lokasi: 'Markas Besar TNI Angkatan Darat, Jakarta Pusat',
      mood: 'wibawa_komando',
      hotspots: [
        {
          id: 'hs_draf',
          label: 'Cek Peta Kekuatan Mabesad',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'draf_kebijakan',
          efek_teks: 'Faksi perwira tinggi mulai menggalang dukungan menjelang suksesi Kepala Staf Angkatan Darat.',
        },
      ],
    },
    buildSituation: ({ actualRank, usia, lokasiKerja, promosiTerhambat, lastOutcomeParagraph }) => {
      const sisa = Math.max(1, BATAS_USIA_PENSIUN - usia);
      const status = promosiTerhambat
        ? `Pada usia ${usia} tahun (tersisa ${sisa} tahun menuju pensiun 58 tahun), promosi Anda masih tertahan di pangkat ${actualRank}, namun Anda tetap ditarik dalam lingkaran staf pimpinan di ${lokasiKerja}.`
        : `Anda kini berkantor di ${lokasiKerja} pada usia ${usia} tahun menyandang pangkat ${actualRank} sebagai Wakasad/Pangkostrad—gerbang terdekat menuju Bintang Empat Kepala Staf Angkatan Darat (KASAD).`;
      return `${lastOutcomeParagraph}\n\n${status}\n\nMenjelang suksesi KASAD, dua kelompok perwira tinggi AD terbelah dalam perebutan pengaruh menuju Istana. Anda diminta menandatangani petisi dukungan terselubung terhadap salah satu kandidat politik agar jalur bintang empat Anda ikut diamankan.`;
    },
    choices: [
      {
        kode: 'A',
        teks: 'Jembatani komunikasi kedua kubu lewat forum profesional Dewan Kepangkatan AD agar roda organisasi tetap stabil.',
        risiko_perkiraan: 'Sedang',
        deltas: { dukungan_politik: 5, kemampuan_taktis: 4, integritas: 1, loyalitas_pasukan: -2 },
        outcomeText:
          'Polarisasi internal berhasil diredam di ruang rapat, walau perwira lapangan menganggap Anda bermain aman di tengah faksi.',
      },
      {
        kode: 'B',
        teks: 'Tolak petisi dan politik praktis di tubuh Mabesad; perintahkan seluruh jajaran fokus pada kesiapsiagaan tempur.',
        risiko_perkiraan: 'Sedang',
        deltas: { integritas: 7, loyalitas_pasukan: 6, dukungan_politik: -4, kemampuan_taktis: 2 },
        outcomeText:
          'Sikap negarawan Anda menuai respek prajurit lapangan, meski kedua faksi politik di Jakarta mulai menjaga jarak.',
      },
      {
        kode: 'C',
        teks: 'Dukung faksi terkuat secara diam-diam demi mengamankan promosi KASAD di Istana.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 8, integritas: -10, loyalitas_pasukan: -6 },
        blocksPromotion: true,
        outcomeText:
          'Keterlibatan politik praktis mencederai posisi netral Anda di mata senior dan Dewan Pertimbangan.',
      },
      {
        kode: 'D',
        teks: 'Usulkan panel penasihat independen purnawirawan jenderal bersih untuk mengawal transisi suksesi KASAD bebas dari petisi faksi.',
        risiko_perkiraan: 'Sedang',
        deltas: { integritas: 5, kemampuan_taktis: 5, dukungan_politik: -2, loyalitas_pasukan: 2 },
        outcomeText:
          'Pelibatan purnawirawan senior memaksa faksi politik menahan diri, walau sebagian elite partai merasa terpotong pengaruhnya.',
      },
    ],
  },
  {
    id: 'y11_c2_korupsi_triliunan',
    tahun_dinas: '2055',
    kasus_tahun: 2,
    usia: 53,
    targetRankIndex: 11,
    pangkat: 'Letnan Jenderal',
    jabatan: () => 'Wakil Kepala Staf AD (Wakasad) / Pangkostrad',
    lokasi_kerja: () => 'Mabesad & Kemhan, Jakarta Pusat',
    pendidikan: 'Dewan Pertimbangan Tinggi TNI AD',
    scene: {
      preset: 'ISTANA_PRESIDEN',
      judul: 'Ladang Korupsi Triliunan: Kontrak Tank & Satelit Komando Darat',
      lokasi: 'Kementerian Pertahanan & Mabesad',
      mood: 'darurat_merah',
      hotspots: [
        {
          id: 'hs_meja',
          label: 'Periksa Klausul Harga Satuan',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'meja_kabinet',
          efek_teks: 'Mark-up nilai kontrak mencapai Rp2,4 triliun dengan dalih dana taktis koalisi suksesi KASAD.',
        },
      ],
    },
    buildSituation: ({ lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nKontrak modernisasi kendaraan tempur Kostrad dan satelit taktis bernilai triliunan memasuki tahap final. Sejumlah pelobi koalisi kekuasaan menekan Anda agar meloloskan penggelembungan harga Rp2,4 triliun dengan janji dukungan suara bulat di Senayan untuk melantik Anda sebagai Kepala Staf Angkatan Darat (KASAD).`,
    choices: [
      {
        kode: 'A',
        teks: 'Terapkan mekanisme pembelian langsung antar-pemerintah (G-to-G) untuk memotong jalur perantara meski proses diplomasi lebih lambat.',
        risiko_perkiraan: 'Sedang',
        deltas: { kemampuan_taktis: 6, integritas: 5, dukungan_politik: -1, loyalitas_pasukan: 2 },
        outcomeText:
          'Skema G-to-G memangkas jalur rente secara elegan, walau broker pengadaan kecewa dan menarik dukungan di Senayan.',
      },
      {
        kode: 'B',
        teks: 'Loloskan kontrak dengan klausul mark-up demi modal dukungan koalisi parlemen menuju kursi KASAD (+Rp 8,5 M).',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 9, integritas: -15, loyalitas_pasukan: -6 },
        saldoDelta: 8_500_000_000,
        isKorupsi: true,
        blocksPromotion: true,
        addFlag: 'korupsi_satelit_mabes',
        outcomeText:
          'Dana sindikat Rp 8,5 miliar mendarat di rekening cangkang dan koalisi menguat sesaat, tetapi kebocoran harga kontrak memicu penyelidikan kejaksaan militer.',
      },
      {
        kode: 'C',
        teks: 'Pecah pengadaan dengan menunda komponen satelit mahal dan memprioritaskan ranpur dasar terlebih dahulu agar rente makelar gugur.',
        risiko_perkiraan: 'Sedang',
        deltas: { kemampuan_taktis: 3, integritas: 3, dukungan_politik: 2, loyalitas_pasukan: -3 },
        outcomeText:
          'Anggaran ranpur aman tanpa mark-up gila-gilaan, walau modernisasi satelit komando Kostrad terpaksa tertunda dua tahun.',
      },
      {
        kode: 'D',
        teks: 'Coret klausul penggelembungan harga Rp 2,4 triliun dan minta pendampingan langsung audit KPK serta BPK.',
        risiko_perkiraan: 'Tinggi',
        deltas: { integritas: 8, kemampuan_taktis: 5, loyalitas_pasukan: 3, dukungan_politik: -6 },
        outcomeText:
          'Negara selamat dari kerugian triliunan rupiah. Kartel pengadaan dan pelobi koalisi memusuhi Anda, namun pimpinan negara mencatat ketegasan moral Anda.',
      },
    ],
  },
  {
    id: 'y11_c3_kampanye_hitam',
    tahun_dinas: '2055',
    kasus_tahun: 3,
    usia: 53,
    targetRankIndex: 11,
    pangkat: 'Letnan Jenderal',
    jabatan: () => 'Wakil Kepala Staf AD (Wakasad) / Pangkostrad',
    lokasi_kerja: () => 'Mabesad, Jakarta Pusat',
    pendidikan: 'Dewan Pertimbangan Tinggi TNI AD',
    scene: {
      preset: 'RUANG_ATASAN',
      judul: 'Duel Kandidat Bintang Empat: Kampanye Hitam Rival AD',
      lokasi: 'Markas Besar TNI Angkatan Darat',
      mood: 'tegang_malam',
      hotspots: [
        {
          id: 'hs_berkas',
          label: 'Analisis Dokumen Bocoran',
          aksi_visual: 'toggle_class',
          target_svg_id: 'berkas_intel',
          efek_teks: 'Rival bintang tiga Anda (Letjen Kasum) membocorkan dokumen terpotong menjelang penunjukan KASAD.',
        },
      ],
    },
    buildSituation: ({ lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nMenutup tahun tugas di Mabesad, rival terkuat internal AD—Letjen Prabowo Nugroho (Kasum TNI) yang disokong faksi parlemen—membocorkan dokumen terpotong mengenai operasi masa lalu Anda untuk mengguncang kredibilitas tepat sebelum Presiden menunjuk Kepala Staf Angkatan Darat (KASAD) yang baru.`,
    choices: [
      {
        kode: 'A',
        teks: 'Rangkul para Pangdam dan komandan kesatuan untuk menunjukkan soliditas dukungan jajaran AD tanpa membuka konflik dokumen.',
        risiko_perkiraan: 'Sedang',
        deltas: { loyalitas_pasukan: 6, dukungan_politik: 4, integritas: 1, kemampuan_taktis: -1 },
        outcomeText:
          'Soliditas Pangdam memberi sinyal kuat ke Istana, meski rumor dokumen terpotong itu tidak pernah diklarifikasi tuntas.',
      },
      {
        kode: 'B',
        teks: 'Serahkan arsip lengkap yang sudah terverifikasi langsung kepada Dewan Pertimbangan Tinggi untuk membantah manipulasi dokumen.',
        risiko_perkiraan: 'Sedang',
        deltas: { integritas: 6, kemampuan_taktis: 5, loyalitas_pasukan: 4, dukungan_politik: -2 },
        outcomeText:
          'Fakta utuh meyakinkan Dewan Pertimbangan bahwa operasi Anda sah, meski faksi parlemen pendukung Letjen Kasum tetap menaruh dendam.',
      },
      {
        kode: 'C',
        teks: 'Lakukan serangan balik dengan membocorkan skandal pribadi rival ke media massa.',
        risiko_perkiraan: 'Tinggi',
        deltas: { integritas: -8, loyalitas_pasukan: -5, dukungan_politik: -4 },
        blocksPromotion: true,
        outcomeText:
          'Perang opini terbuka mencoreng wibawa perwira tinggi AD dan membuat Istana menunda pencalonan Anda.',
      },
      {
        kode: 'D',
        teks: 'Tuntut sidang Dewan Kehormatan Perwira untuk mengusut pemalsuan potongan dokumen rahasia oleh kubu Kasum.',
        risiko_perkiraan: 'Tinggi',
        deltas: { integritas: 7, loyalitas_pasukan: 5, kemampuan_taktis: 3, dukungan_politik: -5 },
        outcomeText:
          'Dewan Kehormatan menindak pembocor dokumen rahasia, namun ketegangan terbuka di puncak pimpinan AD membuat Istana sempat cemas.',
      },
    ],
  },

  // ============================================================================
  // TAHUN 2056 (USIA 55) — JENDERAL — KEPALA STAF ANGKATAN DARAT (KASAD) (3 KASUS)
  // ============================================================================
  {
    id: 'y12_c1_kasad_modernisasi',
    tahun_dinas: '2056',
    kasus_tahun: 1,
    usia: 55,
    targetRankIndex: 12,
    pangkat: 'Jenderal',
    jabatan: () => 'Kepala Staf Angkatan Darat (KASAD)',
    lokasi_kerja: () => 'Markas Besar TNI Angkatan Darat (Mabesad), Jakarta',
    pendidikan: 'Dewan Kepangkatan & Jabatan Tinggi TNI',
    scene: {
      preset: 'RUANG_ATASAN',
      judul: 'Benturan Tri-Matra: Perang Anggaran KASAD vs KSAL & KSAU',
      lokasi: 'Ruang Rapat Pimpinan Mabes TNI Cilangkap',
      mood: 'tegang_malam',
      hotspots: [
        {
          id: 'hs_berkas',
          label: 'Bandingkan Porsi Anggaran 3 Matra',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'berkas_intel',
          efek_teks: 'KSAL menuntut 45% anggaran untuk kapal selam, KSAU menuntut 40% untuk skuadron tempur.',
        },
      ],
    },
    buildSituation: ({ actualRank, usia, lokasiKerja, promosiTerhambat, lastOutcomeParagraph }) => {
      const earlyNote =
        usia <= 52
          ? ' lewat jalur percepatan karier di awal usia 50-an'
          : '';
      const rankLine = promosiTerhambat
        ? `Pada usia ${usia} tahun, Anda masih tertahan di pangkat ${actualRank} dalam lingkar pimpinan ${lokasiKerja}.`
        : `Pada usia ${usia} tahun${earlyNote}, Anda resmi menyandang empat bintang emas sebagai **Kepala Staf Angkatan Darat (KASAD)** di ${lokasiKerja}.`;
      return `${lastOutcomeParagraph}\n\n${rankLine}\n\nDalam Rapat Pimpinan TNI, benturan keras antar-matra pecah. **Laksamana TNI Hendra Prayitno (KSAL)** menuntut pemangkasan tajam anggaran rutin AD demi proyek kapal selam & fregat, sementara **Marsekal TNI Fadli Gunawan (KSAU)** menggandeng Komisi I DPR menyebut struktur pasukan darat "ketinggalan zaman dan terlalu boros". Padahal satuan infanteri perbatasan Anda masih kekurangan ranpur dan munisi modern.`;
    },
    choices: [
      {
        kode: 'A',
        teks: 'Tawarkan peta jalan pertahanan terpadu: pertahanan udara-maritim terintegrasi dengan baterai artileri pesisir & pasukan gerak cepat AD.',
        risiko_perkiraan: 'Sedang',
        deltas: { kemampuan_taktis: 6, dukungan_politik: 5, integritas: 3, loyalitas_pasukan: -1 },
        relasiDeltas: { atasan: 6, sejawat: 4, bawahan: 2 },
        outcomeText:
          'Proposal doktrin terintegrasi melunakkan AL dan AU, walau sebagian jenderal infanteri menilai porsi darat konvensional berkurang.',
      },
      {
        kode: 'B',
        teks: 'Ajukan reformasi efisiensi garnisun internal AD agar penghematan dialihkan murni ke alutsista tempur darat tanpa menyentuh hak prajurit.',
        risiko_perkiraan: 'Sedang',
        deltas: { integritas: 6, loyalitas_pasukan: 6, kemampuan_taktis: 5, dukungan_politik: -3 },
        relasiDeltas: { atasan: 5, sejawat: -2, bawahan: 7 },
        outcomeText:
          'Reformasi internal mematahkan kritik KSAU dan KSAL, namun pemangkasan birokrasi garnisun membuat pelobi proyek darat memusuhi Anda.',
      },
      {
        kode: 'C',
        teks: 'Gandeng kartel logistik darat dan politisi Senayan untuk memblokir pengesahan anggaran kapal selam KSAL dan jet tempur KSAU.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 7, integritas: -10, kemampuan_taktis: -4, loyalitas_pasukan: -5 },
        relasiDeltas: { atasan: -3, sejawat: -8, bawahan: -3 },
        blocksPromotion: true,
        addFlag: 'skandal_pengadaan_kasad',
        outcomeText:
          'Manuver blokade parlemen memicu kemarahan terbuka KSAL dan KSAU; Panglima TNI petahana memperingatkan Anda agar tidak memecah soliditas tri-matra.',
      },
      {
        kode: 'D',
        teks: 'Pangkas anggaran protokoler markas dan lelang aset lahan garnisun tidak produktif melalui Kemenkeu untuk membiayai ranpur modern.',
        risiko_perkiraan: 'Tinggi',
        deltas: { kemampuan_taktis: 5, integritas: 5, loyalitas_pasukan: 4, dukungan_politik: -4 },
        relasiDeltas: { atasan: 4, sejawat: -1, bawahan: 5 },
        outcomeText:
          'Penjualan aset idle secara legal mendanai baterai ranpur baru, walau kelompok penghuni lama fasilitas markas melancarkan kritik keras.',
      },
    ],
  },
  {
    id: 'y12_c2_kasad_sabotase_internal',
    tahun_dinas: '2056',
    kasus_tahun: 2,
    usia: 55,
    targetRankIndex: 12,
    pangkat: 'Jenderal',
    jabatan: () => 'Kepala Staf Angkatan Darat (KASAD)',
    lokasi_kerja: () => 'Markas Besar TNI Angkatan Darat (Mabesad), Jakarta',
    pendidikan: 'Dewan Kepangkatan & Jabatan Tinggi TNI',
    scene: {
      preset: 'ISTANA_PRESIDEN',
      judul: 'Sabotase Internal Mabesad & Tekanan Dana Citra',
      lokasi: 'Ruang Kerja KASAD, Mabesad Jakarta',
      mood: 'darurat_merah',
      hotspots: [
        {
          id: 'hs_meja',
          label: 'Telusuri Sumber Kebocoran Audit',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'meja_kabinet',
          efek_teks: 'Data kesiapan ranpur AD dibocorkan ke media dan kubu rival matra menjelang seleksi Wakil Panglima.',
        },
      ],
    },
    buildSituation: ({ lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nMenjelang dibukanya seleksi **Wakil Panglima TNI**, faksi internal AD yang kecewa karena disingkirkan dari proyek logistik membocorkan dokumen kesiapan tempur matra darat ke media dan lingkaran **KSAL/KSAU**. Di tengah krisis citra tersebut, seorang pengusaha pertahanan menyodorkan "dana pengamanan media" Rp 4,5 miliar agar opini publik berbalik menyerang matra laut dan udara.`,
    choices: [
      {
        kode: 'A',
        teks: 'Lakukan konsolidasi senyap para Pangkotama AD untuk membenahi kesiapan gudang tanpa menyulut kegaduhan di pers.',
        risiko_perkiraan: 'Sedang',
        deltas: { loyalitas_pasukan: 6, kemampuan_taktis: 4, dukungan_politik: 3, integritas: -1 },
        relasiDeltas: { atasan: 5, sejawat: 5, bawahan: 4 },
        outcomeText:
          'Kesiapan satuan darat pulih dalam senyap, walau publik masih bertanya-tanya siapa pembocor rahasia negara sebelumnya.',
      },
      {
        kode: 'B',
        teks: 'Undang Komisi I DPR bersama perwakilan KSAL dan KSAU meninjau langsung gudang alutsista AD untuk mematahkan rumor.',
        risiko_perkiraan: 'Sedang',
        deltas: { integritas: 6, kemampuan_taktis: 4, dukungan_politik: 1, loyalitas_pasukan: -3 },
        relasiDeltas: { atasan: 5, sejawat: 5, bawahan: -1 },
        outcomeText:
          'Transparansi lintas matra membuktikan kesiapan fisik ranpur, meski sejumlah komandan satuan darat kesal pangkalan dibuka bagi matra lain.',
      },
      {
        kode: 'C',
        teks: 'Terima Rp 4,5 miliar dana pengusaha untuk kampanye balasan memojokkan proyek alutsista KSAL dan KSAU di media.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 8, integritas: -14, loyalitas_pasukan: -6 },
        relasiDeltas: { atasan: -3, sejawat: -8, bawahan: -6 },
        saldoDelta: 4_500_000_000,
        isKorupsi: true,
        blocksPromotion: true,
        addFlag: 'skandal_pengadaan_kasad',
        outcomeText:
          'Saldo bertambah Rp 4,5 miliar dan perang berita meledak, tetapi aliran dana buzzer serta penggelembungan media terendus inspektorat.',
      },
      {
        kode: 'D',
        teks: 'Tolak Rp 4,5 miliar, proses hukum pembocor rahasia negara, dan publikasikan audit perbaikan kesiapan alutsista secara terbuka.',
        risiko_perkiraan: 'Sedang',
        deltas: { integritas: 7, kemampuan_taktis: 5, loyalitas_pasukan: 5, dukungan_politik: -4 },
        relasiDeltas: { atasan: 6, sejawat: 2, bawahan: 6 },
        outcomeText:
          'Wibawa Mabesad pulih di hadapan Presiden dan prajurit, namun pengusaha terkait mencabut dukungannya dan mengerahkan pelobi menyerang Anda.',
      },
    ],
  },
  {
    id: 'y12_c3_kasad_seleksi_wakil',
    tahun_dinas: '2056',
    kasus_tahun: 3,
    usia: 55,
    targetRankIndex: 12,
    pangkat: 'Jenderal',
    jabatan: () => 'Kepala Staf Angkatan Darat (KASAD)',
    lokasi_kerja: () => 'Istana Negara & Mabes TNI Cilangkap, Jakarta',
    pendidikan: 'Dewan Pertimbangan Tinggi TNI',
    scene: {
      preset: 'ISTANA_PRESIDEN',
      judul: 'Perebutan Kursi Wakil Panglima TNI: Manuver Blok Matra',
      lokasi: 'Mabes TNI Cilangkap & Istana Negara',
      mood: 'wibawa_komando',
      hotspots: [
        {
          id: 'hs_draf',
          label: 'Tinjau Peta Dukungan Komisi I & Istana',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'draf_kebijakan',
          efek_teks: 'Jabatan Wakil Panglima TNI menjadi gerbang terakhir sebelum penentuan Panglima TNI tunggal.',
        },
      ],
    },
    buildSituation: ({ usia, lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nMenutup penugasan sebagai KASAD pada usia ${usia} tahun, Presiden membuka posisi strategis **Wakil Panglima TNI** di Mabes Cilangkap sebagai penyeimbang komando lintas matra menjelang pensiun Panglima TNI petahana. **KSAL (Laksamana Hendra)** dan **KSAU (Marsekal Fadli)** bersatu sementara di balik layar: keduanya mendesak Istana agar kursi Wakil Panglima tidak lagi diisi jenderal Angkatan Darat dengan alasan pemerataan giliran.`,
    choices: [
      {
        kode: 'A',
        teks: 'Lakukan lobi konstitusional ke Komisi I DPR dan Panglima petahana dengan jaminan porsi adil bagi AL dan AU di struktur staf gabungan.',
        risiko_perkiraan: 'Sedang',
        deltas: { dukungan_politik: 5, kemampuan_taktis: 4, integritas: 2, loyalitas_pasukan: -2 },
        relasiDeltas: { atasan: 6, sejawat: 4, bawahan: 2 },
        outcomeText:
          'Formula pembagian staf gabungan meredam blok maritim dan udara, walau perwira AD merasa kursi komando terbagi.',
      },
      {
        kode: 'B',
        teks: 'Sajikan rekor kesiapsiagaan operasi darat-maritim-udara terpadu dan buktikan AD paling siap memimpin komando gabungan di masa krisis.',
        risiko_perkiraan: 'Sedang',
        deltas: { kemampuan_taktis: 6, integritas: 5, loyalitas_pasukan: 5, dukungan_politik: -1 },
        relasiDeltas: { atasan: 7, sejawat: 3, bawahan: 6 },
        outcomeText:
          'Rekam jejak komando lapangan dan naskah strategis lintas matra meyakinkan Presiden, meski KSAL dan KSAU masih menggerutu di belakang.',
      },
      {
        kode: 'C',
        teks: 'Ikat kesepakatan jabatan wakil dan jatah komisi pengadaan dengan pemimpin koalisi DPR untuk menekan Istana.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 8, integritas: -12, loyalitas_pasukan: -6 },
        relasiDeltas: { atasan: 2, sejawat: -7, bawahan: -6 },
        isNepotisme: true,
        blocksPromotion: true,
        addFlag: 'koalisi_jegal_matra',
        outcomeText:
          'Tekanan transaksional parlemen membangkitkan kecurigaan Istana dan memicu kemarahan perwira junior di jajaran komando.',
      },
      {
        kode: 'D',
        teks: 'Tawarkan kompromi strategis: relakan dua jabatan direktur operasi gabungan diisi perwira AL dan AU demi dukungan bulat di rapat pimpinan.',
        risiko_perkiraan: 'Sedang',
        deltas: { dukungan_politik: 6, kemampuan_taktis: 3, integritas: 3, loyalitas_pasukan: -4 },
        relasiDeltas: { atasan: 5, sejawat: 6, bawahan: -3 },
        outcomeText:
          'Dukungan lintas matra mengamankan SK Wakil Panglima Anda, namun para Pangdam AD menyayangkan hilangnya dua pos inti.',
      },
    ],
  },

  // ============================================================================
  // TAHUN 2057 (USIA 57 -> PENSIUN 58) — WAKIL PANGLIMA TNI — DUEL VS KSAL & KSAU (3 KASUS)
  // ============================================================================
  {
    id: 'y13_c1_wakil_krisis_trimatra',
    tahun_dinas: '2057',
    kasus_tahun: 1,
    usia: 57,
    targetRankIndex: 12,
    pangkat: 'Jenderal',
    jabatan: () => 'Wakil Panglima TNI',
    lokasi_kerja: () => 'Markas Besar TNI Cilangkap, Jakarta Timur',
    pendidikan: 'Komando Gabungan Strategis Nasional',
    scene: {
      preset: 'DAERAH_KONFLIK',
      judul: 'Krisis Selat Strategis: Benturan Komando Wakil Panglima vs KSAL & KSAU',
      lokasi: 'Pusat Komando Operasi Gabungan Mabes TNI Cilangkap',
      mood: 'darurat_merah',
      hotspots: [
        {
          id: 'hs_titik',
          label: 'Pantau Pergerakan Armada & Skuadron',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'titik_taktis',
          efek_teks: 'KSAL menolak integrasi radar pantai AD, sementara KSAU meminta izin tembak sepihak di udara.',
        },
      ],
    },
    buildSituation: ({ actualRank, usia, lokasiKerja, promosiTerhambat, lastOutcomeParagraph }) => {
      const sisa = Math.max(1, BATAS_USIA_PENSIUN - usia);
      const posisi = promosiTerhambat
        ? `Pada usia ${usia} tahun (tersisa ${sisa} tahun menuju batas pensiun 58 tahun), pengangkatan Wakil Panglima TNI Anda tertahan di pangkat ${actualRank}, namun Anda dipanggil masuk ruang krisis.`
        : `Menjabat sebagai **Wakil Panglima TNI** di ${lokasiKerja} pada usia ${usia} tahun (tersisa ${sisa} tahun sebelum batas pensiun 58), seluruh otoritas koordinasi lintas matra kini bertumpu pada pundak Anda.`;
      return `${lastOutcomeParagraph}\n\n${posisi}\n\nKrisis kedaulatan pecah di Selat Natuna-Sulawesi: gugus kapal asing dan drone intai memasuki zona sengketa. **Laksamana TNI (KSAL)** mengklaim kendali eksklusif operasi laut dan menolak perintah integrasi radar rudal pantai AD, sementara **Marsekal TNI (KSAU)** mendesak otorisasi intersepsi tembakan peringatan sepihak tanpa perlindungan komando darat. Bila operasi gagal atau jatuh korban, KSAL dan KSAU siap menjadikannya dalih menjatuhkan Anda di depan Presiden.`;
    },
    choices: [
      {
        kode: 'A',
        teks: 'Bentuk sel koordinasi langsung dengan panglima armada laut dan panglima komando udara lapangan sambil melapor berkala ke Presiden.',
        risiko_perkiraan: 'Sedang',
        deltas: { dukungan_politik: 5, kemampuan_taktis: 5, integritas: 2, loyalitas_pasukan: -1 },
        relasiDeltas: { atasan: 6, sejawat: 5, bawahan: 2 },
        outcomeText:
          'Sinergi perwira operasional di lapangan berjalan mulus, meski KSAL dan KSAU tersinggung karena jalur birokrasi stafnya dilangkahi.',
      },
      {
        kode: 'B',
        teks: 'Setujui desakan intersepsi agresif sepihak agar terlihat paling tegas di mata nasionalis tanpa menunggu sinkronisasi laut-darat.',
        risiko_perkiraan: 'Tinggi',
        deltas: { kemampuan_taktis: -7, dukungan_politik: -8, integritas: -4 },
        relasiDeltas: { atasan: -7, sejawat: -6, bawahan: -4 },
        blocksPromotion: true,
        outcomeText:
          'Nyaris terjadi salah tembak akibat ketiadaan sinkronisasi radar laut-darat; KSAL dan KSAU langsung menyalahkan koordinasi Anda di Istana.',
      },
      {
        kode: 'C',
        teks: 'Pegang kendali komando gabungan penuh: wajibkan satu jaringan radar AD–AL–AU dan terapkan aturan pelibatan terukur di bawah otoritas Wakil Panglima.',
        risiko_perkiraan: 'Sedang',
        deltas: { kemampuan_taktis: 7, integritas: 5, loyalitas_pasukan: 5, dukungan_politik: -2 },
        relasiDeltas: { atasan: 6, sejawat: 2, bawahan: 6 },
        outcomeText:
          'Wibawa komando terpadu mengurung pergerakan asing tanpa insiden senjata. KSAL dan KSAU terpaksa mengakui otoritas Anda meski tidak senang.',
      },
      {
        kode: 'D',
        teks: 'Buka saluran hotline de-eskalasi militer serta tarik mundur baterai pantai 20 mil sementara membayangi armada asing lewat drone.',
        risiko_perkiraan: 'Sedang',
        deltas: { dukungan_politik: 3, integritas: 4, kemampuan_taktis: 2, loyalitas_pasukan: -3 },
        relasiDeltas: { atasan: 4, sejawat: 3, bawahan: -2 },
        outcomeText:
          'Insiden bersenjata terhindarkan dan diplomat lega, namun kelompok garis keras di parlemen menilai sikap Anda kurang menggertak.',
      },
    ],
  },
  {
    id: 'y13_c2_wakil_perang_lobi_kasal_kasau',
    tahun_dinas: '2057',
    kasus_tahun: 2,
    usia: 57,
    targetRankIndex: 12,
    pangkat: 'Jenderal',
    jabatan: () => 'Wakil Panglima TNI',
    lokasi_kerja: () => 'Kompleks Parlemen Senayan & Istana Negara, Jakarta',
    pendidikan: 'Dewan Pertimbangan Tinggi TNI',
    scene: {
      preset: 'ISTANA_PRESIDEN',
      judul: 'Perang Terbuka Bursa Panglima TNI: Manuver KSAL & KSAU',
      lokasi: 'Kompleks Parlemen Senayan & Istana Negara',
      mood: 'tegang_malam',
      hotspots: [
        {
          id: 'hs_meja',
          label: 'Pantau Peta Lobi Kaukus Maritim & Dirgantara',
          aksi_visual: 'toggle_class',
          target_svg_id: 'meja_kabinet',
          efek_teks: 'KSAL menggalang kaukus maritim, KSAU menggandeng kartel dirgantara—keduanya melobi DPR menolak kandidat AD.',
        },
      ],
    },
    buildSituation: ({ lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nPertarungan memperebutkan kursi **Panglima TNI** mencapai titik didih. **Laksamana TNI Hendra Prayitno (KSAL)** meluncurkan kampanye "Wajib Giliran Matra Laut demi Poros Maritim" disokong taipan pelabuhan, sementara **Marsekal TNI Fadli Gunawan (KSAU)** mengerahkan jaringan pelobi industri dirgantara untuk menjegal Wakil Panglima berlatar belakang Darat di Komisi I DPR.\n\nDi tengah kepungan lobi dua matra tersebut, sebuah koalisi ketua fraksi Senayan dan konsorsium konglomerat menawarkan kontrak dana taktis Rp 6 miliar dan garansi pengesahan Panglima TNI—asal Anda menandatangani pembagian jatah proyek alutsista dan posisi perwira titipan pasca-dilantik.`,
    choices: [
      {
        kode: 'A',
        teks: 'Rangkul jajaran perwira senior AL dan AU lewat pakta profesional pembagian anggaran modernisasi yang transparan di hadapan Komisi I DPR.',
        risiko_perkiraan: 'Sedang',
        deltas: { dukungan_politik: 6, kemampuan_taktis: 5, integritas: 3, loyalitas_pasukan: -2 },
        relasiDeltas: { atasan: 6, sejawat: 6, bawahan: 2 },
        outcomeText:
          'Komitmen keterbukaan anggaran memecah blokade KSAL dan KSAU di Senayan, meski sebagian perwira darat merasa porsi belanja AD terpotong.',
      },
      {
        kode: 'B',
        teks: 'Ajukan pakta giliran terhormat di hadapan Presiden: komitmen mendorong suksesi Panglima dari matra AL atau AU setelah satu masa bakti reformasi tri-matra.',
        risiko_perkiraan: 'Sedang',
        deltas: { dukungan_politik: 5, integritas: 4, kemampuan_taktis: 3, loyalitas_pasukan: -2 },
        relasiDeltas: { atasan: 6, sejawat: 5, bawahan: 1 },
        outcomeText:
          'Janji rotasi yang bermartabat meredakan ketegangan matra laut dan udara, walau kelompok loyalis darat menganggap Anda terlalu cepat mengalah.',
      },
      {
        kode: 'C',
        teks: 'Terima dukungan dana Rp 6 miliar dan janjikan jatah kontrak strategis kepada konglomerat & fraksi DPR untuk membungkam manuver KSAL dan KSAU.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 10, integritas: -14, loyalitas_pasukan: -8 },
        relasiDeltas: { atasan: 4, sejawat: -8, bawahan: -9 },
        saldoDelta: 6_000_000_000,
        isKorupsi: true,
        isNepotisme: true,
        blocksPromotion: true,
        addFlag: 'koalisi_jegal_matra',
        outcomeText:
          'Uang Rp 6 miliar masuk pundi pribadi dan suara fraksi Senayan terkunci melawan KSAL serta KSAU—namun bau transaksi kotor memicu kemarahan prajurit bawah.',
      },
      {
        kode: 'D',
        teks: 'Tolak transaksi Senayan Rp 6 miliar; tegaskan di depan Presiden dan publik bahwa Panglima TNI harus dipilih berdasar rekam jejak terpadu, bukan bagi-bagi proyek.',
        risiko_perkiraan: 'Sedang',
        deltas: { integritas: 8, loyalitas_pasukan: 6, kemampuan_taktis: 4, dukungan_politik: -4 },
        relasiDeltas: { atasan: 6, sejawat: 2, bawahan: 7 },
        addFlag: 'meritokrasi_murni',
        outcomeText:
          'Sikap bersih dan lugas Anda mendapat simpati rakyat dan prajurit lintas matra, meski ketua fraksi yang ditolak langsung berbalik menyokong rival Anda.',
      },
    ],
  },
  {
    id: 'y13_c3_sidang_panglima_tni',
    tahun_dinas: '2057',
    kasus_tahun: 3,
    usia: 57,
    targetRankIndex: 12,
    pangkat: 'Jenderal',
    jabatan: () => 'Wakil Panglima TNI / Kandidat Panglima TNI',
    lokasi_kerja: () => 'Istana Negara, Jakarta Pusat',
    pendidikan: 'Dewan Pertimbangan Tinggi TNI & Uji Kelayakan DPR',
    scene: {
      preset: 'ISTANA_PRESIDEN',
      judul: 'Sidang Penentuan Panglima TNI: Duel Akhir vs KSAL & KSAU',
      lokasi: 'Ruang Garuda, Istana Negara',
      mood: 'cerah_resmi',
      hotspots: [
        {
          id: 'hs_draf',
          label: 'Paparan Visi Tri-Matra Nusantara',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'draf_kebijakan',
          efek_teks: 'Presiden menentukan satu nama antara Anda (Wakil Panglima), Laksamana (KSAL), atau Marsekal (KSAU).',
        },
      ],
    },
    buildSituation: ({ actualRank, usia, promosiTerhambat, korupsiCount, nepotismeCount, lastOutcomeParagraph }) => {
      const rankSummary =
        actualRank === 'Jenderal'
          ? promosiTerhambat
            ? `Pada usia ${usia} tahun, meski menyandang pangkat Jenderal, posisi Wakil Panglima Anda sempat tertahan dinamika rivalitas—kini menjadi kesempatan terakhir Anda menantang kandidat KSAL dan KSAU.`
            : `Sebagai Jenderal Bintang Empat pada usia ${usia} tahun (mantan KASAD & Wakil Panglima TNI), Anda duduk sejajar dengan Laksamana TNI (KSAL) dan Marsekal TNI (KSAU) pada seleksi final Panglima TNI.`
          : `Pada usia ${usia} tahun menuju batas pensiun 58 tahun, pangkat Anda masih tertahan di ${actualRank}. Anda hadir dalam sidang penentuan terakhir tanpa menyandang bintang empat penuh.`;
      const recordSummary =
        korupsiCount > 0 || nepotismeCount > 0 || promosiTerhambat
          ? 'Dewan Pertimbangan dan Presiden menelaah tajam seluruh rekam jejak hambatan, audit kekayaan, serta gesekan Anda dengan KSAL dan KSAU.'
          : 'Dewan mencatat rekam jejak Anda bersih dari skandal korupsi maupun nepotisme sepanjang pengabdian dari tingkat peleton hingga Mabes.';
      return `${lastOutcomeParagraph}\n\n${rankSummary}\n\n${recordSummary} Di hadapan Presiden RI—dengan tatapan tajam dari Laksamana KSAL dan Marsekal KSAU di kursi sebelah—Anda menyampaikan sikap penutup sebelum Keppres Pengangkatan Panglima TNI ditandatangani.`;
    },
    choices: [
      {
        kode: 'A',
        teks: 'Tekankan jaminan stabilitas komando lintas angkatan, diplomasi pertahanan maritim-udara, dan sinergi penuh dengan Parlemen.',
        risiko_perkiraan: 'Sedang',
        deltas: { dukungan_politik: 6, kemampuan_taktis: 4, integritas: 2, loyalitas_pasukan: -1 },
        relasiDeltas: { atasan: 7, sejawat: 4, bawahan: 2 },
        outcomeText:
          'Ketegasan diplomatis Anda meyakinkan Istana dan parlemen mengenai stabilitas kendali tiga matra.',
      },
      {
        kode: 'B',
        teks: 'Aktifkan kesepakatan tertutup koalisi oligarki-parlemen dengan jaminan proyek Rp 3,5 miliar agar Presiden mengesampingkan KSAL dan KSAU.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 8, integritas: -14, loyalitas_pasukan: -7 },
        relasiDeltas: { atasan: 2, sejawat: -8, bawahan: -8 },
        saldoDelta: 3_500_000_000,
        isKorupsi: true,
        isNepotisme: true,
        blocksPromotion: true,
        addFlag: 'koalisi_jegal_matra',
        outcomeText:
          'Tekanan koalisi uang Rp 3,5 miliar mengguncang meja sidang Istana—apakah cukup memaksa pelantikan Anda atau justru menjadi bumerang penutup karier?',
      },
      {
        kode: 'C',
        teks: 'Usulkan mekanisme Dewan Pertahanan Presiden bersama KSAL dan KSAU yang memberi hak verifikasi silang anggaran modernisasi antar-matra.',
        risiko_perkiraan: 'Sedang',
        deltas: { dukungan_politik: 4, kemampuan_taktis: 4, integritas: 4, loyalitas_pasukan: -3 },
        relasiDeltas: { atasan: 6, sejawat: 6, bawahan: -1 },
        outcomeText:
          'Usulan tata kelola kolektif membuat KSAL dan KSAU lebih tenang menerima kepemimpinan Anda, walau komando terasa lebih terbagi.',
      },
      {
        kode: 'D',
        teks: 'Paparkan doktrin Tri-Matra Terpadu Nusantara, audit bersih alutsista darat-laut-udara, dan perlindungan kesejahteraan seluruh prajurit.',
        risiko_perkiraan: 'Sedang',
        deltas: { integritas: 6, loyalitas_pasukan: 6, kemampuan_taktis: 5, dukungan_politik: -2 },
        relasiDeltas: { atasan: 7, sejawat: 3, bawahan: 6 },
        outcomeText:
          'Paparan visi Tri-Matra Anda menjawab tuntas keraguan antar-matra dengan berwibawa tanpa transaksi politik apa pun.',
      },
    ],
  },
];

interface PromotionEvaluation {
  nextRankIndex: number;
  promosiTerhambat: boolean;
  promotionStatus: 'PROMOTED' | 'ACCELERATED' | 'BLOCKED' | 'MAINTAINED';
  promotionMessage: string;
  usedPoliticalOverride?: boolean;
}

function getRankThreshold(targetRankIdx: number): PromotionStageSpec {
  const clamped = Math.max(1, Math.min(14, targetRankIdx));
  return PROMOTION_SPECS[clamped] ?? PROMOTION_SPECS[3];
}

function scaleStatDeltaForRank(
  rawDelta: number,
  currentStat: number,
  rankIndex: number,
): number {
  if (rawDelta === 0) return 0;
  const profile = getRankDifficultyProfile(rankIndex);
  if (rawDelta > 0) {
    const statTaper =
      currentStat >= 88
        ? 0.45
        : currentStat >= 78
          ? 0.65
          : currentStat >= 68
            ? 0.82
            : 1.0;
    return Math.max(1, Math.round(rawDelta * profile.gainFactor * statTaper));
  }
  return Math.round(rawDelta * profile.penaltyFactor);
}

function scaleRelasiDeltasForRank(
  rawRelasi: RelasiKomando,
  rankIndex: number,
): RelasiKomando {
  const profile = getRankDifficultyProfile(rankIndex);
  const scaleOne = (val: number) => {
    if (val < 0) {
      return Math.max(-18, Math.round(val * profile.relationPenaltyFactor));
    }
    if (val > 0 && rankIndex >= 8) {
      return Math.max(1, Math.round(val * (rankIndex >= 11 ? 0.8 : 0.9)));
    }
    return val;
  };
  return {
    atasan: scaleOne(rawRelasi.atasan),
    sejawat: scaleOne(rawRelasi.sejawat),
    bawahan: scaleOne(rawRelasi.bawahan),
  };
}

function computeRelasiDeltas(params: {
  stageId: string;
  deltas: {
    integritas: number;
    loyalitas_pasukan: number;
    kemampuan_taktis: number;
    dukungan_politik: number;
  };
  explicitRelasi?: Partial<RelasiKomando>;
  isKorupsi: boolean;
  isNepotisme: boolean;
  blocksPromotion: boolean;
  acceleratesPromotion: boolean;
  addFlag?: string;
}): RelasiKomando {
  const {
    stageId,
    deltas,
    explicitRelasi,
    isKorupsi,
    isNepotisme,
    blocksPromotion,
    acceleratesPromotion,
    addFlag,
  } = params;

  if (explicitRelasi) {
    return {
      atasan: explicitRelasi.atasan ?? 0,
      sejawat: explicitRelasi.sejawat ?? 0,
      bawahan: explicitRelasi.bawahan ?? 0,
    };
  }

  // 1. Atasan Langsung approval
  let atasan = Math.round(
    deltas.dukungan_politik * 0.75 +
      deltas.kemampuan_taktis * 0.45 +
      (acceleratesPromotion ? 4 : 0),
  );
  if (isNepotisme) {
    atasan += 4;
  }
  if (isKorupsi && (stageId.includes('audit') || stageId.includes('kpk') || stageId.includes('sidang'))) {
    atasan -= 8;
  } else if (blocksPromotion && deltas.dukungan_politik <= 2) {
    atasan -= 4;
  }
  if (
    addFlag === 'anti_korupsi_danton' ||
    addFlag === 'anti_nepotisme_ton' ||
    addFlag === 'jaga_dana_latihan' ||
    addFlag === 'tolak_lobi_akmil'
  ) {
    atasan = Math.min(atasan, -4);
  }
  atasan = Math.max(-12, Math.min(10, atasan));

  // 2. Teman Sejawat / Letting approval
  let sejawat = Math.round(
    deltas.integritas * 0.35 +
      deltas.kemampuan_taktis * 0.35 +
      deltas.dukungan_politik * 0.25,
  );
  if (isNepotisme) {
    sejawat -= 8;
  }
  if (isKorupsi) {
    sejawat -= 5;
  }
  if (blocksPromotion && !isNepotisme && !isKorupsi) {
    sejawat -= 4;
  }
  if (addFlag === 'bina_bintara_senior' || addFlag === 'meritokrasi_murni') {
    sejawat += 3;
  }
  sejawat = Math.max(-12, Math.min(10, sejawat));

  // 3. Bawahan Langsung approval
  let bawahan = Math.round(
    deltas.loyalitas_pasukan * 0.8 +
      deltas.integritas * 0.3 +
      deltas.kemampuan_taktis * 0.2,
  );
  if (isKorupsi) {
    bawahan = Math.min(bawahan, -5);
  }
  if (isNepotisme) {
    bawahan = Math.min(bawahan, -6);
  }
  bawahan = Math.max(-12, Math.min(10, bawahan));

  return { atasan, sejawat, bawahan };
}

function evaluateTransitionPromotion(params: {
  matra?: MatraTNI;
  currentRankIndex: number;
  currentStage: StageTemplate;
  nextStage: StageTemplate;
  stats: StatistikPemain;
  relasi: RelasiKomando;
  flags: string[];
  deltas: {
    integritas: number;
    loyalitas_pasukan: number;
    kemampuan_taktis: number;
    dukungan_politik: number;
  };
  caseBlocksPromotion: boolean;
  caseIsTransactional: boolean;
  acceleratesPromotion: boolean;
  currentPromosiTerhambat: boolean;
  yearBlockedCount: number;
  korupsiCount: number;
  nepotismeCount: number;
}): PromotionEvaluation {
  const {
    currentRankIndex,
    currentStage,
    nextStage,
    stats,
    relasi,
    flags,
    deltas,
    caseBlocksPromotion,
    caseIsTransactional,
    acceleratesPromotion,
    currentPromosiTerhambat,
    yearBlockedCount,
    korupsiCount,
    nepotismeCount,
  } = params;

  const activeMatra = normalizeMatra(params.matra);
  const matraMeta = MATRA_META[activeMatra];
  const matraRivals = getMatraRivals(activeMatra);

  const avg =
    (stats.integritas +
      stats.loyalitas_pasukan +
      stats.kemampuan_taktis +
      stats.dukungan_politik) /
    4;
  const minStat = Math.min(
    stats.integritas,
    stats.loyalitas_pasukan,
    stats.kemampuan_taktis,
    stats.dukungan_politik,
  );
  const netDelta =
    deltas.integritas +
    deltas.loyalitas_pasukan +
    deltas.kemampuan_taktis +
    deltas.dukungan_politik;

  const network = computePoliticalNetwork({
    stats,
    relasi,
    flags,
    korupsiCount,
    nepotismeCount,
    rankIndex: currentRankIndex,
    matra: activeMatra,
  });
  const politicalOverride = canUsePoliticalOverride({
    stats,
    relasi,
    network,
    korupsiCount,
    nepotismeCount,
    rankIndex: currentRankIndex,
  });

  const currentRankName = getMatraRankName(currentRankIndex, activeMatra);
  const isNewYear = nextStage.tahun_dinas !== currentStage.tahun_dinas;
  const isCadetTrack = currentRankIndex < 3 && nextStage.targetRankIndex <= 3;

  // Within the same year: promote only on cadet step OR fast-track acceleration
  if (!isNewYear && !isCadetTrack) {
    const blockedByCase =
      (caseBlocksPromotion && !(politicalOverride && caseIsTransactional)) ||
      (netDelta < -4 && !politicalOverride);

    if (blockedByCase) {
      return {
        nextRankIndex: currentRankIndex,
        promosiTerhambat: true,
        promotionStatus: 'BLOCKED',
        promotionMessage: `Catatan negatif pada kasus ${currentStage.kasus_tahun}/${KASUS_PER_TAHUN} di tahun ${currentStage.tahun_dinas} membayangi evaluasi tahunan Anda. Pangkat tetap ${currentRankName}.`,
      };
    }

    if (acceleratesPromotion && currentRankIndex < 11) {
      const accelTarget = Math.min(currentRankIndex + 1, nextStage.targetRankIndex + 1);
      if (accelTarget > currentRankIndex) {
        const accelName = getMatraRankName(accelTarget, activeMatra);
        return {
          nextRankIndex: accelTarget,
          promosiTerhambat: false,
          promotionStatus: 'ACCELERATED',
          promotionMessage: `Jalur Percepatan Karier aktif! Anda memperoleh kenaikan jenjang lebih cepat dari ${currentRankName} ke ${accelName}.`,
        };
      }
    }

    return {
      nextRankIndex: currentRankIndex,
      promosiTerhambat: currentPromosiTerhambat || yearBlockedCount > 0,
      promotionStatus: 'MAINTAINED',
      promotionMessage:
        caseBlocksPromotion && politicalOverride && caseIsTransactional
          ? `Lobi jaringan pendukung politik (${network.skor_kekuatan_politik}/100) meredam catatan kasus ${currentStage.kasus_tahun}/${KASUS_PER_TAHUN}, meski prajurit dan publik semakin muak.`
          : `Evaluasi kasus ${currentStage.kasus_tahun}/${KASUS_PER_TAHUN} tahun ${currentStage.tahun_dinas} selesai; berlanjut ke penugasan berikutnya pada pangkat ${currentRankName}.`,
    };
  }

  // Year boundary (or Cadet step): run promotion check
  const candidateRankIndex = Math.min(currentRankIndex + 1, nextStage.targetRankIndex);
  const wantsPromotion = candidateRankIndex > currentRankIndex;

  const yearBlocked =
    (caseBlocksPromotion && !(politicalOverride && caseIsTransactional)) ||
    (yearBlockedCount > 0 && !politicalOverride);

  if (yearBlocked) {
    const intendedName = wantsPromotion
      ? getMatraRankName(candidateRankIndex, activeMatra)
      : currentRankName;
    return {
      nextRankIndex: currentRankIndex,
      promosiTerhambat: true,
      promotionStatus: 'BLOCKED',
      promotionMessage: wantsPromotion
        ? `Terdapat catatan penyimpangan/hambatan dalam evaluasi tahun ${currentStage.tahun_dinas}, sehingga usulan naik pangkat ke ${intendedName} ditunda. Anda bertahan di ${currentRankName}.`
        : `Catatan evaluasi negatif tahun ${currentStage.tahun_dinas} menahan kelancaran berkas karier pada pangkat ${currentRankName}.`,
    };
  }

  // Heavy corruption exposure at high ranks blocks Pamen/Pati promotion
  const candidateReq = getRankThreshold(candidateRankIndex);
  if (
    candidateReq.maxKorupsi !== undefined &&
    korupsiCount > candidateReq.maxKorupsi &&
    !(politicalOverride && candidateRankIndex <= 9 && korupsiCount <= 1)
  ) {
    const intendedName = getMatraRankName(candidateRankIndex, activeMatra);
    return {
      nextRankIndex: currentRankIndex,
      promosiTerhambat: true,
      promotionStatus: 'BLOCKED',
      promotionMessage: `Audit rekam jejak menemukan ${korupsiCount} catatan penyimpangan (batas maks. ${candidateReq.maxKorupsi}) sehingga Dewan Kepangkatan menahan promosi Anda menuju ${intendedName}.`,
    };
  }

  const evalSpecChecks = (req: PromotionStageSpec): string[] => {
    const missing: string[] = [];
    if (avg < req.minAvg) {
      missing.push(`rata-rata min. ${req.minAvg} (saat ini ${Math.round(avg)})`);
    }
    if (minStat < req.minStat) {
      missing.push(`pilar terendah min. ${req.minStat}`);
    }
    if (req.minInt !== undefined && stats.integritas < req.minInt) {
      missing.push(`Integritas min. ${req.minInt}`);
    }
    if (req.minTak !== undefined && stats.kemampuan_taktis < req.minTak) {
      missing.push(`Taktis min. ${req.minTak}`);
    }
    if (req.minLoy !== undefined && stats.loyalitas_pasukan < req.minLoy) {
      missing.push(`Loyalitas min. ${req.minLoy}`);
    }
    if (req.minPol !== undefined && stats.dukungan_politik < req.minPol) {
      missing.push(`Politik min. ${req.minPol}`);
    }
    if (relasi.atasan < req.minAtasan) {
      missing.push(`Atasan min. ${req.minAtasan}`);
    }
    if (req.minSejawat !== undefined && relasi.sejawat < req.minSejawat) {
      missing.push(`Sejawat min. ${req.minSejawat}`);
    }
    if (req.minBawahan !== undefined && relasi.bawahan < req.minBawahan) {
      missing.push(`Bawahan min. ${req.minBawahan}`);
    }
    if (
      req.minMasyarakat !== undefined &&
      network.kepercayaan_masyarakat < req.minMasyarakat
    ) {
      missing.push(`Kepercayaan Publik min. ${req.minMasyarakat}`);
    }
    if (req.maxKorupsi !== undefined && korupsiCount > req.maxKorupsi) {
      missing.push(`Korupsi maks. ${req.maxKorupsi} catatan`);
    }
    if (req.maxNepotisme !== undefined && nepotismeCount > req.maxNepotisme) {
      missing.push(`Nepotisme maks. ${req.maxNepotisme} catatan`);
    }
    return missing;
  };

  if (!wantsPromotion) {
    // Handle position promotion from KASAD/KASAL/KSAU/Kabareskrim (2056) -> Wakil Panglima TNI / Wakapolri (2057) on rankIndex 12
    if (
      currentRankIndex === 12 &&
      currentStage.tahun_dinas === '2056' &&
      nextStage.tahun_dinas === '2057'
    ) {
      const isPolri = activeMatra === 'Polri';
      const deputyTitle = isPolri ? 'Wakapolri' : 'Wakil Panglima TNI';
      const deputyLocation = isPolri ? 'Mabes Polri Trunojoyo' : 'Mabes Cilangkap';
      const prevRoleLabel = isPolri
        ? 'Kabareskrim / Pimpinan Teras Polri'
        : matraMeta.kepalaStafSingkat;

      const deputySpec = PROMOTION_SPECS[13];
      const deputyMissing = evalSpecChecks(deputySpec);

      if (deputyMissing.length === 0) {
        return {
          nextRankIndex: 12,
          promosiTerhambat: false,
          promotionStatus: 'PROMOTED',
          promotionMessage: `Penugasan sebagai ${prevRoleLabel} tuntas cemerlang! Presiden menunjuk Anda sebagai ${deputyTitle} di ${deputyLocation}, mengungguli penolakan awal blok ${matraRivals.summaryLabel}.`,
        };
      }
      if (
        politicalOverride &&
        stats.integritas >= 55 &&
        stats.kemampuan_taktis >= 62 &&
        korupsiCount <= 1
      ) {
        return {
          nextRankIndex: 12,
          promosiTerhambat: false,
          promotionStatus: 'PROMOTED',
          usedPoliticalOverride: true,
          promotionMessage: `Koalisi pendukung politik (${network.skor_kekuatan_politik}/100) mengantarkan Anda menduduki kursi ${deputyTitle} di ${deputyLocation} meski masih dibayangi sorotan "${network.status_masyarakat}".`,
        };
      }
      return {
        nextRankIndex: 12,
        promosiTerhambat: true,
        promotionStatus: 'BLOCKED',
        promotionMessage: `Seleksi ${deputyTitle} sangat ketat! Syarat belum terpenuhi: ${deputyMissing.join(', ')}.`,
      };
    }

    return {
      nextRankIndex: currentRankIndex,
      promosiTerhambat: false,
      promotionStatus: 'MAINTAINED',
      promotionMessage: `Penugasan tahun ${currentStage.tahun_dinas} tuntas dengan baik. Anda dipersiapkan untuk rotasi tahun dinas ${nextStage.tahun_dinas}.`,
    };
  }

  const req = candidateReq;
  const missingParts = evalSpecChecks(req);

  if (missingParts.length === 0) {
    const nextRankName = getMatraRankName(candidateRankIndex, activeMatra);
    return {
      nextRankIndex: candidateRankIndex,
      promosiTerhambat: false,
      promotionStatus: acceleratesPromotion ? 'ACCELERATED' : 'PROMOTED',
      promotionMessage: acceleratesPromotion
        ? `Jalur Percepatan Karier meluluskan promosi Anda dari ${currentRankName} menjadi ${nextRankName}!`
        : `Seleksi ketat (${req.tingkatSeleksi}) tahun ${currentStage.tahun_dinas} lulus! Dewan Karier menyetujui kenaikan pangkat dari ${currentRankName} menjadi ${nextRankName}.`,
    };
  }

  // Alternate Path: Political Patronage pushes promotion ONLY with solid elite network AND competence/ethics floor
  const overrideReq = getPoliticalOverrideRequirements(candidateRankIndex);
  if (
    politicalOverride &&
    stats.integritas >= overrideReq.minInt &&
    stats.kemampuan_taktis >= overrideReq.minTak
  ) {
    const nextRankName = getMatraRankName(candidateRankIndex, activeMatra);
    return {
      nextRankIndex: candidateRankIndex,
      promosiTerhambat: false,
      promotionStatus: 'PROMOTED',
      usedPoliticalOverride: true,
      promotionMessage: `Jaringan Pendukung Politik (Kekuatan ${network.skor_kekuatan_politik}/100) memuluskan promosi Anda ke ${nextRankName} melalui jalur patronase elit, meski status publik Anda "${network.status_masyarakat}".`,
    };
  }

  const intendedName = getMatraRankName(candidateRankIndex, activeMatra);
  return {
    nextRankIndex: currentRankIndex,
    promosiTerhambat: true,
    promotionStatus: 'BLOCKED',
    promotionMessage: `Promosi ke ${intendedName} (${req.tingkatSeleksi}) tertahan: ${missingParts.join(', ')}.`,
  };
}

function computeEffectiveTimeline(params: {
  stageUsia: number;
  stageYear: string;
  usiaPercepatan: number;
  minUsia?: number;
  minYear?: number;
}): { usia: number; tahun_dinas: string } {
  const clampedPercepatan = Math.max(
    0,
    Math.min(MAX_PERCEPATAN_TAHUN, params.usiaPercepatan),
  );
  const rawUsia = params.stageUsia - clampedPercepatan;
  const rawYear = Number(params.stageYear) - clampedPercepatan;
  const usia = Math.max(params.minUsia ?? rawUsia, rawUsia);
  const tahunNum = Math.max(params.minYear ?? rawYear, rawYear);
  return {
    usia,
    tahun_dinas: String(tahunNum),
  };
}

function buildFinalResult(
  state: CampaignState,
  stats: StatistikPemain,
  turn: number,
  lastOutcome: string,
  finalChoiceBlocked: boolean,
  finalChoiceTransactional: boolean,
): CampaignState {
  const activeMatra = normalizeMatra(state.matra ?? state.payload.profil_pemain.matra);
  const matraMeta = MATRA_META[activeMatra];
  const matraRivals = getMatraRivals(activeMatra);
  const fourStarRank = getMatraRankName(12, activeMatra);

  const avg =
    (stats.integritas +
      stats.loyalitas_pasukan +
      stats.kemampuan_taktis +
      stats.dukungan_politik) /
    4;
  const minStat = Math.min(
    stats.integritas,
    stats.loyalitas_pasukan,
    stats.kemampuan_taktis,
    stats.dukungan_politik,
  );

  const clampedPercepatan = Math.max(
    0,
    Math.min(MAX_PERCEPATAN_TAHUN, state.usiaPercepatan ?? 0),
  );
  const prevUsia = state.payload.profil_pemain.usia;
  const prevYear = Number(state.payload.tahun_dinas);
  const finalTimeline = computeEffectiveTimeline({
    stageUsia: BATAS_USIA_PENSIUN,
    stageYear: '2058',
    usiaPercepatan: clampedPercepatan,
    minUsia: prevUsia,
    minYear: prevYear,
  });
  const finalUsia = finalTimeline.usia;
  const finalYear = finalTimeline.tahun_dinas;
  const isAcceleratedFinish = finalUsia < BATAS_USIA_PENSIUN;

  const actualRank = getMatraRankName(state.rankIndex, activeMatra);
  const reachedFourStar = state.rankIndex >= 12;
  const corruptionDisqualified = state.korupsiCount >= 2 || (state.korupsiCount >= 1 && stats.integritas < 78);
  const serialScandalDisqualified =
    state.korupsiCount >= 2 || state.nepotismeCount >= 3 || state.korupsiCount + state.nepotismeCount >= 4;

  const finalNetwork = computePoliticalNetwork({
    stats,
    relasi: state.relasi,
    flags: state.flags,
    korupsiCount: state.korupsiCount,
    nepotismeCount: state.nepotismeCount,
    rankIndex: state.rankIndex,
    matra: activeMatra,
  });
  const politicalOverride = canUsePoliticalOverride({
    stats,
    relasi: state.relasi,
    network: finalNetwork,
    korupsiCount: state.korupsiCount,
    nepotismeCount: state.nepotismeCount,
    rankIndex: 12,
  });

  const puncakSpec = PROMOTION_SPECS[14];
  const isMeritVictory =
    reachedFourStar &&
    !finalChoiceBlocked &&
    !corruptionDisqualified &&
    state.korupsiCount <= (puncakSpec.maxKorupsi ?? 0) &&
    state.nepotismeCount <= (puncakSpec.maxNepotisme ?? 1) &&
    avg >= puncakSpec.minAvg &&
    minStat >= puncakSpec.minStat &&
    stats.integritas >= (puncakSpec.minInt ?? 82) &&
    stats.kemampuan_taktis >= (puncakSpec.minTak ?? 80) &&
    stats.loyalitas_pasukan >= (puncakSpec.minLoy ?? 76) &&
    stats.dukungan_politik >= (puncakSpec.minPol ?? 76) &&
    state.relasi.atasan >= puncakSpec.minAtasan &&
    state.relasi.sejawat >= (puncakSpec.minSejawat ?? 72) &&
    state.relasi.bawahan >= (puncakSpec.minBawahan ?? 72) &&
    finalNetwork.kepercayaan_masyarakat >= (puncakSpec.minMasyarakat ?? 70);

  const isPoliticalVictory =
    reachedFourStar &&
    !serialScandalDisqualified &&
    politicalOverride &&
    stats.integritas >= 55 &&
    stats.kemampuan_taktis >= 62 &&
    (!finalChoiceBlocked || (finalChoiceTransactional && stats.dukungan_politik >= 84));

  const isVictory = isMeritVictory || isPoliticalVictory;

  const isPolri = activeMatra === 'Polri';
  const puncakTitle = matraMeta.jabatanPuncak;
  const deputyTitle = isPolri ? 'Wakapolri' : 'Wakil Panglima TNI';
  const hqLocation = isPolri
    ? 'Istana Negara & Mabes Polri Trunojoyo, Jakarta'
    : 'Istana Negara & Mabes TNI Cilangkap, Jakarta';
  const baseHqLocation = isPolri
    ? 'Markas Besar Polri Trunojoyo, Jakarta'
    : 'Markas Besar TNI Cilangkap, Jakarta';

  if (isVictory) {
    const victoryJalur = isMeritVictory
      ? state.jalurKarierLabel
      : 'Jalur Patronase Politik & Oligarki';
    const victoryJabatan = isMeritVictory
      ? puncakTitle
      : `${puncakTitle} (Koalisi Patronase Politik)`;
    const victoryAwards = evaluateEarnedAwards(state.penghargaan ?? [], {
      jalurAwal: state.jalurAwal,
      matra: activeMatra,
      rankIndex: 12,
      usia: finalUsia,
      tahun_dinas: finalYear,
      pangkat: fourStarRank,
      jabatan: victoryJabatan,
      stats,
      relasi: state.relasi,
      flags: state.flags,
      korupsiCount: state.korupsiCount,
      nepotismeCount: state.nepotismeCount,
      promosiTerhambat: false,
      statusGame: 'MENANG',
    });

    const accelSummaryPrefix = isAcceleratedFinish
      ? `Melalui jalur percepatan karier (${BATAS_USIA_PENSIUN - finalUsia} tahun lebih cepat dari batas pensiun), pada usia ${finalUsia} tahun Anda telah menuntaskan `
      : 'Setelah melewati ';

    const victorySummaryText = isMeritVictory
      ? isPolri
        ? `${lastOutcome}\n\n${accelSummaryPrefix}kendali utama Bareskrim & Trunojoyo, memimpin operasi kamtibmas dan kontra-terorisme nasional sebagai Wakapolri, serta memenangkan uji kelayakan Komisi III DPR RI melawan ${matraRivals.rival1.nama} (${matraRivals.rival1.singkat}) dan ${matraRivals.rival2.nama} (${matraRivals.rival2.singkat}). Presiden Republik Indonesia resmi melantik Anda sebagai Kapolri pada usia ${finalUsia} tahun.`
        : `${lastOutcome}\n\n${accelSummaryPrefix}jabatan ${matraMeta.kepalaStafLengkap}, mengendalikan operasi tri-matra sebagai Wakil Panglima TNI, serta memenangkan uji kelayakan akhir melawan ${matraRivals.rival1.nama} (${matraRivals.rival1.singkat}) dan ${matraRivals.rival2.nama} (${matraRivals.rival2.singkat}). Presiden Republik Indonesia resmi melantik Anda sebagai Panglima TNI pada usia ${finalUsia} tahun.`
      : `${lastOutcome}\n\nMeskipun rekam jejak Anda dipenuhi catatan kompromi kotor dan dijuluki "${finalNetwork.status_masyarakat}" serta menjauh dari anggota lapangan, sokongan koalisi pengusaha, fraksi parlemen, dan patron senior (Kekuatan Politik ${finalNetwork.skor_kekuatan_politik}/100) mengalahkan lobi ${matraRivals.summaryLabel} dan melantik Anda sebagai ${puncakTitle} di Istana Negara pada usia ${finalUsia} tahun.`;

    const bawahanNet = finalNetwork.pendukung.find((p) => p.id === 'bawahan');
    const victoryFinalMsg = isMeritVictory
      ? isAcceleratedFinish
        ? `Selamat, ${puncakTitle} ${fourStarRank} ${state.nama}! Melalui jalur percepatan karier ${activeMatra}, Anda menuntaskan ${turn - 1} babak dinas, mengungguli ${matraRivals.summaryLabel}, dan resmi dilantik menjadi ${puncakTitle} pada usia ${finalUsia} tahun—lebih awal dari batas pensiun 58 tahun (rata-rata ${Math.round(avg)}/100).`
        : `Selamat, ${puncakTitle} ${fourStarRank} ${state.nama}! Anda menuntaskan ${turn - 1} babak karier ${activeMatra}, mengungguli kandidat ${matraRivals.summaryLabel}, dan mencapai puncak tertinggi ${puncakTitle} pada usia ${finalUsia} tahun (rata-rata ${Math.round(avg)}/100).`
      : `Anda dilantik menjadi ${puncakTitle} pada usia ${finalUsia} tahun (${fourStarRank} ${state.nama} · ${activeMatra}) melalui Jalur Patronase Politik & Oligarki mengalahkan ${matraRivals.summaryLabel} (Kekuatan Politik ${finalNetwork.skor_kekuatan_politik}/100), namun tercatat sebagai "${finalNetwork.status_masyarakat}" dengan sikap jajaran bawah "${bawahanNet?.status ?? 'Kecewa'}" (${bawahanNet?.skor ?? state.relasi.bawahan}/100).`;

    const payload: TurnPayload = {
      turn,
      tahun_dinas: finalYear,
      kasus_tahun: 3,
      total_kasus_tahun: KASUS_PER_TAHUN,
      profil_pemain: {
        nama: state.nama,
        matra: activeMatra,
        pangkat: fourStarRank,
        jabatan: victoryJabatan,
        kecabangan: state.kecabangan,
        pendidikan_terakhir: isPolri
          ? isMeritVictory
            ? 'Sespimti Polri / Lemhannas RI (Lulusan Terbaik)'
            : 'Sespimti Polri (Jalur Patronase Politik)'
          : isMeritVictory
            ? 'Lemhannas RI (Lulusan Terbaik)'
            : 'Lemhannas RI (Jalur Patronase Politik)',
        lokasi_kerja: hqLocation,
        jalur_karier: victoryJalur,
        usia: finalUsia,
        batas_pensiun: BATAS_USIA_PENSIUN,
        usia_percepatan: clampedPercepatan,
        gaji_bulanan: getMonthlySalaryForRank(12, victoryJabatan),
        saldo_tabungan: state.saldoTabungan,
        promosi_terhambat: false,
        penghargaan: victoryAwards.allEarned,
      },
      statistik: stats,
      relasi: state.relasi,
      dukungan_politik_detail: finalNetwork,
      scene_animation: createSceneAnimation({
        preset: 'UPACARA_ISTANA',
        judul: isMeritVictory
          ? isAcceleratedFinish
            ? `Pelantikan ${puncakTitle} Muda (${activeMatra} · Usia ${finalUsia} Thn)`
            : `Pelantikan ${puncakTitle} di Istana Negara (${activeMatra})`
          : `Pelantikan ${puncakTitle}: Kemenangan Koalisi Politik`,
        lokasi: 'Istana Negara, Jakarta Pusat',
        mood: isMeritVictory ? 'cerah_resmi' : 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_bintang4',
            label: `Sematkan Tongkat Komando ${puncakTitle}`,
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'bintang_pangkat',
            efek_teks: isMeritVictory
              ? isPolri
                ? 'Tongkat komando Kapolri resmi diserahkan Presiden RI di hadapan Irwasum, Kabaharkam, dan seluruh Kapolda.'
                : 'Tongkat komando Panglima TNI resmi diserahkan Presiden RI di hadapan KASAD, KASAL, dan KSAU.'
              : `Tongkat komando ${puncakTitle} diserahkan di tengah sorotan tajam publik dan gerbong oligarki di barisan VIP.`,
          },
        ],
      }),
      laporan_situasi: victorySummaryText,
      opsi_keputusan: [],
      opsi_tindakan_bebas_diizinkan: false,
      status_game: 'MENANG',
      pesan_akhir_game: victoryFinalMsg,
    };

    return {
      ...state,
      matra: activeMatra,
      rankIndex: 12,
      promosiTerhambat: false,
      usiaPercepatan: clampedPercepatan,
      jalurKarierLabel: victoryJalur,
      penghargaan: victoryAwards.allEarned,
      lastOutcomeParagraph: lastOutcome,
      payload,
    };
  }

  const rivalWinner =
    stats.kemampuan_taktis < 68
      ? `${matraRivals.rival2.nama} (${matraRivals.rival2.singkat})`
      : `${matraRivals.rival1.nama} (${matraRivals.rival1.singkat})`;
  const currentTitleAtRetire =
    reachedFourStar &&
    (state.payload.profil_pemain.jabatan.toLowerCase().includes('wakil panglima') ||
      state.payload.profil_pemain.jabatan.toLowerCase().includes('wakapolri'))
      ? `Mantan ${deputyTitle}`
      : reachedFourStar
        ? isPolri
          ? 'Mantan Pimpinan Teras Trunojoyo'
          : `Mantan ${matraMeta.kepalaStafSingkat}`
        : `Pangkat Terakhir ${actualRank}`;

  const agePhaseText = isAcceleratedFinish
    ? `pada usia ${finalUsia} tahun (masih ${BATAS_USIA_PENSIUN - finalUsia} tahun di bawah batas pensiun 58 tahun)`
    : `pada batas usia pensiun ${BATAS_USIA_PENSIUN} tahun`;

  const weakestNotes: string[] = [];
  if (stats.integritas < (puncakSpec.minInt ?? 82)) weakestNotes.push('integritas');
  if (stats.kemampuan_taktis < (puncakSpec.minTak ?? 80)) weakestNotes.push('kecerdasan taktis');
  if (stats.loyalitas_pasukan < (puncakSpec.minLoy ?? 76)) weakestNotes.push('loyalitas satuan');
  if (stats.dukungan_politik < (puncakSpec.minPol ?? 76)) weakestNotes.push('kecakapan & dukungan politik');
  if (state.relasi.atasan < puncakSpec.minAtasan) weakestNotes.push('dukungan pimpinan senior');
  if (finalNetwork.kepercayaan_masyarakat < (puncakSpec.minMasyarakat ?? 70)) weakestNotes.push('kepercayaan publik');
  const weaknessSummary =
    weakestNotes.length > 0 ? weakestNotes.slice(0, 3).join(', ') : 'keseimbangan indikator akhir';

  const retirementReason = serialScandalDisqualified
    ? `Akumulasi skandal (${state.korupsiCount} kasus korupsi dan ${state.nepotismeCount} kolusi) melampaui batas toleransi publik dan koalisi elit. Tekanan KPK, media, dan Dewan Tinggi menggugurkan pencalonan ${puncakTitle} Anda dan mengantarkan ${rivalWinner}.`
    : corruptionDisqualified
      ? `Catatan audit penyimpangan (${state.korupsiCount} kasus korupsi) membuat Dewan Pertimbangan Tinggi menggugurkan pencalonan ${puncakTitle} Anda dan memilih ${rivalWinner}.`
      : !reachedFourStar
        ? `Seperti realitas seleksi ketat karier perwira, tidak semua kandidat menembus pucuk pimpinan (${matraMeta.kepalaStafSingkat} / ${puncakTitle}). Karier Anda berhenti ${agePhaseText} pada pangkat ${actualRank} (${state.stagnationCount} evaluasi tertahan; aspek yang paling tertinggal: ${weaknessSummary}). Kursi ${puncakTitle} direbut ${rivalWinner}.`
        : finalChoiceBlocked
          ? `Keputusan bermasalah pada sidang penentuan ${puncakTitle} membuat Presiden dan ${matraMeta.komisiDpr} lebih memilih ${rivalWinner}. Anda mengakhiri bursa pimpinan puncak ${agePhaseText} sebagai ${fourStarRank} (Purn.) — ${currentTitleAtRetire}.`
          : `Dalam seleksi ultra-ketat menuju kursi ${puncakTitle} ${agePhaseText}, Presiden dan ${matraMeta.komisiDpr} akhirnya menetapkan ${rivalWinner} karena gabungan aspek Anda (${weaknessSummary}) belum melampaui ambang puncak (rata-rata ≥ ${puncakSpec.minAvg}, INT ≥ ${puncakSpec.minInt}, TAK ≥ ${puncakSpec.minTak}, POL ≥ ${puncakSpec.minPol}, Publik ≥ ${puncakSpec.minMasyarakat}).`;

  const retireAwards = evaluateEarnedAwards(state.penghargaan ?? [], {
    jalurAwal: state.jalurAwal,
    matra: activeMatra,
    rankIndex: state.rankIndex,
    usia: finalUsia,
    tahun_dinas: finalYear,
    pangkat: actualRank,
    jabatan: `Purnawirawan — ${currentTitleAtRetire}`,
    stats,
    relasi: state.relasi,
    flags: state.flags,
    korupsiCount: state.korupsiCount,
    nepotismeCount: state.nepotismeCount,
    promosiTerhambat: true,
    statusGame: 'GAME_OVER',
  });

  const payload: TurnPayload = {
    turn,
    tahun_dinas: finalYear,
    kasus_tahun: 3,
    total_kasus_tahun: KASUS_PER_TAHUN,
    profil_pemain: {
      nama: state.nama,
      matra: activeMatra,
      pangkat: actualRank,
      jabatan: `Purnawirawan — ${currentTitleAtRetire}`,
      kecabangan: state.kecabangan,
      pendidikan_terakhir: state.payload.profil_pemain.pendidikan_terakhir,
      lokasi_kerja: reachedFourStar ? baseHqLocation : matraMeta.markasBesar,
      jalur_karier: state.jalurKarierLabel,
      usia: finalUsia,
      batas_pensiun: BATAS_USIA_PENSIUN,
      usia_percepatan: clampedPercepatan,
      gaji_bulanan: getMonthlySalaryForRank(state.rankIndex, currentTitleAtRetire),
      saldo_tabungan: state.saldoTabungan,
      promosi_terhambat: true,
      penghargaan: retireAwards.allEarned,
    },
    statistik: stats,
    relasi: state.relasi,
    dukungan_politik_detail: finalNetwork,
    scene_animation: createSceneAnimation({
      preset: 'UPACARA_ISTANA',
      judul: `Upacara Purna Tugas ${actualRank} ${activeMatra}`,
      lokasi: baseHqLocation,
      mood: 'wibawa_komando',
      hotspots: [
        {
          id: 'hs_barisan',
          label: 'Barisan Penghormatan Terakhir',
          aksi_visual: 'toggle_class',
          target_svg_id: 'barisan_perwira',
          efek_teks: `Tradisi pedang pora menutup masa dinas panjang perwira tinggi ${activeMatra}.`,
        },
      ],
    }),
    laporan_situasi: `${lastOutcome}\n\n${retirementReason}\n\nAnda resmi mengakhiri penugasan aktif pada usia ${finalUsia} tahun sebagai ${actualRank} (${currentTitleAtRetire}).`,
    opsi_keputusan: [],
    opsi_tindakan_bebas_diizinkan: false,
    status_game: 'GAME_OVER',
    pesan_akhir_game: reachedFourStar
      ? `Kalah dalam bursa ${puncakTitle} dari ${rivalWinner}. Anda menutup masa dinas di usia ${finalUsia} tahun sebagai ${actualRank} — ${currentTitleAtRetire} (rata-rata ${Math.round(avg)}/100).`
      : isAcceleratedFinish
        ? `Persaingan puncak berakhir di usia ${finalUsia} tahun pada pangkat ${actualRank} (rata-rata ${Math.round(avg)}/100). Coba jalur baru untuk menembus ${matraMeta.kepalaStafSingkat} dan ${puncakTitle}.`
        : `Batas Usia Pensiun (${BATAS_USIA_PENSIUN} tahun) tercapai pada pangkat ${actualRank} (rata-rata ${Math.round(avg)}/100). Tidak semua perwira menembus ${matraMeta.kepalaStafSingkat} dan ${puncakTitle}—coba kembali jalur karier baru.`,
  };

  return {
    ...state,
    matra: activeMatra,
    promosiTerhambat: true,
    usiaPercepatan: clampedPercepatan,
    penghargaan: retireAwards.allEarned,
    lastOutcomeParagraph: lastOutcome,
    payload,
  };
}

function checkCriticalFailure(
  state: CampaignState,
  stats: StatistikPemain,
  turn: number,
  lastOutcome: string,
): CampaignState | null {
  const activeMatra = normalizeMatra(state.matra ?? state.payload.profil_pemain.matra);
  const network = computePoliticalNetwork({
    stats,
    relasi: state.relasi,
    flags: state.flags,
    korupsiCount: state.korupsiCount,
    nepotismeCount: state.nepotismeCount,
    rankIndex: state.rankIndex,
    matra: activeMatra,
  });
  const hasPoliticalShield = canUsePoliticalOverride({
    stats,
    relasi: state.relasi,
    network,
    korupsiCount: state.korupsiCount,
    nepotismeCount: state.nepotismeCount,
    rankIndex: state.rankIndex,
  });
  const criticalFloor = getRankDifficultyProfile(state.rankIndex).criticalFloor;

  let reason = '';
  let preset: ScenePreset = 'RUANG_ATASAN';
  let judul = 'Sidang Penentuan Akhir Dinas';

  if (
    stats.integritas < criticalFloor &&
    (!hasPoliticalShield || stats.integritas < criticalFloor - 6)
  ) {
    reason =
      activeMatra === 'Polri'
        ? `Integritas turun di bawah batas kritis pangkat Anda (< ${criticalFloor}). Sidang Komisi Kode Etik Profesi (KKEP) Polri menjatuhkan sanksi Pemberhentian Tidak Dengan Hormat (PTDH) akibat pelanggaran berat Tribrata, Catur Prasetya & korupsi.`
        : `Integritas turun di bawah batas kritis pangkat Anda (< ${criticalFloor}). Mahkamah Militer menjatuhkan sanksi Pemberhentian Tidak Dengan Hormat (PTDH) akibat pelanggaran berat Sumpah Prajurit & korupsi.`;
    judul =
      activeMatra === 'Polri'
        ? 'Sidang Komisi Kode Etik (KKEP) & PTDH Polri'
        : 'Sidang Mahkamah Militer & PTDH';
  } else if (stats.loyalitas_pasukan < criticalFloor) {
    reason =
      activeMatra === 'Polri'
        ? `Loyalitas kesatuan anjlok di bawah batas kritis (< ${criticalFloor}). Jajaran mengalami krisis moral dan pembangkangan terbuka yang berujung pencopotan jabatan.`
        : `Loyalitas pasukan anjlok di bawah batas kritis (< ${criticalFloor}). Satuan mengalami krisis moral dan pembangkangan terbuka yang berujung pencopotan komando.`;
    preset = 'DAERAH_KONFLIK';
    judul = 'Krisis Moral & Pencopotan Komando';
  } else if (stats.kemampuan_taktis < criticalFloor) {
    reason = `Kemampuan taktis & strategis merosot di bawah batas kritis (< ${criticalFloor}). Kesalahan fatal di medan tugas mengakibatkan kegagalan misi dan penghentian dinas.`;
    preset = 'DAERAH_KONFLIK';
    judul = 'Evaluasi Kegagalan Operasi';
  } else if (stats.dukungan_politik < criticalFloor) {
    reason = `Dukungan elit dan pimpinan di bawah batas kritis (< ${criticalFloor}). Karier struktural Anda dibekukan dan diparkir pada jabatan non-struktural hingga pensiun dini.`;
    judul = 'Pembekuan Jabatan Struktural';
  }

  if (!reason) return null;

  const actualRank = getMatraRankName(state.rankIndex, activeMatra);

  const payload: TurnPayload = {
    ...state.payload,
    turn,
    profil_pemain: {
      ...state.payload.profil_pemain,
      matra: activeMatra,
      pangkat: actualRank,
      gaji_bulanan: getMonthlySalaryForRank(state.rankIndex),
      saldo_tabungan: state.saldoTabungan,
      promosi_terhambat: true,
    },
    statistik: stats,
    relasi: state.relasi,
    dukungan_politik_detail: network,
    scene_animation: createSceneAnimation({
      preset,
      judul,
      lokasi: state.payload.profil_pemain.lokasi_kerja,
      mood: 'darurat_merah',
      hotspots: [
        {
          id: 'hs_berkas_akhir',
          label: 'Tinjau Keputusan Dewan',
          aksi_visual: 'pulse_highlight',
          target_svg_id: preset === 'DAERAH_KONFLIK' ? 'suar_siaga' : 'berkas_intel',
          efek_teks: 'Indikator kepemimpinan menyentuh ambang kritis di bawah 15 poin.',
        },
      ],
    }),
    laporan_situasi: `${lastOutcome}\n\n${reason}`,
    opsi_keputusan: [],
    opsi_tindakan_bebas_diizinkan: false,
    status_game: 'GAME_OVER',
    pesan_akhir_game: reason,
  };

  return {
    ...state,
    matra: activeMatra,
    promosiTerhambat: true,
    lastOutcomeParagraph: lastOutcome,
    payload,
  };
}

function resolveJabatanForRank(
  stage: StageTemplate,
  rankIndex: number,
  kecabangan: string,
  promosiTerhambat: boolean,
  matra: MatraTNI = 'TNI AD',
): string {
  const actualRank = getMatraRankName(rankIndex, matra);
  const isPolri = matra === 'Polri';
  const expectedMinRank =
    stage.kasus_tahun === 3 && stage.targetRankIndex > 3
      ? stage.targetRankIndex - 1
      : stage.targetRankIndex;
  if (rankIndex < expectedMinRank) {
    if (promosiTerhambat) {
      return `Penugasan Staf / Pelaksana ${kecabangan} (Tertahan di Pangkat ${actualRank})`;
    }
    if (rankIndex === 11) {
      return isPolri
        ? `Perwira Tinggi Staf Utama / Analis Kebijakan Mabes Polri (${actualRank})`
        : `Perwira Tinggi Dewan Pertahanan / Staf Mabes TNI (${actualRank})`;
    }
    if (rankIndex >= 9) {
      return `Perwira Tinggi Staf Khusus & Kajian Mabes (${actualRank})`;
    }
    return `Perwira Staf Komando ${kecabangan} (Pangkat ${actualRank})`;
  }
  if (promosiTerhambat && stage.tahun_dinas === '2057' && rankIndex >= 12) {
    return isPolri
      ? `Perwira Tinggi Staf Mabes Polri (Tertahan dari Kursi Wakapolri)`
      : `Perwira Tinggi Staf Mabes TNI (Tertahan dari Kursi Wakil Panglima)`;
  }
  return stage.jabatan(kecabangan);
}

function getMatraStageOverrideByMatra(
  matra: MatraTNI,
  stageId: string,
  track: MatrixTrack,
) {
  if (matra === 'TNI AL') return getNavalStageOverride(stageId, track);
  if (matra === 'TNI AU') return getAirForceStageOverride(stageId, track);
  if (matra === 'Polri') return getPoliceStageOverride(stageId, track);
  return null;
}

function resolveEffectiveStage(params: {
  matra?: MatraTNI;
  stage: StageTemplate;
  usia: number;
  tahun_dinas: string;
  rankIndex: number;
  promosiTerhambat: boolean;
  korupsiCount: number;
  nepotismeCount: number;
  nama: string;
  kecabangan: string;
  flags: string[];
  lastOutcomeParagraph: string;
  saldoTabungan: number;
  gajiBulanan: number;
  matrixTrack?: MatrixTrack;
  usedStagnationIds?: string[];
}): {
  jabatan: string;
  lokasiKerja: string;
  pendidikan: string;
  scene: StageTemplate['scene'];
  laporanSituasi: string;
  choices: ChoiceDefinition[];
  isStagnationCase: boolean;
  stagnationId?: string;
} {
  const {
    stage,
    usia,
    tahun_dinas,
    rankIndex,
    promosiTerhambat,
    korupsiCount,
    nepotismeCount,
    nama,
    kecabangan,
    flags,
    lastOutcomeParagraph,
    saldoTabungan,
    gajiBulanan,
    matrixTrack = 0,
    usedStagnationIds = [],
  } = params;

  const activeMatra = normalizeMatra(params.matra);
  const actualRank = getMatraRankName(rankIndex, activeMatra);

  if (
    shouldUseStagnationCase({
      stageId: stage.id,
      promosiTerhambat,
    })
  ) {
    const overlay = buildStagnationStageOverlay({
      stageId: stage.id,
      tahun_dinas,
      kasus_tahun: stage.kasus_tahun,
      usia,
      rankIndex,
      actualRank,
      kecabangan,
      korupsiCount,
      nepotismeCount,
      saldoTabungan,
      lastOutcomeParagraph,
      matrixTrack,
      usedStagnationIds,
      matra: activeMatra,
    });
    return {
      jabatan: overlay.jabatan,
      lokasiKerja: overlay.lokasi_kerja,
      pendidikan: overlay.pendidikan,
      scene: overlay.scene,
      laporanSituasi: overlay.laporan_situasi,
      choices: overlay.choices,
      isStagnationCase: true,
      stagnationId: overlay.stagnationId,
    };
  }

  const branchOverlay = buildBranchStageOverlay({
    stageId: stage.id,
    tahun_dinas,
    usia,
    actualRank,
    kecabangan,
    flags,
    saldoTabungan,
    gajiBulanan,
    lastOutcomeParagraph,
    matrixTrack,
    matra: activeMatra,
  });

  if (branchOverlay) {
    return {
      jabatan: branchOverlay.jabatan,
      lokasiKerja: branchOverlay.lokasi_kerja,
      pendidikan: branchOverlay.pendidikan,
      scene: branchOverlay.scene,
      laporanSituasi: branchOverlay.laporan_situasi,
      choices: branchOverlay.choices,
      isStagnationCase: false,
    };
  }

  if (activeMatra !== 'TNI AD') {
    const matraOverride = getMatraStageOverrideByMatra(
      activeMatra,
      stage.id,
      matrixTrack,
    );
    if (matraOverride) {
      const lokasiKerja =
        typeof matraOverride.lokasi_kerja === 'function'
          ? matraOverride.lokasi_kerja(flags)
          : (matraOverride.lokasi_kerja ?? stage.lokasi_kerja(flags));
      const jabatanStageProxy: StageTemplate = matraOverride.jabatan
        ? {
            ...stage,
            jabatan: (kec) =>
              typeof matraOverride.jabatan === 'function'
                ? matraOverride.jabatan(kec)
                : (matraOverride.jabatan ?? stage.jabatan(kec)),
          }
        : stage;

      return {
        jabatan: resolveJabatanForRank(
          jabatanStageProxy,
          rankIndex,
          kecabangan,
          promosiTerhambat,
          activeMatra,
        ),
        lokasiKerja,
        pendidikan: matraOverride.pendidikan ?? stage.pendidikan,
        scene: matraOverride.scene,
        laporanSituasi: matraOverride.buildSituation({
          nama,
          kecabangan,
          actualRank,
          usia,
          lokasiKerja,
          promosiTerhambat,
          korupsiCount,
          nepotismeCount,
          saldoTabungan,
          gajiBulanan,
          flags,
          lastOutcomeParagraph,
        }),
        choices: matraOverride.choices,
        isStagnationCase: false,
      };
    }
  }

  const extraVariant = getStageExtraVariant(stage.id, matrixTrack);
  if (extraVariant) {
    const lokasiKerja =
      typeof extraVariant.lokasi_kerja === 'function'
        ? extraVariant.lokasi_kerja(flags)
        : (extraVariant.lokasi_kerja ?? stage.lokasi_kerja(flags));
    const jabatanStageProxy: StageTemplate = extraVariant.jabatan
      ? {
          ...stage,
          jabatan: (kec) =>
            typeof extraVariant.jabatan === 'function'
              ? extraVariant.jabatan(kec)
              : (extraVariant.jabatan ?? stage.jabatan(kec)),
        }
      : stage;

    return {
      jabatan: resolveJabatanForRank(
        jabatanStageProxy,
        rankIndex,
        kecabangan,
        promosiTerhambat,
        activeMatra,
      ),
      lokasiKerja,
      pendidikan: extraVariant.pendidikan ?? stage.pendidikan,
      scene: extraVariant.scene,
      laporanSituasi: extraVariant.buildSituation({
        nama,
        kecabangan,
        actualRank,
        usia,
        lokasiKerja,
        promosiTerhambat,
        korupsiCount,
        nepotismeCount,
        saldoTabungan,
        gajiBulanan,
        flags,
        lastOutcomeParagraph,
      }),
      choices: extraVariant.choices,
      isStagnationCase: false,
    };
  }

  const lokasiKerja = stage.lokasi_kerja(flags);
  return {
    jabatan: resolveJabatanForRank(
      stage,
      rankIndex,
      kecabangan,
      promosiTerhambat,
      activeMatra,
    ),
    lokasiKerja,
    pendidikan: stage.pendidikan,
    scene: stage.scene,
    laporanSituasi: stage.buildSituation({
      nama,
      kecabangan,
      actualRank,
      usia,
      lokasiKerja,
      promosiTerhambat,
      korupsiCount,
      nepotismeCount,
      saldoTabungan,
      gajiBulanan,
      flags,
      lastOutcomeParagraph,
    }),
    choices: stage.choices,
    isStagnationCase: false,
  };
}

function buildPayloadFromStage(params: {
  matra?: MatraTNI;
  stage: StageTemplate;
  turn: number;
  rankIndex: number;
  promosiTerhambat: boolean;
  korupsiCount: number;
  nepotismeCount: number;
  jalurKarierLabel: string;
  nama: string;
  kecabangan: string;
  flags: string[];
  lastOutcomeParagraph: string;
  stats: StatistikPemain;
  relasi: RelasiKomando;
  saldoTabungan: number;
  penghargaan: EarnedAwardRecord[];
  usiaPercepatan?: number;
  usiaOverride?: number;
  tahunDinasOverride?: string;
  matrixTrack?: MatrixTrack;
  usedStagnationIds?: string[];
}): TurnPayload {
  const {
    stage,
    turn,
    rankIndex,
    promosiTerhambat,
    korupsiCount,
    nepotismeCount,
    jalurKarierLabel,
    nama,
    kecabangan,
    flags,
    lastOutcomeParagraph,
    stats,
    relasi,
    saldoTabungan,
    penghargaan,
    usiaPercepatan = 0,
    usiaOverride,
    tahunDinasOverride,
    matrixTrack = 0,
    usedStagnationIds = [],
  } = params;

  const activeMatra = normalizeMatra(params.matra);

  const timeline =
    usiaOverride !== undefined && tahunDinasOverride !== undefined
      ? { usia: usiaOverride, tahun_dinas: tahunDinasOverride }
      : computeEffectiveTimeline({
          stageUsia: stage.usia,
          stageYear: stage.tahun_dinas,
          usiaPercepatan,
        });

  const actualRank = getMatraRankName(rankIndex, activeMatra);
  const estSalary = getMonthlySalaryForRank(rankIndex, stage.jabatan(kecabangan));
  const effective = resolveEffectiveStage({
    matra: activeMatra,
    stage,
    usia: timeline.usia,
    tahun_dinas: timeline.tahun_dinas,
    rankIndex,
    promosiTerhambat,
    korupsiCount,
    nepotismeCount,
    nama,
    kecabangan,
    flags,
    lastOutcomeParagraph,
    saldoTabungan,
    gajiBulanan: estSalary,
    matrixTrack,
    usedStagnationIds,
  });
  const gajiBulanan = getMonthlySalaryForRank(rankIndex, effective.jabatan);

  const network = computePoliticalNetwork({
    stats,
    relasi,
    flags,
    korupsiCount,
    nepotismeCount,
    rankIndex,
    matra: activeMatra,
  });

  const opsi: OpsiKeputusan[] = effective.choices.map((c) => ({
    kode: c.kode,
    teks: c.teks,
    risiko_perkiraan: c.risiko_perkiraan,
  }));

  return {
    turn,
    tahun_dinas: timeline.tahun_dinas,
    kasus_tahun: stage.kasus_tahun,
    total_kasus_tahun: KASUS_PER_TAHUN,
    profil_pemain: {
      nama,
      matra: activeMatra,
      pangkat: actualRank,
      jabatan: effective.jabatan,
      kecabangan,
      pendidikan_terakhir: effective.pendidikan,
      lokasi_kerja: effective.lokasiKerja,
      jalur_karier: jalurKarierLabel,
      usia: timeline.usia,
      batas_pensiun: BATAS_USIA_PENSIUN,
      usia_percepatan: usiaPercepatan,
      gaji_bulanan: gajiBulanan,
      saldo_tabungan: saldoTabungan,
      promosi_terhambat: promosiTerhambat,
      penghargaan,
    },
    statistik: stats,
    relasi,
    dukungan_politik_detail: network,
    scene_animation: createSceneAnimation(effective.scene),
    laporan_situasi: effective.laporanSituasi,
    opsi_keputusan: opsi,
    opsi_tindakan_bebas_diizinkan: false,
    is_kasus_hambatan: effective.isStagnationCase,
    status_game: 'BERJALAN',
    pesan_akhir_game: '',
  };
}

function getStagesForTrack(jalur: 'PRASPA_LETDA' | 'TARUNA_AKMIL'): StageTemplate[] {
  return jalur === 'TARUNA_AKMIL'
    ? [...AKADEMI_STAGES, ...OFFICER_STAGES]
    : OFFICER_STAGES;
}

export function startCampaign(
  config: PlayerInitConfig,
  initialTrack?: MatrixTrack,
): CampaignState {
  const activeMatra = normalizeMatra(config.matra);
  const nama = config.nama.trim() || 'Pratama Wijaya';
  const kecabangan = config.kecabangan || MATRA_META[activeMatra].kecabanganList[0];
  const stages = getStagesForTrack(config.jalur_awal);
  const firstStage = stages[0];
  const initialRankIndex = config.jalur_awal === 'TARUNA_AKMIL' ? 0 : 3;
  const initialSaldo = config.jalur_awal === 'TARUNA_AKMIL' ? 8_500_000 : 24_000_000;
  const initialMatrixTrack = pickRandomInitialTrack(initialTrack);
  const initialCaseKey = `${firstStage.id}#${initialMatrixTrack}`;

  const initialStats: StatistikPemain =
    config.jalur_awal === 'TARUNA_AKMIL'
      ? { integritas: 52, loyalitas_pasukan: 50, kemampuan_taktis: 48, dukungan_politik: 46 }
      : { integritas: 54, loyalitas_pasukan: 52, kemampuan_taktis: 52, dukungan_politik: 48 };

  const initialRelasi: RelasiKomando =
    config.jalur_awal === 'TARUNA_AKMIL'
      ? { atasan: 50, sejawat: 52, bawahan: 50 }
      : { atasan: 52, sejawat: 52, bawahan: 52 };

  const payload = buildPayloadFromStage({
    matra: activeMatra,
    stage: firstStage,
    turn: 1,
    rankIndex: initialRankIndex,
    promosiTerhambat: false,
    korupsiCount: 0,
    nepotismeCount: 0,
    jalurKarierLabel: 'Jalur Reguler',
    nama,
    kecabangan,
    flags: [],
    lastOutcomeParagraph: '',
    stats: initialStats,
    relasi: initialRelasi,
    saldoTabungan: initialSaldo,
    penghargaan: [],
    usiaPercepatan: 0,
    matrixTrack: initialMatrixTrack,
    usedStagnationIds: [],
  });

  return {
    matra: activeMatra,
    stageIndex: 0,
    rankIndex: initialRankIndex,
    promosiTerhambat: false,
    stagnationCount: 0,
    korupsiCount: 0,
    nepotismeCount: 0,
    percepatanCount: 0,
    usiaPercepatan: 0,
    yearBlockedCount: 0,
    jalurKarierLabel: 'Jalur Reguler',
    jalurAwal: config.jalur_awal,
    nama,
    kecabangan,
    flags: [],
    relasi: initialRelasi,
    saldoTabungan: initialSaldo,
    penghargaan: [],
    lastOutcomeParagraph: '',
    matrixTrack: initialMatrixTrack,
    usedCaseKeys: [initialCaseKey],
    usedStagnationIds: [],
    payload,
  };
}

export interface DecisionResolution {
  decisionLabel: string;
  outcomeText: string;
  deltas: {
    integritas: number;
    loyalitas_pasukan: number;
    kemampuan_taktis: number;
    dukungan_politik: number;
  };
  relasiDeltas: RelasiKomando;
  saldoDelta: number;
  gajiAkumulasi: number;
  proyekSaldoDelta: number;
  newSaldo: number;
  newStats: StatistikPemain;
  newRelasi: RelasiKomando;
  promotionStatus: 'PROMOTED' | 'ACCELERATED' | 'BLOCKED' | 'MAINTAINED';
  promotionMessage: string;
  nextRankName: string;
  mutasiLokasi?: string;
  newlyEarnedAwards: HonorDefinition[];
  nextState: CampaignState;
}

export function resolveDecision(
  state: CampaignState,
  decisionInput: string,
): DecisionResolution {
  const stages = getStagesForTrack(state.jalurAwal);
  const currentStage = stages[state.stageIndex];
  const prev = state.payload.statistik;
  const prevRelasi = state.relasi ?? state.payload.relasi ?? { atasan: 55, sejawat: 54, bawahan: 55 };

  const currentSaldo =
    state.saldoTabungan ?? state.payload.profil_pemain.saldo_tabungan ?? 24_000_000;
  const prevUsiaPercepatan = state.usiaPercepatan ?? state.payload.profil_pemain.usia_percepatan ?? 0;
  const prevEffectiveUsia = state.payload.profil_pemain.usia;
  const prevEffectiveYearNum = Number(state.payload.tahun_dinas);

  if (!currentStage) {
    return {
      decisionLabel: decisionInput,
      outcomeText: '',
      deltas: {
        integritas: 0,
        loyalitas_pasukan: 0,
        kemampuan_taktis: 0,
        dukungan_politik: 0,
      },
      relasiDeltas: { atasan: 0, sejawat: 0, bawahan: 0 },
      saldoDelta: 0,
      gajiAkumulasi: 0,
      proyekSaldoDelta: 0,
      newSaldo: currentSaldo,
      newStats: prev,
      newRelasi: prevRelasi,
      promotionStatus: 'MAINTAINED',
      promotionMessage: '',
      nextRankName: state.payload.profil_pemain.pangkat,
      newlyEarnedAwards: [],
      nextState: state,
    };
  }

  const activeMatra = normalizeMatra(state.matra ?? state.payload.profil_pemain.matra);
  const matraMeta = MATRA_META[activeMatra];
  const matraRivals = getMatraRivals(activeMatra);

  const currentTrack: MatrixTrack = state.matrixTrack ?? 0;
  const prevUsedCaseKeys = state.usedCaseKeys ?? [];
  const prevUsedStagnationIds = state.usedStagnationIds ?? [];

  const effectiveCurrent = resolveEffectiveStage({
    matra: activeMatra,
    stage: currentStage,
    usia: prevEffectiveUsia,
    tahun_dinas: state.payload.tahun_dinas,
    rankIndex: state.rankIndex,
    promosiTerhambat: state.promosiTerhambat,
    korupsiCount: state.korupsiCount,
    nepotismeCount: state.nepotismeCount,
    nama: state.nama,
    kecabangan: state.kecabangan,
    flags: state.flags,
    lastOutcomeParagraph: state.lastOutcomeParagraph,
    saldoTabungan: currentSaldo,
    gajiBulanan: getMonthlySalaryForRank(
      state.rankIndex,
      state.payload.profil_pemain.jabatan,
    ),
    matrixTrack: currentTrack,
    usedStagnationIds: prevUsedStagnationIds,
  });

  const currentCaseKey = `${currentStage.id}#${currentTrack}`;
  const updatedUsedCaseKeys = prevUsedCaseKeys.includes(currentCaseKey)
    ? prevUsedCaseKeys
    : [...prevUsedCaseKeys, currentCaseKey];
  const nextUsedStagnationIds =
    effectiveCurrent.stagnationId &&
    !prevUsedStagnationIds.includes(effectiveCurrent.stagnationId)
      ? [...prevUsedStagnationIds, effectiveCurrent.stagnationId]
      : prevUsedStagnationIds;

  const trimmed = decisionInput.trim();
  const matchedChoice =
    effectiveCurrent.choices.find(
      (c) =>
        trimmed.startsWith(`${c.kode}:`) ||
        trimmed.toUpperCase() === c.kode ||
        trimmed === c.teks,
    ) ?? effectiveCurrent.choices[0];

  const gainedPercepatanTahun = matchedChoice.percepatanTahun ?? 0;
  const outcome = {
    deltas: matchedChoice.deltas,
    relasiDeltas: matchedChoice.relasiDeltas,
    saldoDelta: matchedChoice.saldoDelta ?? 0,
    outcomeText: matchedChoice.outcomeText,
    addFlag: matchedChoice.addFlag,
    blocksPromotion: Boolean(matchedChoice.blocksPromotion),
    acceleratesPromotion: Boolean(matchedChoice.acceleratesPromotion || gainedPercepatanTahun > 0),
    isKorupsi: Boolean(matchedChoice.isKorupsi),
    isNepotisme: Boolean(matchedChoice.isNepotisme),
    jalurLabel: matchedChoice.jalurLabel,
    decisionLabel: `${matchedChoice.kode}: ${matchedChoice.teks}`,
  };

  const rawDeltas = {
    integritas: outcome.deltas.integritas ?? 0,
    loyalitas_pasukan: outcome.deltas.loyalitas_pasukan ?? 0,
    kemampuan_taktis: outcome.deltas.kemampuan_taktis ?? 0,
    dukungan_politik: outcome.deltas.dukungan_politik ?? 0,
  };

  // Higher ranks face tighter positive gains (diminishing returns) and steeper penalties for poor choices
  const deltas = {
    integritas: scaleStatDeltaForRank(rawDeltas.integritas, prev.integritas, state.rankIndex),
    loyalitas_pasukan: scaleStatDeltaForRank(rawDeltas.loyalitas_pasukan, prev.loyalitas_pasukan, state.rankIndex),
    kemampuan_taktis: scaleStatDeltaForRank(rawDeltas.kemampuan_taktis, prev.kemampuan_taktis, state.rankIndex),
    dukungan_politik: scaleStatDeltaForRank(rawDeltas.dukungan_politik, prev.dukungan_politik, state.rankIndex),
  };

  const baseRelasiDeltas = computeRelasiDeltas({
    stageId: currentStage.id,
    deltas,
    explicitRelasi: outcome.relasiDeltas,
    isKorupsi: Boolean(outcome.isKorupsi),
    isNepotisme: Boolean(outcome.isNepotisme),
    blocksPromotion: Boolean(outcome.blocksPromotion),
    acceleratesPromotion: Boolean(outcome.acceleratesPromotion),
    addFlag: outcome.addFlag,
  });
  let relasiDeltas = scaleRelasiDeltasForRank(baseRelasiDeltas, state.rankIndex);

  let nextStats: StatistikPemain = {
    integritas: clamp(prev.integritas + deltas.integritas),
    loyalitas_pasukan: clamp(prev.loyalitas_pasukan + deltas.loyalitas_pasukan),
    kemampuan_taktis: clamp(prev.kemampuan_taktis + deltas.kemampuan_taktis),
    dukungan_politik: clamp(prev.dukungan_politik + deltas.dukungan_politik),
  };

  const nextKorupsiCount = state.korupsiCount + (outcome.isKorupsi ? 1 : 0);
  const nextNepotismeCount = state.nepotismeCount + (outcome.isNepotisme ? 1 : 0);
  const nextPercepatanCount = state.percepatanCount + (outcome.acceleratesPromotion ? 1 : 0);
  const rawNextUsiaPercepatan = Math.max(
    0,
    Math.min(MAX_PERCEPATAN_TAHUN, prevUsiaPercepatan + gainedPercepatanTahun),
  );
  const nextFlags = outcome.addFlag ? [...state.flags, outcome.addFlag] : state.flags;
  let nextJalurLabel =
    outcome.jalurLabel ??
    (state.jalurKarierLabel === 'Jalur Reguler'
      ? getActiveBranchSummary(nextFlags, activeMatra).labelSingkat
      : state.jalurKarierLabel);
  const nextTurn = state.payload.turn + 1;

  const nextStageIndex = state.stageIndex + 1;
  const nextStagePreview = stages[nextStageIndex];
  const previewTimeline = nextStagePreview
    ? computeEffectiveTimeline({
        stageUsia: nextStagePreview.usia,
        stageYear: nextStagePreview.tahun_dinas,
        usiaPercepatan: rawNextUsiaPercepatan,
        minUsia: prevEffectiveUsia,
        minYear: prevEffectiveYearNum,
      })
    : computeEffectiveTimeline({
        stageUsia: BATAS_USIA_PENSIUN,
        stageYear: '2058',
        usiaPercepatan: rawNextUsiaPercepatan,
        minUsia: prevEffectiveUsia,
        minYear: prevEffectiveYearNum,
      });

  const yearsElapsed = Math.max(
    0,
    Number(previewTimeline.tahun_dinas) - prevEffectiveYearNum,
  );
  const gajiAkumulasi = computeTurnSalarySavings({
    rankIndex: state.rankIndex,
    yearsElapsed,
    jabatan: state.payload.profil_pemain.jabatan,
  });
  const proyekSaldoDelta = outcome.saldoDelta ?? 0;
  const saldoDelta = gajiAkumulasi + proyekSaldoDelta;
  const nextSaldo = currentSaldo + saldoDelta;

  // Apply historical audit & LHKPN backlash at Audit stages if player accumulated corruption/unexplained wealth
  let auditPenaltyNote = '';
  if (
    (currentStage.id === 'y7_c3_audit_kodim' && nextKorupsiCount >= 2) ||
    (currentStage.id === 'y10_c3_uji_kpk_irjen' && nextKorupsiCount >= 1)
  ) {
    const hasLhkpnSpike = nextSaldo >= 2_500_000_000;
    const auditOverrideReq = getPoliticalOverrideRequirements(state.rankIndex);
    const isShieldedPolitically =
      nextKorupsiCount <= auditOverrideReq.maxKorupsi &&
      nextStats.dukungan_politik >= auditOverrideReq.minPol &&
      clamp(prevRelasi.atasan + relasiDeltas.atasan) >= auditOverrideReq.minAtasan;

    if (isShieldedPolitically) {
      const intHit = -6;
      const loyHit = -5;
      nextStats = {
        ...nextStats,
        integritas: clamp(nextStats.integritas + intHit),
        loyalitas_pasukan: clamp(nextStats.loyalitas_pasukan + loyHit),
      };
      relasiDeltas = {
        atasan: Math.max(-18, relasiDeltas.atasan - 3),
        sejawat: Math.max(-18, relasiDeltas.sejawat - 5),
        bawahan: Math.max(-18, relasiDeltas.bawahan - 7),
      };
      auditPenaltyNote = ` Tim pemeriksa & PPATK menemukan ${nextKorupsiCount} jejak penyimpangan (${formatRupiah(nextSaldo)}); lobi elit meredam pencopotan langsung, namun kecaman internal & publik menekan karier Anda (${intHit} INT, ${loyHit} LOY).`;
    } else {
      const isSerialAuditHit = nextKorupsiCount >= 3;
      const intHit = isSerialAuditHit ? -20 : nextKorupsiCount >= 2 || hasLhkpnSpike ? -14 : -9;
      const loyHit = isSerialAuditHit ? -14 : nextKorupsiCount >= 2 ? -9 : -5;
      nextStats = {
        ...nextStats,
        integritas: clamp(nextStats.integritas + intHit),
        loyalitas_pasukan: clamp(nextStats.loyalitas_pasukan + loyHit),
      };
      relasiDeltas = {
        atasan: Math.max(-18, relasiDeltas.atasan - (isSerialAuditHit ? 12 : 7)),
        sejawat: Math.max(-18, relasiDeltas.sejawat - (isSerialAuditHit ? 10 : 5)),
        bawahan: Math.max(-18, relasiDeltas.bawahan - (isSerialAuditHit ? 12 : 6)),
      };
      auditPenaltyNote = hasLhkpnSpike
        ? ` Tim pemeriksa & PPATK membongkar ${nextKorupsiCount} catatan penyimpangan serta lonjakan harta tidak wajar (${formatRupiah(nextSaldo)}) dibanding gaji dinas (${intHit} INT, ${loyHit} LOY).`
        : ` Tim pemeriksa membongkar ${nextKorupsiCount} catatan penyimpangan masa lalu sehingga Integritas & Loyalitas terpangkas tajam (${intHit} INT, ${loyHit} LOY).`;
    }
  }

  const nextRelasi: RelasiKomando = {
    atasan: clamp(prevRelasi.atasan + relasiDeltas.atasan),
    sejawat: clamp(prevRelasi.sejawat + relasiDeltas.sejawat),
    bawahan: clamp(prevRelasi.bawahan + relasiDeltas.bawahan),
  };

  const finalOutcomeText = `${outcome.outcomeText}${auditPenaltyNote}`;

  const failedState = checkCriticalFailure(
    {
      ...state,
      flags: nextFlags,
      korupsiCount: nextKorupsiCount,
      nepotismeCount: nextNepotismeCount,
      percepatanCount: nextPercepatanCount,
      usiaPercepatan: rawNextUsiaPercepatan,
      jalurKarierLabel: nextJalurLabel,
      relasi: nextRelasi,
      saldoTabungan: nextSaldo,
    },
    nextStats,
    nextTurn,
    finalOutcomeText,
  );

  if (failedState) {
    return {
      decisionLabel: outcome.decisionLabel,
      outcomeText: finalOutcomeText,
      deltas,
      relasiDeltas,
      saldoDelta,
      gajiAkumulasi,
      proyekSaldoDelta,
      newSaldo: nextSaldo,
      newStats: nextStats,
      newRelasi: nextRelasi,
      promotionStatus: 'BLOCKED',
      promotionMessage: 'Indikator turun di bawah batas kritis; dinas dihentikan.',
      nextRankName: state.payload.profil_pemain.pangkat,
      newlyEarnedAwards: [],
      nextState: failedState,
    };
  }

  if (nextStageIndex >= stages.length) {
    const prevEarnedIds = new Set((state.penghargaan ?? []).map((a) => a.id));
    const finalState = buildFinalResult(
      {
        ...state,
        flags: nextFlags,
        korupsiCount: nextKorupsiCount,
        nepotismeCount: nextNepotismeCount,
        percepatanCount: nextPercepatanCount,
        usiaPercepatan: rawNextUsiaPercepatan,
        jalurKarierLabel: nextJalurLabel,
        relasi: nextRelasi,
        saldoTabungan: nextSaldo,
      },
      nextStats,
      nextTurn,
      finalOutcomeText,
      Boolean(outcome.blocksPromotion),
      Boolean(outcome.isKorupsi || outcome.isNepotisme),
    );
    const isWin = finalState.payload.status_game === 'MENANG';
    const finalUsia = finalState.payload.profil_pemain.usia;
    const finalEarnedIds = finalState.penghargaan
      .filter((a) => !prevEarnedIds.has(a.id))
      .map((a) => a.id);
    const finalNewlyEarned = evaluateEarnedAwards([], {
      jalurAwal: state.jalurAwal,
      matra: activeMatra,
      rankIndex: finalState.rankIndex,
      usia: finalUsia,
      tahun_dinas: finalState.payload.tahun_dinas,
      pangkat: finalState.payload.profil_pemain.pangkat,
      jabatan: finalState.payload.profil_pemain.jabatan,
      stats: nextStats,
      relasi: nextRelasi,
      flags: nextFlags,
      korupsiCount: nextKorupsiCount,
      nepotismeCount: nextNepotismeCount,
      promosiTerhambat: finalState.promosiTerhambat,
      statusGame: finalState.payload.status_game,
    })
      .newlyEarned.filter((h) => finalEarnedIds.includes(h.id))
      .map((h) => getHonorForMatra(h, activeMatra));

    return {
      decisionLabel: outcome.decisionLabel,
      outcomeText: finalOutcomeText,
      deltas,
      relasiDeltas,
      saldoDelta,
      gajiAkumulasi,
      proyekSaldoDelta,
      newSaldo: nextSaldo,
      newStats: nextStats,
      newRelasi: nextRelasi,
      promotionStatus: isWin ? 'PROMOTED' : 'BLOCKED',
      promotionMessage: isWin
        ? finalState.jalurKarierLabel.includes('Patronase')
          ? `Koalisi pendukung politik & patron senior mengantarkan pelantikan ${matraMeta.jabatanPuncak} pada usia ${finalUsia} tahun (mengungguli ${matraRivals.summaryLabel}) meski menuai cap musuh masyarakat/bawahan.`
          : finalUsia < BATAS_USIA_PENSIUN
            ? `Jalur percepatan karier & kelayakan Dewan Pertimbangan Tinggi mengantarkan Anda dilantik sebagai ${matraMeta.jabatanPuncak} pada usia ${finalUsia} tahun—lebih awal dari batas pensiun, mengungguli kandidat ${matraRivals.summaryLabel}.`
            : `Memenuhi seluruh syarat Dewan Pertimbangan Tinggi untuk dilantik sebagai ${matraMeta.jabatanPuncak}, mengungguli kandidat ${matraRivals.summaryLabel}.`
        : finalUsia < BATAS_USIA_PENSIUN
          ? `Tersingkir pada bursa akhir ${matraMeta.jabatanPuncak} di usia ${finalUsia} tahun pada pangkat ${finalState.payload.profil_pemain.pangkat}.`
          : `Memasuki batas usia pensiun ${BATAS_USIA_PENSIUN} tahun pada pangkat ${finalState.payload.profil_pemain.pangkat}.`,
      nextRankName: isWin
        ? `${matraMeta.jabatanPuncak} (${matraMeta.panglimaBintangEmpat})`
        : finalState.payload.profil_pemain.pangkat,
      newlyEarnedAwards: finalNewlyEarned,
      nextState: finalState,
    };
  }

  const nextStage = nextStagePreview;
  const isNewYear = nextStage.tahun_dinas !== currentStage.tahun_dinas;
  const updatedYearBlocked =
    state.yearBlockedCount + (outcome.blocksPromotion ? 1 : 0);

  const promo = evaluateTransitionPromotion({
    matra: activeMatra,
    currentRankIndex: state.rankIndex,
    currentStage,
    nextStage,
    stats: nextStats,
    relasi: nextRelasi,
    flags: nextFlags,
    deltas,
    caseBlocksPromotion: Boolean(outcome.blocksPromotion),
    caseIsTransactional: Boolean(outcome.isKorupsi || outcome.isNepotisme),
    acceleratesPromotion: Boolean(outcome.acceleratesPromotion),
    currentPromosiTerhambat: state.promosiTerhambat,
    yearBlockedCount: updatedYearBlocked,
    korupsiCount: nextKorupsiCount,
    nepotismeCount: nextNepotismeCount,
  });

  if (promo.usedPoliticalOverride) {
    nextJalurLabel = 'Jalur Patronase Politik & Oligarki';
  }

  const nextUsiaPercepatan =
    promo.promotionStatus === 'BLOCKED'
      ? Math.max(0, rawNextUsiaPercepatan - 1)
      : rawNextUsiaPercepatan;

  const nextTimeline = computeEffectiveTimeline({
    stageUsia: nextStage.usia,
    stageYear: nextStage.tahun_dinas,
    usiaPercepatan: nextUsiaPercepatan,
    minUsia: prevEffectiveUsia,
    minYear: prevEffectiveYearNum,
  });

  const nextStagnationCount =
    promo.promotionStatus === 'BLOCKED'
      ? state.stagnationCount + 1
      : state.stagnationCount;

  const nextYearBlockedCount = isNewYear ? 0 : updatedYearBlocked;

  const routingMap = resolveDecisionMatrixMap({
    currentStageId: currentStage.id,
    nextStageId: nextStage.id,
    stageIndex: state.stageIndex,
    currentTrack,
    choices: effectiveCurrent.choices,
    usedCaseKeys: updatedUsedCaseKeys,
  });
  const nextMatrixTrack = routingMap[matchedChoice.kode];
  const nextCaseKey = `${nextStage.id}#${nextMatrixTrack}`;
  const nextUsedCaseKeys = updatedUsedCaseKeys.includes(nextCaseKey)
    ? updatedUsedCaseKeys
    : [...updatedUsedCaseKeys, nextCaseKey];

  const nextRankName = getMatraRankName(promo.nextRankIndex, activeMatra);
  const projectedEffective = resolveEffectiveStage({
    matra: activeMatra,
    stage: nextStage,
    usia: nextTimeline.usia,
    tahun_dinas: nextTimeline.tahun_dinas,
    rankIndex: promo.nextRankIndex,
    promosiTerhambat: promo.promosiTerhambat,
    korupsiCount: nextKorupsiCount,
    nepotismeCount: nextNepotismeCount,
    nama: state.nama,
    kecabangan: state.kecabangan,
    flags: nextFlags,
    lastOutcomeParagraph: finalOutcomeText,
    saldoTabungan: nextSaldo,
    gajiBulanan: getMonthlySalaryForRank(promo.nextRankIndex, nextStage.jabatan(state.kecabangan)),
    matrixTrack: nextMatrixTrack,
    usedStagnationIds: nextUsedStagnationIds,
  });

  const awardEval = evaluateEarnedAwards(state.penghargaan ?? [], {
    jalurAwal: state.jalurAwal,
    matra: activeMatra,
    rankIndex: promo.nextRankIndex,
    usia: nextTimeline.usia,
    tahun_dinas: state.payload.tahun_dinas,
    pangkat: nextRankName,
    jabatan: projectedEffective.jabatan,
    stats: nextStats,
    relasi: nextRelasi,
    flags: nextFlags,
    korupsiCount: nextKorupsiCount,
    nepotismeCount: nextNepotismeCount,
    promosiTerhambat: promo.promosiTerhambat,
    statusGame: 'BERJALAN',
  });

  const nextPayload = buildPayloadFromStage({
    matra: activeMatra,
    stage: nextStage,
    turn: nextTurn,
    rankIndex: promo.nextRankIndex,
    promosiTerhambat: promo.promosiTerhambat,
    korupsiCount: nextKorupsiCount,
    nepotismeCount: nextNepotismeCount,
    jalurKarierLabel: nextJalurLabel,
    nama: state.nama,
    kecabangan: state.kecabangan,
    flags: nextFlags,
    lastOutcomeParagraph: finalOutcomeText,
    stats: nextStats,
    relasi: nextRelasi,
    saldoTabungan: nextSaldo,
    penghargaan: awardEval.allEarned,
    usiaPercepatan: nextUsiaPercepatan,
    usiaOverride: nextTimeline.usia,
    tahunDinasOverride: nextTimeline.tahun_dinas,
    matrixTrack: nextMatrixTrack,
    usedStagnationIds: nextUsedStagnationIds,
  });

  const prevLoc = state.payload.profil_pemain.lokasi_kerja;
  const nextLoc = nextPayload.profil_pemain.lokasi_kerja;
  const mutasiLokasi = prevLoc !== nextLoc ? nextLoc : undefined;
  const displayNextRankName =
    promo.promotionStatus === 'PROMOTED' && promo.nextRankIndex === 12
      ? activeMatra === 'Polri'
        ? nextPayload.profil_pemain.jabatan.toLowerCase().includes('wakapolri')
          ? `${matraMeta.panglimaBintangEmpat} (Wakapolri)`
          : `${matraMeta.panglimaBintangEmpat} (Pimpinan Teras Mabes Polri)`
        : nextPayload.profil_pemain.jabatan.toLowerCase().includes('wakil panglima')
          ? `${matraMeta.panglimaBintangEmpat} (Wakil Panglima TNI)`
          : `${matraMeta.panglimaBintangEmpat} (${matraMeta.kepalaStafSingkat})`
      : nextPayload.profil_pemain.pangkat;

  return {
    decisionLabel: outcome.decisionLabel,
    outcomeText: finalOutcomeText,
    deltas,
    relasiDeltas,
    saldoDelta,
    gajiAkumulasi,
    proyekSaldoDelta,
    newSaldo: nextSaldo,
    newStats: nextStats,
    newRelasi: nextRelasi,
    promotionStatus: promo.promotionStatus,
    promotionMessage: promo.promotionMessage,
    nextRankName: displayNextRankName,
    mutasiLokasi,
    newlyEarnedAwards: awardEval.newlyEarned.map((h) => getHonorForMatra(h, activeMatra)),
    nextState: {
      ...state,
      matra: activeMatra,
      stageIndex: nextStageIndex,
      rankIndex: promo.nextRankIndex,
      promosiTerhambat: promo.promosiTerhambat,
      stagnationCount: nextStagnationCount,
      korupsiCount: nextKorupsiCount,
      nepotismeCount: nextNepotismeCount,
      percepatanCount: nextPercepatanCount,
      usiaPercepatan: nextUsiaPercepatan,
      yearBlockedCount: nextYearBlockedCount,
      jalurKarierLabel: nextJalurLabel,
      flags: nextFlags,
      relasi: nextRelasi,
      saldoTabungan: nextSaldo,
      penghargaan: awardEval.allEarned,
      lastOutcomeParagraph: finalOutcomeText,
      matrixTrack: nextMatrixTrack,
      usedCaseKeys: nextUsedCaseKeys,
      usedStagnationIds: nextUsedStagnationIds,
      payload: nextPayload,
    },
  };
}

export function advanceCampaign(
  state: CampaignState,
  decisionInput: string,
): CampaignState {
  return resolveDecision(state, decisionInput).nextState;
}
