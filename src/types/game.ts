export type ScenePreset =
  | 'UPACARA_ISTANA'
  | 'LAPANGAN_HUTAN'
  | 'RUANG_ATASAN'
  | 'ISTANA_PRESIDEN'
  | 'DAERAH_KONFLIK'
  | 'BENCANA_ALAM';

export type MoodLighting =
  | 'cerah_resmi'
  | 'tegang_malam'
  | 'hujan_badai'
  | 'darurat_merah'
  | 'wibawa_komando';

export type HotspotAction = 'toggle_class' | 'pulse_highlight' | 'switch_mode';

export type GameStatus = 'BERJALAN' | 'MENANG' | 'GAME_OVER';

export interface EarnedAwardRecord {
  id: string;
  tahun_dinas: string;
  pangkat: string;
}

export type MatraTNI = 'TNI AD' | 'TNI AL' | 'TNI AU' | 'Polri';

export interface ProfilPemain {
  nama: string;
  matra?: MatraTNI;
  pangkat: string;
  jabatan: string;
  kecabangan: string;
  pendidikan_terakhir: string;
  lokasi_kerja: string;
  jalur_karier?: string;
  usia: number;
  batas_pensiun: number;
  usia_percepatan?: number;
  gaji_bulanan?: number;
  saldo_tabungan?: number;
  promosi_terhambat?: boolean;
  penghargaan?: EarnedAwardRecord[];
}

export interface StatistikPemain {
  integritas: number;
  loyalitas_pasukan: number;
  kemampuan_taktis: number;
  dukungan_politik: number;
}

export interface RelasiKomando {
  atasan: number;
  sejawat: number;
  bawahan: number;
}

export interface InteractiveHotspot {
  id: string;
  label: string;
  aksi_visual: HotspotAction;
  target_svg_id: string;
  efek_teks: string;
}

export interface SceneAnimation {
  scene_preset: ScenePreset;
  judul_adegan: string;
  lokasi_visual: string;
  mood_lighting: MoodLighting;
  interactive_hotspots: InteractiveHotspot[];
  svg_html_snippet: string;
}

export interface OpsiKeputusan {
  kode: string;
  teks: string;
  risiko_perkiraan: string;
}

export interface PoliticalSupporterFigure {
  id: string;
  nama: string;
  jabatan: string;
  instansi: string;
  bobotPengaruh: 'Sangat Kuat' | 'Kuat' | 'Menengah';
  skorDukungan: number;
  sikap: 'Mendukung Kuat' | 'Mendukung' | 'Netral' | 'Waspada' | 'Menolak';
  asalPertemuan?: string;
  statusPerjalanan?: 'Dari Awal Hingga Kini' | 'Kenalan Tengah Jalan' | 'Jaringan Tingkat Tinggi';
  catatan: string;
}

export interface PoliticalSupporterItem {
  id: string;
  kategori: 'Pengusaha' | 'Elit Politik' | 'Atasan' | 'Teman Sejawat' | 'Masyarakat' | 'Bawahan';
  nama: string;
  peran: string;
  skor: number;
  status: string;
  sumber: string;
  totalPotensiTokoh?: number;
  tokoh?: PoliticalSupporterFigure[];
}

export interface DukunganPolitikSummary {
  skor_kekuatan_politik: number;
  kepercayaan_masyarakat: number;
  status_masyarakat: string;
  status_jalur_jenderal: string;
  pendukung: PoliticalSupporterItem[];
}

export interface TurnPayload {
  turn: number;
  tahun_dinas: string;
  kasus_tahun: number;
  total_kasus_tahun: number;
  profil_pemain: ProfilPemain;
  statistik: StatistikPemain;
  relasi: RelasiKomando;
  dukungan_politik_detail?: DukunganPolitikSummary;
  scene_animation: SceneAnimation;
  laporan_situasi: string;
  opsi_keputusan: OpsiKeputusan[];
  opsi_tindakan_bebas_diizinkan: boolean;
  is_kasus_hambatan?: boolean;
  status_game: GameStatus;
  pesan_akhir_game: string;
}

export interface CareerLogEntry {
  turn: number;
  tahun_dinas: string;
  kasus_tahun?: number;
  pangkat: string;
  jabatan: string;
  lokasi_kerja?: string;
  judul_adegan: string;
  keputusan_diambil?: string;
  hasil_dampak?: string;
  perubahan_statistik?: Partial<StatistikPemain>;
  perubahan_relasi?: Partial<RelasiKomando>;
  perubahan_saldo?: number;
  saldo_tabungan?: number;
  statistik: StatistikPemain;
  relasi?: RelasiKomando;
}

export interface PlayerInitConfig {
  nama: string;
  matra?: MatraTNI;
  kecabangan: string;
  jalur_awal: 'PRASPA_LETDA' | 'TARUNA_AKMIL';
}

export interface CommandUnitNode {
  nama: string;
  jabatan: string;
  pangkat: string;
  peran: string;
  hubungan: string;
  status_relasi?: 'Sekutu' | 'Saingan Ketat' | 'Netral' | 'Waspada';
}

export interface CommandStructure {
  kesatuan: string;
  kendali_personel: string;
  atasan_langsung: CommandUnitNode[];
  teman_sejawat: CommandUnitNode[];
  bawahan_langsung: CommandUnitNode[];
}

export const RANK_LADDER = [
  { pangkat: 'Capratar', singkat: 'Capratar', kategori: 'Taruna Akademi', bintang: 0, balok: 1 },
  { pangkat: 'Sertar', singkat: 'Sertar', kategori: 'Taruna Akademi', bintang: 0, balok: 2 },
  { pangkat: 'Sermatutar', singkat: 'Sermatutar', kategori: 'Taruna Akademi', bintang: 0, balok: 3 },
  { pangkat: 'Letnan Dua', singkat: 'Letda', kategori: 'Perwira Pertama', bintang: 0, balok: 1 },
  { pangkat: 'Letnan Satu', singkat: 'Lettu', kategori: 'Perwira Pertama', bintang: 0, balok: 2 },
  { pangkat: 'Kapten', singkat: 'Kapten', kategori: 'Perwira Pertama', bintang: 0, balok: 3 },
  { pangkat: 'Mayor', singkat: 'Mayor', kategori: 'Perwira Menengah', bintang: 0, balok: 1 },
  { pangkat: 'Letnan Kolonel', singkat: 'Letkol', kategori: 'Perwira Menengah', bintang: 0, balok: 2 },
  { pangkat: 'Kolonel', singkat: 'Kolonel', kategori: 'Perwira Menengah', bintang: 0, balok: 3 },
  { pangkat: 'Brigadir Jenderal', singkat: 'Brigjen', kategori: 'Perwira Tinggi', bintang: 1, balok: 0 },
  { pangkat: 'Mayor Jenderal', singkat: 'Mayjen', kategori: 'Perwira Tinggi', bintang: 2, balok: 0 },
  { pangkat: 'Letnan Jenderal', singkat: 'Letjen', kategori: 'Perwira Tinggi', bintang: 3, balok: 0 },
  { pangkat: 'Jenderal', singkat: 'Jenderal', kategori: 'Perwira Tinggi', bintang: 4, balok: 0 },
] as const;
