import type {
  DukunganPolitikSummary,
  MatraTNI,
  RelasiKomando,
  StatistikPemain,
} from '../types/game';
import { RANK_LADDER } from '../types/game';
import { getMatraRankLadder, getMatraRivals, normalizeMatra } from './matraProfile';

export type SelectionDifficultyTier =
  | 'Dasar'
  | 'Menengah'
  | 'Ketat'
  | 'Sangat Ketat'
  | 'Elit Nasional'
  | 'Seleksi Puncak';

export interface RankDifficultyProfile {
  tier: SelectionDifficultyTier;
  gainFactor: number;
  penaltyFactor: number;
  criticalFloor: number;
  relationPenaltyFactor: number;
}

export function getRankDifficultyProfile(rankIndex: number): RankDifficultyProfile {
  if (rankIndex >= 12) {
    return {
      tier: 'Seleksi Puncak',
      gainFactor: 0.56,
      penaltyFactor: 1.85,
      criticalFloor: 20,
      relationPenaltyFactor: 1.45,
    };
  }
  if (rankIndex >= 10) {
    return {
      tier: 'Elit Nasional',
      gainFactor: 0.64,
      penaltyFactor: 1.65,
      criticalFloor: 20,
      relationPenaltyFactor: 1.35,
    };
  }
  if (rankIndex >= 8) {
    return {
      tier: 'Sangat Ketat',
      gainFactor: 0.72,
      penaltyFactor: 1.45,
      criticalFloor: 18,
      relationPenaltyFactor: 1.25,
    };
  }
  if (rankIndex >= 6) {
    return {
      tier: 'Ketat',
      gainFactor: 0.80,
      penaltyFactor: 1.25,
      criticalFloor: 16,
      relationPenaltyFactor: 1.15,
    };
  }
  if (rankIndex >= 4) {
    return {
      tier: 'Menengah',
      gainFactor: 0.90,
      penaltyFactor: 1.12,
      criticalFloor: 15,
      relationPenaltyFactor: 1.05,
    };
  }
  return {
    tier: 'Dasar',
    gainFactor: 1.0,
    penaltyFactor: 1.0,
    criticalFloor: 15,
    relationPenaltyFactor: 1.0,
  };
}

export interface PromotionStageSpec {
  stepId: string;
  stepOrder: number;
  rankIndex: number;
  pangkat: string;
  posisiLabel?: string;
  kategori: string;
  usiaIdeal: string;
  menjadiJabatan: string;
  peranDanTugas: string;
  wilayahUmum: string;
  jalurPercepatan?: string;
  tingkatSeleksi: SelectionDifficultyTier;
  minAvg: number;
  minStat: number;
  minInt?: number;
  minTak?: number;
  minLoy?: number;
  minPol?: number;
  minAtasan: number;
  minSejawat?: number;
  minBawahan?: number;
  minMasyarakat?: number;
  maxKorupsi?: number;
  maxNepotisme?: number;
}

export const PROMOTION_SPECS: PromotionStageSpec[] = [
  {
    stepId: 'capratar',
    stepOrder: 0,
    rankIndex: 0,
    pangkat: 'Capratar',
    kategori: 'Taruna Akademi',
    usiaIdeal: '21 thn',
    menjadiJabatan: 'Taruna Akademi — Resimen Chandradimuka Akmil',
    peranDanTugas:
      'Pembentukan karakter dasar keprajuritan, ketahanan fisik, dan solidaritas barak di Lembah Tidar.',
    wilayahUmum: 'Akademi Militer, Magelang',
    tingkatSeleksi: 'Dasar',
    minAvg: 0,
    minStat: 0,
    minAtasan: 0,
  },
  {
    stepId: 'sertar',
    stepOrder: 1,
    rankIndex: 1,
    pangkat: 'Sertar',
    kategori: 'Taruna Akademi',
    usiaIdeal: '21 thn',
    menjadiJabatan: 'Komandan Regu Taruna (Danru)',
    peranDanTugas:
      'Memimpin regu taruna dalam latihan hutan berganda, navigasi malam, dan disiplin lapangan.',
    wilayahUmum: 'Hutan Latihan Sanggabuana, Jawa Barat',
    tingkatSeleksi: 'Dasar',
    minAvg: 44,
    minStat: 28,
    minAtasan: 34,
  },
  {
    stepId: 'sermatutar',
    stepOrder: 2,
    rankIndex: 2,
    pangkat: 'Sermatutar',
    kategori: 'Taruna Akademi',
    usiaIdeal: '21 thn',
    menjadiJabatan: 'Komandan Batalyon Taruna / Korps Kecabangan',
    peranDanTugas:
      'Menyelesaikan kajian strategi akhir dan menentukan penempatan satuan tempur atau staf awal.',
    wilayahUmum: 'Akademi Militer, Magelang',
    tingkatSeleksi: 'Dasar',
    minAvg: 46,
    minStat: 30,
    minAtasan: 38,
  },
  {
    stepId: 'letda',
    stepOrder: 3,
    rankIndex: 3,
    pangkat: 'Letnan Dua',
    kategori: 'Perwira Pertama',
    usiaIdeal: '22–24 thn',
    menjadiJabatan: 'Danton 2 Batalyon Kostrad & Danpos Satgas Pamtas',
    peranDanTugas:
      'Memimpin langsung 30–40 prajurit peleton, menjaga inventaris gudang tempur, dan mengamankan pos perbatasan.',
    wilayahUmum: 'Karawang, Jawa Barat -> Perbatasan Nunukan / Atambua NTT',
    tingkatSeleksi: 'Dasar',
    minAvg: 48,
    minStat: 32,
    minAtasan: 42,
  },
  {
    stepId: 'lettu',
    stepOrder: 4,
    rankIndex: 4,
    pangkat: 'Letnan Satu',
    kategori: 'Perwira Pertama',
    usiaIdeal: '25–26 thn',
    menjadiJabatan: 'Komandan Kompi (Danki) Operasi & Binter',
    peranDanTugas:
      'Mengendalikan kompi tempur dan pembinaan teritorial pada operasi penanggulangan bencana dan distribusi logistik.',
    wilayahUmum: 'Pidie, Aceh -> Puncak Jaya / Sektor Operasi Binter',
    jalurPercepatan: 'Operasi pemulihan cepat & aman di Aceh dapat memicu percepatan menuju Kapten.',
    tingkatSeleksi: 'Menengah',
    minAvg: 54,
    minStat: 36,
    minTak: 44,
    minLoy: 42,
    minAtasan: 46,
  },
  {
    stepId: 'kapten',
    stepOrder: 5,
    rankIndex: 5,
    pangkat: 'Kapten',
    kategori: 'Perwira Pertama',
    usiaIdeal: '27–29 thn',
    menjadiJabatan: 'Perwira Seksi Operasi (Pasiops) Batalyon',
    peranDanTugas:
      'Mengelola rencana latihan batalyon, menjaga transparansi anggaran, dan bersaing masuk seleksi Seskoad.',
    wilayahUmum: 'Markas Batalyon & Seskoad Bandung',
    jalurPercepatan: 'Prestasi operasi Aceh atau jalur koneksi elit Seskoad.',
    tingkatSeleksi: 'Menengah',
    minAvg: 60,
    minStat: 42,
    minInt: 52,
    minTak: 50,
    minAtasan: 50,
    minSejawat: 42,
  },
  {
    stepId: 'mayor',
    stepOrder: 6,
    rankIndex: 6,
    pangkat: 'Mayor',
    kategori: 'Perwira Menengah',
    usiaIdeal: '30–32 thn',
    menjadiJabatan: 'Wakil Komandan Batalyon (Wadanyon) Satgas',
    peranDanTugas:
      'Mengendalikan operasi taktis pembebasan sandera dan memastikan kesiapan helikopter evakuasi tanpa mark-up.',
    wilayahUmum: 'Wamena, Papua Pegunungan -> Sektor Khusus',
    jalurPercepatan: 'Keberhasilan misi senyap & pembebasan sandera mempercepat promosi ke Letkol.',
    tingkatSeleksi: 'Ketat',
    minAvg: 66,
    minStat: 46,
    minInt: 58,
    minTak: 56,
    minLoy: 52,
    minAtasan: 54,
    minSejawat: 46,
    minBawahan: 46,
  },
  {
    stepId: 'letkol',
    stepOrder: 7,
    rankIndex: 7,
    pangkat: 'Letnan Kolonel',
    kategori: 'Perwira Menengah',
    usiaIdeal: '33–38 thn',
    menjadiJabatan: 'Komandan Batalyon (Danyon) & Komandan Kodim (Dandim)',
    peranDanTugas:
      'Memimpin penuh 650+ prajurit batalyon serta menjaga netralitas TNI pada pilkada dan sengketa lahan strategis.',
    wilayahUmum: 'Makassar / Wilayah Ekonomi Strategis -> Audit Irjen',
    tingkatSeleksi: 'Ketat',
    minAvg: 71,
    minStat: 50,
    minInt: 62,
    minTak: 60,
    minLoy: 56,
    minPol: 50,
    minAtasan: 58,
    minSejawat: 50,
    minBawahan: 50,
    minMasyarakat: 48,
    maxKorupsi: 1,
    maxNepotisme: 2,
  },
  {
    stepId: 'kolonel',
    stepOrder: 8,
    rankIndex: 8,
    pangkat: 'Kolonel',
    kategori: 'Perwira Menengah',
    usiaIdeal: '39–42 thn',
    menjadiJabatan: 'Danrem / Tim Evaluasi Alutsista & Penghubung Parlemen',
    peranDanTugas:
      'Menentukan kebijakan pengadaan alutsista, mempresentasikan anggaran pertahanan di Senayan, dan seleksi Sesko TNI.',
    wilayahUmum: 'Kemhan, Istana Negara, & Brigade Elit',
    jalurPercepatan:
      'Pilihan Ajudan Presiden RI, Danbrig Prestasi Militer, atau Konsorsium Elit membuka jalur percepatan hingga KASAD usia awal 50-an & Panglima 54–55 thn.',
    tingkatSeleksi: 'Sangat Ketat',
    minAvg: 75,
    minStat: 55,
    minInt: 66,
    minTak: 64,
    minLoy: 60,
    minPol: 55,
    minAtasan: 62,
    minSejawat: 54,
    minBawahan: 54,
    minMasyarakat: 52,
    maxKorupsi: 1,
    maxNepotisme: 2,
  },
  {
    stepId: 'brigjen',
    stepOrder: 9,
    rankIndex: 9,
    pangkat: 'Brigadir Jenderal',
    kategori: 'Perwira Tinggi',
    usiaIdeal: '43–46 thn',
    menjadiJabatan: 'Kepala Staf Kodam (Kasdam) & Ketua Dewan Mutasi',
    peranDanTugas:
      'Memimpin komando operasi gabungan siber, mengawal proyek konstruksi markas, dan menjaga meritokrasi promosi perwira.',
    wilayahUmum: 'Surabaya (Kodam V) / Wilayah Strategis Nasional',
    tingkatSeleksi: 'Sangat Ketat',
    minAvg: 79,
    minStat: 60,
    minInt: 70,
    minTak: 68,
    minLoy: 64,
    minPol: 60,
    minAtasan: 66,
    minSejawat: 58,
    minBawahan: 58,
    minMasyarakat: 56,
    maxKorupsi: 1,
    maxNepotisme: 1,
  },
  {
    stepId: 'mayjen',
    stepOrder: 10,
    rankIndex: 10,
    pangkat: 'Mayor Jenderal',
    kategori: 'Perwira Tinggi',
    usiaIdeal: '47–49 thn',
    menjadiJabatan: 'Panglima Komando Daerah Militer (Pangdam)',
    peranDanTugas:
      'Mengendalikan komando teritorial provinsi dalam penanggulangan bencana besar, konflik PSN, dan uji kelayakan KPK/Irjen.',
    wilayahUmum: 'Medan / Jakarta & Uji Kepatutan Mabes',
    tingkatSeleksi: 'Elit Nasional',
    minAvg: 82,
    minStat: 64,
    minInt: 74,
    minTak: 72,
    minLoy: 68,
    minPol: 64,
    minAtasan: 70,
    minSejawat: 62,
    minBawahan: 62,
    minMasyarakat: 60,
    maxKorupsi: 1,
    maxNepotisme: 1,
  },
  {
    stepId: 'letjen',
    stepOrder: 11,
    rankIndex: 11,
    pangkat: 'Letnan Jenderal',
    kategori: 'Perwira Tinggi',
    usiaIdeal: '50–54 thn',
    menjadiJabatan: 'Wakil KSAD (Wakasad) / Pangkostrad',
    peranDanTugas:
      'Memimpin satuan strategis Kostrad & Mabesad, mengawal pengadaan triliunan, serta bersaing melawan Kasum AD menuju kursi KASAD.',
    wilayahUmum: 'Mabesad & Kostrad, Jakarta Pusat',
    tingkatSeleksi: 'Elit Nasional',
    minAvg: 84,
    minStat: 68,
    minInt: 76,
    minTak: 74,
    minLoy: 70,
    minPol: 68,
    minAtasan: 74,
    minSejawat: 66,
    minBawahan: 66,
    minMasyarakat: 64,
    maxKorupsi: 1,
    maxNepotisme: 1,
  },
  {
    stepId: 'kasad',
    stepOrder: 12,
    rankIndex: 12,
    pangkat: 'Jenderal',
    posisiLabel: 'Kepala Staf Angkatan Darat (KASAD)',
    kategori: 'Pimpinan Matra Darat (Bintang 4)',
    usiaIdeal: '55–56 thn',
    menjadiJabatan: 'Kepala Staf Angkatan Darat (KASAD)',
    peranDanTugas:
      'Memimpin penuh TNI Angkatan Darat, mengatasi sabotase internal, serta bertarung memperebutkan anggaran melawan KSAL (AL) dan KSAU (AU).',
    wilayahUmum: 'Markas Besar TNI Angkatan Darat (Mabesad), Jakarta',
    jalurPercepatan: 'Dengan jalur percepatan penuh (Ajudan Gubernur/Presiden + Prestasi Militer), KASAD dapat diraih pada usia 51–52 tahun.',
    tingkatSeleksi: 'Seleksi Puncak',
    minAvg: 86,
    minStat: 70,
    minInt: 78,
    minTak: 76,
    minLoy: 72,
    minPol: 72,
    minAtasan: 78,
    minSejawat: 68,
    minBawahan: 68,
    minMasyarakat: 66,
    maxKorupsi: 0,
    maxNepotisme: 1,
  },
  {
    stepId: 'wakil_panglima',
    stepOrder: 13,
    rankIndex: 12,
    pangkat: 'Jenderal',
    posisiLabel: 'Wakil Panglima TNI',
    kategori: 'Pimpinan Gabungan Mabes TNI (Bintang 4)',
    usiaIdeal: '57 thn (53–54 thn jika percepatan)',
    menjadiJabatan: 'Wakil Panglima TNI',
    peranDanTugas:
      'Mengendalikan koordinasi operasi tri-matra (AD, AL, AU) di Cilangkap sekaligus bertarung langsung melawan KSAL dan KSAU menuju kursi Panglima TNI.',
    wilayahUmum: 'Mabes TNI Cilangkap & Senayan, Jakarta',
    tingkatSeleksi: 'Seleksi Puncak',
    minAvg: 87,
    minStat: 72,
    minInt: 80,
    minTak: 78,
    minLoy: 74,
    minPol: 74,
    minAtasan: 80,
    minSejawat: 70,
    minBawahan: 70,
    minMasyarakat: 68,
    maxKorupsi: 0,
    maxNepotisme: 1,
  },
  {
    stepId: 'panglima_tni',
    stepOrder: 14,
    rankIndex: 12,
    pangkat: 'Jenderal',
    posisiLabel: 'Panglima TNI',
    kategori: 'Puncak Tertinggi TNI (Bintang 4)',
    usiaIdeal: '58 thn (54–55 thn jika percepatan)',
    menjadiJabatan: 'Panglima TNI',
    peranDanTugas:
      'Pucuk pimpinan tertinggi seluruh Matra Darat, Laut, dan Udara di Istana Negara setelah menundukkan persaingan KSAL dan KSAU.',
    wilayahUmum: 'Istana Negara & Mabes TNI Cilangkap, Jakarta',
    jalurPercepatan: 'Akumulasi 3–4 tahun percepatan membawa pelantikan Panglima TNI lebih awal pada usia 54–55 tahun.',
    tingkatSeleksi: 'Seleksi Puncak',
    minAvg: 88,
    minStat: 74,
    minInt: 82,
    minTak: 80,
    minLoy: 76,
    minPol: 76,
    minAtasan: 82,
    minSejawat: 72,
    minBawahan: 72,
    minMasyarakat: 70,
    maxKorupsi: 0,
    maxNepotisme: 1,
  },
];

export function getProjectedUsiaLabel(
  spec: PromotionStageSpec,
  usiaPercepatan = 0,
): string {
  const p = Math.max(0, Math.min(4, usiaPercepatan));
  if (p <= 0) return spec.usiaIdeal;
  switch (spec.stepId) {
    case 'mayor':
      return `${Math.max(28, 30 - Math.min(2, p))}–${Math.max(30, 32 - Math.min(2, p))} thn`;
    case 'letkol':
      return `${Math.max(31, 33 - Math.min(2, p))}–${Math.max(35, 38 - Math.min(2, p))} thn`;
    case 'kolonel':
      return `${Math.max(36, 39 - Math.min(3, p))}–${Math.max(39, 42 - Math.min(3, p))} thn`;
    case 'brigjen':
      return `${Math.max(39, 43 - p)}–${Math.max(42, 46 - p)} thn`;
    case 'mayjen':
      return `${Math.max(43, 47 - p)}–${Math.max(45, 49 - p)} thn`;
    case 'letjen':
      return `${Math.max(49, 53 - p)} thn`;
    case 'kasad':
      return `${55 - p} thn`;
    case 'wakil_panglima':
      return `${57 - p} thn`;
    case 'panglima_tni':
      return `${58 - p} thn (Percepatan)`;
    default:
      return spec.usiaIdeal;
  }
}

export interface RequirementCheck {
  label: string;
  currentText: string;
  requiredText: string;
  met: boolean;
}

const MATRA_STEP_OVERRIDES: Record<
  'TNI AL' | 'TNI AU' | 'Polri',
  Partial<Record<string, Partial<PromotionStageSpec>>>
> = {
  'TNI AL': {
    capratar: {
      menjadiJabatan: 'Taruna Akademi — Resimen Taruna AAL',
      peranDanTugas: 'Pembentukan karakter dasar pelaut, ketahanan fisik maritim, dan disiplin barak di Bumimoro.',
      wilayahUmum: 'Akademi Angkatan Laut (AAL), Surabaya',
    },
    sertar: {
      menjadiJabatan: 'Komandan Regu Taruna (Danru) AAL',
      peranDanTugas: 'Memimpin regu taruna dalam latihan navigasi laut, dayung perahu karet, dan ketahanan lapangan.',
      wilayahUmum: 'Pusat Latihan Tempur Marinir & Selat Madura',
    },
    sermatutar: {
      menjadiJabatan: 'Komandan Batalyon Taruna / Pelayaran Kartika Jala Krida',
      peranDanTugas: 'Menyelesaikan pelayaran muhibah KRI Dewaruci/Bima Suci dan penentuan penempatan KRI awal.',
      wilayahUmum: 'Akademi Angkatan Laut, Bumimoro, Surabaya',
    },
    letda: {
      menjadiJabatan: 'Perwira Divisi Navigasi & Senjata KRI / Danpos AL Perbatasan',
      peranDanTugas: 'Mengawaki anjungan KRI patroli cepat serta menegakkan hukum maritim di jalur perbatasan laut.',
      wilayahUmum: 'Koarmada II Surabaya -> Lanal Ranai Natuna / Nunukan',
    },
    lettu: {
      menjadiJabatan: 'Kepala Departemen Operasi (Kadepops) KRI & Satgas Bencana Laut',
      peranDanTugas: 'Mengendalikan operasi kapal bantu rumah sakit, distribusi logistik pesisir, dan patroli sektor ALKI.',
      wilayahUmum: 'Perairan Aceh / Sabang -> Sektor Operasi ALKI I & II',
      jalurPercepatan: 'Evakuasi maritim cepat & bersih di perairan Aceh memicu percepatan menuju Kapten.',
    },
    kapten: {
      menjadiJabatan: 'Perwira Pelaksana (Palaksa) KRI / Perwira Staf Operasi Gugus Tempur',
      peranDanTugas: 'Mengelola kesiapan tempur kapal perang, transparansi BBM solar KRI, dan seleksi Diklapa/Seskoal.',
      wilayahUmum: 'Pangkalan Koarmada & Seskoal Cipulir, Jakarta',
      jalurPercepatan: 'Prestasi operasi penyelamatan laut atau jalur koneksi elit Seskoal.',
    },
    mayor: {
      menjadiJabatan: 'Komandan KRI (Dan KRI) Kelas Korvet / Dansatgas Amfibi',
      peranDanTugas: 'Memimpin penuh kapal perang dan tim VBSS dalam operasi pembebasan sandera kapal niaga di perairan rawan.',
      wilayahUmum: 'Laut Banda & Perairan Timur Indonesia',
      jalurPercepatan: 'Keberhasilan operasi pembebasan sandera laut mempercepat promosi ke Letkol.',
    },
    letkol: {
      menjadiJabatan: 'Komandan KRI Fregat Utama & Komandan Pangkalan TNI AL (Danlanal)',
      peranDanTugas: 'Mengendalikan kapal kombatan utama serta menjaga netralitas Lanal dan sengketa reklamasi pesisir.',
      wilayahUmum: 'Lanal Batam / Makassar -> Audit Irjenal',
    },
    kolonel: {
      menjadiJabatan: 'Komandan Satuan Eskorta / Tim Evaluasi Alutsista Kapal Selam & Fregat',
      peranDanTugas: 'Menilai pengadaan kapal selam/fregat, mempresentasikan postur armada di DPR, dan seleksi Sesko TNI.',
      wilayahUmum: 'Kemhan, Istana Negara, & Pangkalan Utama Armada',
      jalurPercepatan: 'Pilihan Ajudan Presiden RI, Komandan Satuan Kapal Elit, atau Konsorsium Maritim membuka jalur percepatan hingga KASAL usia awal 50-an & Panglima 54–55 thn.',
    },
    brigjen: {
      pangkat: 'Laksamana Pertama',
      menjadiJabatan: 'Komandan Pangkalan Utama TNI AL (Danlantamal) / Danguspurla',
      peranDanTugas: 'Memimpin Gugus Tempur Laut, pertahanan siber maritim, dan menjaga meritokrasi mutasi perwira AL.',
      wilayahUmum: 'Lantamal V Surabaya / Koarmada I Tanjung Pinang',
    },
    mayjen: {
      pangkat: 'Laksamana Muda',
      menjadiJabatan: 'Panglima Komando Armada (Pangkoarmada)',
      peranDanTugas: 'Mengendalikan armada tempur laut di wilayah ALKI pada krisis bencana megathrust, PSN pelabuhan, dan uji KPK/Irjen.',
      wilayahUmum: 'Koarmada I / II & Uji Kepatutan Mabesal',
    },
    letjen: {
      pangkat: 'Laksamana Madya',
      menjadiJabatan: 'Wakil KSAL (Wakasal) / Pangkoarmada RI',
      peranDanTugas: 'Mengendalikan postur armada nasional & Mabesal, mengawal alutsista triliunan, serta bersaing menuju kursi KASAL.',
      wilayahUmum: 'Mabesal & Koarmada RI, Jakarta',
    },
    kasad: {
      pangkat: 'Laksamana',
      posisiLabel: 'Kepala Staf Angkatan Laut (KASAL)',
      kategori: 'Pimpinan Matra Laut (Bintang 4)',
      menjadiJabatan: 'Kepala Staf Angkatan Laut (KASAL)',
      peranDanTugas: 'Memimpin penuh TNI Angkatan Laut, menumpas sabotase internal, serta bertarung memperebutkan anggaran melawan KASAD (AD) dan KSAU (AU).',
      wilayahUmum: 'Markas Besar TNI Angkatan Laut (Mabesal), Jakarta',
      jalurPercepatan: 'Dengan jalur percepatan penuh (Ajudan Gubernur/Presiden + Prestasi Maritim), KASAL dapat diraih pada usia 51–52 tahun.',
    },
    wakil_panglima: {
      pangkat: 'Laksamana',
      peranDanTugas: 'Mengendalikan koordinasi operasi tri-matra (AD, AL, AU) di Cilangkap sekaligus bertarung langsung melawan KASAD dan KSAU menuju kursi Panglima TNI.',
    },
    panglima_tni: {
      pangkat: 'Laksamana',
      peranDanTugas: 'Pucuk pimpinan tertinggi seluruh Matra Darat, Laut, dan Udara di Istana Negara setelah menundukkan persaingan KASAD dan KSAU.',
    },
  },
  'TNI AU': {
    capratar: {
      menjadiJabatan: 'Taruna Akademi — Wing Taruna AAU',
      peranDanTugas: 'Pembentukan karakter dasar dirgantara, ketahanan fisik, dan disiplin kedirgantaraan di Yogyakarta.',
      wilayahUmum: 'Akademi Angkatan Udara (AAU), Yogyakarta',
    },
    sertar: {
      menjadiJabatan: 'Komandan Regu Taruna (Danru) AAU',
      peranDanTugas: 'Memimpin regu taruna dalam latihan survival dasar, navigasi udara, dan ketangkasan lapangan.',
      wilayahUmum: 'Lanud Adisutjipto & Pegunungan Menoreh, DIY',
    },
    sermatutar: {
      menjadiJabatan: 'Komandan Wing Taruna / Kadet Sekolah Penerbang & Teknik',
      peranDanTugas: 'Menuntaskan pengabdian tingkat akhir AAU serta penentuan penempatan skadron dan pangkalan udara awal.',
      wilayahUmum: 'AAU Adisutjipto, Yogyakarta',
    },
    letda: {
      menjadiJabatan: 'Perwira Penerbang / Teknik Skadron Udara & Danpos Satradar',
      peranDanTugas: 'Mengawaki kesiapan pesawat/radar di garis terdepan serta mengamankan wilayah udara perbatasan.',
      wilayahUmum: 'Lanud Iswahjudi Madiun -> Satradar Ranai Natuna / Tarakan',
    },
    lettu: {
      menjadiJabatan: 'Komandan Flight Operasi & Misi Jembatan Udara Bencana',
      peranDanTugas: 'Mengendalikan flight angkut berat C-130 Hercules/CN-295 dalam evakuasi bencana dan penerjunan logistik.',
      wilayahUmum: 'Lanud Sultan Iskandar Muda Aceh -> Sektor Operasi Udara',
      jalurPercepatan: 'Operasi jembatan udara cepat & aman di Aceh memicu percepatan menuju Kapten.',
    },
    kapten: {
      menjadiJabatan: 'Kepala Seksi Operasi (Kasiops) Skadron Udara',
      peranDanTugas: 'Mengelola jam terbang, transparansi bahan bakar avtur dan suku cadang, serta bersaing masuk Sekkau/Seskoau.',
      wilayahUmum: 'Lanud Operasional & Seskoau Lembang, Bandung',
      jalurPercepatan: 'Prestasi misi angkut/tempur atau jalur koneksi elit Seskoau.',
    },
    mayor: {
      menjadiJabatan: 'Komandan Flight / Wakil Komandan Skadron Udara',
      peranDanTugas: 'Mengendalikan operasi dukungan udara khusus pembebasan sandera dan kesiapan helikopter tempur/SAR.',
      wilayahUmum: 'Lanud Pattimura / Sektor Operasi Udara Timur',
      jalurPercepatan: 'Keberhasilan misi udara senyap & pembebasan sandera mempercepat promosi ke Letkol.',
    },
    letkol: {
      menjadiJabatan: 'Komandan Skadron Udara (Danskadron) & Danlanud Tipe C/B',
      peranDanTugas: 'Memimpin penuh skadron tempur/angkut dan menjaga netralitas pangkalan udara serta sengketa lahan airstrip.',
      wilayahUmum: 'Lanud Hasanuddin Makassar / Pekanbaru -> Audit Irjenau',
    },
    kolonel: {
      menjadiJabatan: 'Komandan Wing Udara / Tim Evaluasi Alutsista Jet Tempur & Radar',
      peranDanTugas: 'Menilai pengadaan jet tempur/radar GCI, mempresentasikan postur udara di Senayan, dan seleksi Sesko TNI.',
      wilayahUmum: 'Kemhan, Istana Negara, & Wing Tempur Elit',
      jalurPercepatan: 'Pilihan Ajudan Presiden RI, Danwing Prestasi Dirgantara, atau Konsorsium Elit membuka jalur percepatan hingga KSAU usia awal 50-an & Panglima 54–55 thn.',
    },
    brigjen: {
      pangkat: 'Marsekal Pertama',
      menjadiJabatan: 'Komandan Pangkalan Udara Utama (Danlanud Tipe A) / Pangkosek',
      peranDanTugas: 'Memimpin komando sektor pertahanan udara, siber ruang udara, dan menjaga meritokrasi mutasi perwira AU.',
      wilayahUmum: 'Lanud Halim Perdanakusuma / Lanud Iswahjudi',
    },
    mayjen: {
      pangkat: 'Marsekal Muda',
      menjadiJabatan: 'Panglima Komando Operasi Udara (Pangkoopsud)',
      peranDanTugas: 'Mengendalikan operasi udara strategis pada krisis bencana megathrust, bandara PSN, dan uji kelayakan KPK/Irjen.',
      wilayahUmum: 'Mako Koopsudnas Jakarta & Uji Kepatutan Mabesau',
    },
    letjen: {
      pangkat: 'Marsekal Madya',
      menjadiJabatan: 'Wakil KSAU (Wakasau) / Pangkoopsudnas',
      peranDanTugas: 'Mengendalikan pertahanan udara nasional & Mabesau, mengawal alutsista dirgantara triliunan, serta bersaing menuju kursi KSAU.',
      wilayahUmum: 'Mabesau & Koopsudnas, Jakarta',
    },
    kasad: {
      pangkat: 'Marsekal',
      posisiLabel: 'Kepala Staf Angkatan Udara (KSAU)',
      kategori: 'Pimpinan Matra Udara (Bintang 4)',
      menjadiJabatan: 'Kepala Staf Angkatan Udara (KSAU)',
      peranDanTugas: 'Memimpin penuh TNI Angkatan Udara, menumpas sabotase internal, serta bertarung memperebutkan anggaran melawan KASAD (AD) dan KASAL (AL).',
      wilayahUmum: 'Markas Besar TNI Angkatan Udara (Mabesau), Jakarta',
      jalurPercepatan: 'Dengan jalur percepatan penuh (Ajudan Gubernur/Presiden + Prestasi Dirgantara), KSAU dapat diraih pada usia 51–52 tahun.',
    },
    wakil_panglima: {
      pangkat: 'Marsekal',
      peranDanTugas: 'Mengendalikan koordinasi operasi tri-matra (AD, AL, AU) di Cilangkap sekaligus bertarung langsung melawan KASAD dan KASAL menuju kursi Panglima TNI.',
    },
    panglima_tni: {
      pangkat: 'Marsekal',
      peranDanTugas: 'Pucuk pimpinan tertinggi seluruh Matra Darat, Laut, dan Udara di Istana Negara setelah menundukkan persaingan KASAD dan KASAL.',
    },
  },
  Polri: {
    capratar: {
      pangkat: 'Bhayangkara Taruna',
      menjadiJabatan: 'Taruna Akademi — Batalyon Taruna Akpol',
      peranDanTugas: 'Pembentukan karakter dasar bhayangkara, Tribrata, Catur Prasetya, dan ketahanan fisik di Semarang.',
      wilayahUmum: 'Akademi Kepolisian (Akpol), Candi Baru, Semarang',
    },
    sertar: {
      pangkat: 'Brigadir Dua Taruna',
      menjadiJabatan: 'Komandan Peleton Taruna (Danton) Akpol',
      peranDanTugas: 'Memimpin taruna junior dalam latihan kesamaptaan, taktis kamtibmas, dan pengendalian massa dasar.',
      wilayahUmum: 'Candi Baru & Kesatrian Akpol, Semarang',
    },
    sermatutar: {
      pangkat: 'Brigadir Taruna Utama',
      menjadiJabatan: 'Komandan Batalyon Taruna Akpol',
      peranDanTugas: 'Menuntaskan pengabdian tingkat akhir Akpol serta penentuan penempatan fungsi teknis awal dan Polda.',
      wilayahUmum: 'Akademi Kepolisian (Akpol), Semarang',
    },
    letda: {
      pangkat: 'Inspektur Polisi Dua',
      menjadiJabatan: 'Kanit Reskrim/Lantas Polsek & Perwira Pengamanan Perbatasan',
      peranDanTugas: 'Memimpin penyelidikan awal dan patroli wilayah perbatasan serta menjaga integritas di garis terdepan.',
      wilayahUmum: 'Polsek Metro / Polres Perbatasan (Entikong / Nunukan)',
    },
    lettu: {
      pangkat: 'Inspektur Polisi Satu',
      menjadiJabatan: 'Kapolsek / Pasi Ops Satbrimob & Posko Kemanusiaan Bencana',
      peranDanTugas: 'Mengendalikan operasi SAR, pengamanan penyaluran bantuan bencana, dan ketertiban wilayah Aceh.',
      wilayahUmum: 'Polsek/Brimob Sektor Aceh -> Operasi Pemulihan',
      jalurPercepatan: 'Keberhasilan operasi penyelamatan bencana bersih di Aceh memicu percepatan menuju AKP.',
    },
    kapten: {
      pangkat: 'Ajun Komisaris Polisi',
      menjadiJabatan: 'Kasat Reskrim / Kasat Lantas / Kapolsek Kota',
      peranDanTugas: 'Mengelola penyelidikan kasus strategis, transparansi anggaran operasional, serta bersaing masuk PTIK/Sespimma.',
      wilayahUmum: 'Polres Jawa Tengah & Kampus PTIK Jakarta',
      jalurPercepatan: 'Prestasi pengungkapan kasus besar atau jalur koneksi elit PTIK.',
    },
    mayor: {
      pangkat: 'Komisaris Polisi',
      menjadiJabatan: 'Wakapolres / Komandan Detasemen Gegana & Operasi Khusus',
      peranDanTugas: 'Memimpin operasi pembebasan sandera berisiko tinggi dan penanganan kelompok bersenjata di sektor timur.',
      wilayahUmum: 'Sektor Operasi Papua & Markas Brimob Wilayah',
      jalurPercepatan: 'Keberhasilan operasi pembebasan sandera berisiko tinggi mempercepat promosi ke AKBP.',
    },
    letkol: {
      pangkat: 'Ajun Komisaris Besar Polisi',
      menjadiJabatan: 'Kepala Kepolisian Resor (Kapolres)',
      peranDanTugas: 'Memegang penuh wilayah hukum kabupaten/kota, menjaga netralitas Pilkada, dan pengawasan tambang/perkebunan.',
      wilayahUmum: 'Polres Makassar / Morowali -> Audit Itwasda',
    },
    kolonel: {
      pangkat: 'Komisaris Besar Polisi',
      menjadiJabatan: 'Dirreskrimsus / Kapolrestabes & Tim Pengadaan Teknologi Polri',
      peranDanTugas: 'Menangani kasus megakorupsi, mengevaluasi teknologi forensik/siber Polri, memaparkan anggaran di DPR, dan seleksi Sespimti.',
      wilayahUmum: 'Mabes Polri, Istana Negara, & Polda Utama',
      jalurPercepatan: 'Pilihan Ajudan Presiden RI, Kapolrestabes Prestasi, atau Jaringan Elit membuka jalur percepatan hingga Wakapolri usia awal 50-an & Kapolri 54–55 thn.',
    },
    brigjen: {
      pangkat: 'Brigadir Jenderal Polisi',
      menjadiJabatan: 'Wakapolda / Direktur Bareskrim & Karopenmas Polri',
      peranDanTugas: 'Mengendalikan komando operasional Polda, penindakan siber nasional, dan meritokrasi mutasi perwira.',
      wilayahUmum: 'Polda Metro Jaya / Bareskrim Mabes Polri',
    },
    mayjen: {
      pangkat: 'Inspektur Jenderal Polisi',
      menjadiJabatan: 'Kepala Kepolisian Daerah (Kapolda) Tipe A / Kadiv Propam',
      peranDanTugas: 'Memimpin penuh Polda strategis pada krisis bencana megathrust, PSN, serta menghadapi uji kepatutan KPK & Kompolnas.',
      wilayahUmum: 'Polda Jawa Timur / Metro Jaya & Uji Kepatutan Trunojoyo',
    },
    letjen: {
      pangkat: 'Komisaris Jenderal Polisi',
      menjadiJabatan: 'Kepala Bareskrim (Kabareskrim) / Irwasum Polri',
      peranDanTugas: 'Mengendalikan penyidikan kejahatan nasional & pengawasan internal Polri, mengawal proyek teknologi, serta bersaing menuju puncak Trunojoyo.',
      wilayahUmum: 'Mabes Polri Trunojoyo, Jakarta Selatan',
    },
    kasad: {
      pangkat: 'Jenderal Polisi',
      posisiLabel: 'Kandidat Utama Kapolri (Bintang 4 Kehormatan)',
      kategori: 'Pimpinan Teras Mabes Polri',
      menjadiJabatan: 'Kepala Badan Reserse / Pengendali Utama Trunojoyo',
      peranDanTugas: 'Memimpin konsolidasi internal Mabes Polri, menumpas sindikat gelap, serta beradu argumen reformasi melawan Irwasum dan Kabaharkam.',
      wilayahUmum: 'Markas Besar Polri (Mabes Polri), Trunojoyo, Jakarta',
      jalurPercepatan: 'Dengan jalur percepatan penuh (Ajudan Gubernur/Presiden + Prestasi Polri), kursi pimpinan teras dapat diraih pada usia 51–52 tahun.',
    },
    wakil_panglima: {
      pangkat: 'Jenderal Polisi',
      posisiLabel: 'Wakil Kepala Kepolisian Negara RI (Wakapolri)',
      kategori: 'Orang Nomor Dua Polri',
      menjadiJabatan: 'Wakil Kepala Kepolisian Negara RI (Wakapolri)',
      peranDanTugas: 'Mengendalikan komando harian seluruh Polda dan satuan Mabes Polri sekaligus bersaing langsung melawan Irwasum dan Kabaharkam menuju kursi Kapolri.',
      wilayahUmum: 'Mabes Polri Trunojoyo & Kompleks Parlemen Senayan',
    },
    panglima_tni: {
      pangkat: 'Jenderal Polisi',
      posisiLabel: 'Kepala Kepolisian Negara RI (Kapolri)',
      kategori: 'Pucuk Pimpinan Tertinggi Polri (Bintang 4)',
      menjadiJabatan: 'Kepala Kepolisian Negara Republik Indonesia (Kapolri)',
      peranDanTugas: 'Pucuk pimpinan tertinggi Kepolisian Negara RI di Istana Negara setelah melewati uji kelayakan Komisi III DPR dan mengungguli Irwasum serta Kabaharkam.',
      wilayahUmum: 'Istana Negara & Mabes Polri Trunojoyo, Jakarta',
    },
  },
};

export function getPromotionSpecsForMatra(matra: MatraTNI = 'TNI AD'): PromotionStageSpec[] {
  const m = normalizeMatra(matra);
  if (m === 'TNI AD') return PROMOTION_SPECS;
  const overrides = MATRA_STEP_OVERRIDES[m];
  return PROMOTION_SPECS.map((spec) => ({
    ...spec,
    ...(overrides[spec.stepId] ?? {}),
  }));
}

export function getNextPromotionTarget(params: {
  currentPangkat: string;
  jabatan?: string;
  matra?: MatraTNI;
  stats: StatistikPemain;
  relasi: RelasiKomando;
  korupsiCount: number;
  nepotismeCount?: number;
  network?: DukunganPolitikSummary;
  promosiTerhambat?: boolean;
}): {
  currentSpec: PromotionStageSpec;
  nextSpec: PromotionStageSpec | null;
  checks: RequirementCheck[];
  allMet: boolean;
} {
  const {
    currentPangkat,
    jabatan = '',
    matra = 'TNI AD',
    stats,
    relasi,
    korupsiCount,
    nepotismeCount = 0,
    network,
    promosiTerhambat,
  } = params;
  const normalized = currentPangkat.toLowerCase();
  const jobLower = jabatan.toLowerCase();
  const resolvedMatra = normalized.includes('laksamana') || normalized.includes('laks')
    ? 'TNI AL'
    : normalized.includes('marsekal') || normalized.includes('mars')
      ? 'TNI AU'
      : normalized.includes('polisi') ||
          normalized.includes('komjen') ||
          normalized.includes('irjen') ||
          normalized.includes('kombes') ||
          normalized.includes('kompol') ||
          normalized.includes('bhatar') ||
          normalized.includes('brigtar') ||
          normalized.includes('bhayangkara') ||
          /\b(ipda|iptu|akp|akbp)\b/.test(normalized)
        ? 'Polri'
        : normalizeMatra(matra);

  const ladder = getMatraRankLadder(resolvedMatra);
  const specs = getPromotionSpecsForMatra(resolvedMatra);
  const rivals = getMatraRivals(resolvedMatra);
  void rivals;

  let currentOrder = ladder.findIndex((r) => normalized === r.pangkat.toLowerCase());
  if (currentOrder < 0) {
    // Match longest rank names first so "Komisaris Jenderal Polisi" does not match "Jenderal Polisi"
    const byLength = ladder
      .map((r, idx) => ({ r, idx }))
      .sort((a, b) => b.r.pangkat.length - a.r.pangkat.length);
    const hit = byLength.find(
      ({ r }) =>
        normalized.includes(r.pangkat.toLowerCase()) ||
        normalized.includes(r.singkat.toLowerCase()),
    );
    currentOrder = hit ? hit.idx : -1;
  }
  if (currentOrder < 0) {
    currentOrder = RANK_LADDER.findIndex(
      (r) =>
        normalized === r.pangkat.toLowerCase() ||
        normalized.includes(r.pangkat.toLowerCase()) ||
        normalized.includes(r.singkat.toLowerCase()),
    );
  }
  if (currentOrder < 0) currentOrder = 3;

  if (currentOrder === 12) {
    if (
      (jobLower.includes('panglima tni') || jobLower.includes('kapolri')) &&
      !jobLower.includes('wakil') &&
      !jobLower.includes('wakapolri') &&
      !jobLower.includes('calon') &&
      !jobLower.includes('kandidat')
    ) {
      currentOrder = 14;
    } else if (jobLower.includes('wakil panglima') || jobLower.includes('wakapolri')) {
      currentOrder = 13;
    } else {
      currentOrder = 12;
    }
  }

  const currentSpec = specs[currentOrder] ?? specs[3];
  const nextSpec =
    currentOrder < specs.length - 1 ? specs[currentOrder + 1] : null;

  if (!nextSpec) {
    return {
      currentSpec,
      nextSpec: null,
      checks: [],
      allMet: true,
    };
  }

  const avg = Math.round(
    (stats.integritas +
      stats.loyalitas_pasukan +
      stats.kemampuan_taktis +
      stats.dukungan_politik) /
      4,
  );
  const minStat = Math.min(
    stats.integritas,
    stats.loyalitas_pasukan,
    stats.kemampuan_taktis,
    stats.dukungan_politik,
  );

  const checks: RequirementCheck[] = [
    {
      label: 'Rata-rata 4 Pilar Penilaian',
      currentText: `${avg}/100`,
      requiredText: `Min. ${nextSpec.minAvg}`,
      met: avg >= nextSpec.minAvg,
    },
    {
      label: 'Pilar Terendah (Tidak Timpang)',
      currentText: `${minStat}/100`,
      requiredText: `Min. ${nextSpec.minStat}`,
      met: minStat >= nextSpec.minStat,
    },
    {
      label: 'Persetujuan Atasan Langsung',
      currentText: `${relasi.atasan}/100`,
      requiredText: `Min. ${nextSpec.minAtasan}`,
      met: relasi.atasan >= nextSpec.minAtasan,
    },
  ];

  if (nextSpec.minInt !== undefined) {
    checks.push({
      label: 'Syarat Integritas (INT)',
      currentText: `${stats.integritas}/100`,
      requiredText: `Min. ${nextSpec.minInt}`,
      met: stats.integritas >= nextSpec.minInt,
    });
  }
  if (nextSpec.minTak !== undefined) {
    checks.push({
      label: 'Syarat Kecerdasan & Taktis (TAK)',
      currentText: `${stats.kemampuan_taktis}/100`,
      requiredText: `Min. ${nextSpec.minTak}`,
      met: stats.kemampuan_taktis >= nextSpec.minTak,
    });
  }
  if (nextSpec.minLoy !== undefined) {
    checks.push({
      label: 'Syarat Loyalitas Pasukan (LOY)',
      currentText: `${stats.loyalitas_pasukan}/100`,
      requiredText: `Min. ${nextSpec.minLoy}`,
      met: stats.loyalitas_pasukan >= nextSpec.minLoy,
    });
  }
  if (nextSpec.minPol !== undefined) {
    checks.push({
      label: 'Syarat Dukungan Politik (POL)',
      currentText: `${stats.dukungan_politik}/100`,
      requiredText: `Min. ${nextSpec.minPol}`,
      met: stats.dukungan_politik >= nextSpec.minPol,
    });
  }
  if (nextSpec.minSejawat !== undefined) {
    checks.push({
      label: 'Soliditas Rekan Sejawat / Letting',
      currentText: `${relasi.sejawat}/100`,
      requiredText: `Min. ${nextSpec.minSejawat}`,
      met: relasi.sejawat >= nextSpec.minSejawat,
    });
  }
  if (nextSpec.minBawahan !== undefined) {
    checks.push({
      label: 'Kepercayaan Bawahan Lapangan',
      currentText: `${relasi.bawahan}/100`,
      requiredText: `Min. ${nextSpec.minBawahan}`,
      met: relasi.bawahan >= nextSpec.minBawahan,
    });
  }
  if (nextSpec.minMasyarakat !== undefined && network) {
    checks.push({
      label: 'Kepercayaan Masyarakat / Publik',
      currentText: `${network.kepercayaan_masyarakat}/100`,
      requiredText: `Min. ${nextSpec.minMasyarakat}`,
      met: network.kepercayaan_masyarakat >= nextSpec.minMasyarakat,
    });
  }
  if (nextSpec.maxKorupsi !== undefined) {
    checks.push({
      label: 'Rekam Jejak Audit & Bebas Korupsi',
      currentText: korupsiCount === 0 ? 'Bersih (0 catatan)' : `${korupsiCount} catatan`,
      requiredText:
        nextSpec.maxKorupsi === 0
          ? 'Wajib 0 catatan'
          : `Maks. ${nextSpec.maxKorupsi} catatan`,
      met: korupsiCount <= nextSpec.maxKorupsi,
    });
  }
  if (nextSpec.maxNepotisme !== undefined) {
    checks.push({
      label: 'Rekam Jejak Meritokrasi (Nepotisme)',
      currentText: nepotismeCount === 0 ? 'Bersih (0 catatan)' : `${nepotismeCount} catatan`,
      requiredText: `Maks. ${nextSpec.maxNepotisme} catatan`,
      met: nepotismeCount <= nextSpec.maxNepotisme,
    });
  }

  if (promosiTerhambat) {
    checks.push({
      label: 'Status Evaluasi Tahun Berjalan',
      currentText: 'Ada hambatan tahun ini',
      requiredText: 'Tunggu rotasi tahun berikutnya tanpa pelanggaran baru',
      met: false,
    });
  }

  return {
    currentSpec,
    nextSpec,
    checks,
    allMet: checks.every((c) => c.met),
  };
}
