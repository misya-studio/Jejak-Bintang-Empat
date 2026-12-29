import type {
  InteractiveHotspot,
  MatraTNI,
  MoodLighting,
  RelasiKomando,
  ScenePreset,
  StatistikPemain,
} from '../types/game';
import { formatRupiah } from './finance';
import { localizeTextForMatra } from './matraLocalizer';
import type { MatrixTrack } from './matrix/types';

export interface StagnationChoice {
  kode: 'A' | 'B' | 'C' | 'D';
  teks: string;
  risiko_perkiraan: 'Tinggi' | 'Sedang' | 'Rendah';
  deltas: Partial<StatistikPemain>;
  relasiDeltas?: Partial<RelasiKomando>;
  saldoDelta?: number;
  addFlag?: string;
  blocksPromotion?: boolean;
  acceleratesPromotion?: boolean;
  isKorupsi?: boolean;
  isNepotisme?: boolean;
  jalurLabel?: string;
  outcomeText: string;
}

export interface StagnationOverlay {
  stagnationId: string;
  jabatan: string;
  lokasi_kerja: string;
  pendidikan: string;
  scene: {
    preset: ScenePreset;
    judul: string;
    lokasi: string;
    mood: MoodLighting;
    hotspots: InteractiveHotspot[];
  };
  laporan_situasi: string;
  choices: StagnationChoice[];
}

export interface StagnationParams {
  stageId: string;
  tahun_dinas: string;
  kasus_tahun: 1 | 2 | 3;
  usia: number;
  rankIndex: number;
  actualRank: string;
  kecabangan: string;
  korupsiCount: number;
  nepotismeCount: number;
  saldoTabungan: number;
  lastOutcomeParagraph: string;
  matrixTrack?: MatrixTrack;
  usedStagnationIds?: string[];
  matra?: MatraTNI;
}

type StagnationBuilder = (ctx: {
  prefix: string;
  auditNote: string;
  tahun_dinas: string;
  usia: number;
  actualRank: string;
  rankIndex: number;
  kecabangan: string;
  saldoTabungan: number;
}) => Omit<StagnationOverlay, 'stagnationId'>;

interface StagnationTemplate {
  id: string;
  tier: 'TARUNA' | 'PAMA' | 'PAMEN' | 'PATI';
  preferredKasus: 1 | 2 | 3;
  preferredTrack: MatrixTrack;
  build: StagnationBuilder;
}

const EXEMPT_MILESTONE_IDS = new Set([
  'y3b_c1_nikah_keluarga',
  'y3b_c2_keluarga_sakit',
  'y3b_c3_rumah_proyek',
  'y7_c3_audit_kodim',
  'y7b_c1_sekolah_anak',
  'y7b_c2_operasi_keluarga',
  'y7b_c3_usaha_keluarga',
  'y10_c3_uji_kpk_irjen',
  'y12_c3_sidang_puncak',
  'y13_c3_sidang_panglima_tni',
]);

export function shouldUseStagnationCase(params: {
  stageId: string;
  promosiTerhambat: boolean;
}): boolean {
  if (!params.promosiTerhambat) return false;
  if (EXEMPT_MILESTONE_IDS.has(params.stageId)) return false;
  return true;
}

const STAGNATION_POOL: StagnationTemplate[] = [
  // =========================================================================
  // 1. TARUNA AKADEMI (5 UNIQUE CASES)
  // =========================================================================
  {
    id: 'stag_taruna_1',
    tier: 'TARUNA',
    preferredKasus: 1,
    preferredTrack: 0,
    build: ({ prefix, actualRank, kecabangan }) => ({
      jabatan: `Taruna Pembinaan Khusus ${kecabangan} (Tertahan di ${actualRank})`,
      lokasi_kerja: 'Barak Pembinaan Disiplin Akmil, Magelang',
      pendidikan: 'Pembinaan Ulang Jasmani & Disiplin Taruna',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Barak Pembinaan Disiplin: Ujian Fisik Ulang Lembah Tidar',
        lokasi: 'Kompleks Pembinaan Disiplin Lembah Tidar, Magelang',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Cek Catatan Penilaian Pengasuh',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Kenaikan tingkat ditahan; wajib lulus uji jasmani dan etika ulang.',
          },
        ],
      },
      laporan_situasi: `${prefix}Karena hambatan evaluasi sebelumnya, kenaikan tingkat Anda tertahan di ${actualRank} sementara rekan satu angkatan melaju. Pada malam pembinaan jasmani, seorang senior menawarkan jalur belakang untuk mengubah nilai kesegaran jasmani Anda agar cepat menyusul ke pelantikan berikutnya.`,
      choices: [
        {
          kode: 'A',
          teks: 'Terima tawaran senior mengubah catatan nilai fisik agar cepat menyusul rekan angkatan.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 5, integritas: -11, kemampuan_taktis: -5 },
          relasiDeltas: { atasan: -7, sejawat: -5, bawahan: -6 },
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText: 'Kecurangan tercium saat verifikasi ulang panitia akademi dan memperpanjang penahanan tingkat Anda.',
        },
        {
          kode: 'B',
          teks: 'Tolak manipulasi nilai; jalani latihan fisik tambahan penuh sendirian hingga melampaui standar ketat.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, kemampuan_taktis: 6, loyalitas_pasukan: 4, dukungan_politik: -3 },
          relasiDeltas: { atasan: 5, sejawat: 2, bawahan: 6 },
          addFlag: 'pulih_taruna_murni',
          outcomeText: 'Ketekunan Anda di lintasan latihan meyakinkan pengasuh, meski sebagian senior kesal melihat sikap keras Anda.',
        },
        {
          kode: 'C',
          teks: 'Ajukan banding administratif ke dewan pengasuh agar sanksi diringankan lewat tugas piket tambahan.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 4, kemampuan_taktis: 2, integritas: -2, loyalitas_pasukan: -3 },
          relasiDeltas: { atasan: 4, sejawat: -2, bawahan: -1 },
          outcomeText: 'Lobi administratif meringankan jadwal piket Anda, namun rekan barak memandang sinis jalur keringanan itu.',
        },
        {
          kode: 'D',
          teks: 'Fokus membimbing taruna junior di barak pembinaan sambil mengulang uji navigasi dari nol.',
          risiko_perkiraan: 'Rendah',
          deltas: { loyalitas_pasukan: 6, integritas: 4, kemampuan_taktis: 3, dukungan_politik: -1 },
          relasiDeltas: { atasan: 4, sejawat: 4, bawahan: 5 },
          outcomeText: 'Kepemimpinan tenang Anda di barak pembinaan memulihkan respek rekan dan pengasuh secara bertahap.',
        },
      ],
    }),
  },
  {
    id: 'stag_taruna_2',
    tier: 'TARUNA',
    preferredKasus: 2,
    preferredTrack: 2,
    build: ({ prefix, actualRank, kecabangan }) => ({
      jabatan: `Taruna Piket Logistik & Gudang Akademi (Tertahan di ${actualRank})`,
      lokasi_kerja: 'Gudang Perlengkapan Taruna Akmil, Magelang',
      pendidikan: 'Pengawasan Inventaris & Etika Taruna',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Selisih Amunisi Latihan di Pos Piket Taruna Tertahan',
        lokasi: 'Gudang Munisi Latihan Akmil, Magelang',
        mood: 'darurat_merah',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Cocokkan Kartu Stok Latihan',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Tiga kotak peluru hampa hilang sebelum apel pengecekan malam.',
          },
        ],
      },
      laporan_situasi: `${prefix}Selama tingkat Anda tertahan di ${actualRank} korps ${kecabangan}, Anda ditempatkan menjaga gudang perlengkapan latihan akademi. Malam sebelum pemeriksaan pengasuh, Anda mendapati selisih 3 kotak peluru hampa akibat kelalaian kelompok taruna elit putra pejabat yang meminta Anda diam saja.`,
      choices: [
        {
          kode: 'A',
          teks: 'Catat kehilangan apa adanya dan laporkan ke Perwira Jaga sebelum apel malam, siap menanggung kemarahan geng taruna elit.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 8, loyalitas_pasukan: 4, kemampuan_taktis: 4, dukungan_politik: -5 },
          relasiDeltas: { atasan: 6, sejawat: -4, bawahan: 5 },
          addFlag: 'pulih_taruna_murni',
          outcomeText: 'Laporan jujur menyelamatkan prosedur pengamanan gudang dan menarik perhatian positif Komandan Resimen Taruna.',
        },
        {
          kode: 'B',
          teks: 'Tutup kekurangan dengan menyalin ulang kartu stok bulan lalu agar semua pihak aman dari hukuman.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 5, integritas: -12, loyalitas_pasukan: -5 },
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText: 'Pemalsuan kartu stok terbongkar inspeksi pagi dan langsung mengunci status penahanan tingkat Anda.',
        },
        {
          kode: 'C',
          teks: 'Kerahkan regu piket menyisir ulang lapangan tembak hingga fajar sebelum melaporkan hasil temuan utuh ke pengasuh.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, loyalitas_pasukan: 5, integritas: 3, dukungan_politik: -1 },
          relasiDeltas: { atasan: 5, sejawat: 3, bawahan: 4 },
          outcomeText: 'Dua kotak ditemukan tercecer di pos tembak dan satu selisih dilaporkan resmi tanpa menutup-nutupi.',
        },
        {
          kode: 'D',
          teks: 'Minta bantuan senior satu daerah menukar nota pinjam antar-peleton untuk mengulur pemeriksaan dua hari.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 4, integritas: -4, kemampuan_taktis: 2 },
          outcomeText: 'Pemeriksaan tertunda sesaat, namun catatan ketidakjelasan administrasi tetap menempel pada berkas Anda.',
        },
      ],
    }),
  },
  {
    id: 'stag_taruna_3',
    tier: 'TARUNA',
    preferredKasus: 3,
    preferredTrack: 1,
    build: ({ prefix, actualRank }) => ({
      jabatan: `Taruna Bakti Desa & Uji Lapangan Akhir (Tertahan di ${actualRank})`,
      lokasi_kerja: 'Desa Binaan Lereng Merbabu, Jawa Tengah',
      pendidikan: 'Pembinaan Teritorial & Evaluasi Praspa',
      scene: {
        preset: 'BENCANA_ALAM',
        judul: 'Sidang Pemulihan Taruna: Longsor Desa Binaan Merbabu',
        lokasi: 'Lereng Merbabu, Magelang',
        mood: 'hujan_badai',
        hotspots: [
          {
            id: 'hs_taktis',
            label: 'Pantau Jalur Evakuasi Warga',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'posko_evakuasi',
            efek_teks: 'Taruna tertahan diuji memimpin pos evakuasi nyata saat badai malam.',
          },
        ],
      },
      laporan_situasi: `${prefix}Dalam masa peninjauan ulang pangkat ${actualRank}, resimen taruna diterjunkan membantu longsor malam di lereng Merbabu. Saat pengasuh terpisah di sektor utara, Anda memegang kendali kelompok taruna pembinaan di jembatan darurat yang mulai retak—sementara seorang tokoh lokal mendesak mendahulukan aset gudangnya daripada rumah warga lansia.`,
      choices: [
        {
          kode: 'A',
          teks: 'Prioritaskan evakuasi keluarga lansia terlebih dahulu dan pasang tali pengaman jembatan meski tokoh lokal mengancam mengadu.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 7, integritas: 6, kemampuan_taktis: 4, dukungan_politik: -3 },
          relasiDeltas: { atasan: 5, sejawat: 4, bawahan: 7 },
          addFlag: 'pulih_taruna_murni',
          outcomeText: 'Seluruh warga rentan selamat sebelum jembatan putus, membuka jalan pencabutan status hambatan Anda.',
        },
        {
          kode: 'B',
          teks: 'Bagi regu secara paksa untuk mengawal gudang tokoh lokal demi jaminan rekomendasi politik daerah.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 6, integritas: -10, loyalitas_pasukan: -7 },
          blocksPromotion: true,
          outcomeText: 'Warga mengeluhkan keterlambatan evakuasi, membuat Dewan Pengasuh memperpanjang pembinaan khusus Anda.',
        },
        {
          kode: 'C',
          teks: 'Tetapkan jalur evakuasi satu arah bergiliran berbasis tingkat ancaman nyawa sesuai prosedur SAR TNI.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, integritas: 4, dukungan_politik: 1, loyalitas_pasukan: 2 },
          outcomeText: 'Pengaturan tertib menyelamatkan nyawa tanpa memicu konflik lanjutan di desa binaan.',
        },
        {
          kode: 'D',
          teks: 'Tunggu instruksi radio pengasuh utama selama 45 menit di pos aman agar tidak salah langkah secara komando.',
          risiko_perkiraan: 'Rendah',
          deltas: { dukungan_politik: 2, kemampuan_taktis: -3, loyalitas_pasukan: -2, integritas: 1 },
          outcomeText: 'Anda aman dari pelanggaran prosedur, tetapi pengasuh mencatat keraguan inisiatif Anda saat kondisi darurat.',
        },
      ],
    }),
  },
  {
    id: 'stag_taruna_4',
    tier: 'TARUNA',
    preferredKasus: 1,
    preferredTrack: 3,
    build: ({ prefix, actualRank }) => ({
      jabatan: `Taruna Evaluasi Etika & Disiplin (Tertahan di ${actualRank})`,
      lokasi_kerja: 'Balai Sidang Pengasuh Akademi, Magelang',
      pendidikan: 'Pembinaan Karakter Perwira Muda',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Tekanan Solidaritas Korps vs Kebenaran Perpeloncoan',
        lokasi: 'Asrama Taruna Akademi Militer',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Telaah Berkas Kesaksian Taruna',
            aksi_visual: 'toggle_class',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Taruna junior terluka saat kegiatan malam ilegal senior; Anda diminta ikut tutup mulut.',
          },
        ],
      },
      laporan_situasi: `${prefix}Saat menjalani pembinaan di ${actualRank}, Anda menjadi saksi insiden pemukulan malam oleh kelompok senior terhadap seorang taruna junior hingga pingsan. Rekan sekamar mendesak Anda menandatangani berita acara palsu bahwa junior tersebut "terjatuh saat latihan sendiri" agar nama angkatan aman.`,
      choices: [
        {
          kode: 'A',
          teks: 'Ikut tanda tangani berita acara jatuh sendiri agar senior berpengaruh melindungi pemulihan pangkat Anda.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 5, integritas: -12, loyalitas_pasukan: -6 },
          isNepotisme: true,
          blocksPromotion: true,
          outcomeText: 'Rekam medis membuktikan kekerasan fisik dan Anda ikut disanksi karena memberi kesaksian palsu.',
        },
        {
          kode: 'B',
          teks: 'Bersaksi jujur di depan tim investigasi akademi sambil mendorong perbaikan pembinaan tanpa kekerasan.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 8, kemampuan_taktis: 3, loyalitas_pasukan: 5, dukungan_politik: -5 },
          relasiDeltas: { atasan: 6, sejawat: -5, bawahan: 7 },
          outcomeText: 'Kelompok senior memusuhi Anda sesaat, tetapi Gubernur Akademi mencatat keberanian moral Anda.',
        },
        {
          kode: 'C',
          teks: 'Antar korban langsung ke rumah sakit akademi dan serahkan catatan kronologi tertulis hanya kepada perwira konselor.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 5, loyalitas_pasukan: 4, kemampuan_taktis: 4, dukungan_politik: -1 },
          outcomeText: 'Korban tertolong cepat dan kronologi Anda menjadi dasar reformasi pengawasan malam di barak.',
        },
        {
          kode: 'D',
          teks: 'Diam saat pemeriksaan umum namun ajak komandan kompi taruna berbicara empat mata seminggu kemudian.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 3, kemampuan_taktis: 1, integritas: -3, loyalitas_pasukan: -2 },
          outcomeText: 'Keterlambatan laporan mengurangi ketegasan sanksi dan menyisakan keraguan atas keberanian Anda.',
        },
      ],
    }),
  },
  {
    id: 'stag_taruna_5',
    tier: 'TARUNA',
    preferredKasus: 2,
    preferredTrack: 4,
    build: ({ prefix, actualRank }) => ({
      jabatan: `Taruna Ujian Komando Regu Cadangan (Tertahan di ${actualRank})`,
      lokasi_kerja: 'Medan Latihan Hutan Salaman, Magelang',
      pendidikan: 'Rehabilitasi Kepemimpinan Lapangan Taruna',
      scene: {
        preset: 'LAPANGAN_HUTAN',
        judul: 'Kompas Mati di Latihan Malam Regu Pembinaan',
        lokasi: 'Hutan Latihan Salaman, Jawa Tengah',
        mood: 'hujan_badai',
        hotspots: [
          {
            id: 'hs_peta',
            label: 'Kalibrasi Peta Kontur Manual',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'peta_radar',
            efek_teks: 'Dua regu pemulihan tersesat saat hujan badai; alat navigasi elektronik rusak.',
          },
        ],
      },
      laporan_situasi: `${prefix}Dalam uji lapangan penentu pemulihan dari ${actualRank}, regu Anda dihantam hujan deras yang merusak GPS latihan. Seorang rekan membawa ponsel pribadi secara diam-diam dan menawarkan membukanya untuk mencari koordinat jalan pintas agar nilai regu cepat keluar.`,
      choices: [
        {
          kode: 'A',
          teks: 'Larang penggunaan ponsel gelap; pimpin pembacaan kontur peta manual dan bintang arah hingga pos akhir.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 7, integritas: 6, loyalitas_pasukan: 5, dukungan_politik: -1 },
          relasiDeltas: { atasan: 6, sejawat: 4, bawahan: 6 },
          addFlag: 'pulih_taruna_murni',
          outcomeText: 'Regu pembinaan menembus garis finis secara sah dan membuktikan kecakapan navigasi murni Anda.',
        },
        {
          kode: 'B',
          teks: 'Gunakan ponsel secara diam-diam di balik ponco demi mencatat waktu tempur tercepat di depan penguji.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 3, integritas: -11, kemampuan_taktis: -6 },
          blocksPromotion: true,
          outcomeText: 'Sinyal ponsel tertangkap detektor panitia latihan; regu didiskualifikasi dan penahanan tingkat diperpanjang.',
        },
        {
          kode: 'C',
          teks: 'Gabungkan regu yang kelelahan untuk istirahat 1 jam menjaga kondisi anggota sakit meski peringkat waktu turun.',
          risiko_perkiraan: 'Rendah',
          deltas: { loyalitas_pasukan: 7, integritas: 4, kemampuan_taktis: 1, dukungan_politik: -2 },
          outcomeText: 'Tidak ada taruna yang tumbang hipotermia, membangun soliditas erat di dalam regu.',
        },
        {
          kode: 'D',
          teks: 'Kirim dua pelari terdepan mencari pos pengawas terdekat meminta rute evakuasi resmi.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 2, dukungan_politik: 2, loyalitas_pasukan: 1, integritas: 1 },
          outcomeText: 'Regu tiba aman dengan bantuan pengawas, meski nilai kemandirian komando tetap pas-pasan.',
        },
      ],
    }),
  },

  // =========================================================================
  // 2. PERWIRA PERTAMA TERTAHAN (Letda / Lettu / Kapten — 9 UNIQUE CASES)
  // =========================================================================
  {
    id: 'stag_pama_1',
    tier: 'PAMA',
    preferredKasus: 1,
    preferredTrack: 2,
    build: ({ prefix, auditNote, tahun_dinas, usia, actualRank, kecabangan }) => ({
      jabatan: `Perwira Staf Logistik Non-Komando ${kecabangan} (Tertahan di ${actualRank})`,
      lokasi_kerja: 'Gudang Bekal Daerah Terpencil — Pos Pembinaan Karier',
      pendidikan: 'Pembinaan Ulang Administrasi & Logistik Perwira Pertama',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Mutasi Gudang Bekal: Selisih Perlengkapan & Tawaran Tutup Mulut',
        lokasi: 'Gudang Logistik Wilayah Terpencil',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Periksa Selisih Inventaris Gudang',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Ditemukan 180 pasang sepatu dan ransum kedaluwarsa yang ditutupi staf lama.',
          },
        ],
      },
      laporan_situasi: `${prefix}Akibat hambatan karier, Anda diparkir pada jabatan staf gudang logistik pada tahun ${tahun_dinas} (usia ${usia} tahun, pangkat ${actualRank}).${auditNote}\n\nAnda menemukan manipulasi stok perlengkapan prajurit oleh staf lama, dan seorang rekan menawarkan Rp 90 juta agar selisih tersebut "dilupakan".`,
      choices: [
        {
          kode: 'A',
          teks: 'Bongkar manipulasi stok langsung ke inspektorat dan sita gudang sebelum staf lama memusnahkan bukti.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 8, loyalitas_pasukan: 6, kemampuan_taktis: 3, dukungan_politik: -5 },
          relasiDeltas: { atasan: -2, sejawat: -4, bawahan: 8 },
          addFlag: 'pulih_gudang_bersih',
          outcomeText: 'Hak prajurit terselamatkan dan inspektorat mencatat keberanian Anda, meski komandan gudang murka.',
        },
        {
          kode: 'B',
          teks: 'Tutup selisih barang dengan uang tabungan sendiri (-Rp 25 jt) agar inspeksi selesai cepat dan nama atasan bersih.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 5, kemampuan_taktis: 2, integritas: -3, loyalitas_pasukan: 2 },
          relasiDeltas: { atasan: 7, sejawat: 2, bawahan: 1 },
          saldoDelta: -25_000_000,
          outcomeText: 'Tabungan terkuras Rp 25 juta demi menambal ulah staf lama. Atasan puas, walau pelaku lama lolos.',
        },
        {
          kode: 'C',
          teks: 'Benahi inventaris diam-diam bersama Pasi Logistik dengan mencatat barang rusak sebagai penghapusan bertahap.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 5, dukungan_politik: 3, integritas: -2 },
          relasiDeltas: { atasan: 5, sejawat: 4, bawahan: 2 },
          outcomeText: 'Administrasi gudang kembali tertib tanpa memicu konflik terbuka.',
        },
        {
          kode: 'D',
          teks: 'Tutup mata atas selisih stok gudang dan terima setoran Rp 90 juta untuk menutup tekanan ekonomi.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 4, integritas: -12, loyalitas_pasukan: -7 },
          saldoDelta: 90_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText: 'Saldo bertambah Rp 90 juta, tetapi pemeriksaan mendadak menemukan stok fiktif dan mengunci hambatan karier Anda.',
        },
      ],
    }),
  },
  {
    id: 'stag_pama_2',
    tier: 'PAMA',
    preferredKasus: 2,
    preferredTrack: 1,
    build: ({ prefix, actualRank, kecabangan }) => ({
      jabatan: `Perwira Pembina Detasemen Pelayanan ${kecabangan} (Tertahan di ${actualRank})`,
      lokasi_kerja: 'Markas Detasemen Pelayanan & Latihan Daerah',
      pendidikan: 'Kursus Pemantapan Kepemimpinan Lapangan',
      scene: {
        preset: 'LAPANGAN_HUTAN',
        judul: 'Detasemen Pelayanan: Jalan Latihan Militer & Calo Proyek Sipil',
        lokasi: 'Lapangan Latihan Detasemen Pelayanan Wilayah',
        mood: 'hujan_badai',
        hotspots: [
          {
            id: 'hs_patroli',
            label: 'Pantau Kesiapan Regu Jaga',
            aksi_visual: 'toggle_class',
            target_svg_id: 'patroli_lapangan',
            efek_teks: 'Anggota detasemen patah semangat karena merasa ditempatkan di satuan buangan.',
          },
        ],
      },
      laporan_situasi: `${prefix}Masih menjalani masa tunggu di pangkat ${actualRank}, Anda membina detasemen pelayanan yang dianggap pos parkir. Moral anggota merosot, sementara calo lokal menawarkan komisi Rp 75 juta jika truk proyek sipil diizinkan melintasi jalan latihan militer secara ilegal.`,
      choices: [
        {
          kode: 'A',
          teks: 'Pasang portal beton di jalan latihan, usir calo proyek, dan tekan prajurit dengan jadwal latihan keras 7 hari penuh.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 7, integritas: 5, loyalitas_pasukan: -2, dukungan_politik: -4 },
          relasiDeltas: { atasan: 4, sejawat: 2, bawahan: -1 },
          outcomeText: 'Jalan militer terselamatkan dan prestasi regu naik, meski jadwal keras memicu keluhan prajurit dan aduan calo.',
        },
        {
          kode: 'B',
          teks: 'Izinkan truk proyek sipil lewat jalan latihan demi dana tambahan Rp 75 juta untuk kas pribadi.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 4, integritas: -11, kemampuan_taktis: -5, loyalitas_pasukan: -5 },
          saldoDelta: 75_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText: 'Jalan latihan rusak berat diterjang truk bermuatan berlebih, membuat Komandan Brigade memperpanjang penahanan pangkat Anda.',
        },
        {
          kode: 'C',
          teks: 'Gandeng pemda menyusun izin pinjam pakai sementara resmi dan alihkan hasilnya ke perbaikan barak tanpa komisi pribadi.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 5, loyalitas_pasukan: 4, integritas: -1, kemampuan_taktis: 2 },
          relasiDeltas: { atasan: 6, sejawat: 4, bawahan: 4 },
          outcomeText: 'Barak anggota membaik lewat kesepakatan resmi pemda, walau jalur latihan mengalami keausan.',
        },
        {
          kode: 'D',
          teks: 'Tolak tegas calo dan pimpin sendiri renovasi disiplin detasemen dengan dialog malam bersama bintara senior.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 7, integritas: 6, kemampuan_taktis: 4, dukungan_politik: -3 },
          relasiDeltas: { atasan: 3, sejawat: 3, bawahan: 8 },
          outcomeText: 'Moral detasemen pulih dari dalam dan menjadi juara lomba satuan wilayah.',
        },
      ],
    }),
  },
  {
    id: 'stag_pama_3',
    tier: 'PAMA',
    preferredKasus: 3,
    preferredTrack: 3,
    build: ({ prefix, auditNote, tahun_dinas, actualRank, kecabangan }) => ({
      jabatan: `Kandidat Pemulihan Pangkat ${actualRank} (${kecabangan})`,
      lokasi_kerja: 'Makodam — Sidang Dewan Karier Perwira Pertama',
      pendidikan: 'Uji Kompetensi Ulang & Rehabilitasi Berkas Perwira',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Sidang Peninjauan Ulang Pama: Membuka Kembali Pintu Promosi',
        lokasi: 'Ruang Dewan Kepangkatan Kodam',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Buka Berkas Peninjauan Promosi',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Kesempatan akhir tahun untuk mencabut status hambatan dan menyambung pangkat.',
          },
        ],
      },
      laporan_situasi: `${prefix}Menutup tahun ${tahun_dinas}, berkas Anda yang tertahan di pangkat ${actualRank} masuk meja **Sidang Peninjauan Ulang Dewan Karier**.${auditNote} Anda harus membuktikan pemulihan kinerja agar kembali masuk daftar promosi tahun berikutnya.`,
      choices: [
        {
          kode: 'A',
          teks: 'Sajikan laporan pembenahan lapangan apa adanya beserta kritik atas kelemahan prosedur logistik satuan.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 7, kemampuan_taktis: 5, loyalitas_pasukan: 4, dukungan_politik: -4 },
          relasiDeltas: { atasan: 2, sejawat: 2, bawahan: 6 },
          addFlag: 'rehabilitasi_pama',
          outcomeText: 'Kejujuran tajam Anda membuktikan pemulihan integritas, walau kritik terbuka membuat sebagian dewan menegang.',
        },
        {
          kode: 'B',
          teks: 'Ajukan diri menjadi perwira sukarela di pos operasi perbatasan paling sepi agar status hambatan dicabut segera.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, loyalitas_pasukan: 5, integritas: 3, dukungan_politik: 1 },
          relasiDeltas: { atasan: 7, sejawat: 4, bawahan: 5 },
          addFlag: 'rehabilitasi_pama',
          outcomeText: 'Kesediaan Anda memikul pos terberat memaksa Dewan Karier membuka kembali jalur promosi tahun depan.',
        },
        {
          kode: 'C',
          teks: 'Minta rekomendasi senior satu letting di staf personel dengan janji loyalitas kelompok tanpa menyoroti temuan lama.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 6, integritas: -4, loyalitas_pasukan: -3, kemampuan_taktis: 1 },
          relasiDeltas: { atasan: 6, sejawat: 5, bawahan: -2 },
          outcomeText: 'Lobi senior melunakkan anggota dewan, tetapi catatan ketergantungan pada faksi mulai melekat.',
        },
        {
          kode: 'D',
          teks: 'Gunakan calo kepangkatan untuk menyisipkan rekomendasi tidak resmi ke panitia sidang (-Rp 30 jt).',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 4, integritas: -11, loyalitas_pasukan: -6 },
          saldoDelta: -30_000_000,
          isNepotisme: true,
          blocksPromotion: true,
          outcomeText: 'Upaya menyogok panitia sidang terbongkar, membakar uang tabungan Rp 30 juta sekaligus mengunci status hambatan.',
        },
      ],
    }),
  },
  {
    id: 'stag_pama_4',
    tier: 'PAMA',
    preferredKasus: 1,
    preferredTrack: 0,
    build: ({ prefix, tahun_dinas, actualRank }) => ({
      jabatan: `Perwira Pengawas Pos Radar Perbatasan Tertinggal (Tertahan di ${actualRank})`,
      lokasi_kerja: 'Pos Pengamatan Perbatasan Kalimantan Utara',
      pendidikan: 'Pembinaan Operasional Pos Terpencil',
      scene: {
        preset: 'DAERAH_KONFLIK',
        judul: 'Pos Terpencil Perbatasan: Penyelundupan Kayu & Drone Asing',
        lokasi: 'Pos Pengamatan Sektor Utara, Kalimantan',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_radar',
            label: 'Periksa Kontak Radar Malam',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'titik_taktis',
            efek_teks: 'Konvoi truk kayu ilegal dan drone nirawak melintas di jalur tikus malam ini.',
          },
        ],
      },
      laporan_situasi: `${prefix}Pada tahun ${tahun_dinas} sebagai ${actualRank} yang masih diparkir jauh dari markas utama, Anda memimpin pos pengamatan kecil di jalur tikus perbatasan. Saat hujan deras memutus jaringan listrik, konvoi penyelundup kayu gelap menawarkan Rp 120 juta agar portal pos dibiarkan terbuka dua jam.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tutup portal baja, kerahkan regu jaga dengan lampu sorot cadangan, dan tahan seluruh konvoi hingga patroli rayon tiba.',
          risiko_perkiraan: 'Tinggi',
          deltas: { kemampuan_taktis: 7, integritas: 7, loyalitas_pasukan: 5, dukungan_politik: -4 },
          relasiDeltas: { atasan: 5, sejawat: 3, bawahan: 7 },
          outcomeText: 'Tangkapan besar kayu ilegal di perbatasan menaikkan reputasi Anda di mata Pangdam, meski jaringan penyelundup di kabupaten marah.',
        },
        {
          kode: 'B',
          teks: 'Izinkan konvoi lewat dengan catatan sebagai "informan lapangan" sambil menerima uang jaga Rp 120 juta.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 5, integritas: -13, loyalitas_pasukan: -6 },
          saldoDelta: 120_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText: 'Foto truk melintas di depan pos bocor ke tim siber pusat dan memperpanjang penahanan pangkat Anda.',
        },
        {
          kode: 'C',
          teks: 'Catat pelat nomor konvoi dan arahkan tim polisi hutan berkoordinasi menyergap di pos pemeriksaan hilir.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 5, dukungan_politik: 3, integritas: 3, loyalitas_pasukan: -1 },
          outcomeText: 'Penyergapan gabungan berjalan aman tanpa baku tembak di pos Anda, meski sebagian pelaku lolos di cabang jalan.',
        },
        {
          kode: 'D',
          teks: 'Prioritaskan menjaga keutuhan pos dan kirim laporan keterbatasan personel ke komando sektor tanpa mengejar konvoi.',
          risiko_perkiraan: 'Rendah',
          deltas: { loyalitas_pasukan: 3, kemampuan_taktis: -2, integritas: 1, dukungan_politik: 2 },
          outcomeText: 'Regu pos aman tanpa korban, tetapi komando sektor menilai pos Anda kurang berinisiatif di lapangan.',
        },
      ],
    }),
  },
  {
    id: 'stag_pama_5',
    tier: 'PAMA',
    preferredKasus: 2,
    preferredTrack: 4,
    build: ({ prefix, actualRank, saldoTabungan }) => ({
      jabatan: `Perwira Pembina Urusan Dalam & Mess Satuan (Tertahan di ${actualRank})`,
      lokasi_kerja: 'Asrama Prajurit & Dapur Umum Garnisun',
      pendidikan: 'Tata Kelola Kesejahteraan Prajurit Lapangan',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Krisis Air Bersih Asrama & Tagihan Kontraktor Fiktif',
        lokasi: 'Kompleks Asrama Tamtama & Dapur Garnisun',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Cek Faktur Perbaikan Pompa',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Faktur perbaikan sumur bor dicairkan 100%, namun keluarga prajurit masih menadah air hujan.',
          },
        ],
      },
      laporan_situasi: `${prefix}Tertahan di pangkat ${actualRank} membuat Anda diserahi tugas mengurus mess dan asrama prajurit (saldo pribadi ${formatRupiah(saldoTabungan)}). Pompa air utama asrama rusak dua pekan hingga keluarga tamtama kesulitan air bersih, sementara dokumen perbaikan ternyata sudah dicairkan penuh oleh vendor rekanan komandan lama.`,
      choices: [
        {
          kode: 'A',
          teks: 'Talangi perbaikan pompa darurat memakai tabungan pribadi (-Rp 18 jt) sambil mengirim surat audit resmi atas faktur vendor lama.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 8, integritas: 6, dukungan_politik: -3, kemampuan_taktis: 2 },
          relasiDeltas: { atasan: 2, sejawat: 3, bawahan: 9 },
          saldoDelta: -18_000_000,
          outcomeText: 'Air bersih kembali mengalir malam itu juga; ratusan keluarga prajurit bersorak, walau vendor dan pejabat lama geram.',
        },
        {
          kode: 'B',
          teks: 'Tanda tangani berita acara serah terima perbaikan lanjutan yang disodorkan vendor demi bonus komisi Rp 45 juta.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 4, integritas: -12, loyalitas_pasukan: -8 },
          saldoDelta: 45_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText: 'Keluarga prajurit yang kehabisan air berunjuk rasa di markas dan menyeret Anda dalam pemeriksaan inspektorat.',
        },
        {
          kode: 'C',
          teks: 'Panggil vendor menghadap dan paksa menyelesaikan pekerjaan fisik 100% dalam 48 jam di bawah pengawasan ketat tanpa laporan media.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 5, dukungan_politik: 3, loyalitas_pasukan: 4, integritas: 2 },
          relasiDeltas: { atasan: 6, sejawat: 4, bawahan: 4 },
          outcomeText: 'Vendor terpaksa menuntaskan pemasangan pompa tanpa memicu skandal terbuka di jajaran staf.',
        },
        {
          kode: 'D',
          teks: 'Kerahkan mobil tangki dinas bergiliran setiap sore sambil menunggu anggaran perbaikan tahun anggaran berikutnya.',
          risiko_perkiraan: 'Rendah',
          deltas: { kemampuan_taktis: 2, dukungan_politik: 2, loyalitas_pasukan: -2, integritas: 1 },
          outcomeText: 'Pasokan air darurat teratasi sebagian, walau para istri prajurit mengeluhkan lamanya perbaikan permanen.',
        },
      ],
    }),
  },
  {
    id: 'stag_pama_6',
    tier: 'PAMA',
    preferredKasus: 3,
    preferredTrack: 0,
    build: ({ prefix, actualRank }) => ({
      jabatan: `Perwira Penguji Jasmani & Seleksi Sekolah Staf (Tertahan di ${actualRank})`,
      lokasi_kerja: 'Lapangan Uji Kompetensi Kodam',
      pendidikan: 'Evaluasi Kinerja & Uji Ulang Perwira Pertama',
      scene: {
        preset: 'LAPANGAN_HUTAN',
        judul: 'Ujian Pemulihan Pama: Titipan Nilai Anak Pejabat Daerah',
        lokasi: 'Lintasan Garjas & Ruang Ujian Taktis Kodam',
        mood: 'cerah_resmi',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Periksa Lembar Skor Garjas',
            aksi_visual: 'toggle_class',
            target_svg_id: 'patroli_lapangan',
            efek_teks: 'Anak pejabat berpengaruh gagal di lari 12 menit, meminta dibantu agar lulus seleksi lanjutan.',
          },
        ],
      },
      laporan_situasi: `${prefix}Saat menjalani pemulihan karier di pangkat ${actualRank}, Anda ditunjuk menjadi panitia penguji fisik dan taktik seleksi sekolah perwira. Seorang letnan muda kerabat anggota DPRD provinsi gugur di lintasan lari, dan utusan keluarga meminta Anda mengubah lembar nilainya dengan imbalan rekomendasi pemulihan jabatan Anda.`,
      choices: [
        {
          kode: 'A',
          teks: 'Loloskan nilai lari kerabat pejabat demi memperoleh surat rekomendasi politik menuju posisi Komandan Kompi.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 7, integritas: -12, loyalitas_pasukan: -6 },
          isNepotisme: true,
          blocksPromotion: true,
          outcomeText: 'Peserta lain melaporkan kecurangan catatan waktu ke panitia pusat dan menggugurkan pemulihan berkas Anda.',
        },
        {
          kode: 'B',
          teks: 'Tetapkan hasil gagal sesuai catatan stopwatch terbuka yang disaksikan seluruh peserta.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 8, loyalitas_pasukan: 5, kemampuan_taktis: 4, dukungan_politik: -5 },
          relasiDeltas: { atasan: 4, sejawat: 5, bawahan: 6 },
          addFlag: 'rehabilitasi_pama',
          outcomeText: 'Objektivitas Anda memulihkan kepercayaan komando atas kedisiplinan Anda meski keluarga politisi kecewa.',
        },
        {
          kode: 'C',
          teks: 'Berikan kesempatan uji ulang resmi sesuai peraturan dalam gelombang susulan tanpa memanipulasi angka awal.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 4, dukungan_politik: 3, integritas: 2, loyalitas_pasukan: 1 },
          relasiDeltas: { atasan: 5, sejawat: 3, bawahan: 2 },
          outcomeText: 'Jalur ujian susulan yang sah meredam ketegangan tanpa melanggar aturan seleksi.',
        },
        {
          kode: 'D',
          teks: 'Serahkan keputusan nilai batas ambang kepada ketua tim penguji agar Anda tidak menanggung gesekan langsung.',
          risiko_perkiraan: 'Rendah',
          deltas: { dukungan_politik: 2, integritas: -2, kemampuan_taktis: 1 },
          outcomeText: 'Anda selamat dari konflik pribadi, tetapi atasan mencatat Anda kurang berani mengambil tanggung jawab panitia.',
        },
      ],
    }),
  },
  {
    id: 'stag_pama_7',
    tier: 'PAMA',
    preferredKasus: 1,
    preferredTrack: 1,
    build: ({ prefix, actualRank }) => ({
      jabatan: `Perwira Penghubung Penanggulangan Kebakaran Hutan (Tertahan di ${actualRank})`,
      lokasi_kerja: 'Posko Karhutla Lahan Gambut Riau / Kalimantan',
      pendidikan: 'Manajemen Bencana Teritorial',
      scene: {
        preset: 'BENCANA_ALAM',
        judul: 'Kabut Asap Lahan Gambut: Lobi Perusahaan Perkebunan',
        lokasi: 'Kawasan Gambut Terbakar, Sumatra',
        mood: 'darurat_merah',
        hotspots: [
          {
            id: 'hs_peta',
            label: 'Cek Titik Api di Konsesi Sawit',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'tim_evakuasi',
            efek_teks: 'Titik api berasal dari pembukaan lahan sengaja; manajer kebun menawarkan bantuan logistik besar.',
          },
        ],
      },
      laporan_situasi: `${prefix}Dalam penugasan pembinaan teritorial di pangkat ${actualRank}, regu Anda dikirim memadamkan kebakaran gambut yang mengancam sekolah dan permukiman warga. Pemilik konsesi sawit yang lahannya terbukti dibakar sengaja menawarkan Rp 150 juta dan pasokan ekskavator jika laporan asal api ditulis sebagai "kemarau alami".`,
      choices: [
        {
          kode: 'A',
          teks: 'Tolak uang suap, pasang garis pengamanan di titik pembakaran sengaja, dan serahkan koordinat GPS ke penyidik KLHK.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 8, loyalitas_pasukan: 6, kemampuan_taktis: 4, dukungan_politik: -5 },
          relasiDeltas: { atasan: 4, sejawat: 3, bawahan: 7 },
          addFlag: 'pulih_gudang_bersih',
          outcomeText: 'Asal api terbongkar objektif dan warga terselamatkan dari kabut asap berkepanjangan.',
        },
        {
          kode: 'B',
          teks: 'Terima dukungan ekskavator perusahaan untuk memadamkan api cepat, lalu serahkan penyelidikan hukum sepenuhnya kepada kepolisian.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, loyalitas_pasukan: 4, dukungan_politik: 2, integritas: 1 },
          outcomeText: 'Api padam tiga hari lebih cepat tanpa memanipulasi berita acara penyebab kebakaran.',
        },
        {
          kode: 'C',
          teks: 'Tandatangani keterangan kemarau alami demi bantuan dana taktis Rp 150 juta bagi perbaikan posko.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 6, integritas: -13, loyalitas_pasukan: -6 },
          saldoDelta: 150_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText: 'Citra satelit membuktikan pembakaran berpola dan laporan palsu Anda mengunci penahanan promosi.',
        },
        {
          kode: 'D',
          teks: 'Fokus menjaga sekat bakar di batas desa dengan pompa portabel tanpa menandatangani berita acara konsesi mana pun.',
          risiko_perkiraan: 'Rendah',
          deltas: { loyalitas_pasukan: 5, kemampuan_taktis: 3, dukungan_politik: -2 },
          outcomeText: 'Permukiman warga aman dari jilatan api, walau penindakan korporasi pembakar berjalan lambat.',
        },
      ],
    }),
  },
  {
    id: 'stag_pama_8',
    tier: 'PAMA',
    preferredKasus: 2,
    preferredTrack: 3,
    build: ({ prefix, actualRank }) => ({
      jabatan: `Perwira Pengawas Angkutan & BBM Satuan (Tertahan di ${actualRank})`,
      lokasi_kerja: 'Pool Angkutan & Depo BBM Wilayah',
      pendidikan: 'Pengawasan Rantai Pasok Perwira Pertama',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Kebocoran Kuota Solar Truk Pasukan & Sindikat SPBU',
        lokasi: 'Pool Kendaraan Angkut Garnisun',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Audit Kupon BBM Truk',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: '40% kupon solar kendaraan operasional dijual ke truk tambang luar.',
          },
        ],
      },
      laporan_situasi: `${prefix}Sebagai ${actualRank} yang belum dipercaya memimpin kompi penuh, Anda mendapati sindikat penggelapan kupon solar truk angkut pasukan di pool kendaraan garnisun. Akibatnya truk pengangkut prajurit sering mogok saat latihan, sementara koordinator pengemudi senior membujuk Anda ikut menikmati jatah Rp 65 juta per triwulan.`,
      choices: [
        {
          kode: 'A',
          teks: 'Ganti seluruh kupon kertas dengan pencatatan kilometer digital dan proses hukum pengelola sindikat solar.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, kemampuan_taktis: 6, loyalitas_pasukan: 5, dukungan_politik: -3 },
          relasiDeltas: { atasan: 6, sejawat: 2, bawahan: 6 },
          outcomeText: 'Efisiensi solar melonjak drastis dan seluruh truk kembali siap beroperasi di medan latihan.',
        },
        {
          kode: 'B',
          teks: 'Ambil jatah bulanan Rp 65 juta dan laporkan angka konsumsi bahan bakar sesuai rata-rata tahun lalu.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 3, integritas: -12, loyalitas_pasukan: -6, kemampuan_taktis: -4 },
          saldoDelta: 65_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText: 'Audit mendadak irjen menemukan selisih odometer kendaraan dan memperpanjang pembekuan pangkat Anda.',
        },
        {
          kode: 'C',
          teks: 'Pindahkan pengemudi bermasalah ke tugas kebersihan markas tanpa melapor ke Pomdam demi menjaga keutuhan internal.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 4, loyalitas_pasukan: 2, integritas: -2, kemampuan_taktis: 3 },
          outcomeText: 'Kebocoran solar berhenti dalam senyap, walau tidak ada efek jera hukum bagi jaringan penadah di luar.',
        },
        {
          kode: 'D',
          teks: 'Perketat pengisian BBM langsung di SPBU resmi dengan pengawalan provos setiap keberangkatan latihan.',
          risiko_perkiraan: 'Rendah',
          deltas: { kemampuan_taktis: 4, integritas: 4, loyalitas_pasukan: 2, dukungan_politik: -1 },
          outcomeText: 'Pengawasan fisik di SPBU menambal kebocoran secara bertahap tanpa gejolak besar.',
        },
      ],
    }),
  },
  {
    id: 'stag_pama_9',
    tier: 'PAMA',
    preferredKasus: 3,
    preferredTrack: 4,
    build: ({ prefix, actualRank }) => ({
      jabatan: `Perwira Uji Ulang Psikologi & Kepemimpinan Pama (Tertahan di ${actualRank})`,
      lokasi_kerja: 'Pusdiklat & Makodam Wilayah',
      pendidikan: 'Pemulihan Kelayakan Komando Perwira Pertama',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Sidang Komite Pembinaan Pama: Pilihan Sektor Kritis atau Jabatan Staf Aman',
        lokasi: 'Makodam Wilayah — Ruang Rapat Staf Personel',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_draf',
            label: 'Tinjau Pilihan Penugasan Ulang',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'peta_situasi',
            efek_teks: 'Komite menawarkan penugasan uji nyali sebelum membuka kembali berkas naik pangkat.',
          },
        ],
      },
      laporan_situasi: `${prefix}Komite Pembinaan Karier Kodam meninjau ulang berkas Anda yang tertahan di ${actualRank}. Rekan satu angkatan sudah bersiap menuju kursi Danramil/Komandan Kompi, sementara Anda dihadapkan pada tawaran menerima pos pengamanan pulau terluar yang minim fasilitas atau membayar rekomendasi lobi internal.`,
      choices: [
        {
          kode: 'A',
          teks: 'Terima pos pengamanan pulau terluar tanpa menuntut fasilitas tambahan untuk membuktikan pengabdian tulus.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 6, kemampuan_taktis: 6, loyalitas_pasukan: 6, dukungan_politik: 1 },
          relasiDeltas: { atasan: 7, sejawat: 4, bawahan: 7 },
          addFlag: 'rehabilitasi_pama',
          outcomeText: 'Komandan Kodam menandatangani pencabutan penahanan berkas Anda melihat kesiapan tempur tanpa pamrih.',
        },
        {
          kode: 'B',
          teks: 'Berikan "uang pengurusan berkas" Rp 40 juta lewat perantara staf agar langsung dialihkan ke kota besar.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 4, integritas: -12, loyalitas_pasukan: -5 },
          saldoDelta: -40_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText: 'Transaksi tercium tim pengawas internal, mengunci status hambatan karier Anda di tingkat Perwira Pertama.',
        },
        {
          kode: 'C',
          teks: 'Tawarkan program pembenahan arsip latihan tembak satuan Kodam selama 6 bulan sebelum rotasi ulang.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 5, dukungan_politik: 4, integritas: 2 },
          outcomeText: 'Kinerja administratif yang rapi memulihkan kelancaran evaluasi staf Anda.',
        },
        {
          kode: 'D',
          teks: 'Gunakan kedekatan dengan kepala dinas kabupaten untuk meminta surat permintaan resmi perwira penghubung daerah.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 5, integritas: -3, loyalitas_pasukan: -2, kemampuan_taktis: 1 },
          outcomeText: 'Surat daerah meloloskan mutasi Anda keluar pos parkir, namun rekan seangkatan mencibir jalur titipan tersebut.',
        },
      ],
    }),
  },

  // =========================================================================
  // 3. PERWIRA MENENGAH TERTAHAN (Mayor / Letkol / Kolonel — 9 UNIQUE CASES)
  // =========================================================================
  {
    id: 'stag_pamen_1',
    tier: 'PAMEN',
    preferredKasus: 1,
    preferredTrack: 2,
    build: ({ prefix, auditNote, tahun_dinas, usia, actualRank, saldoTabungan }) => ({
      jabatan: `Pamen Staf Pengkajian Non-Komando (Tertahan di ${actualRank})`,
      lokasi_kerja: 'Staf Pengkajian Teritorial & Aset Kodam',
      pendidikan: 'Evaluasi Ulang Manajemen Satuan Perwira Menengah',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Jalur Dingin Pamen: Sengketa Aset Tanah Latihan 8 Hektare',
        lokasi: 'Kantor Staf Aset & Pengkajian Wilayah',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_peta',
            label: 'Periksa Sertifikat Aset Negara',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'peta_situasi',
            efek_teks: 'Lahan latihan Kodam seluas 8 hektare hendak dialihfungsikan swasta lewat celah administrasi.',
          },
        ],
      },
      laporan_situasi: `${prefix}Karena hambatan karier, Anda diparkir pada jabatan staf pengkajian aset di pangkat ${actualRank} pada tahun ${tahun_dinas} (usia ${usia} tahun, saldo ${formatRupiah(saldoTabungan)}).${auditNote}\n\nSeorang makelar properti menawari Rp 650 juta agar Anda menyatakan lahan latihan militer seluas 8 hektare tersebut "tidak produktif dan layak dilepas".`,
      choices: [
        {
          kode: 'A',
          teks: 'Bentuk tim hukum gabungan BPN dan Kumdam untuk menertibkan sertifikat secara prosedural tanpa mempermalukan makelar.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 5, dukungan_politik: 4, integritas: -1, loyalitas_pasukan: 1 },
          relasiDeltas: { atasan: 6, sejawat: 3, bawahan: 3 },
          outcomeText: 'Penataan sertifikat meredam tekanan politik tanpa mencabut izin konsultan lama.',
        },
        {
          kode: 'B',
          teks: 'Amankan sertifikat aset negara, tolak suap Rp 650 juta, dan serahkan nama makelar ke Polisi Militer.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 8, kemampuan_taktis: 5, loyalitas_pasukan: 5, dukungan_politik: -6 },
          relasiDeltas: { atasan: 2, sejawat: 2, bawahan: 7 },
          addFlag: 'selamatkan_aset_kodam',
          outcomeText: 'Aset negara bernilai puluhan miliar selamat, namun jaringan makelar melancarkan lobi pembalasan.',
        },
        {
          kode: 'C',
          teks: 'Tandatangani kajian pelepasan lahan dan terima komisi Rp 650 juta untuk mengamankan masa depan keluarga.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 5, integritas: -14, loyalitas_pasukan: -6 },
          saldoDelta: 650_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText: 'Saldo melonjak Rp 650 juta, tetapi pelepasan tanah negara segera diaudit Irjen dan memaku karier Anda.',
        },
        {
          kode: 'D',
          teks: 'Ajukan skema kerja sama sewa lahan latihan dengan mitra negara agar pemasukan masuk kas resmi satuan.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 5, kemampuan_taktis: 3, integritas: 2, loyalitas_pasukan: -2 },
          relasiDeltas: { atasan: 7, sejawat: 4, bawahan: -1 },
          outcomeText: 'Pemasukan resmi mengesankan staf anggaran Kodam, walau jadwal latihan satuan harus berbagi ruang.',
        },
      ],
    }),
  },
  {
    id: 'stag_pamen_2',
    tier: 'PAMEN',
    preferredKasus: 2,
    preferredTrack: 4,
    build: ({ prefix, actualRank }) => ({
      jabatan: `Perwira Pengawas Koperasi & Pembinaan Mental (Tertahan di ${actualRank})`,
      lokasi_kerja: 'Pusat Koperasi & Pembinaan Mental Daerah',
      pendidikan: 'Audit Tata Kelola & Etika Perwira Menengah',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Pos Pembinaan Tertahan: Koperasi Prajurit & Bunga Mencekik',
        lokasi: 'Kantor Koperasi Wilayah Militer',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Audit Pembukuan Pinjaman Anggota',
            aksi_visual: 'toggle_class',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Ditemukan bunga pinjaman terselubung yang mencekik gaji tamtama dan bintara.',
          },
        ],
      },
      laporan_situasi: `${prefix}Masih tertahan di pangkat ${actualRank} mengawasi unit koperasi satuan, Anda menemukan oknum pengurus memotong gaji tamtama lewat bunga tersembunyi dan menawarkan "jatah bulanan" Rp 250 juta jika Anda membiarkannya.`,
      choices: [
        {
          kode: 'A',
          teks: 'Biarkan skema bunga berjalan dan terima bagian Rp 250 juta untuk menambah tabungan pribadi.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 4, integritas: -13, loyalitas_pasukan: -8 },
          saldoDelta: 250_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText: 'Uang Rp 250 juta masuk tabungan, namun keluhan prajurit memuncak dan memperkuat penahanan promosi Anda.',
        },
        {
          kode: 'B',
          teks: 'Lakukan restrukturisasi pinjaman secara senyap bersama perwira keuangan tanpa memproses hukum pengurus lama.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 5, kemampuan_taktis: 4, integritas: -2, loyalitas_pasukan: 2 },
          relasiDeltas: { atasan: 7, sejawat: 4, bawahan: 2 },
          outcomeText: 'Neraca koperasi kembali stabil dan atasan senang tanpa gejolak.',
        },
        {
          kode: 'C',
          teks: 'Rombak total pengurus koperasi, kembalikan selisih potongan ke prajurit, dan serahkan audit ke Pomdam.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 7, loyalitas_pasukan: 8, dukungan_politik: -5 },
          relasiDeltas: { atasan: 1, sejawat: 2, bawahan: 9 },
          outcomeText: 'Ratusan tamtama dan bintara membela nama Anda, namun pengurus lama yang berkerabat di Mabes memusuhi Anda.',
        },
        {
          kode: 'D',
          teks: 'Buka pos kredit murah alternatif menggunakan dana hibah koperasi (-Rp 35 jt dana awal pribadi untuk talangan).',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 7, integritas: 6, kemampuan_taktis: 3, dukungan_politik: 1 },
          relasiDeltas: { atasan: 5, sejawat: 3, bawahan: 8 },
          saldoDelta: -35_000_000,
          outcomeText: 'Talangan pribadi Rp 35 juta mematahkan jerat lintah darat koperasi tanpa mempermalukan satuan.',
        },
      ],
    }),
  },
  {
    id: 'stag_pamen_3',
    tier: 'PAMEN',
    preferredKasus: 3,
    preferredTrack: 3,
    build: ({ prefix, auditNote, tahun_dinas, actualRank }) => ({
      jabatan: `Pamen Evaluasi Pemulihan Karier (Tertahan di ${actualRank})`,
      lokasi_kerja: 'Mabesad — Sidang Evaluasi Ulang Pamen',
      pendidikan: 'Rehabilitasi Jabatan & Uji Kelayakan Komando',
      scene: {
        preset: 'ISTANA_PRESIDEN',
        judul: 'Sidang Pemulihan Pamen: Menyambung Kembali ke Jalur Kepemimpinan',
        lokasi: 'Ruang Sidang Staf Personel Mabesad',
        mood: 'cerah_resmi',
        hotspots: [
          {
            id: 'hs_draf',
            label: 'Tinjau Rekomendasi Penyambungan Karier',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'draf_kebijakan',
            efek_teks: 'Hasil penugasan pemulihan menentukan apakah status tertahan dicabut.',
          },
        ],
      },
      laporan_situasi: `${prefix}Pada akhir tahun ${tahun_dinas}, Staf Personel Mabesad menggelar sidang evaluasi ulang terhadap perwira menengah yang tertahan di pangkat ${actualRank}.${auditNote}`,
      choices: [
        {
          kode: 'A',
          teks: 'Tunjukkan kesediaan memimpin wilayah operasi perbatasan paling rawan untuk membuktikan kelayakan komando.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 7, loyalitas_pasukan: 6, dukungan_politik: 2, integritas: 2 },
          relasiDeltas: { atasan: 7, sejawat: 5, bawahan: 6 },
          outcomeText: 'Keberanian memikul sektor berat memulihkan wibawa Anda di mata senior Mabesad.',
        },
        {
          kode: 'B',
          teks: 'Paparkan hasil nyata pembenahan integritas & kesiapan satuan secara transparan di hadapan Dewan Kepangkatan.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, kemampuan_taktis: 5, loyalitas_pasukan: 4, dukungan_politik: -3 },
          relasiDeltas: { atasan: 6, sejawat: 4, bawahan: 5 },
          outcomeText: 'Dewan menerima kesungguhan pemulihan Anda, meski sebagian birokrat menjaga jarak.',
        },
        {
          kode: 'C',
          teks: 'Minta bantuan patron politik memaksa pencabutan status hambatan dengan janji balas jasa proyek.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 5, integritas: -12, loyalitas_pasukan: -6 },
          isNepotisme: true,
          blocksPromotion: true,
          outcomeText: 'Intervensi politik justru memicu perlawanan tim pemeriksa internal dan membuat Anda tetap tertahan.',
        },
        {
          kode: 'D',
          teks: 'Bangun kesepakatan kompromi menerima posisi wakil/staf koordinasi dulu tanpa menuntut kursi Danyon.',
          risiko_perkiraan: 'Rendah',
          deltas: { dukungan_politik: 6, kemampuan_taktis: 3, integritas: -2 },
          relasiDeltas: { atasan: 8, sejawat: 4, bawahan: -2 },
          outcomeText: 'Posisi kompromi membuka kembali pintu kepangkatan tanpa membuat faksi lain tersaingi.',
        },
      ],
    }),
  },
  {
    id: 'stag_pamen_4',
    tier: 'PAMEN',
    preferredKasus: 1,
    preferredTrack: 0,
    build: ({ prefix, actualRank }) => ({
      jabatan: `Pamen Instruktur Pusat Latihan Tempur Cadangan (Tertahan di ${actualRank})`,
      lokasi_kerja: 'Puslatpur Baturaja / Martapura, Sumatra Selatan',
      pendidikan: 'Doktrin Tempur & Latihan Gabungan',
      scene: {
        preset: 'LAPANGAN_HUTAN',
        judul: 'Kegagalan Munisi Latihan di Puslatpur: Desakan Menutup Laporan',
        lokasi: 'Daerah Sasaran Artileri, Baturaja',
        mood: 'darurat_merah',
        hotspots: [
          {
            id: 'hs_taktis',
            label: 'Cek Serpihan Mortir Gagal Ledak',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'patroli_lapangan',
            efek_teks: 'Empat mortir buatan mitra pengadaan gagal meledak dan nyaris melukai pengawak.',
          },
        ],
      },
      laporan_situasi: `${prefix}Diparkir sebagai instruktur evaluasi di Puslatpur pada pangkat ${actualRank}, Anda mendapati 35% mortir latihan yang baru dibeli gagal meledak akibat mutu pengisian buruk. Pejabat logistik lama meminta Anda menandatangani sertifikat "layak pakai" agar audit tidak menunda peluncuran anggaran tahun depan.`,
      choices: [
        {
          kode: 'A',
          teks: 'Hentikan penembakan segera, segel lot munisi cacat, dan kirim sampel ke laboratorium balistik Mabesad.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 8, loyalitas_pasukan: 7, kemampuan_taktis: 6, dukungan_politik: -5 },
          relasiDeltas: { atasan: 4, sejawat: 3, bawahan: 8 },
          outcomeText: 'Nyawa awak mortir terselamatkan dan Anda membuktikan standar kepemimpinan tempur yang tangguh.',
        },
        {
          kode: 'B',
          teks: 'Loloskan berita acara layak pakai dengan catatan "kendala cuaca lembap" demi imbalan komisi vendor Rp 420 juta.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 6, integritas: -14, loyalitas_pasukan: -7, kemampuan_taktis: -5 },
          saldoDelta: 420_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText: 'Insiden mortir meledak di tabung terjadi sepekan kemudian dan menutup ruang rehabilitasi pangkat Anda.',
        },
        {
          kode: 'C',
          teks: 'Alihkan latihan ke munisi cadangan gudang lama sambil menulis memo teknis tertutup ke Asops Kodam.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 5, dukungan_politik: 3, integritas: 1, loyalitas_pasukan: 2 },
          outcomeText: 'Latihan tetap berjalan aman sementara penyidikan kualitas lot bermasalah diproses tertutup.',
        },
        {
          kode: 'D',
          teks: 'Lakukan uji tembak ulang jarak aman bersama perwakilan pabrikan agar tanggung jawab teknis dipikul langsung oleh vendor.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 4, integritas: 4, dukungan_politik: -1, loyalitas_pasukan: 3 },
          outcomeText: 'Pabrikan terpaksa mengganti seluruh lot gagal tanpa uang suap maupun kepanikan satuan.',
        },
      ],
    }),
  },
  {
    id: 'stag_pamen_5',
    tier: 'PAMEN',
    preferredKasus: 2,
    preferredTrack: 1,
    build: ({ prefix, actualRank }) => ({
      jabatan: `Pamen Koordinator Penertiban Sempadan Sungai & Pasar (Tertahan di ${actualRank})`,
      lokasi_kerja: 'Koridor Industri & Pelabuhan Daerah',
      pendidikan: 'Manajemen Krisis Teritorial Pamen',
      scene: {
        preset: 'DAERAH_KONFLIK',
        judul: 'Bentrokan Penertiban Lapak Pasar Milik Aset Yayasan Satuan',
        lokasi: 'Kawasan Pasar Niaga Lama, Kota Pelabuhan',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_barikade',
            label: 'Pantau Ketegangan Pedagang & Preman',
            aksi_visual: 'toggle_class',
            target_svg_id: 'barikade_tempur',
            efek_teks: 'Ratusan pedagang kecil memblokade jalan menolak penggusuran oleh pengembang mitra yayasan.',
          },
        ],
      },
      laporan_situasi: `${prefix}Dalam masa penahanan promosi ${actualRank}, Anda ditugaskan memimpin pengendalian pengamanan pengosongan lahan pasar yang dikelola yayasan lama untuk diserahkan ke pengembang mal baru. Pengembang menyodorkan Rp 500 juta agar pasukan mendobrak barikade pedagang dini hari ini.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tarik mundur regu bersenjata; gelar dialog terbuka 3 pihak hingga pedagang memperoleh kios pengganti layak sebelum relokasi.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 6, integritas: 6, kemampuan_taktis: 4, dukungan_politik: -4 },
          relasiDeltas: { atasan: 3, sejawat: 4, bawahan: 7 },
          outcomeText: 'Relokasi damai tercipta tanpa satu pun korban, walau pengembang melobi kesal atas tertundanya proyek.',
        },
        {
          kode: 'B',
          teks: 'Kerahkan pasukan penuh mendobrak barikade sebelum subuh demi imbalan Rp 500 juta dari pengembang.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 7, integritas: -13, loyalitas_pasukan: -8 },
          saldoDelta: 500_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText: 'Benturan berdarah viral di media nasional dan membuat Mabesad memperpanjang pembekuan pangkat Anda.',
        },
        {
          kode: 'C',
          teks: 'Bentuk tim mediasi hukum bersama Pemda dan tawarkan pengembang menanggung kompensasi sewa sementara pedagang.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 5, kemampuan_taktis: 5, integritas: 2, loyalitas_pasukan: -1 },
          outcomeText: 'Kesepakatan kompensasi disetujui kedua belah pihak tanpa gejolak keamanan.',
        },
        {
          kode: 'D',
          teks: 'Amankan hanya jalan utama sambil menyerahkan penertiban lapak sepenuhnya kepada Satpol PP daerah.',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 3, kemampuan_taktis: 2, dukungan_politik: 1, loyalitas_pasukan: 1 },
          outcomeText: 'Institusi TNI terhindar dari gesekan langsung warga, meski posisi tawar Anda di mata pemda biasa saja.',
        },
      ],
    }),
  },
  {
    id: 'stag_pamen_6',
    tier: 'PAMEN',
    preferredKasus: 3,
    preferredTrack: 2,
    build: ({ prefix, actualRank }) => ({
      jabatan: `Pamen Tim Verifikasi Hibah Pemda & Alutsista Ringan (Tertahan di ${actualRank})`,
      lokasi_kerja: 'Bappeda & Staf Perencanaan Kodam',
      pendidikan: 'Akuntabilitas Anggaran Pertahanan Daerah',
      scene: {
        preset: 'ISTANA_PRESIDEN',
        judul: 'Dana Hibah Kendaraan Taktis Daerah & Tuntutan Fee Partai',
        lokasi: 'Gedung DPRD Provinsi & Makodam',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_meja',
            label: 'Periksa Naskah Hibah Rantis',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'meja_kabinet',
            efek_teks: 'Anggota Badan Anggaran DPRD meminta jatah sub-kontrak karoseri rantis hibah.',
          },
        ],
      },
      laporan_situasi: `${prefix}Pada pangkat ${actualRank} yang tertahan, Anda diminta memverifikasi proposal hibah 12 kendaraan taktis ringan dari APBD Provinsi. Wakil ketua badan anggaran DPRD membisikkan bahwa hibah hanya cair jika Anda menyetujui bengkel karoseri kroninya yang harganya naik dua kali lipat.`,
      choices: [
        {
          kode: 'A',
          teks: 'Wajibkan spesifikasi standar pabrikan TNI melalui e-katalog resmi atau tolak pengadaan karoseri mark-up.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 8, kemampuan_taktis: 5, loyalitas_pasukan: 4, dukungan_politik: -5 },
          relasiDeltas: { atasan: 5, sejawat: 4, bawahan: 6 },
          outcomeText: 'Standar keselamatan kendaraan terjaga dan kejujuran Anda memulihkan kredibilitas di Staf Perencanaan.',
        },
        {
          kode: 'B',
          teks: 'Setujui karoseri kroni dewan dengan nilai ganda dan terima bagian Rp 700 juta untuk melobi kursi Danrem.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 7, integritas: -14, loyalitas_pasukan: -6 },
          saldoDelta: 700_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText: 'Audit BPK langsung menyoroti harga rantis dua kali lipat dan menyeret Anda dalam pemeriksaan irjen.',
        },
        {
          kode: 'C',
          teks: 'Usulkan pengadaan dipangkas menjadi 6 unit berspesifikasi penuh agar anggaran tetap sesuai pagu wajar.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 4, dukungan_politik: 3, integritas: 3, loyalitas_pasukan: -2 },
          outcomeText: 'Kompromi jumlah unit menjaga mutu kendaraan meski separuh kebutuhan satuan tertunda.',
        },
        {
          kode: 'D',
          teks: 'Tarik usulan hibah daerah dan alihkan ke perbaikan kendaraan lama di bengkel daerah militer (Paldam).',
          risiko_perkiraan: 'Rendah',
          deltas: { loyalitas_pasukan: 5, integritas: 5, dukungan_politik: -3, kemampuan_taktis: 2 },
          outcomeText: 'Bengkel Paldam berdaya kembali tanpa tersandera permainan anggaran politik daerah.',
        },
      ],
    }),
  },
  {
    id: 'stag_pamen_7',
    tier: 'PAMEN',
    preferredKasus: 1,
    preferredTrack: 3,
    build: ({ prefix, actualRank }) => ({
      jabatan: `Pamen Staf Penulis Naskah Strategis Pangdam (Tertahan di ${actualRank})`,
      lokasi_kerja: 'Ruang Staf Ahli Makodam',
      pendidikan: 'Komunikasi Strategis & Dinamika Sipil-Militer',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Naskah Pidato Pangdam Diselipi Kepentingan Bisnis Keluarga Pejabat',
        lokasi: 'Makodam — Bagian Penerangan & Staf Ahli',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_draf',
            label: 'Cek Sisipan Paragraf Kebijakan',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Staf khusus gubernur menitipkan dukungan terselubung proyek reklamasi kontroversial.',
          },
        ],
      },
      laporan_situasi: `${prefix}Saat tertahan di jabatan staf ahli ${actualRank}, Anda menyusun naskah arahan keamanan Pangdam untuk forum investasi nasional. Seorang staf khusus elit daerah meminta Anda menyisipkan satu paragraf jaminan keamanan khusus bagi proyek reklamasi milik taipan dengan janji mengangkat nama Anda ke bursa Dandim/Kolonel.`,
      choices: [
        {
          kode: 'A',
          teks: 'Sisipkan paragraf dukungan reklamasi untuk mengamankan dukungan kuat dari lingkaran elite daerah.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 7, integritas: -11, loyalitas_pasukan: -5 },
          isNepotisme: true,
          blocksPromotion: true,
          outcomeText: 'Media langsung menyoroti TNI membekingi reklamasi; Pangdam murka dan menahan promosi Anda.',
        },
        {
          kode: 'B',
          teks: 'Tulis naskah murni berbasis doktrin pertahanan laut-pantai yang netral dan laporkan lobi staf khusus ke Pangdam.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, kemampuan_taktis: 5, loyalitas_pasukan: 4, dukungan_politik: -3 },
          relasiDeltas: { atasan: 7, sejawat: 4, bawahan: 4 },
          outcomeText: 'Pangdam terkesan pada ketegasan etis Anda menjaga netralitas pernyataan resmi Kodam.',
        },
        {
          kode: 'C',
          teks: 'Ganti kalimat proyek spesifik dengan prinsip umum perlindungan garis pantai negara agar semua pihak tetap tenang.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 4, kemampuan_taktis: 4, integritas: 1 },
          outcomeText: 'Kalimat diplomatis menjaga netralitas tanpa memicu perseteruan terbuka.',
        },
        {
          kode: 'D',
          teks: 'Kirimkan kajian lingkungan pesisir secara terpisah ke forum agar dampak keamanan reklamasi ikut dikaji.',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 5, kemampuan_taktis: 4, loyalitas_pasukan: 3, dukungan_politik: -2 },
          outcomeText: 'Para akademisi mengapresiasi data pesisir Anda meski kelompok investor merasa terganggu.',
        },
      ],
    }),
  },
  {
    id: 'stag_pamen_8',
    tier: 'PAMEN',
    preferredKasus: 2,
    preferredTrack: 0,
    build: ({ prefix, actualRank }) => ({
      jabatan: `Pamen Komandan Satgas Pengamanan Objek Vital (Tertahan di ${actualRank})`,
      lokasi_kerja: 'Kilang Energi & Pelabuhan Ekspor Strategis',
      pendidikan: 'Pengamanan Objek Vital Nasional',
      scene: {
        preset: 'DAERAH_KONFLIK',
        judul: 'Ancaman Sabotase Kilang & Tuntutan Uang Damai Serikat Pekerja',
        lokasi: 'Kompleks Kilang Energi Nasional',
        mood: 'darurat_merah',
        hotspots: [
          {
            id: 'hs_titik',
            label: 'Periksa Pipa Utama & Akses Gerbang',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'titik_taktis',
            efek_teks: 'Pemadaman listrik parsial disertai isu penyusupan di perimeter kilang.',
          },
        ],
      },
      laporan_situasi: `${prefix}Diparkir mengamankan objek vital nasional di pangkat ${actualRank}, Anda menghadapi mogok kerja besar yang disusupi sel sabotase pengebom pipa. Pimpinan keamanan swasta menyarankan Anda menggunakan peluru karet dan menangkap pimpinan serikat buruh secara acak, sambil menawarkan bonus pengamanan Rp 450 juta.`,
      choices: [
        {
          kode: 'A',
          teks: 'Pisahkan penyusup bersenjata lewat tim intelijen senyap dan amankan jalur dialog aman bagi buruh tanpa kekerasan.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 8, integritas: 6, loyalitas_pasukan: 5, dukungan_politik: 1 },
          relasiDeltas: { atasan: 7, sejawat: 4, bawahan: 6 },
          outcomeText: 'Sel penyusup dilumpuhkan sebelum menyentuh pipa utama dan buruh membubarkan blokade secara tertib.',
        },
        {
          kode: 'B',
          teks: 'Terima bonus Rp 450 juta dan lakukan penangkapan massal demonstran untuk mengakhiri krisis dalam satu jam.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 6, integritas: -13, loyalitas_pasukan: -7 },
          saldoDelta: 450_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText: 'Salah tangkap melukai pekerja tak bersenjata dan memicu investigasi HAM yang menghentikan promosi Anda.',
        },
        {
          kode: 'C',
          teks: 'Fokus menjaga ring 1 pipa vital menggunakan barikade berlapis sambil menyerahkan negosiasi buruh kepada Kemenaker.',
          risiko_perkiraan: 'Rendah',
          deltas: { kemampuan_taktis: 5, integritas: 4, dukungan_politik: 2, loyalitas_pasukan: 1 },
          outcomeText: 'Kilang aman dari sabotase tanpa benturan fisik langsung antara pasukan dan pekerja.',
        },
        {
          kode: 'D',
          teks: 'Lakukan siaga penuh 48 jam mengawal langsung pos perimeter terdepan bersama prajurit dan teknisi kilang.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 7, kemampuan_taktis: 4, integritas: 4, dukungan_politik: -2 },
          outcomeText: 'Kebersamaan di garis depan menenangkan kepanikan pekerja dan menyatukan moral satuan.',
        },
      ],
    }),
  },
  {
    id: 'stag_pamen_9',
    tier: 'PAMEN',
    preferredKasus: 3,
    preferredTrack: 4,
    build: ({ prefix, actualRank, saldoTabungan }) => ({
      jabatan: `Pamen Staf Kesehatan & Kesejahteraan Satuan (Tertahan di ${actualRank})`,
      lokasi_kerja: 'Rumah Sakit Tentara & Yayasan Pendidikan Wilayah',
      pendidikan: 'Tata Kelola Kesejahteraan Keluarga Prajurit',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Dana Pengadaan Alat Bedah Rumah Sakit Tentara & Tekanan Keluarga',
        lokasi: 'Rumah Sakit Tingkat II Wilayah',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Cek Kontrak Alat Medis RS Tentara',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Alat sterilisasi bedah kedaluwarsa masih dipakai demi menghemat anggaran.',
          },
        ],
      },
      laporan_situasi: `${prefix}Menjelang penutup tahun evaluasi pangkat ${actualRank} dengan saldo ${formatRupiah(saldoTabungan)}, Anda mengawasi pengadaan alat sterilisasi RS Tentara. Distributor menawari potongan harga fiktif dengan selisih Rp 320 juta ke rekening Anda jika bersedia menerima unit rekondisi berlabel baru.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tolak unit rekondisi, batalkan distributor curang, dan ajukan pengadaan ulang teraudit meski layanan elektif tertunda dua pekan.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 8, loyalitas_pasukan: 6, kemampuan_taktis: 4, dukungan_politik: -3 },
          relasiDeltas: { atasan: 5, sejawat: 4, bawahan: 7 },
          outcomeText: 'Keselamatan pasien prajurit dan keluarga terjaga penuh; nama Anda mulai dibersihkan dari daftar hambatan.',
        },
        {
          kode: 'B',
          teks: 'Loloskan unit rekondisi demi mengantongi Rp 320 juta sekaligus melancarkan jadwal peresmian gedung baru pejabat daerah.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 5, integritas: -14, loyalitas_pasukan: -7 },
          saldoDelta: 320_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText: 'Infeksi pasca-operasi terjadi dan menyingkap asal-usul alat rekondisi hingga membekukan karier Anda.',
        },
        {
          kode: 'C',
          teks: 'Gandeng tim teknik biomedik universitas setempat menguji kelayakan tiap unit di laboratorium sebelum pembayaran cair.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, integritas: 5, dukungan_politik: 2 },
          outcomeText: 'Uji independen menyaring unit bermutu rendah tanpa memicu kegaduhan.',
        },
        {
          kode: 'D',
          teks: 'Pinjam sementara unit cadangan RS rujukan kota sembari menuntut garansi penggantian penuh dari pihak distributor (-Rp 40 jt biaya operasional darurat).',
          risiko_perkiraan: 'Rendah',
          deltas: { loyalitas_pasukan: 6, integritas: 5, kemampuan_taktis: 3 },
          saldoDelta: -40_000_000,
          outcomeText: 'Operasi darurat berjalan aman berkat talangan logistik sementara dari Anda.',
        },
      ],
    }),
  },

  // =========================================================================
  // 4. PERWIRA TINGGI TERTAHAN (Brigjen / Mayjen / Letjen / Jenderal Non-Job — 12 UNIQUE CASES)
  // =========================================================================
  {
    id: 'stag_pati_1',
    tier: 'PATI',
    preferredKasus: 1,
    preferredTrack: 2,
    build: ({ prefix, auditNote, usia, actualRank }) => ({
      jabatan: `Perwira Tinggi Staf Khusus Non-Job (Tertahan di ${actualRank})`,
      lokasi_kerja: 'Mabes TNI / Lemhannas — Kelompok Staf Kajian Non-Struktural',
      pendidikan: 'Kajian Ketahanan Nasional & Tata Kelola Strategis',
      scene: {
        preset: 'ISTANA_PRESIDEN',
        judul: 'Kursi Dingin Bintang: Staf Khusus & Tawaran Konsorsium Rp 1,8 M',
        lokasi: 'Gedung Staf Ahli & Kajian Strategis, Jakarta',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_draf',
            label: 'Periksa Naskah Kajian Strategis',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'draf_kebijakan',
            efek_teks: 'Konsorsium mengincar tanda tangan rekomendasi teknis pada kajian strategis Anda.',
          },
        ],
      },
      laporan_situasi: `${prefix}Hambatan promosi membuat Anda diparkir pada posisi **Staf Khusus Non-Struktural** di pangkat ${actualRank} (usia ${usia} tahun).${auditNote}\n\nSebuah konsorsium menawarkan posisi komisaris bayangan dan uang muka Rp 1,8 miliar agar Anda meloloskan syarat teknis mereka.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tolak tawaran Rp 1,8 miliar dan susun kajian reformasi pengadaan bebas rente untuk diserahkan ke Panglima TNI.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 8, kemampuan_taktis: 6, loyalitas_pasukan: 4, dukungan_politik: -4 },
          relasiDeltas: { atasan: 5, sejawat: 2, bawahan: 6 },
          outcomeText: 'Naskah tajam Anda menarik perhatian Panglima TNI, meski konsorsium dan pelobi kabinet geram.',
        },
        {
          kode: 'B',
          teks: 'Bangun forum dialog keamanan siber lintas kementerian tanpa menyentuh proyek konsorsium untuk menjaga posisi di Istana.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 6, kemampuan_taktis: 4, integritas: -2 },
          relasiDeltas: { atasan: 6, sejawat: 5, bawahan: -1 },
          outcomeText: 'Simpul dukungan Istana tetap hangat, namun pengamat internal menilai Anda menghindari konfrontasi.',
        },
        {
          kode: 'C',
          teks: 'Terima uang muka Rp 1,8 miliar dari konsorsium sebagai persiapan pensiun karena merasa karier sudah mentok.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 5, integritas: -14, loyalitas_pasukan: -6 },
          saldoDelta: 1_800_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText: 'Dana Rp 1,8 miliar memang menebalkan tabungan, tetapi celah gratifikasi langsung terdeteksi pengawas.',
        },
        {
          kode: 'D',
          teks: 'Gunakan kajian teknis untuk membuka audit terbuka terhadap rekam jejak konsorsium di depan Komisi I DPR.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 7, kemampuan_taktis: 5, loyalitas_pasukan: 5, dukungan_politik: -6 },
          relasiDeltas: { atasan: -2, sejawat: 4, bawahan: 7 },
          outcomeText: 'Langkah berani di Senayan memicu tepuk tangan pengawas publik namun membuat sejumlah pimpinan tidak nyaman.',
        },
      ],
    }),
  },
  {
    id: 'stag_pati_2',
    tier: 'PATI',
    preferredKasus: 2,
    preferredTrack: 3,
    build: ({ prefix, actualRank }) => ({
      jabatan: `Pati Tim Evaluasi Tata Kelola Internal (Tertahan di ${actualRank})`,
      lokasi_kerja: 'Inspektorat & Pusat Kajian Mabes TNI, Jakarta',
      pendidikan: 'Pengawasan Kebijakan Pertahanan Nasional',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Inspektorat Mabes: Selisih Rp 120 Miliar & Pemutihan Faksi',
        lokasi: 'Ruang Rapat Inspektorat Mabes TNI',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_meja',
            label: 'Cek Berkas Proyek Bermasalah',
            aksi_visual: 'toggle_class',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Faksi kuat meminta Anda memutihkan temuan proyek pengadaan lintas wilayah.',
          },
        ],
      },
      laporan_situasi: `${prefix}Sebagai Pati tertahan di pangkat ${actualRank}, Anda memimpin evaluasi proyek lama lintas daerah. Faksi politik yang dulu menghambat Anda menjanjikan pengembalian ke jabatan komando jika Anda bersedia "memutihkan" selisih anggaran Rp 120 miliar dalam laporan akhir.`,
      choices: [
        {
          kode: 'A',
          teks: 'Wajibkan pemulihan kas negara dan sanksi administratif tertutup agar nama baik institusi tetap terjaga.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 5, kemampuan_taktis: 5, integritas: -1, loyalitas_pasukan: 2 },
          relasiDeltas: { atasan: 7, sejawat: 4, bawahan: 2 },
          outcomeText: 'Kas negara diselamatkan lewat mekanisme internal, namun aktivis antikorupsi mengkritik tidak adanya tuntutan pidana.',
        },
        {
          kode: 'B',
          teks: 'Laporkan selisih anggaran Rp 120 miliar apa adanya ke Presiden serta KPK dan tolak transaksi jabatan kotor.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 9, loyalitas_pasukan: 6, kemampuan_taktis: 4, dukungan_politik: -6 },
          relasiDeltas: { atasan: 2, sejawat: 1, bawahan: 7 },
          outcomeText: 'Dewan Pertimbangan Tinggi mencatat keberanian moral Anda, meski faksi parlemen bersumpah menghalangi Anda.',
        },
        {
          kode: 'C',
          teks: 'Putihkan laporan proyek bermasalah demi kesepakatan politik kembali ke jabatan basah (+Rp 950 jt).',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 6, integritas: -14, loyalitas_pasukan: -7 },
          saldoDelta: 950_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText: 'Anda menerima fee Rp 950 juta, tetapi dokumen audit yang dimanipulasi terendus KPK dan menghancurkan pemulihan pangkat.',
        },
        {
          kode: 'D',
          teks: 'Libatkan Badan Pemeriksa Keuangan (BPK) dalam audit forensik ulang agar tanggung jawab hukum terpisah dari friksi pribadi.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, integritas: 5, dukungan_politik: 1 },
          relasiDeltas: { atasan: 5, sejawat: 4, bawahan: 4 },
          outcomeText: 'Pelibatan BPK memberi tameng prosedural yang kuat sembari menyelamatkan akuntabilitas negara.',
        },
      ],
    }),
  },
  {
    id: 'stag_pati_3',
    tier: 'PATI',
    preferredKasus: 3,
    preferredTrack: 0,
    build: ({ prefix, auditNote, tahun_dinas, actualRank, rankIndex }) => {
      const nextTargetText =
        rankIndex >= 12
          ? 'kursi Wakil Panglima TNI hingga pencalonan Panglima TNI'
          : 'jalur promosi pangkat berikutnya';
      return {
        jabatan: `Pati Evaluasi Pemulihan Dewan Pertimbangan (Tertahan di ${actualRank})`,
        lokasi_kerja: 'Istana Negara & Mabes TNI Cilangkap, Jakarta',
        pendidikan: 'Dewan Pertimbangan Tinggi TNI',
        scene: {
          preset: 'ISTANA_PRESIDEN',
          judul: 'Sidang Peninjauan Pati: Membuka Kembali Gerbang Puncak',
          lokasi: 'Ruang Sidang Dewan Pertimbangan Tinggi TNI',
          mood: 'cerah_resmi',
          hotspots: [
            {
              id: 'hs_draf',
              label: 'Paparan Pemulihan Kredibilitas',
              aksi_visual: 'pulse_highlight',
              target_svg_id: 'draf_kebijakan',
              efek_teks: 'Penilaian akhir apakah Anda kembali masuk daftar seleksi jabatan puncak.',
            },
          ],
        },
        laporan_situasi: `${prefix}Di akhir tahun ${tahun_dinas}, Dewan Pertimbangan Tinggi meninjau ulang berkas Anda yang tertahan di ${actualRank}. Kinerja pemulihan Anda memberi peluang menyambung kembali ke ${nextTargetText}.${auditNote}`,
        choices: [
          {
            kode: 'A',
            teks: 'Tekankan stabilitas koordinasi sipil-militer dan kesediaan menerima penugasan transisi apa pun dari Istana.',
            risiko_perkiraan: 'Sedang',
            deltas: { dukungan_politik: 6, kemampuan_taktis: 4, integritas: -1 },
            relasiDeltas: { atasan: 7, sejawat: 5, bawahan: 2 },
            outcomeText: 'Sikap kompromistis menjaga simpati Istana untuk meninjau ulang berkas Anda tanpa gejolak.',
          },
          {
            kode: 'B',
            teks: 'Sampaikan komitmen reformasi pertahanan bersih dan tolak berkompromi dengan pelobi proyek di depan Dewan.',
            risiko_perkiraan: 'Sedang',
            deltas: { integritas: 7, loyalitas_pasukan: 6, kemampuan_taktis: 5, dukungan_politik: -3 },
            relasiDeltas: { atasan: 6, sejawat: 4, bawahan: 6 },
            outcomeText: 'Ketegasan sikap Anda meyakinkan prajurit dan pengamat integritas.',
          },
          {
            kode: 'C',
            teks: 'Lakukan manuver tekanan media dan faksi parlemen untuk memaksa pencabutan sanksi hambatan.',
            risiko_perkiraan: 'Tinggi',
            deltas: { dukungan_politik: -6, integritas: -11, loyalitas_pasukan: -5 },
            blocksPromotion: true,
            outcomeText: 'Tekanan terbuka terhadap Dewan Pertimbangan dianggap melanggar etika perwira tinggi.',
          },
          {
            kode: 'D',
            teks: 'Ajukan rencana operasi gabungan pemulihan keamanan perbatasan dengan target terukur dalam 6 bulan.',
            risiko_perkiraan: 'Sedang',
            deltas: { kemampuan_taktis: 7, loyalitas_pasukan: 5, dukungan_politik: 3, integritas: 3 },
            relasiDeltas: { atasan: 7, sejawat: 4, bawahan: 5 },
            outcomeText: 'Tawaran pembuktian operasional langsung menyentuh kebutuhan nyata Mabes TNI.',
          },
        ],
      };
    },
  },
  {
    id: 'stag_pati_4',
    tier: 'PATI',
    preferredKasus: 1,
    preferredTrack: 1,
    build: ({ prefix, actualRank }) => ({
      jabatan: `Pati Koordinator Pemulihan Sosial Wilayah Konflik (Tertahan di ${actualRank})`,
      lokasi_kerja: 'Palu / Jayapura — Desk Teritorial Lintas Kementerian',
      pendidikan: 'Resolusi Konflik Strategis Lemhannas',
      scene: {
        preset: 'DAERAH_KONFLIK',
        judul: 'Desk Teritorial Non-Job: Rekonsiliasi Adat vs Hak Guna Konsesi',
        lokasi: 'Balai Adat Wilayah Timur Indonesia',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_peta',
            label: 'Tinjau Peta Wilayah Adat & Konsesi',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'barikade_tempur',
            efek_teks: 'Tokoh adat menolak dialog kecuali hak hutan ulayat dikembalikan.',
          },
        ],
      },
      laporan_situasi: `${prefix}Dalam masa penahanan pangkat ${actualRank}, Anda ditugaskan menjadi perwira penghubung penyelesaian sengketa sosial di wilayah rawan. Konglomerat kehutanan menekan melalui menteri mitra agar Anda memaksa tetua adat menandatangani surat penyerahan lahan.`,
      choices: [
        {
          kode: 'A',
          teks: 'Fasilitasi pemetaan partisipatif hutan ulayat dan batalkan pemaksaan surat penyerahan lahan dari korporasi.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, loyalitas_pasukan: 6, kemampuan_taktis: 4, dukungan_politik: -4 },
          relasiDeltas: { atasan: 4, sejawat: 3, bawahan: 7 },
          outcomeText: 'Tokoh adat membuka kembali dialog damai dan menaikkan nilai kepatutan Anda di hadapan Presiden.',
        },
        {
          kode: 'B',
          teks: 'Tekan tetua adat dengan ultimatum isolasi pos logistik demi mengamankan komisi Rp 2,1 miliar dari taipan.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 7, integritas: -14, loyalitas_pasukan: -7 },
          saldoDelta: 2_100_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText: 'Protes masyarakat adat memicu sorotan internasional dan memperpanjang pembekuan pangkat Anda.',
        },
        {
          kode: 'C',
          teks: 'Bentuk komite tata ruang berimbang melibatkan gubernur, tetua adat, dan komnas perlindungan warga.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 4, kemampuan_taktis: 5, integritas: 2 },
          outcomeText: 'Mekanisme tripartit berjalan tertib tanpa benturan bersenjata.',
        },
        {
          kode: 'D',
          teks: 'Bekukan perluasan izin operasi korporasi selama 90 hari sampai verifikasi hukum selesai.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 5, kemampuan_taktis: 5, loyalitas_pasukan: 3, dukungan_politik: -3 },
          outcomeText: 'Moratorium sementara meredam amarah warga meski melobi kementerian menegang.',
        },
      ],
    }),
  },
  {
    id: 'stag_pati_5',
    tier: 'PATI',
    preferredKasus: 2,
    preferredTrack: 0,
    build: ({ prefix, actualRank }) => ({
      jabatan: `Pati Koordinator Pengamanan KTT & Latihan Armada (Tertahan di ${actualRank})`,
      lokasi_kerja: 'Bali / Nusa Tenggara — Pusat Komando Pengamanan VVIP',
      pendidikan: 'Operasi Gabungan Keamanan Maritim & VVIP',
      scene: {
        preset: 'DAERAH_KONFLIK',
        judul: 'Pengamanan KTT Darurat: Celah Siber antara Radar AD dan AL',
        lokasi: 'Pusat Operasi Pengamanan VVIP Nusa Dua',
        mood: 'darurat_merah',
        hotspots: [
          {
            id: 'hs_radar',
            label: 'Cek Tautan Radar Lintas Matra',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'titik_taktis',
            efek_teks: 'Perbedaan protokol enkripsi membuat radar pertahanan udara dan kapal kawal sempat putus.',
          },
        ],
      },
      laporan_situasi: `${prefix}Meski pangkat ${actualRank} Anda masih tertahan, pengalaman Anda membuat Mabes menunjuk Anda mengawal sistem pengamanan KTT internasional. Menjelang pembukaan KTT, sistem enkripsi lintas matra terganggu dan pihak perwira staf mengusulkan menyewa perangkat komersial asing secara darurat tanpa uji keamanan.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tolak perangkat komersial asing yang rawan sadap; kerahkan tim sandi internal membangun jalur cadangan serat optik-satelit lokal dalam 12 jam.',
          risiko_perkiraan: 'Tinggi',
          deltas: { kemampuan_taktis: 8, integritas: 6, loyalitas_pasukan: 5, dukungan_politik: -2 },
          relasiDeltas: { atasan: 7, sejawat: 4, bawahan: 6 },
          outcomeText: 'KTT berlangsung aman tanpa celah kebocoran intelijen dan mengembalikan respek KSAL maupun KSAU terhadap Anda.',
        },
        {
          kode: 'B',
          teks: 'Sewa perangkat komersial asing jalur cepat dengan komisi pengadaan darurat Rp 1,6 miliar tanpa persetujuan sandi negara.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 4, integritas: -14, kemampuan_taktis: -7 },
          saldoDelta: 1_600_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText: 'Kebocoran trafik komunikasi KTT terdeteksi Badan Siber Nasional dan mengunci penahanan promosi Anda.',
        },
        {
          kode: 'C',
          teks: 'Sinkronkan komando suara manual via perwira penghubung darat-laut-udara di pos kendali utama sepanjang KTT.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 5, dukungan_politik: 4, loyalitas_pasukan: 3 },
          outcomeText: 'Penghubungan perwira lintas matra menjaga koordinasi stabil walau membebani ritme kerja staf.',
        },
        {
          kode: 'D',
          teks: 'Batasi radius zona larangan terbang dan pelayaran 30 mil lebih luas agar waktu reaksi manual lebih longgar.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 4, integritas: 3, dukungan_politik: -3, loyalitas_pasukan: 2 },
          outcomeText: 'Pengamanan fisik terjamin rapat walau sektor pariwisata serta penerbangan sipil mengeluhkan perluasan zona.',
        },
      ],
    }),
  },
  {
    id: 'stag_pati_6',
    tier: 'PATI',
    preferredKasus: 3,
    preferredTrack: 4,
    build: ({ prefix, actualRank }) => ({
      jabatan: `Pati Panitia Reformasi Pendidikan & Perumahan Prajurit (Tertahan di ${actualRank})`,
      lokasi_kerja: 'Mabesad — Desk Kesejahteraan & Perumahan Dinas',
      pendidikan: 'Tata Kelola Aset Perumahan & Kesejahteraan TNI',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Proyek Rumah Dinas Prajurit Mangkrak & Tekanan Pengembang Elit',
        lokasi: 'Kompleks Mabesad & Proyek Asrama Pinggiran Jakarta',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Audit Progres Pembangunan Rumah Dinas',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: '400 unit rumah dinas bintara berhenti di pondasi sementara pengembang meminta adendum kenaikan biaya.',
          },
        ],
      },
      laporan_situasi: `${prefix}Dalam posisi staf pemulihan di pangkat ${actualRank}, Anda ditugaskan membereskan 400 unit rumah dinas prajurit yang mangkrak dua tahun. Kontraktor besar berkerabat pejabat meminta Anda menyetujui adendum kenaikan biaya 40% sambil menawarkan jatah dua unit ruko komersial.`,
      choices: [
        {
          kode: 'A',
          teks: 'Putus kontrak pengembang wanprestasi, cairkan jaminan bank garansi, dan tuntaskan pembangunan lewat Zeni AD.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 8, loyalitas_pasukan: 8, kemampuan_taktis: 5, dukungan_politik: -5 },
          relasiDeltas: { atasan: 5, sejawat: 3, bawahan: 9 },
          outcomeText: '400 keluarga bintara akhirnya menempati rumah layak huni dan prajurit mendukung penuh pemulihan jabatan Anda.',
        },
        {
          kode: 'B',
          teks: 'Setujui adendum 40% tanpa sanksi denda keterlambatan demi imbalan komersial senilai Rp 1,9 miliar.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 6, integritas: -14, loyalitas_pasukan: -8 },
          saldoDelta: 1_900_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText: 'Dinding rumah retak sebelum serah terima memicu audit forensik BPK yang menahan pangkat Anda.',
        },
        {
          kode: 'C',
          teks: 'Paksa pengembang menuntaskan sisa fisik dengan pengawasan BPKP tanpa tambahan pagu anggaran sama sekali.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 5, dukungan_politik: 3, integritas: 4 },
          outcomeText: 'Rumah selesai sesuai pagu awal meski waktu penyelesaian molor tiga bulan.',
        },
        {
          kode: 'D',
          teks: 'Alihkan sebagian dana sisa ke tunjangan kontrak rumah sementara bagi prajurit yang belum kebagian unit.',
          risiko_perkiraan: 'Rendah',
          deltas: { loyalitas_pasukan: 5, integritas: 4, dukungan_politik: 1, kemampuan_taktis: 1 },
          outcomeText: 'Beban sewa keluarga prajurit ringan sementara proses hukum pengembang berjalan.',
        },
      ],
    }),
  },
  {
    id: 'stag_pati_7',
    tier: 'PATI',
    preferredKasus: 1,
    preferredTrack: 3,
    build: ({ prefix, actualRank }) => ({
      jabatan: `Pati Desk Diplomasi Industri Pertahanan (Tertahan di ${actualRank})`,
      lokasi_kerja: 'Kantor Kerja Sama Pertahanan Kemhan, Jakarta',
      pendidikan: 'Diplomasi Alutsista & Keamanan Regional',
      scene: {
        preset: 'ISTANA_PRESIDEN',
        judul: 'Transfer Teknologi Radar: Lobi Agen Asing vs BUMN Pertahanan',
        lokasi: 'Kementerian Pertahanan RI',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_meja',
            label: 'Periksa Klausul Alih Teknologi',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'meja_kabinet',
            efek_teks: 'Agen asing melobi penghapusan wajib produksi lokal di BUMN dalam negeri.',
          },
        ],
      },
      laporan_situasi: `${prefix}Saat tertahan di ${actualRank}, Anda diminta mengevaluasi kontrak transfer teknologi radar pertahanan jarak jauh. Agen perusahaan asing bersekutu dengan oknum parlemen mendesak Anda menghapus kewajiban perakitan di BUMN dalam negeri dengan imbalan dana konsultasi Rp 2,5 miliar.`,
      choices: [
        {
          kode: 'A',
          teks: 'Pertahankan klausul wajib alih teknologi dan perakitan lokal di BUMN pertahanan meski kontrak melambat.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, kemampuan_taktis: 6, loyalitas_pasukan: 4, dukungan_politik: -4 },
          relasiDeltas: { atasan: 6, sejawat: 4, bawahan: 5 },
          outcomeText: 'Kemandirian industri pertahanan terlindungi, meningkatkan bobot strategis Anda di hadapan Presiden.',
        },
        {
          kode: 'B',
          teks: 'Hapus syarat alih teknologi lokal agar pengiriman lebih cepat dan terima komisi konsultasi Rp 2,5 miliar.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 7, integritas: -14, kemampuan_taktis: -4, loyalitas_pasukan: -6 },
          saldoDelta: 2_500_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText: 'Penghapusan klausul lokal diprotes keras direksi BUMN pertahanan dan membekukan promosi Anda.',
        },
        {
          kode: 'C',
          teks: 'Susun skema bertahap: 30% perakitan lokal gelombang pertama dan 70% penuh pada gelombang kedua.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 5, kemampuan_taktis: 4, integritas: 1 },
          outcomeText: 'Kompromi bertahap diterima kedua kubu tanpa memicu kebuntuan parlemen.',
        },
        {
          kode: 'D',
          teks: 'Buka tender pembanding kepada konsorsium mitra regional lain agar agen lama tidak mendikte syarat.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, integritas: 5, dukungan_politik: -2 },
          outcomeText: 'Persaingan terbuka memaksa vendor menurunkan harga kontrak hingga 18%.',
        },
      ],
    }),
  },
  {
    id: 'stag_pati_8',
    tier: 'PATI',
    preferredKasus: 2,
    preferredTrack: 1,
    build: ({ prefix, actualRank }) => ({
      jabatan: `Pati Pengendali Satgas Ketahanan Pangan & Energi Nasional (Tertahan di ${actualRank})`,
      lokasi_kerja: 'Lumbung Pangan Strategis Kalimantan Tengah',
      pendidikan: 'Ketahanan Wilayah & Logistik Strategis',
      scene: {
        preset: 'LAPANGAN_HUTAN',
        judul: 'Proyek Lumbung Pangan Strategis: Dugaan Pupuk Oplosan Kartel',
        lokasi: 'Kawasan Lumbung Pangan Nasional, Kalimantan',
        mood: 'cerah_resmi',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Periksa Uji Laboratorium Pupuk & Bibit',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'peta_radar',
            efek_teks: 'Ribuan hektare gagal tumbuh karena pasokan pupuk subsidi diduga dioplos kartel.',
          },
        ],
      },
      laporan_situasi: `${prefix}Ditugaskan memantau program ketahanan pangan strategis di pangkat ${actualRank}, Anda menemukan ribuan hektare lahan gagal tumbuh akibat pupuk bersubsidi yang dioplos kartel daerah. Oknum koalisi menawari Rp 1,4 miliar agar Anda menuding "cuaca ekstrem" sebagai penyebab tunggal kegagalan panen.`,
      choices: [
        {
          kode: 'A',
          teks: 'Buka hasil uji lab pupuk oplosan bersama Kementan dan seret pengoplos ke proses pidana terbuka.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 8, loyalitas_pasukan: 6, kemampuan_taktis: 4, dukungan_politik: -5 },
          relasiDeltas: { atasan: 5, sejawat: 3, bawahan: 7 },
          outcomeText: 'Petani dan prajurit teritorial terselamatkan dari penipuan berulang, walau kartel melobi Senayan memusuhi Anda.',
        },
        {
          kode: 'B',
          teks: 'Rilis laporan cuaca ekstrem sebagai penyebab kegagalan panen dan terima kompensasi Rp 1,4 miliar.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 6, integritas: -14, loyalitas_pasukan: -7 },
          saldoDelta: 1_400_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText: 'Petani membongkar sampel pupuk palsu ke media hingga menyudutkan integritas Anda di depan Presiden.',
        },
        {
          kode: 'C',
          teks: 'Wajibkan distributor menarik dan mengganti seluruh pasokan pupuk bermasalah dalam 10 hari di bawah kawalan Kodim.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 5, dukungan_politik: 3, integritas: 3, loyalitas_pasukan: 3 },
          outcomeText: 'Musim tanam kedua terselamatkan oleh penggantian penuh tanpa kegaduhan politik.',
        },
        {
          kode: 'D',
          teks: 'Alihkan pengelolaan cadangan pupuk ke koperasi tani dan Zeni teritorial agar rantai distribusi terpotong dari makelar.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 5, integritas: 5, kemampuan_taktis: 4, dukungan_politik: -2 },
          outcomeText: 'Distribusi bersih kembali ke tangan petani binaan.',
        },
      ],
    }),
  },
  {
    id: 'stag_pati_9',
    tier: 'PATI',
    preferredKasus: 3,
    preferredTrack: 2,
    build: ({ prefix, actualRank }) => ({
      jabatan: `Pati Koordinator Audit Siber & Pengadaan Drone Intai (Tertahan di ${actualRank})`,
      lokasi_kerja: 'Pusat Siber TNI & Markas Pertahanan Udara',
      pendidikan: 'Pengawasan Teknologi Pertahanan Modern',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Celah Backdoor Drone Intai & Tekanan Kontraktor Pertahanan',
        lokasi: 'Pusat Siber Pertahanan, Cilangkap',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_radar',
            label: 'Periksa Kode Sumber Firmware Drone',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'peta_situasi',
            efek_teks: 'Ditemukan transmisi telemetri tersembunyi ke server luar negeri pada 24 drone baru.',
          },
        ],
      },
      laporan_situasi: `${prefix}Saat tertahan di ${actualRank}, tim Anda mengaudit 24 unit drone intai jarak jauh dan menemukan firmware ilegal yang mengirim koordinat terenkripsi ke luar negeri. Kontraktor pengimpor mendesak Anda diam dan mengganti chip secara tertutup dengan imbalan Rp 2,2 miliar.`,
      choices: [
        {
          kode: 'A',
          teks: 'Larang terbang seluruh 24 drone, laporkan temuan ke Panglima TNI & BIN, dan tuntut penalti penuh kontraktor.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 8, kemampuan_taktis: 7, loyalitas_pasukan: 4, dukungan_politik: -4 },
          relasiDeltas: { atasan: 7, sejawat: 4, bawahan: 6 },
          outcomeText: 'Keamanan rahasia negara terselamatkan; Panglima TNI langsung meninjau ulang status penahanan pangkat Anda.',
        },
        {
          kode: 'B',
          teks: 'Setujui penggantian chip diam-diam dengan imbalan Rp 2,2 miliar agar nama pejabat pengadaan lama tidak tercoreng.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 5, integritas: -15, kemampuan_taktis: -5, loyalitas_pasukan: -6 },
          saldoDelta: 2_200_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText: 'Kebocoran log penerbangan terungkap tim siber dan menutup peluang rehabilitasi karier Anda.',
        },
        {
          kode: 'C',
          teks: 'Kerahkan ahli siber TNI merombak ulang seluruh firmware lokal tanpa menggunakan perangkat lunak pabrikan asing.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 7, integritas: 4, dukungan_politik: 2, loyalitas_pasukan: 3 },
          outcomeText: 'Firmware mandiri berhasil memutus transmisi asing walau masa operasional skuadron tertunda sebulan.',
        },
        {
          kode: 'D',
          teks: 'Batasi penggunaan drone hanya pada misi pemetaan bencana sipil non-rahasia hingga sertifikasi ulang selesai.',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 4, kemampuan_taktis: 3, dukungan_politik: 1 },
          outcomeText: 'Risiko kebocoran operasi militer tercegah sembari menjaga kelancaran bantuan bencana.',
        },
      ],
    }),
  },
  {
    id: 'stag_pati_10',
    tier: 'PATI',
    preferredKasus: 1,
    preferredTrack: 4,
    build: ({ prefix, actualRank }) => ({
      jabatan: `Pati Dewan Pengawas Pensiun & Veteran (Tertahan di ${actualRank})`,
      lokasi_kerja: 'Kantor Pengelola Dana Tabungan Prajurit, Jakarta',
      pendidikan: 'Tata Kelola Dana Kesejahteraan Prajurit',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Penempatan Dana Pensiun Prajurit ke Saham Berisiko Tinggi',
        lokasi: 'Ruang Rapat Pengelola Dana Kesejahteraan TNI',
        mood: 'darurat_merah',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Periksa Portofolio Investasi Dana Prajurit',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Dana tabungan pensiun prajurit hendak diarahkan ke emiten properti bermasalah.',
          },
        ],
      },
      laporan_situasi: `${prefix}Di posisi staf pengawasan kesejahteraan pada pangkat ${actualRank}, Anda mendapati rencana penempatan Rp 900 miliar dana tabungan hari tua prajurit ke obligasi properti milik konglomerat yang nyaris gagal bayar. Pelobi menjanjikan dukungan kuat untuk mengangkat sanksi hambatan Anda jika kesepakatan diteken.`,
      choices: [
        {
          kode: 'A',
          teks: 'Veto penempatan dana berisiko tinggi dan kunci seluruh dana tabungan prajurit pada surat berharga negara yang aman.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 8, loyalitas_pasukan: 8, kemampuan_taktis: 4, dukungan_politik: -5 },
          relasiDeltas: { atasan: 4, sejawat: 4, bawahan: 9 },
          outcomeText: 'Tabungan hari tua ratusan ribu prajurit terlindungi; dukungan bawah melonjak tajam membela integritas Anda.',
        },
        {
          kode: 'B',
          teks: 'Loloskan investasi obligasi properti demi janji pengangkatan sanksi pangkat dan komisi Rp 3 miliar.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 7, integritas: -15, loyalitas_pasukan: -9 },
          saldoDelta: 3_000_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText: 'Emiten gagal bayar tiga bulan kemudian; skandal dana prajurit menghancurkan reputasi Anda secara permanen.',
        },
        {
          kode: 'C',
          teks: 'Wajibkan penjaminan penuh bank BUMN dan audit independen OJK sebelum satu rupiah pun ditempatkan.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, integritas: 5, dukungan_politik: 1 },
          outcomeText: 'Emiten bermasalah mundur sendiri ketika syarat penjaminan bank pemerintah diterapkan.',
        },
        {
          kode: 'D',
          teks: 'Serahkan keputusan alokasi dana kepada komite investasi independen berisi wakil purnawirawan lintas matra.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 4, integritas: 3, loyalitas_pasukan: 3 },
          outcomeText: 'Keputusan kolektif menolak investasi spekulatif tanpa membuat Anda bertarung sendirian.',
        },
      ],
    }),
  },
  {
    id: 'stag_pati_11',
    tier: 'PATI',
    preferredKasus: 2,
    preferredTrack: 3,
    build: ({ prefix, actualRank }) => ({
      jabatan: `Pati Utusan Koordinasi Blok Matra (Tertahan di ${actualRank})`,
      lokasi_kerja: 'Mabes TNI Cilangkap — Ruang Kerja Antar-Matra',
      pendidikan: 'Sinergi Tri-Matra & Penataan Komando',
      scene: {
        preset: 'ISTANA_PRESIDEN',
        judul: 'Gesekan KSAL & KSAU: Tawaran Menukar Posisi Pengamanan Laut',
        lokasi: 'Mabes TNI Cilangkap, Jakarta Timur',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_draf',
            label: 'Cek Peta Pembagian Zona Udara-Laut',
            aksi_visual: 'toggle_class',
            target_svg_id: 'draf_kebijakan',
            efek_teks: 'Rival AD menawar suara dukungan dengan memotong porsi pengintaian maritim.',
          },
        ],
      },
      laporan_situasi: `${prefix}Meski pangkat ${actualRank} Anda masih dalam pemulihan, Anda terlibat dalam rapat penyusunan komando gabungan baru di Cilangkap. Kubu pendukung KSAL dan KSAU menawarkan mencabut keberatan atas pencalonan ulang Anda jika Anda memihak mereka untuk memangkas anggaran batalyon darat perbatasan.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tolak barter jabatan dan pertahankan peta gelar pertahanan berbasis ancaman nyata ketiga matra secara berimbang.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, kemampuan_taktis: 6, loyalitas_pasukan: 6, dukungan_politik: -3 },
          relasiDeltas: { atasan: 6, sejawat: 4, bawahan: 7 },
          outcomeText: 'Konsistensi doktrin Anda melunakkan keraguan Dewan Pertimbangan terhadap kelayakan komando Anda.',
        },
        {
          kode: 'B',
          teks: 'Setujui pemotongan anggaran batalyon darat perbatasan demi dukungan politik cepat KSAL dan KSAU.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 7, integritas: -11, loyalitas_pasukan: -8 },
          isNepotisme: true,
          blocksPromotion: true,
          outcomeText: 'Para Pangdam AD menilai Anda mengkhianati matra sendiri demi selamat secara pribadi.',
        },
        {
          kode: 'C',
          teks: 'Ajukan paket efisiensi pengadaan duplikatif di ketiga matra sehingga anggaran darat maupun laut-udara sama-sama hemat.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, dukungan_politik: 5, integritas: 3 },
          outcomeText: 'Efisiensi bersama meredakan ego sektoral dan membuka jalan rekonsiliasi pimpinan.',
        },
        {
          kode: 'D',
          teks: 'Fokus membangun kesepakatan teknis latihan gabungan tri-matra tanpa ikut campur pembagian anggaran pos politik.',
          risiko_perkiraan: 'Rendah',
          deltas: { kemampuan_taktis: 5, loyalitas_pasukan: 3, integritas: 3 },
          outcomeText: 'Kinerja teknis gabungan Anda menonjol tanpa memancing permusuhan di rapat pimpinan.',
        },
      ],
    }),
  },
  {
    id: 'stag_pati_12',
    tier: 'PATI',
    preferredKasus: 3,
    preferredTrack: 1,
    build: ({ prefix, actualRank }) => ({
      jabatan: `Pati Pengarah Operasi Kemanusiaan Kepulauan Timur (Tertahan di ${actualRank})`,
      lokasi_kerja: 'Maluku & Papua Selatan — Pos Komando Terpadu',
      pendidikan: 'Kepemimpinan Krisis Nasional',
      scene: {
        preset: 'BENCANA_ALAM',
        judul: 'Gempa & Putus Kabel Laut Kepulauan: Jembatan Udara vs Rente Kargo',
        lokasi: 'Bandara Darurat & Pelabuhan Maluku Selatan',
        mood: 'darurat_merah',
        hotspots: [
          {
            id: 'hs_taktis',
            label: 'Atur Prioritas Terbang Pesawat Angkut',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'tim_evakuasi',
            efek_teks: 'Pengusaha lokal meminta slot pesawat angkut militer untuk kargo komersialnya.',
          },
        ],
      },
      laporan_situasi: `${prefix}Dalam penugasan terakhir pemulihan ${actualRank}, Anda memimpin operasi bantuan gempa kepulauan saat jaringan kabel laut putus. Seorang pengusaha besar menawarkan bayaran Rp 1,5 miliar jika 30% ruang pesawat angkut darurat dipakai mengangkut barang dagangannya bersama logistik medis.`,
      choices: [
        {
          kode: 'A',
          teks: 'Kunci 100% ruang pesawat angkut hanya untuk obat-obatan, tenda, genset RS, dan tim medis evakuasi.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 8, loyalitas_pasukan: 7, kemampuan_taktis: 6, dukungan_politik: -3 },
          relasiDeltas: { atasan: 7, sejawat: 4, bawahan: 8 },
          outcomeText: 'Seluruh pulau terisolir tertolong tepat waktu; Presiden secara langsung memuji ketegasan kemanusiaan Anda.',
        },
        {
          kode: 'B',
          teks: 'Sisipkan kargo komersial pengusaha dengan dalih "pemulihan ekonomi daerah" dan terima Rp 1,5 miliar.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 5, integritas: -14, loyalitas_pasukan: -8 },
          saldoDelta: 1_500_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText: 'Pasokan obat tertinggal di pangkalan demi kargo dagang memicu kecaman nasional.',
        },
        {
          kode: 'C',
          teks: 'Arahkan pengusaha menyewa kapal cepat swasta yang dikawal patroli keamanan laut agar pesawat tetap steril untuk medis.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, dukungan_politik: 4, integritas: 3 },
          outcomeText: 'Logistik medis dan distribusi barang pokok berjalan terpisah secara tertib.',
        },
        {
          kode: 'D',
          teks: 'Libatkan relawan lokal dan Pemda mencatat manifes setiap penerbangan secara terbuka setiap pagi.',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 5, loyalitas_pasukan: 5, kemampuan_taktis: 3 },
          outcomeText: 'Transparansi manifes menutup celah permainan kargo sejak hari pertama.',
        },
      ],
    }),
  },
];

function getTierForRank(rankIndex: number): 'TARUNA' | 'PAMA' | 'PAMEN' | 'PATI' {
  if (rankIndex < 3) return 'TARUNA';
  if (rankIndex <= 5) return 'PAMA';
  if (rankIndex <= 8) return 'PAMEN';
  return 'PATI';
}

export function buildStagnationStageOverlay(params: StagnationParams): StagnationOverlay {
  const {
    tahun_dinas,
    kasus_tahun,
    usia,
    rankIndex,
    actualRank,
    kecabangan,
    korupsiCount,
    saldoTabungan,
    lastOutcomeParagraph,
    matrixTrack = 0,
    usedStagnationIds = [],
    matra = 'TNI AD',
  } = params;

  const prefix = lastOutcomeParagraph ? `${lastOutcomeParagraph}\n\n` : '';
  const auditNote =
    korupsiCount > 0
      ? ` Dewan Pengawasan masih menandai ${korupsiCount} catatan penyimpangan masa lalu dalam berkas Anda.`
      : ' Berkas Anda sedang dalam masa pembekuan sementara akibat evaluasi sebelumnya.';

  const tier = getTierForRank(rankIndex);
  const usedSet = new Set(usedStagnationIds);

  // Filter tier pool first for unused scenarios
  const tierPool = STAGNATION_POOL.filter((item) => item.tier === tier);
  const unusedInTier = tierPool.filter((item) => !usedSet.has(item.id));
  const candidates = unusedInTier.length > 0 ? unusedInTier : STAGNATION_POOL.filter((item) => !usedSet.has(item.id));
  const finalPool = candidates.length > 0 ? candidates : tierPool;

  // Pick best match by kasus_tahun and matrixTrack
  let selected = finalPool[0];
  let bestScore = -Infinity;
  for (const cand of finalPool) {
    let score = 0;
    if (cand.tier === tier) score += 20;
    if (cand.preferredKasus === kasus_tahun) score += 8;
    if (cand.preferredTrack === matrixTrack) score += 10;
    if (!usedSet.has(cand.id)) score += 100;
    if (score > bestScore) {
      bestScore = score;
      selected = cand;
    }
  }

  const built = selected.build({
    prefix,
    auditNote,
    tahun_dinas,
    usia,
    actualRank,
    rankIndex,
    kecabangan,
    saldoTabungan,
  });

  const shift =
    (selected.id.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0) + matrixTrack) % 4;
  const codes: readonly ['A', 'B', 'C', 'D'] = ['A', 'B', 'C', 'D'];
  const rotatedChoices =
    built.choices.length === 4
      ? codes.map((kode, idx) => ({
          ...built.choices[(idx + shift) % 4],
          kode,
        }))
      : built.choices;

  if (matra === 'TNI AD') {
    return {
      stagnationId: selected.id,
      ...built,
      choices: rotatedChoices,
    };
  }

  return {
    stagnationId: selected.id,
    jabatan: localizeTextForMatra(built.jabatan, matra),
    lokasi_kerja: localizeTextForMatra(built.lokasi_kerja, matra),
    pendidikan: localizeTextForMatra(built.pendidikan, matra),
    scene: {
      ...built.scene,
      judul: localizeTextForMatra(built.scene.judul, matra),
      lokasi: localizeTextForMatra(built.scene.lokasi, matra),
      hotspots: built.scene.hotspots.map((hs) => ({
        ...hs,
        label: localizeTextForMatra(hs.label, matra),
        efek_teks: localizeTextForMatra(hs.efek_teks, matra),
      })),
    },
    laporan_situasi: localizeTextForMatra(built.laporan_situasi, matra),
    choices: rotatedChoices.map((c) => ({
      ...c,
      teks: localizeTextForMatra(c.teks, matra),
      jalurLabel: c.jalurLabel ? localizeTextForMatra(c.jalurLabel, matra) : c.jalurLabel,
      outcomeText: localizeTextForMatra(c.outcomeText, matra),
    })),
  };
}
