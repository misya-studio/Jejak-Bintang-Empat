import type {
  CommandStructure,
  MatraTNI,
  OpsiKeputusan,
  ProfilPemain,
  RelasiKomando,
  StatistikPemain,
} from '../types/game';

export interface TikTokQuestionData {
  kind: 'question';
  matra: MatraTNI;
  turn: number;
  tahunDinas: string;
  kasusTahun: number;
  totalKasusTahun: number;
  pangkat: string;
  jabatan: string;
  lokasiVisual: string;
  judulAdegan: string;
  laporanSituasi: string;
  opsiKeputusan: Array<Pick<OpsiKeputusan, 'kode' | 'teks'>>;
}

export interface TikTokEarnedHonorItem {
  id: string;
  nama: string;
  singkat: string;
  tahunDinas: string;
  pitaWarna: string[];
  bintangPita?: boolean;
}

export interface TikTokProfileData {
  kind: 'profile';
  matra: MatraTNI;
  tahunDinas: string;
  kasusTahun: number;
  totalKasusTahun: number;
  profil: Pick<
    ProfilPemain,
    | 'nama'
    | 'pangkat'
    | 'jabatan'
    | 'kecabangan'
    | 'lokasi_kerja'
    | 'jalur_karier'
    | 'usia'
    | 'batas_pensiun'
    | 'usia_percepatan'
    | 'promosi_terhambat'
  >;
  targetPromosiLabel: string;
  gajiBulanan: number;
  saldoTabungan: number;
  savingsStatusLabel: string;
  statistik: StatistikPemain;
  relasi: RelasiKomando;
  koalisiSkor: number;
  statusMasyarakat: string;
  totalHonorsCatalog: number;
  earnedHonors: TikTokEarnedHonorItem[];
}

export interface TikTokStructureData {
  kind: 'structure';
  matra: MatraTNI;
  profil: Pick<
    ProfilPemain,
    'nama' | 'pangkat' | 'jabatan' | 'lokasi_kerja' | 'usia' | 'batas_pensiun' | 'jalur_karier' | 'promosi_terhambat'
  >;
  relasi: RelasiKomando;
  structure: CommandStructure;
}

export interface TikTokRoadmapStep {
  stepOrder: number;
  pangkat: string;
  posisiLabel?: string;
  kategori: string;
  usiaLabel: string;
  menjadiJabatan: string;
  wilayahUmum: string;
  status: 'past' | 'current' | 'next' | 'future';
  syaratSingkat?: string;
}

export interface TikTokRoadmapData {
  kind: 'roadmap';
  matra: MatraTNI;
  profil: Pick<ProfilPemain, 'nama' | 'pangkat' | 'jabatan' | 'usia' | 'usia_percepatan'>;
  jalurLabel: string;
  jabatanPuncak: string;
  allMetForNext: boolean;
  steps: TikTokRoadmapStep[];
}

export interface TikTokRankItem {
  pangkat: string;
  singkat: string;
  kategori: string;
  isCurrent: boolean;
}

export interface TikTokApexPosition {
  jabatan: string;
  peran: string;
}

export interface TikTokRanksData {
  kind: 'ranks';
  matra: MatraTNI;
  currentRank: string;
  bintangEmpatTitle: string;
  rankLadder: TikTokRankItem[];
  apexPositions: TikTokApexPosition[];
}

export interface TikTokOutcomeAwardItem {
  nama: string;
  pitaWarna: string[];
  bintangPita?: boolean;
}

export interface TikTokOutcomeData {
  kind: 'outcome';
  matra: MatraTNI;
  turn: number;
  tahunDinas: string;
  kasusTahun: number;
  totalKasusTahun: number;
  pangkat: string;
  jabatan: string;
  judulAdegan: string;
  decisionLabel: string;
  outcomeText: string;
  deltas: {
    integritas: number;
    loyalitas_pasukan: number;
    kemampuan_taktis: number;
    dukungan_politik: number;
  };
  newStats: StatistikPemain;
  relasiDeltas: RelasiKomando;
  newRelasi: RelasiKomando;
  gajiAkumulasi: number;
  proyekSaldoDelta: number;
  newSaldo: number;
  mutasiLokasi?: string;
  promotionStatus: 'PROMOTED' | 'ACCELERATED' | 'BLOCKED' | 'MAINTAINED';
  promotionMessage: string;
  nextRankName: string;
  newlyEarnedAwards: TikTokOutcomeAwardItem[];
}

export type TikTokExportPayload =
  | TikTokQuestionData
  | TikTokOutcomeData
  | TikTokProfileData
  | TikTokStructureData
  | TikTokRoadmapData
  | TikTokRanksData;
