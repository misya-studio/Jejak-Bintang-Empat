import type {
  MatraTNI,
  PoliticalSupporterFigure,
  RelasiKomando,
  StatistikPemain,
} from '../types/game';
import { localizeTextForMatra } from './matraLocalizer';
import { getMatraRivals, normalizeMatra } from './matraProfile';

interface RosterSeed {
  id: string;
  nama: string;
  jabatan: string;
  instansi: string;
  bobotPengaruh: 'Sangat Kuat' | 'Kuat' | 'Menengah';
  offset: number;
  boostFlags?: string[];
  penaltyFlags?: string[];
  preferIntegrity?: boolean;
  preferPatronage?: boolean;
  catatanDukung: string;
  catatanNetral: string;
  catatanTolak: string;
}

export interface RosterBuildContext {
  slotId:
    | 'elit_parlemen'
    | 'atasan'
    | 'pengusaha'
    | 'sejawat'
    | 'masyarakat'
    | 'bawahan';
  baseScore: number;
  stats: StatistikPemain;
  relasi: RelasiKomando;
  flags: string[];
  korupsiCount: number;
  nepotismeCount: number;
  rankIndex: number;
  matra?: MatraTNI;
}

function clamp(v: number): number {
  return Math.max(5, Math.min(99, Math.round(v)));
}

function resolveSikap(
  score: number,
): PoliticalSupporterFigure['sikap'] {
  if (score >= 76) return 'Mendukung Kuat';
  if (score >= 58) return 'Mendukung';
  if (score >= 42) return 'Netral';
  if (score >= 28) return 'Waspada';
  return 'Menolak';
}

const ELIT_POLITIK_SEEDS: RosterSeed[] = [
  {
    id: 'pol_1',
    nama: 'Dr. H. Prabowo Sastranegara, M.Han.',
    jabatan: 'Menteri Pertahanan RI',
    instansi: 'Kabinet / Kemhan RI',
    bobotPengaruh: 'Sangat Kuat',
    offset: 4,
    boostFlags: ['alutsista_mandiri', 'branch_ajudan_presiden', 'branch_prestasi_pamen'],
    catatanDukung: 'Menilai Anda siap memikul modernisasi pertahanan nasional.',
    catatanNetral: 'Memantau konsistensi kinerja anggaran dan kesiapan tempur.',
    catatanTolak: 'Keberatan atas catatan penyimpangan pengadaan strategis.',
  },
  {
    id: 'pol_2',
    nama: 'Prof. Dr. Hendrawan Kusumo, S.H.',
    jabatan: 'Menteri Sekretaris Negara RI',
    instansi: 'Kementerian Sekretariat Negara',
    bobotPengaruh: 'Sangat Kuat',
    offset: 3,
    boostFlags: ['branch_ajudan_presiden', 'ajudan_presiden_amanah', 'fast_track_brigjen'],
    catatanDukung: 'Mengawal langsung administrasi Keppres kenaikan jabatan Anda di Istana.',
    catatanNetral: 'Menilai kelengkapan berkas dan keharmonisan kabinet.',
    catatanTolak: 'Khawatir gejolak publik membebani citra Istana.',
  },
  {
    id: 'pol_3',
    nama: 'Jenderal Pol. (Purn.) Drs. Sudrajat Wirya',
    jabatan: 'Menteri Koordinator Bidang Politik & Keamanan',
    instansi: 'Kemenko Polkam RI',
    bobotPengaruh: 'Sangat Kuat',
    offset: 2,
    boostFlags: ['benteng_netralitas', 'branch_ajudan_presiden'],
    catatanDukung: 'Menyokong jalur stabilitas nasional dan netralitas TNI di bawah Anda.',
    catatanNetral: 'Menunggu pembuktian koordinasi lintas kementerian.',
    catatanTolak: 'Mengkritik friksi politik dan potensi pelanggaran netralitas.',
  },
  {
    id: 'pol_4',
    nama: 'Ir. Sri Kartika Ningrum, M.Sc.',
    jabatan: 'Menteri Keuangan RI',
    instansi: 'Kementerian Keuangan RI',
    bobotPengaruh: 'Sangat Kuat',
    offset: -2,
    preferIntegrity: true,
    boostFlags: ['alutsista_mandiri', 'jaga_dana_latihan'],
    penaltyFlags: ['korupsi_satelit_mabes', 'korupsi_pangkalan_medan', 'alutsista_rentan'],
    catatanDukung: 'Memuji efisiensi anggaran dan kepatuhan audit LHKPN Anda.',
    catatanNetral: 'Mengevaluasi ketat kesesuaian serapan anggaran matra darat.',
    catatanTolak: 'Menahan persetujuan belanja karena catatan mark-up kontrak.',
  },
  {
    id: 'pol_5',
    nama: 'Drs. Ahmad Fadhil Zulfikar',
    jabatan: 'Menteri Dalam Negeri RI',
    instansi: 'Kementerian Dalam Negeri RI',
    bobotPengaruh: 'Kuat',
    offset: 1,
    boostFlags: ['branch_ajudan_gubernur', 'branch_ajudan_bupati', 'binter_teladan'],
    catatanDukung: 'Mengapresiasi sinergi pembinaan teritorial Anda bersama pemerintah daerah.',
    catatanNetral: 'Menjaga jarak administratif antara TNI dan kepala daerah.',
    catatanTolak: 'Mencatat keluhan atas gesekan proyek dan pilkada daerah.',
  },
  {
    id: 'pol_6',
    nama: 'H. Bambang Hartoyo, S.I.P., M.Si.',
    jabatan: 'Ketua Komisi I DPR RI (Bidang Pertahanan)',
    instansi: 'DPR RI — Senayan',
    bobotPengaruh: 'Sangat Kuat',
    offset: 5,
    preferPatronage: true,
    boostFlags: ['branch_patronase', 'koalisi_jegal_matra', 'korupsi_satelit_mabes'],
    catatanDukung: 'Siap mengunci suara uji kelayakan Komisi I DPR untuk posisi puncak.',
    catatanNetral: 'Menunggu kepastian komunikasi politik dan program kerja Anda.',
    catatanTolak: 'Lebih condong mengedepankan kandidat dari matra lain (KSAL/KSAU).',
  },
  {
    id: 'pol_7',
    nama: 'Dr. Meutia Sari Putri, M.A.',
    jabatan: 'Wakil Ketua Komisi I DPR RI (F-Nasional)',
    instansi: 'DPR RI — Senayan',
    bobotPengaruh: 'Sangat Kuat',
    offset: 2,
    preferIntegrity: true,
    boostFlags: ['meritokrasi_murni', 'benteng_netralitas'],
    catatanDukung: 'Vokal membela rekam jejak bersih dan profesionalisme Anda di sidang DPR.',
    catatanNetral: 'Menimbang keseimbangan kandidat tiga matra secara objektif.',
    catatanTolak: 'Menolak keras calon yang tersangkut isu korupsi & oligarki.',
  },
  {
    id: 'pol_8',
    nama: 'Raden Mas Aryo Baskoro, S.E.',
    jabatan: 'Wakil Ketua Komisi I DPR RI (F-Koalisi Utama)',
    instansi: 'DPR RI — Senayan',
    bobotPengaruh: 'Kuat',
    offset: 4,
    preferPatronage: true,
    boostFlags: ['branch_patronase', 'gerbong_fiktif_seskoad'],
    catatanDukung: 'Aktif menggalang dukungan anggota komisi untuk mengamankan kursi Anda.',
    catatanNetral: 'Bersikap diplomatis menunggu sinyal ketua fraksi.',
    catatanTolak: 'Menganggap Anda terlalu kaku diajak bernegosiasi proyek.',
  },
  {
    id: 'pol_9',
    nama: 'H. Taufik Hidayatullah, S.H.',
    jabatan: 'Ketua Badan Anggaran (Banggar) DPR RI',
    instansi: 'DPR RI — Senayan',
    bobotPengaruh: 'Sangat Kuat',
    offset: 3,
    preferPatronage: true,
    boostFlags: ['korupsi_satelit_mabes', 'branch_patronase'],
    catatanDukung: 'Menjamin kelancaran ketok palu anggaran alutsista matra darat.',
    catatanNetral: 'Menguji usulan anggaran berdasar kalkulasi fraksi.',
    catatanTolak: 'Memblokir pagu tambahan karena Anda menolak akomodasi dapil.',
  },
  {
    id: 'pol_10',
    nama: 'Kombes Pol. (Purn.) H. Ridwan Kamiluddin',
    jabatan: 'Anggota Komisi I DPR RI (F-Persatuan)',
    instansi: 'DPR RI — Senayan',
    bobotPengaruh: 'Kuat',
    offset: 0,
    boostFlags: ['alutsista_uji', 'alutsista_mandiri'],
    catatanDukung: 'Mendukung agenda kemandirian industri pertahanan yang Anda usung.',
    catatanNetral: 'Menilai secara netral dalam rapat dengar pendapat.',
    catatanTolak: 'Kritis terhadap ketimpangan alokasi anggaran antar-matra.',
  },
  {
    id: 'pol_11',
    nama: 'Ir. H. Surya Dharmawan, M.T.',
    jabatan: 'Anggota Komisi I DPR RI (Kaukus Maritim-Dirgantara)',
    instansi: 'DPR RI — Senayan',
    bobotPengaruh: 'Kuat',
    offset: -6,
    catatanDukung: 'Mulai terbuka setelah Anda menawarkan doktrin gabungan tiga matra.',
    catatanNetral: 'Cenderung mengutamakan calon Panglima dari TNI AL atau AU.',
    catatanTolak: 'Gencar melobi DPR menolak giliran kandidat matra darat.',
  },
  {
    id: 'pol_12',
    nama: 'Dr. H. Ganjar Wicaksono, S.H., M.M.',
    jabatan: 'Gubernur Jawa Tengah',
    instansi: 'Pemerintah Provinsi Jawa Tengah',
    bobotPengaruh: 'Sangat Kuat',
    offset: 3,
    boostFlags: ['branch_ajudan_gubernur', 'ajudan_gubernur_bersih', 'binter_teladan'],
    catatanDukung: 'Mendorong nama Anda ke lingkaran pusat berkat rekam jejak cemerlang di provinsi.',
    catatanNetral: 'Menjaga hubungan tata kelola wilayah secara normatif.',
    catatanTolak: 'Kecewa atas perselisihan izin dan distribusi proyek daerah.',
  },
  {
    id: 'pol_13',
    nama: 'Dra. Hj. Khofifah Maharani, M.Si.',
    jabatan: 'Gubernur Jawa Timur',
    instansi: 'Pemerintah Provinsi Jawa Timur',
    bobotPengaruh: 'Sangat Kuat',
    offset: 2,
    boostFlags: ['benteng_netralitas', 'branch_ajudan_gubernur'],
    catatanDukung: 'Menghormati netralitas TNI dan keberhasilan penanganan bencana serta stabilitas Surabaya.',
    catatanNetral: 'Mengikuti garis kebijakan koordinasi Forkopimda provinsi.',
    catatanTolak: 'Menjaga jarak karena isu pelanggaran netralitas atau setoran kawasan industri.',
  },
  {
    id: 'pol_14',
    nama: 'H. Bobby Nasutiono, S.E., M.M.',
    jabatan: 'Gubernur Sumatera Utara',
    instansi: 'Pemerintah Provinsi Sumatera Utara',
    bobotPengaruh: 'Kuat',
    offset: 1,
    boostFlags: ['branch_ajudan_gubernur', 'branch_ajudan_presiden'],
    catatanDukung: 'Menyokong penuh posisi strategis Anda selama dan pasca-penugasan Medan.',
    catatanNetral: 'Berkoordinasi rutin pada aspek keamanan Selat Malaka.',
    catatanTolak: 'Tertekan oleh polemik proyek pembangunan markas di wilayahnya.',
  },
  {
    id: 'pol_15',
    nama: 'H. Andi Sudirman Sulaeman, S.T.',
    jabatan: 'Gubernur Sulawesi Selatan',
    instansi: 'Pemerintah Provinsi Sulawesi Selatan',
    bobotPengaruh: 'Kuat',
    offset: 1,
    boostFlags: ['binter_teladan'],
    penaltyFlags: ['beking_nikel'],
    catatanDukung: 'Mengingat kesigapan Anda meredam konflik lahan Makassar dan bencana megathrust.',
    catatanNetral: 'Menjalin koordinasi normal dengan Makodam wilayah.',
    catatanTolak: 'Menghindari kedekatan akibat gejolak konflik tambang nikel.',
  },
  {
    id: 'pol_16',
    nama: 'H. Zainal Arifin Paliwang, S.H.',
    jabatan: 'Gubernur Kalimantan Utara',
    instansi: 'Pemerintah Provinsi Kalimantan Utara',
    bobotPengaruh: 'Menengah',
    offset: 0,
    boostFlags: ['tegas_penyelundup', 'tutup_tambang_ilegal'],
    catatanDukung: 'Mengapresiasi jasa pengamanan perbatasan Nunukan sejak Anda berpangkat Letda.',
    catatanNetral: 'Menilai kerja sama perbatasan berjalan wajar.',
    catatanTolak: 'Terimbas keresahan penyelundup dan oknum pos perbatasan lama.',
  },
  {
    id: 'pol_17',
    nama: 'H. Dedi Suryana Pratama, S.Sos.',
    jabatan: 'Bupati Kabupaten Strategis Jawa Tengah',
    instansi: 'Pemerintah Kabupaten / Pendopo',
    bobotPengaruh: 'Kuat',
    offset: 2,
    boostFlags: ['branch_ajudan_bupati', 'skandal_hibah_bupati'],
    catatanDukung: 'Jaringan kepala daerah binaan Anda semasa menjabat Ajudan Bupati terus menjaga nama Anda.',
    catatanNetral: 'Menghormati Anda sebagai perwira yang pernah bertugas di daerah.',
    catatanTolak: 'Tersinggung karena Anda menolak berkompromi pada perkara tambang galian & hibah.',
  },
  {
    id: 'pol_18',
    nama: 'H. Ahmad Cellica Nurrachadiana, M.H.',
    jabatan: 'Bupati Karawang & Ketua Asosiasi Pemerintah Kabupaten',
    instansi: 'APKASI / Kabupaten Karawang',
    bobotPengaruh: 'Kuat',
    offset: 1,
    boostFlags: ['branch_ajudan_bupati'],
    catatanDukung: 'Menghubungkan jaringan bupati seluruh Indonesia mendukung kiprah teritorial Anda.',
    catatanNetral: 'Berhubungan baik sejak awal penugasan Kostrad Karawang.',
    catatanTolak: 'Berbeda haluan akibat konflik pengamanan kawasan industri.',
  },
  {
    id: 'pol_19',
    nama: 'H. Edi Damansyah Putra, M.Si.',
    jabatan: 'Bupati Kutai Timur & Tokoh Kepala Daerah Kalimantan',
    instansi: 'Pemerintah Kabupaten Kalimantan',
    bobotPengaruh: 'Menengah',
    offset: 0,
    boostFlags: ['branch_ajudan_bupati', 'binter_teladan'],
    catatanDukung: 'Mendukung pendekatan dialog warga dan program ketahanan pangan wilayah.',
    catatanNetral: 'Mengikuti keputusan resmi pemerintah pusat.',
    catatanTolak: 'Merasa terganggu oleh penertiban izin tambang lokal.',
  },
  {
    id: 'pol_20',
    nama: 'Drs. Mochamad Arifin, M.M.',
    jabatan: 'Wali Kota Surabaya',
    instansi: 'Pemerintah Kota Surabaya',
    bobotPengaruh: 'Kuat',
    offset: 1,
    boostFlags: ['benteng_netralitas', 'branch_ajudan_bupati'],
    penaltyFlags: ['korupsi_industri_sby', 'langgar_netralitas'],
    catatanDukung: 'Menjadi saksi integritas Anda saat menjaga netralitas Pilkada Surabaya.',
    catatanNetral: 'Koordinasi keamanan kota berjalan normatif.',
    catatanTolak: 'Kecewa akibat sengketa kawasan pergudangan dan intervensi pilkada.',
  },
  {
    id: 'pol_21',
    nama: 'Dr. Bagus Priyambodo, S.I.P.',
    jabatan: 'Ketua Umum Partai Koalisi Pemerintah & Dewan Pertimbangan Sipil',
    instansi: 'Dewan Pimpinan Pusat Partai Politik',
    bobotPengaruh: 'Sangat Kuat',
    offset: 4,
    preferPatronage: true,
    boostFlags: ['branch_patronase', 'branch_ajudan_presiden', 'koalisi_jegal_matra'],
    catatanDukung: 'Membuka lobi tingkat tertinggi fraksi parlemen untuk memuluskan kursi KASAD & Panglima.',
    catatanNetral: 'Memperhitungkan kekuatan elektoral dan kesetiaan Anda kepada koalisi.',
    catatanTolak: 'Memilih mendukung kandidat dari matra lain yang lebih akomodatif.',
  },
  {
    id: 'pol_22',
    nama: 'Luhut Pandjaitan Wicaksana, M.B.A.',
    jabatan: 'Staf Khusus Presiden Bidang Pertahanan & Investasi Strategis',
    instansi: 'Kantor Staf Presiden (KSP), Istana',
    bobotPengaruh: 'Sangat Kuat',
    offset: 3,
    boostFlags: ['branch_ajudan_presiden', 'branch_ajudan_gubernur', 'fast_track_brigjen'],
    catatanDukung: 'Merekomendasikan langsung percepatan karier Anda di hadapan Kepala Negara.',
    catatanNetral: 'Menilai kelayakan eksekusi proyek strategis nasional di wilayah Anda.',
    catatanTolak: 'Tersinggung karena pengerahan proyek strategis tertunda lama.',
  },
  {
    id: 'pol_local_1',
    nama: 'H. Rahmat Hidayatullah, S.Sos.',
    jabatan: 'Camat Wilayah Penyangga Pos & Tokoh Kecamatan',
    instansi: 'Pemerintah Kecamatan / Pos Perbatasan',
    bobotPengaruh: 'Menengah',
    offset: 2,
    boostFlags: ['tegas_penyelundup', 'binter_teladan'],
    penaltyFlags: ['terima_upeti_pamtas', 'beking_tambang'],
    catatanDukung: 'Menghormati Anda sejak memimpin pos muda; terus menyokong hingga Anda jadi Pati.',
    catatanNetral: 'Berkoordinasi rutin soal ketertiban warga sekitar markas.',
    catatanTolak: 'Mengeluhkan aparat pos yang melindungi truk tambang dan penyelundup.',
  },
  {
    id: 'pol_local_2',
    nama: 'Ir. Deden Suhendar, M.M.',
    jabatan: 'Anggota DPRD Kabupaten Karawang (Komisi Infrastruktur)',
    instansi: 'DPRD Kabupaten Karawang',
    bobotPengaruh: 'Menengah',
    offset: 0,
    preferPatronage: true,
    boostFlags: ['korupsi_bbm_awal', 'branch_ajudan_bupati'],
    catatanDukung: 'Membuka komunikasi politik daerah sejak masa dinas Letda hingga masuk lingkaran provinsi.',
    catatanNetral: 'Memantau program karya bakti TNI AD di kecamatan dapilnya.',
    catatanTolak: 'Menjauh karena Anda terlalu kaku menutup akses kompromi anggaran daerah.',
  },
];

const ATASAN_SEEDS: RosterSeed[] = [
  {
    id: 'ats_1',
    nama: 'Jenderal TNI (Purn.) Dr. Agum Gumelar Sasongko',
    jabatan: 'Ketua Dewan Pertimbangan Senior & Eks Panglima TNI',
    instansi: 'Pepabri / Dewan Penasihat Presiden',
    bobotPengaruh: 'Sangat Kuat',
    offset: 3,
    preferIntegrity: true,
    boostFlags: ['meritokrasi_murni', 'branch_prestasi_pamen'],
    catatanDukung: 'Menjadi pelindung moral Anda dan menghargai keteguhan Sapta Marga.',
    catatanNetral: 'Memantau kualitas kepemimpinan lintas generasi AD.',
    catatanTolak: 'Menyayangkan praktik nepotisme dan kompromi kotor sepanjang dinas.',
  },
  {
    id: 'ats_2',
    nama: 'Jenderal TNI (Purn.) Try Sutrisno Hadiwibowo',
    jabatan: 'Sesepuh TNI AD & Mantan Wakil Presiden / Panglima ABRI',
    instansi: 'Dewan Kehormatan Perwira Senior',
    bobotPengaruh: 'Sangat Kuat',
    offset: 2,
    preferIntegrity: true,
    boostFlags: ['alutsista_mandiri', 'tolak_lobi_akmil'],
    catatanDukung: 'Memberikan restu penuh sebagai perwira pengawal doktrin pertahanan rakyat.',
    catatanNetral: 'Mengingatkan agar TNI tidak terseret politik praktis.',
    catatanTolak: 'Menilai catatan pelanggaran etik telah menjauhkan Anda dari jati diri prajurit.',
  },
  {
    id: 'ats_3',
    nama: 'Laksamana TNI Wibowo Sakti',
    jabatan: 'Panglima TNI (Petahana Menjelang Purna Tugas)',
    instansi: 'Markas Besar TNI Cilangkap',
    bobotPengaruh: 'Sangat Kuat',
    offset: 2,
    boostFlags: ['branch_prestasi_pamen', 'branch_ajudan_presiden'],
    catatanDukung: 'Menyerahkan rekomendasi kuat kepada Presiden atas kendali tri-matra Anda.',
    catatanNetral: 'Menguji netralitas Anda dalam persaingan antara AD, AL, dan AU.',
    catatanTolak: 'Berkeberatan karena ketegangan anggaran antar-matra tidak tertangani.',
  },
  {
    id: 'ats_4',
    nama: 'Jenderal TNI Aditya Pangestu',
    jabatan: 'Mantan Kepala Staf Angkatan Darat (KASAD Senior)',
    instansi: 'Dewan Pembina Matra Darat',
    bobotPengaruh: 'Sangat Kuat',
    offset: 4,
    boostFlags: ['fast_track_brigjen', 'branch_prestasi_pamen'],
    catatanDukung: 'Membuka jalan estafet kepemimpinan matra darat sejak Anda berpangkat Kolonel.',
    catatanNetral: 'Mengukur kesiapan Anda menghadapi persaingan ketat KSAL dan KSAU.',
    catatanTolak: 'Menahan dukungan akibat catatan skandal di tubuh Mabesad.',
  },
  {
    id: 'ats_5',
    nama: 'Jenderal TNI (Purn.) Hendropriyono Wijaya',
    jabatan: 'Mantan Kepala BIN & Purnawirawan Bintang Empat',
    instansi: 'Komunitas Intelijen & Purnawirawan Strategis',
    bobotPengaruh: 'Sangat Kuat',
    offset: 3,
    preferPatronage: true,
    boostFlags: ['branch_ajudan_presiden', 'branch_patronase'],
    catatanDukung: 'Menyediakan jaringan lobi strategis lintas istana dan lembaga tinggi.',
    catatanNetral: 'Menganalisis manuver politik lawan Anda di Cilangkap.',
    catatanTolak: 'Menilai langkah Anda kurang memperhitungkan keseimbangan elit.',
  },
  {
    id: 'ats_6',
    nama: 'Letjen TNI (Purn.) Prabowo Subiyakto Djojohadikusumo',
    jabatan: 'Ketua Umum PPAD & Purnawirawan Pangkostrad',
    instansi: 'Persatuan Purnawirawan Angkatan Darat',
    bobotPengaruh: 'Sangat Kuat',
    offset: 3,
    boostFlags: ['branch_militer_prestasi', 'branch_prestasi_pamen', 'pembebas_sandera'],
    catatanDukung: 'Bangga melihat alumni pasukan tempur elit menembus pucuk pimpinan di usia muda.',
    catatanNetral: 'Menilai ketegasan Anda dalam menjaga marwah prajurit Kostrad.',
    catatanTolak: 'Kecewa karena isu pemotongan logistik tempur dan politik patronase.',
  },
  {
    id: 'ats_7',
    nama: 'Letjen TNI (Purn.) Luhut Panjaitan Harahap',
    jabatan: 'Mantan Menko & Purnawirawan Jenderal Bintang Tiga',
    instansi: 'Forum Senior Purnawirawan & Istana',
    bobotPengaruh: 'Sangat Kuat',
    offset: 4,
    boostFlags: ['branch_ajudan_presiden', 'branch_ajudan_gubernur', 'branch_patronase'],
    catatanDukung: 'Menjadi jangkar dukungan strategis di Istana selama proses percepatan karier Anda.',
    catatanNetral: 'Melihat efektivitas kepemimpinan Anda di pos-pos strategis.',
    catatanTolak: 'Berpaling karena kebijakan Anda menghambat agenda proyek besar.',
  },
  {
    id: 'ats_8',
    nama: 'Letjen TNI Darma Kusuma',
    jabatan: 'Komandan Kodiklatad / Ketua Dewan Pertimbangan',
    instansi: 'Kodiklat TNI AD',
    bobotPengaruh: 'Sangat Kuat',
    offset: 3,
    preferIntegrity: true,
    boostFlags: ['meritokrasi_murni', 'jaga_dana_latihan'],
    catatanDukung: 'Konsisten membela berkas promosi Anda dalam sidang Wanjakti Mabes TNI.',
    catatanNetral: 'Menilai berdasarkan pencapaian doktrin dan uji kelayakan resmi.',
    catatanTolak: 'Menolak pengusulan karena jejak nepotisme jabatan staf.',
  },
  {
    id: 'ats_9',
    nama: 'Letjen TNI Gunawan Wibawa',
    jabatan: 'Sekretaris Jenderal Dewan Ketahanan Nasional (Wantannas)',
    instansi: 'Wantannas RI, Jakarta',
    bobotPengaruh: 'Kuat',
    offset: 2,
    boostFlags: ['alutsista_mandiri', 'fast_track_brigjen'],
    catatanDukung: 'Mendukung naskah doktrin siber dan pertahanan Nusantara yang Anda susun.',
    catatanNetral: 'Mengikuti penilaian panel kajian strategis nasional.',
    catatanTolak: 'Meragukan keandalan alutsista yang sempat Anda loloskan.',
  },
  {
    id: 'ats_10',
    nama: 'Letjen TNI Heri Santoso Putra',
    jabatan: 'Sekretaris Militer Presiden (Sesmilpres)',
    instansi: 'Sekretariat Militer Presiden, Istana',
    bobotPengaruh: 'Sangat Kuat',
    offset: 4,
    boostFlags: ['branch_ajudan_presiden', 'ajudan_presiden_amanah', 'fast_track_brigjen'],
    catatanDukung: 'Mengusulkan langsung jalur percepatan kepangkatan atas kinerja cemerlang di Istana.',
    catatanNetral: 'Memproses seluruh Keppres kepangkatan TNI sesuai urutan Wanjakti.',
    catatanTolak: 'Menahan disposisi Istana akibat kebocoran memo internal.',
  },
  {
    id: 'ats_11',
    nama: 'Mayjen TNI Hendri Gunawan',
    jabatan: 'Mantan Gubernur Akademi Militer (Akmil)',
    instansi: 'Akademi Militer, Lembah Tidar',
    bobotPengaruh: 'Kuat',
    offset: 2,
    preferIntegrity: true,
    boostFlags: ['akmil_jujur', 'tolak_lobi_akmil'],
    catatanDukung: 'Bangga melihat taruna didikan Lembah Tidar menjunjung tinggi integritas hingga jenderal.',
    catatanNetral: 'Mengikuti kiprah Anda dari jarak jauh sebagai pembina awal.',
    catatanTolak: 'Menyesalkan penyimpangan etika dari nilai dasar Chandradimuka.',
  },
  {
    id: 'ats_12',
    nama: 'Mayjen TNI Wahyu Indrawan',
    jabatan: 'Mantan Pangdam IV / Pangdam V Pembina Wilayah',
    instansi: 'Komando Daerah Militer',
    bobotPengaruh: 'Kuat',
    offset: 1,
    boostFlags: ['binter_teladan', 'benteng_netralitas'],
    catatanDukung: 'Menjadi penjamin pertama saat Anda dipromosikan menjadi Perwira Menengah & Pati.',
    catatanNetral: 'Menilai kinerja Anda seimbang di bidang teritorial.',
    catatanTolak: 'Keberatan karena keputusan nepotisme menantu dan konflik lahan.',
  },
  {
    id: 'ats_13',
    nama: 'Mayjen TNI Hermawan Kusuma',
    jabatan: 'Inspektur Jenderal (Irjen) TNI AD',
    instansi: 'Inspektorat Jenderal Mabesad',
    bobotPengaruh: 'Sangat Kuat',
    offset: 0,
    preferIntegrity: true,
    penaltyFlags: ['korupsi_pangkalan_medan', 'korupsi_satelit_mabes', 'korupsi_industri_sby'],
    catatanDukung: 'Memberikan clearance audit bersih penuh bagi promosi Perwira Tinggi Anda.',
    catatanNetral: 'Melakukan verifikasi administratif dan LHKPN secara rutin.',
    catatanTolak: 'Menerbitkan catatan merah audit keuangan terhadap riwayat jabatan Anda.',
  },
  {
    id: 'ats_14',
    nama: 'Mayjen TNI (Purn.) Kiki Syahnakri Kartasasmita',
    jabatan: 'Ketua Bidang Pertahanan Persatuan Purnawirawan TNI',
    instansi: 'PPAD / Lembaga Kajian Pertahanan',
    bobotPengaruh: 'Kuat',
    offset: 1,
    boostFlags: ['pembebas_sandera', 'tegas_penyelundup', 'branch_militer_prestasi'],
    catatanDukung: 'Memuji keberhasilan operasi perbatasan dan pembebasan sandera Papua Anda.',
    catatanNetral: 'Memantau kekuatan matra darat dalam geopolitik regional.',
    catatanTolak: 'Menilai pendekatan transaksional melemahkan wibawa komando darat.',
  },
  {
    id: 'ats_15',
    nama: 'Mayjen TNI Teguh Santoso',
    jabatan: 'Panglima Komando Gabungan Wilayah Pertahanan (Pangkogabwilhan)',
    instansi: 'Mabes TNI Cilangkap',
    bobotPengaruh: 'Sangat Kuat',
    offset: 3,
    boostFlags: ['branch_prestasi_pamen', 'meritokrasi_murni'],
    catatanDukung: 'Menyokong komando tri-matra Anda di lapangan melawan manuver KSAL dan KSAU.',
    catatanNetral: 'Menunggu perintah komando gabungan secara profesional.',
    catatanTolak: 'Khawatir ketegangan komando mengganggu operasi lintas angkatan.',
  },
  {
    id: 'ats_16',
    nama: 'Mayjen TNI (Purn.) Arifin Tarigan',
    jabatan: 'Mantan Komandan Sesko TNI & Penasihat Akademik',
    instansi: 'Alumni & Dewan Guru Besar Sesko TNI',
    bobotPengaruh: 'Kuat',
    offset: 1,
    boostFlags: ['fast_track_brigjen', 'alutsista_mandiri'],
    catatanDukung: 'Menilai naskah strategis Sesko Anda termasuk yang paling tajam dalam satu dekade.',
    catatanNetral: 'Menjaga jarak profesional terhadap dinamika Wanjakti.',
    catatanTolak: 'Kritis terhadap intervensi politik dalam seleksi pendidikan perwira.',
  },
  {
    id: 'ats_17',
    nama: 'Kolonel Inf. Bambang Sutrisno (Naik Mayjen)',
    jabatan: 'Asisten Personel (Aspers) Kasad',
    instansi: 'Staf Personel Mabesad',
    bobotPengaruh: 'Sangat Kuat',
    offset: 2,
    boostFlags: ['fast_track_kapten', 'branch_ajudan_gubernur', 'branch_militer_prestasi'],
    catatanDukung: 'Mengawal daftar riwayat hidup dan berkas percepatan pangkat Anda di Spersad.',
    catatanNetral: 'Memproses kepangkatan sesuai syarat masa dinas minimal.',
    catatanTolak: 'Menahan usulan kenaikan pangkat karena sanksi pembinaan.',
  },
  {
    id: 'ats_18',
    nama: 'Brigjen TNI Lukman Hakim',
    jabatan: 'Asisten Operasi (Asops) Panglima TNI',
    instansi: 'Staf Operasi Mabes TNI',
    bobotPengaruh: 'Kuat',
    offset: 2,
    boostFlags: ['branch_prestasi_pamen', 'alutsista_mandiri'],
    catatanDukung: 'Mengandalkan keahlian operasi darat-siber Anda pada setiap latihan gabungan.',
    catatanNetral: 'Menilai kesiapsiagaan tempur secara objektif.',
    catatanTolak: 'Mengkritik insiden kebocoran koordinat latihan gabungan.',
  },
  {
    id: 'ats_19',
    nama: 'Letkol Inf. Dharmawan Putra (Kini Brigjen Purn.)',
    jabatan: 'Mantan Danyon Pertama Anda & Ketua Paguyuban Satuan',
    instansi: 'Keluarga Besar Korps Infanteri/Kecabangan',
    bobotPengaruh: 'Menengah',
    offset: 4,
    boostFlags: ['bina_bintara_senior', 'pahlawan_evakuasi'],
    catatanDukung: 'Selalu membanggakan perkembangan karier Anda dari Letda hingga perwira tinggi.',
    catatanNetral: 'Tetap menghormati pilihan karier Anda meski lama tak bertugas bersama.',
    catatanTolak: 'Tersinggung sejak pertentangan di tahun-tahun awal dinas peleton.',
  },
  {
    id: 'ats_20',
    nama: 'Kolonel Inf. Wibowo Kusumo (Naik Brigjen)',
    jabatan: 'Mantan Danrem Aceh & Anggota Tim Pakar Mabesad',
    instansi: 'Mabesad Jakarta',
    bobotPengaruh: 'Kuat',
    offset: 2,
    boostFlags: ['pahlawan_evakuasi', 'ajudan_bupati_bersih'],
    catatanDukung: 'Mengingat keberhasilan evakuasi bencana Aceh yang memicu percepatan karier awal.',
    catatanNetral: 'Menilai karier Anda berjalan sesuai dinamika lapangan.',
    catatanTolak: 'Kecewa atas pilihan penanganan prioritas aset kota saat bencana.',
  },
  {
    id: 'ats_21',
    nama: 'Marsekal Madya (Purn.) Chappy Hakim Prasetyo',
    jabatan: 'Purnawirawan Senior Lintas Matra & Pengamat Kedirgantaraan',
    instansi: 'Forum Senior Tri-Matra Nusantara',
    bobotPengaruh: 'Kuat',
    offset: -3,
    boostFlags: ['meritokrasi_murni', 'alutsista_mandiri'],
    catatanDukung: 'Mengakui visi tri-matra adil Anda mampu menyatukan AD, AL, dan AU.',
    catatanNetral: 'Mengamati ketat persaingan Anda melawan kandidat KSAU dan KSAL.',
    catatanTolak: 'Mendukung penuh KSAU untuk mematahkan dominasi matra darat.',
  },
  {
    id: 'ats_22',
    nama: 'Laksamana Madya (Purn.) Marsetio Sudarmaji',
    jabatan: 'Purnawirawan Senior Matra Laut & Dewan Maritim',
    instansi: 'Dewan Pertimbangan Maritim Nasional',
    bobotPengaruh: 'Kuat',
    offset: -3,
    boostFlags: ['meritokrasi_murni'],
    catatanDukung: 'Menerima konsep pertahanan pesisir terpadu yang Anda tawarkan kepada AL.',
    catatanNetral: 'Mengharapkan keseimbangan giliran pimpinan puncak tiga matra.',
    catatanTolak: 'Memperkuat koalisi kaukus maritim di balik pencalonan KSAL.',
  },
  {
    id: 'ats_early_1',
    nama: 'Kapten Inf. Rony Firmansyah',
    jabatan: 'Komandan Kompi Senapan B (Danki Pertama Anda)',
    instansi: 'Batalyon Infanteri Penempatan Awal',
    bobotPengaruh: 'Menengah',
    offset: 3,
    boostFlags: ['audit_peleton_bersih', 'bina_bintara_senior', 'tegas_penyelundup'],
    penaltyFlags: ['korupsi_bbm_awal'],
    catatanDukung: 'Mengingat integritas Anda sejak menjadi Danton 2 dan tetap setia mendukung.',
    catatanNetral: 'Menilai kedisiplinan harian dan kesiapan peleton Anda.',
    catatanTolak: 'Kecewa berat atas manipulasi BBM dan laporan inventaris peleton.',
  },
];

const PENGUSAHA_SEEDS: RosterSeed[] = [
  {
    id: 'pgh_1',
    nama: 'Dato Sri Tahir Wijaya Kusuma',
    jabatan: 'Ketua Dewan Konsorsium Industri Pertahanan Swasta',
    instansi: 'Grup Mayapada Pertahanan & Infrastruktur',
    bobotPengaruh: 'Sangat Kuat',
    offset: 5,
    preferPatronage: true,
    boostFlags: ['branch_patronase', 'korupsi_satelit_mabes'],
    catatanDukung: 'Menyokong dana jaringan dan pengaruh media untuk mendorong Anda ke pucuk TNI.',
    catatanNetral: 'Menjajaki peluang kerja sama pengadaan strategis non-militer.',
    catatanTolak: 'Menjaga jarak setelah Anda memveto proyek konsorsium.',
  },
  {
    id: 'pgh_2',
    nama: 'Ir. Haryanto Tanuwijaya',
    jabatan: 'Direktur Utama PT IndoSatelit & Radar Nusantara',
    instansi: 'Konsorsium Telekomunikasi & Alutsista',
    bobotPengaruh: 'Sangat Kuat',
    offset: 4,
    preferPatronage: true,
    boostFlags: ['alutsista_rentan', 'korupsi_satelit_mabes'],
    penaltyFlags: ['alutsista_mandiri'],
    catatanDukung: 'Menjadi penyandang dana utama koalisi pengadaan kontrak triliunan.',
    catatanNetral: 'Menunggu hasil tender terbuka Kemhan.',
    catatanTolak: 'Dendam bisnis karena Anda memblokir kontrak radar vendornya.',
  },
  {
    id: 'pgh_3',
    nama: 'Boyke Thohir Santoso, M.B.A.',
    jabatan: 'Komisaris Utama Konsorsium Tambang Nikel Sulawesi',
    instansi: 'PT Mineral Nusantara Tbk',
    bobotPengaruh: 'Sangat Kuat',
    offset: 3,
    preferPatronage: true,
    boostFlags: ['beking_nikel'],
    catatanDukung: 'Mengalirkan dukungan politik dari kaukus pengusaha tambang timur.',
    catatanNetral: 'Mengikuti aturan pengamanan resmi objek vital nasional.',
    catatanTolak: 'Mengeluh karena pasukan Anda menolak membekingi penggusuran lahan.',
  },
  {
    id: 'pgh_4',
    nama: 'Sugianto Aguan Salim',
    jabatan: 'Pemilik Grup Pengembang Kawasan Industri & Properti',
    instansi: 'Konsorsium Kawasan Industri Jawa–Sumatera',
    bobotPengaruh: 'Sangat Kuat',
    offset: 4,
    preferPatronage: true,
    boostFlags: ['korupsi_industri_sby', 'korupsi_pangkalan_medan'],
    catatanDukung: 'Mengamankan jejaring elit parlemen bagi pencalonan Anda sejak Dandim Surabaya.',
    catatanNetral: 'Berkoordinasi sebatas keamanan kawasan industri legal.',
    catatanTolak: 'Beralih mendukung kandidat lain karena proyek pergudangan dimediasi untuk warga.',
  },
  {
    id: 'pgh_5',
    nama: 'H. Muhammad Jusuf Hamka Putra',
    jabatan: 'Pengusaha Infrastruktur Jalan Tol & Hibah Sosial',
    instansi: 'PT Citra Konstruksi Nusantara',
    bobotPengaruh: 'Kuat',
    offset: 2,
    boostFlags: ['branch_ajudan_gubernur', 'branch_ajudan_bupati'],
    catatanDukung: 'Menghargai keterbukaan koordinasi proyek jalan provinsi tanpa pungutan liar.',
    catatanNetral: 'Menilai profesionalisme aparat wilayah secara objektif.',
    catatanTolak: 'Kecewa karena sengketa kontrak konstruksi.',
  },
  {
    id: 'pgh_6',
    nama: 'Robert Budi Hartono Pratama',
    jabatan: 'Investor Industri Manufaktur & Lembaga Riset Ekonomi',
    instansi: 'Grup Industri Terpadu Nasional',
    bobotPengaruh: 'Sangat Kuat',
    offset: 0,
    boostFlags: ['alutsista_mandiri', 'benteng_netralitas'],
    catatanDukung: 'Menyukai kepastian hukum dan stabilitas keamanan yang Anda tegakkan.',
    catatanNetral: 'Bersikap apolitis namun mendukung stabilitas ekonomi.',
    catatanTolak: 'Khawatir ketidakpastian hukum merusak iklim investasi.',
  },
  {
    id: 'pgh_7',
    nama: 'Capt. Hendra Wijaya Kusuma',
    jabatan: 'Direktur PT Pelita Aviasi & Carter Helikopter Timur',
    instansi: 'Asosiasi Penerbangan Logistik Pedalaman',
    bobotPengaruh: 'Menengah',
    offset: 2,
    preferPatronage: true,
    boostFlags: ['korupsi_heli_papua'],
    catatanDukung: 'Mengingat kelonggaran verifikasi jam terbang di Wamena.',
    catatanNetral: 'Menjalankan kontrak penerbangan sesuai radar resmi.',
    catatanTolak: 'Merugi sejak Anda memperketat audit radar penerbangan Papua.',
  },
  {
    id: 'pgh_8',
    nama: 'H. Andi Syamsuddin Arsyad',
    jabatan: 'Taipan Tambang Batu Bara & Pelabuhan Kalimantan',
    instansi: 'Grup Energi & Pelabuhan Kalimantan',
    bobotPengaruh: 'Sangat Kuat',
    offset: 3,
    preferPatronage: true,
    boostFlags: ['beking_tambang', 'terima_upeti_pamtas'],
    penaltyFlags: ['tutup_tambang_ilegal'],
    catatanDukung: 'Menyalurkan pengaruh pengusaha daerah ke komisi parlemen untuk Anda.',
    catatanNetral: 'Menjaga hubungan formal di sektor pengamanan objek vital.',
    catatanTolak: 'Memusuhi Anda sejak penyegelan alat berat tambang ilegal di perbatasan.',
  },
  {
    id: 'pgh_9',
    nama: 'Ir. Gunawan Jusuf',
    jabatan: 'Direktur PT Konstruksi Pertahanan Sumatera',
    instansi: 'Kontraktor Pangkalan & Fiber Optik',
    bobotPengaruh: 'Kuat',
    offset: 2,
    preferPatronage: true,
    boostFlags: ['korupsi_pangkalan_medan', 'tender_keluarga_korem'],
    catatanDukung: 'Menjaga aliansi erat pasca-proyek pembangunan pangkalan Kodam.',
    catatanNetral: 'Mengikuti lelang elektronik BPKP sesuai prosedur.',
    catatanTolak: 'Masuk daftar hitam karena upaya suap saham proyek pangkalan.',
  },
  {
    id: 'pgh_10',
    nama: 'H. Chairul Tanjung Wirawan',
    jabatan: 'Pemilik Jaringan Media Nasional & Ritel Strategis',
    instansi: 'Konglomerasi Media & Jasa Keuangan',
    bobotPengaruh: 'Sangat Kuat',
    offset: 2,
    boostFlags: ['branch_ajudan_presiden', 'skandal_pengadaan_kasad'],
    catatanDukung: 'Membantu penguatan narasi positif kepemimpinan Anda di pemberitaan nasional.',
    catatanNetral: 'Memberitakan pencapaian maupun kontroversi Anda secara berimbang.',
    catatanTolak: 'Memberi ruang luas bagi kritik pengamat atas skandal anggaran.',
  },
  {
    id: 'pgh_11',
    nama: 'Franky Oesman Widjaja',
    jabatan: 'Ketua Asosiasi Pengusaha Perkebunan & Agribisnis',
    instansi: 'GAPKI / Konglomerasi Perkebunan',
    bobotPengaruh: 'Kuat',
    offset: 1,
    boostFlags: ['agribisnis_halal_keluarga', 'beking_nikel'],
    catatanDukung: 'Menghargai peran Anda menjaga stabilitas sengketa lahan perkebunan.',
    catatanNetral: 'Mengikuti penyelesaian agraria sesuai hukum berlaku.',
    catatanTolak: 'Tidak puas atas pembatasan pengamanan swasta di perkebunan.',
  },
  {
    id: 'pgh_12',
    nama: 'Dr. Prajogo Pangestu Utama',
    jabatan: 'Taipan Petrokimia & Energi Terbarukan Nasional',
    instansi: 'Grup Energi Nusantara',
    bobotPengaruh: 'Sangat Kuat',
    offset: 2,
    preferPatronage: true,
    boostFlags: ['branch_patronase', 'koalisi_jegal_matra'],
    catatanDukung: 'Berdiri di balik koalisi ekonomi pendukung Anda pada tahap akhir Senayan.',
    catatanNetral: 'Mengamati kebijakan pengamanan proyek strategis nasional.',
    catatanTolak: 'Mengalihkan dukungan ke kandidat KSAL demi kepastian proyek maritim.',
  },
  {
    id: 'pgh_13',
    nama: 'Kardono Sastroamidjojo, S.E.',
    jabatan: 'Direktur Konsorsium Logistik & Sembako Darurat',
    instansi: 'Asosiasi Pemasok Logistik Nasional',
    bobotPengaruh: 'Menengah',
    offset: 0,
    preferPatronage: true,
    boostFlags: ['korupsi_bansos_aceh'],
    catatanDukung: 'Menganggap Anda rekanan fleksibel dalam penyaluran logistik wilayah.',
    catatanNetral: 'Menyuplai barang sesuai berita acara pemeriksaan resmi.',
    catatanTolak: 'Jengkel karena dipaksa melengkapi barang 100% di tengah bencana Aceh.',
  },
  {
    id: 'pgh_14',
    nama: 'H. Anindya Bakrie Saputra',
    jabatan: 'Ketua Umum Kamar Dagang & Industri (Kadin)',
    instansi: 'Kadin Indonesia',
    bobotPengaruh: 'Sangat Kuat',
    offset: 2,
    boostFlags: ['branch_ajudan_presiden', 'branch_ajudan_gubernur'],
    catatanDukung: 'Mendukung stabilitas keamanan iklim usaha dan proyek pertahanan dalam negeri.',
    catatanNetral: 'Berharap TNI menjaga kepastian keamanan investasi nasional.',
    catatanTolak: 'Khawatir ketegangan politik pertahanan mengganggu sentimen pasar.',
  },
  {
    id: 'pgh_15',
    nama: 'Ir. Wishnu Wardhana',
    jabatan: 'Direktur PT Pelabuhan Samudra & Logistik Ekspor',
    instansi: 'Asosiasi Pelabuhan Swasta',
    bobotPengaruh: 'Kuat',
    offset: -2,
    boostFlags: ['branch_ajudan_gubernur'],
    catatanDukung: 'Menghormati komitmen Anda mengamankan pelabuhan saat krisis bencana.',
    catatanNetral: 'Menimbang posisi netral antara darat dan laut.',
    catatanTolak: 'Lebih mendukung calon Panglima dari TNI AL (KSAL) demi bisnis maritim.',
  },
  {
    id: 'pgh_16',
    nama: 'Rudy Salim Wibowo',
    jabatan: 'Direktur Perusahaan Teknologi Pertahanan & Drone',
    instansi: 'PT AeroSiber Indonesia',
    bobotPengaruh: 'Kuat',
    offset: 1,
    boostFlags: ['alutsista_mandiri', 'fast_track_brigjen'],
    catatanDukung: 'Mendukung penuh doktrin peperangan siber dan kemandirian teknologi dalam negeri.',
    catatanNetral: 'Menunggu hasil uji kelayakan teknis dari Mabes TNI.',
    catatanTolak: 'Cenderung merapat ke proyek alutsista udara milik KSAU.',
  },
  {
    id: 'pgh_17',
    nama: 'H. Rachmat Gobel Prakoso',
    jabatan: 'Ketua Asosiasi Industri Komponen Elektronik Pertahanan',
    instansi: 'Konsorsium Industri Pertahanan Dalam Negeri',
    bobotPengaruh: 'Kuat',
    offset: 1,
    boostFlags: ['alutsista_mandiri', 'alutsista_uji'],
    catatanDukung: 'Mengapresiasi syarat transfer teknologi wajib yang Anda perjuangkan.',
    catatanNetral: 'Menilai dampak kebijakan pengadaan bagi industri lokal.',
    catatanTolak: 'Kecewa bila kontrak lebih menguntungkan vendor asing rentan.',
  },
  {
    id: 'pgh_18',
    nama: 'Eddy Kusnadi Sariaatmadja',
    jabatan: 'Pemilik Konsorsium Penyiaran & Komunikasi Digital',
    instansi: 'Grup Media & Siber Nusantara',
    bobotPengaruh: 'Kuat',
    offset: 2,
    preferPatronage: true,
    boostFlags: ['skandal_pengadaan_kasad', 'branch_patronase'],
    catatanDukung: 'Membantu kampanye penguatan opini saat duel kursi Wakil & Panglima TNI.',
    catatanNetral: 'Menjaga pemberitaan media tetap sesuai alur isu publik.',
    catatanTolak: 'Mengangkat berita kritis atas dugaan kompromi elit.',
  },
  {
    id: 'pgh_19',
    nama: 'H. Martua Sitorus Lubis',
    jabatan: 'Pengusaha Pelabuhan & Sawit Wilayah Sumatera Barat–Utara',
    instansi: 'Grup Agribisnis Sumatera',
    bobotPengaruh: 'Kuat',
    offset: 1,
    preferPatronage: true,
    boostFlags: ['korupsi_pangkalan_medan'],
    catatanDukung: 'Menggalang dukungan pengusaha daerah Barat untuk pencalonan Anda.',
    catatanNetral: 'Menjaga koordinasi keamanan jalur distribusi darat.',
    catatanTolak: 'Kurang puas terhadap pengawasan ketat proyek infrastruktur.',
  },
  {
    id: 'pgh_20',
    nama: 'Drs. Hendro Prasetyo',
    jabatan: 'Koordinator Pengusaha Rekanan Koperasi & Pengadaan TNI',
    instansi: 'Asosiasi Rekanan Pengadaan Daerah',
    bobotPengaruh: 'Menengah',
    offset: 0,
    preferPatronage: true,
    boostFlags: ['korupsi_nikah', 'korupsi_medis_keluarga', 'korupsi_rumah_perwira'],
    catatanDukung: 'Mengikuti perjalanan Anda dari pengadaan satuan hingga jaringan Kodam.',
    catatanNetral: 'Bertransaksi murni melalui tender koperasi resmi.',
    catatanTolak: 'Tersingkir sejak Anda menolak amplop proyek dan memilih pinjaman koperasi.',
  },
  {
    id: 'pgh_local_1',
    nama: 'H. Dadang Kusnadi',
    jabatan: 'Pemilik Bengkel & Pemasok Suku Cadang Truk Satuan',
    instansi: 'CV Mekanik Mandiri Karawang',
    bobotPengaruh: 'Menengah',
    offset: -2,
    preferPatronage: true,
    boostFlags: ['korupsi_bbm_awal'],
    penaltyFlags: ['jaga_dana_latihan'],
    catatanDukung: 'Mengingat kerja sama lama sejak peleton Karawang dan rutin menyetor upeti jaringan.',
    catatanNetral: 'Melayani pemeliharaan kendaraan dinas sesuai kontrak standar.',
    catatanTolak: 'Mendendam karena Anda memutus rantai nota fiktif bengkel saat Letda.',
  },
  {
    id: 'pgh_local_2',
    nama: 'Koko Hendrawan Lim',
    jabatan: 'Pemodal Tambang & Pembalakan Kayu Perbatasan',
    instansi: 'Konsorsium Ekspedisi Lintas Batas',
    bobotPengaruh: 'Menengah',
    offset: -4,
    preferPatronage: true,
    boostFlags: ['terima_upeti_pamtas', 'beking_tambang'],
    penaltyFlags: ['tegas_penyelundup', 'tutup_tambang_ilegal'],
    catatanDukung: 'Membuka jaringan dana gelap perbatasan sejak masa pangkat Letda.',
    catatanNetral: 'Menghindari patroli pos jaga sambil mencari celah kompromi.',
    catatanTolak: 'Merugi besar karena pos Pamtas Anda menutup jalur tambang dan penyelundupannya.',
  },
];

const SEJAWAT_SEEDS: RosterSeed[] = [
  {
    id: 'sjw_1',
    nama: 'Letjen TNI Prabowo Nugroho',
    jabatan: 'Kepala Staf Umum (Kasum) TNI — Rival Letting Utama',
    instansi: 'Markas Besar TNI Cilangkap',
    bobotPengaruh: 'Sangat Kuat',
    offset: -12,
    catatanDukung: 'Mengakui keunggulan taktis Anda dalam persaingan sehat antar-letting.',
    catatanNetral: 'Bersaing ketat secara profesional dalam bursa KASAD dan Mabes TNI.',
    catatanTolak: 'Menjadi rival utama yang membocorkan dokumen untuk menjegal Anda.',
  },
  {
    id: 'sjw_2',
    nama: 'Laksamana TNI Hendra Prayitno',
    jabatan: 'Kepala Staf Angkatan Laut (KSAL) — Rival Matra Laut',
    instansi: 'Markas Besar TNI Angkatan Laut',
    bobotPengaruh: 'Sangat Kuat',
    offset: -14,
    boostFlags: ['meritokrasi_murni'],
    catatanDukung: 'Menghormati kesepakatan integrasi pertahanan laut-darat yang Anda tawarkan.',
    catatanNetral: 'Bersaing memperebutkan kursi Wakil Panglima & Panglima TNI.',
    catatanTolak: 'Menggalang kaukus maritim Senayan untuk mengalahkan kandidat AD.',
  },
  {
    id: 'sjw_3',
    nama: 'Marsekal TNI Fadli Gunawan',
    jabatan: 'Kepala Staf Angkatan Udara (KSAU) — Rival Matra Udara',
    instansi: 'Markas Besar TNI Angkatan Udara',
    bobotPengaruh: 'Sangat Kuat',
    offset: -14,
    boostFlags: ['meritokrasi_murni'],
    catatanDukung: 'Menyetujui peta jalan pertahanan udara-darat terpadu Anda.',
    catatanNetral: 'Beradu visi modernisasi pertahanan di hadapan Komisi I DPR.',
    catatanTolak: 'Mengkritik struktur AD sebagai boros dan menggandeng kartel dirgantara.',
  },
  {
    id: 'sjw_4',
    nama: 'Jenderal TNI Bimo Prakoso',
    jabatan: 'Kepala Staf Angkatan Darat (Penerus Anda di Mabesad)',
    instansi: 'Markas Besar TNI AD',
    bobotPengaruh: 'Sangat Kuat',
    offset: 8,
    preferIntegrity: true,
    boostFlags: ['branch_prestasi_pamen', 'meritokrasi_murni'],
    catatanDukung: 'Menjaga soliditas seluruh matra darat mendukung Anda menjadi Panglima TNI.',
    catatanNetral: 'Berkoordinasi rutin pada aspek pembinaan kekuatan AD.',
    catatanTolak: 'Merasa terganggu oleh konflik faksi dan skandal di internal AD.',
  },
  {
    id: 'sjw_5',
    nama: 'Letjen TNI Agung Laksono',
    jabatan: 'Panglima Komando Cadangan Strategis AD (Pangkostrad)',
    instansi: 'Markas Kostrad, Jakarta',
    bobotPengaruh: 'Sangat Kuat',
    offset: 6,
    boostFlags: ['branch_militer_prestasi', 'branch_prestasi_pamen'],
    catatanDukung: 'Sekutu tangguh satu angkatan yang siap menggerakkan seluruh divisi Kostrad.',
    catatanNetral: 'Fokus memimpin satuan pemukul strategis AD.',
    catatanTolak: 'Menjauh akibat praktik nepotisme dan kompromi politik.',
  },
  {
    id: 'sjw_6',
    nama: 'Mayjen TNI Kevin Mahendra',
    jabatan: 'Pangdam VI / Sahabat Satu Tim Riset Strategi Akmil',
    instansi: 'Komando Daerah Militer VI',
    bobotPengaruh: 'Kuat',
    offset: 9,
    boostFlags: ['akmil_jujur', 'alutsista_mandiri'],
    catatanDukung: 'Sahabat setia sejak Sermatutar yang selalu memasok dukungan moril dan data strategis.',
    catatanNetral: 'Menjaga silaturahmi baik sebagai rekan satu letting.',
    catatanTolak: 'Kecewa melihat perubahan idealisme Anda dibanding masa taruna.',
  },
  {
    id: 'sjw_7',
    nama: 'Mayjen TNI Gilang Ramadhan',
    jabatan: 'Komandan Pusat Kesenjataan Infanteri / Rekan Barak Akmil',
    instansi: 'Pussenif TNI AD',
    bobotPengaruh: 'Kuat',
    offset: 8,
    boostFlags: ['jaga_dana_latihan', 'branch_militer_prestasi'],
    catatanDukung: 'Menggerakkan jaringan perwira angkatan Anda mendukung pencalonan pucuk pimpinan.',
    catatanNetral: 'Berkomunikasi secara kolegial di lingkar satuan tempur.',
    catatanTolak: 'Merasa gerbong angkatan terpecah karena praktik nepotisme.',
  },
  {
    id: 'sjw_8',
    nama: 'Mayjen TNI Bagas Prasetyo',
    jabatan: 'Panglima Divisi Infanteri Kostrad — Eks Danton 1',
    instansi: 'Divisi Infanteri Kostrad',
    bobotPengaruh: 'Kuat',
    offset: 7,
    boostFlags: ['bina_bintara_senior', 'pembebas_sandera'],
    catatanDukung: 'Rekan satu peleton awal yang menjadi tulang punggung kekuatan pasukan Anda.',
    catatanNetral: 'Melaksanakan tugas komando divisi secara profesional.',
    catatanTolak: 'Terganggu oleh isu pemotongan kesejahteraan prajurit.',
  },
  {
    id: 'sjw_9',
    nama: 'Laksda TNI Dimas Wirawan, S.E.',
    jabatan: 'Asisten Perencanaan KSAL — Eks Sesama Ajudan Presiden (TNI AL)',
    instansi: 'Markas Besar TNI AL',
    bobotPengaruh: 'Kuat',
    offset: 4,
    boostFlags: ['branch_ajudan_presiden', 'ajudan_presiden_amanah'],
    catatanDukung: 'Persahabatan sesama ajudan Istana membantu meredam ketegangan dengan perwira AL.',
    catatanNetral: 'Menghormati Anda sebagai rekan seangkatan tugas kepresidenan.',
    catatanTolak: 'Berdiri di barisan pendukung KSAL pada persaingan akhir.',
  },
  {
    id: 'sjw_10',
    nama: 'Marsda TNI Rangga Kusuma, M.Han.',
    jabatan: 'Panglima Komando Operasi Udara — Eks Sesama Ajudan Presiden (TNI AU)',
    instansi: 'Markas Besar TNI AU',
    bobotPengaruh: 'Kuat',
    offset: 4,
    boostFlags: ['branch_ajudan_presiden', 'ajudan_presiden_amanah'],
    catatanDukung: 'Membuka jembatan komunikasi informal menuju perwira tinggi TNI AU.',
    catatanNetral: 'Menjaga netralitas pergaulan alumni Istana.',
    catatanTolak: 'Mendukung KSAU saat perdebatan anggaran udara-darat memanas.',
  },
  {
    id: 'sjw_11',
    nama: 'Irjen Pol. Reza Aditama, S.I.K.',
    jabatan: 'Kapolda Strategis — Eks Sesama Ajudan Presiden (Polri)',
    instansi: 'Kepolisian Negara RI',
    bobotPengaruh: 'Kuat',
    offset: 5,
    boostFlags: ['branch_ajudan_presiden', 'branch_ajudan_gubernur'],
    catatanDukung: 'Menjamin sinergi pengamanan teritorial TNI–Polri berjalan tanpa gesekan.',
    catatanNetral: 'Berkoordinasi rutin pada operasi keamanan nasional.',
    catatanTolak: 'Menjaga jarak bila terjadi polemik pelanggaran hukum.',
  },
  {
    id: 'sjw_12',
    nama: 'Mayjen TNI Satria Nugraha',
    jabatan: 'Komandan Pusat Kesenjataan Kavaleri (Danpussenkav)',
    instansi: 'Pussenkav TNI AD',
    bobotPengaruh: 'Kuat',
    offset: 5,
    boostFlags: ['pahlawan_evakuasi', 'alutsista_mandiri'],
    catatanDukung: 'Mitra sejak operasi Aceh yang selalu mendukung modernisasi ranpur kavaleri.',
    catatanNetral: 'Fokus pada pembinaan satuan kavaleri TNI AD.',
    catatanTolak: 'Keberatan jika pengadaan kendaraan tempur diwarnai mark-up.',
  },
  {
    id: 'sjw_13',
    nama: 'Mayjen TNI Hendrawan Putra',
    jabatan: 'Kepala Pusat Zeni TNI AD (Kapusziad)',
    instansi: 'Pusziad Mabesad',
    bobotPengaruh: 'Kuat',
    offset: 5,
    boostFlags: ['pembebas_sandera'],
    catatanDukung: 'Sekutu Seskoad yang selalu mengerahkan batalyon Zeni tercepat saat Anda menjabat Pangdam.',
    catatanNetral: 'Mendukung proyek pembangunan infrastruktur pertahanan sesuai aturan.',
    catatanTolak: 'Menolak proyek beton pangkalan berkualitas rendah.',
  },
  {
    id: 'sjw_14',
    nama: 'Mayjen TNI Aditya Mahendra',
    jabatan: 'Komandan Pusat Polisi Militer TNI AD (Danpuspomad)',
    instansi: 'Puspomad, Jakarta',
    bobotPengaruh: 'Sangat Kuat',
    offset: 2,
    preferIntegrity: true,
    boostFlags: ['tegas_penyelundup', 'tutup_tambang_ilegal', 'benteng_netralitas'],
    penaltyFlags: ['langgar_netralitas', 'korupsi_satelit_mabes'],
    catatanDukung: 'Rekan letting yang menghormati ketegasan hukum Anda sejak Pamtas hingga Mabes.',
    catatanNetral: 'Menegakkan aturan disiplin perwira secara objektif.',
    catatanTolak: 'Mengawasi ketat berkas pelanggaran dan netralitas yang melibatkan Anda.',
  },
  {
    id: 'sjw_15',
    nama: 'Brigjen TNI Yudha Prakoso',
    jabatan: 'Komandan Pusat Kesenjataan Artileri Pertahanan Udara',
    instansi: 'Pussenarhanud',
    bobotPengaruh: 'Menengah',
    offset: 4,
    boostFlags: ['alutsista_mandiri'],
    catatanDukung: 'Mendukung kajian pertahanan udara-pesisir dan keamanan enkripsi radar.',
    catatanNetral: 'Berperan sebagai mitra teknis lintas kecabangan.',
    catatanTolak: 'Mengkritik kontrak radar rentan penyadapan.',
  },
  {
    id: 'sjw_16',
    nama: 'Mayjen TNI Andi Wijaya',
    jabatan: 'Asisten Perencanaan & Anggaran KSAD (Asrena)',
    instansi: 'Mabesad Jakarta',
    bobotPengaruh: 'Kuat',
    offset: -5,
    catatanDukung: 'Mengakui prestasi Anda menembus posisi puncak meski dulu bersaing ketat di Akmil.',
    catatanNetral: 'Menghitung rasionalitas anggaran setiap komando utama.',
    catatanTolak: 'Masih memendam persaingan ketat sejak masa Sermatutar dan jalur elit.',
  },
  {
    id: 'sjw_17',
    nama: 'Brigjen TNI Surya Darmawan',
    jabatan: 'Kepala Staf Kodam Wilayah Timur — Saingan Masa Letkol',
    instansi: 'Makodam Wilayah Timur',
    bobotPengaruh: 'Menengah',
    offset: -4,
    catatanDukung: 'Kini berbalik mendukung karena mengakui kepemimpinan Anda di lapangan.',
    catatanNetral: 'Menjalani persaingan mutasi perwira tinggi secara wajar.',
    catatanTolak: 'Sering mengkritik jalur percepatan yang Anda tempuh.',
  },
  {
    id: 'sjw_18',
    nama: 'Brigjen TNI Baskoro Aji',
    jabatan: 'Komandan Korem Tipe A — Rekan Sesama Alumni Seskoad',
    instansi: 'Komando Resor Militer',
    bobotPengaruh: 'Menengah',
    offset: 1,
    boostFlags: ['branch_militer_prestasi'],
    catatanDukung: 'Menghormati pencapaian Anda dari masa Mayor hingga Pimpinan TNI.',
    catatanNetral: 'Menjaga hubungan kolega seangkatan.',
    catatanTolak: 'Kecewa akibat jatah promosi Korem sempat diisi kandidat titipan.',
  },
  {
    id: 'sjw_19',
    nama: 'Brigjen TNI Wibisono Santoso',
    jabatan: 'Wakil Komandan Sesko TNI',
    instansi: 'Sesko TNI Bandung',
    bobotPengaruh: 'Kuat',
    offset: 0,
    boostFlags: ['fast_track_brigjen'],
    catatanDukung: 'Mengagumi doktrin peperangan modern yang Anda presentasikan di Sesko.',
    catatanNetral: 'Menimbang kelayakan kandidat berdasarkan portofolio akademik-lapangan.',
    catatanTolak: 'Berbeda pandangan soal percepatan pangkat di usia muda.',
  },
  {
    id: 'sjw_20',
    nama: 'Brigjen TNI Fajar Wibowo',
    jabatan: 'Wakil Kepala Badan Intelijen Strategis (Bais) TNI',
    instansi: 'Bais TNI Cilangkap',
    bobotPengaruh: 'Kuat',
    offset: 3,
    boostFlags: ['branch_ajudan_presiden', 'tegas_penyelundup'],
    catatanDukung: 'Rekan staf operasi masa Kapten yang kini memasok intelijen strategis bagi Anda.',
    catatanNetral: 'Menjaga objektivitas analisis ancaman pertahanan.',
    catatanTolak: 'Mencatat celah integritas saat audit internal berlangsung.',
  },
];

const MASYARAKAT_SEEDS: RosterSeed[] = [
  {
    id: 'msy_1',
    nama: 'Prof. Dr. Salim Said Hidayatullah',
    jabatan: 'Pengamat Militer & Guru Besar Politik Pertahanan',
    instansi: 'Universitas Pertahanan & Kajian Sipil-Militer',
    bobotPengaruh: 'Sangat Kuat',
    offset: 2,
    preferIntegrity: true,
    boostFlags: ['benteng_netralitas', 'meritokrasi_murni'],
    catatanDukung: 'Memuji Anda sebagai teladan perwira profesional yang menjauhi politik praktis.',
    catatanNetral: 'Menilai rekam jejak karier Anda secara kritis dan akademis.',
    catatanTolak: 'Mengkritik keras kebangkitan patronase oligarki dalam suksesi militer.',
  },
  {
    id: 'msy_2',
    nama: 'Dr. Usman Hamid Wicaksono, S.H.',
    jabatan: 'Direktur Eksekutif Koalisi Masyarakat Sipil & HAM',
    instansi: 'Koalisi Masyarakat Sipil untuk Reformasi Keamanan',
    bobotPengaruh: 'Sangat Kuat',
    offset: -2,
    preferIntegrity: true,
    boostFlags: ['pembebas_sandera', 'benteng_netralitas', 'pahlawan_evakuasi'],
    penaltyFlags: ['beking_nikel', 'korupsi_industri_sby'],
    catatanDukung: 'Mengapresiasi penghormatan hak warga sipil dan penyelesaian dialog sengketa lahan.',
    catatanNetral: 'Mengawal akuntabilitas operasi teritorial dan netralitas aparat.',
    catatanTolak: 'Menyerukan penolakan publik karena keterlibatan penggusuran dan pelanggaran etik.',
  },
  {
    id: 'msy_3',
    nama: 'Zainal Arifin Mochtar, S.H., LL.M.',
    jabatan: 'Koordinator Pusat Kajian Anti-Korupsi & Transparansi',
    instansi: 'Koalisi Anti-Korupsi Nasional',
    bobotPengaruh: 'Sangat Kuat',
    offset: 0,
    preferIntegrity: true,
    boostFlags: ['alutsista_mandiri', 'tolak_amplop_rs', 'pengorbanan_keluarga_bersih'],
    penaltyFlags: ['korupsi_satelit_mabes', 'korupsi_pangkalan_medan', 'korupsi_bansos_aceh'],
    catatanDukung: 'Menjadikan LHKPN bersih Anda sebagai contoh keteladanan pejabat tinggi negara.',
    catatanNetral: 'Memantau pelaporan aset dan proyek pengadaan pertahanan.',
    catatanTolak: 'Mendesak KPK mengusut lonjakan kekayaan dan kontrak mark-up triliunan.',
  },
  {
    id: 'msy_4',
    nama: 'Ninik Rahayu Setyowati',
    jabatan: 'Ketua Dewan Pers & Forum Pemimpin Redaksi Nasional',
    instansi: 'Dewan Pers Indonesia',
    bobotPengaruh: 'Sangat Kuat',
    offset: 1,
    preferIntegrity: true,
    boostFlags: ['benteng_netralitas', 'meritokrasi_murni'],
    penaltyFlags: ['skandal_pengadaan_kasad'],
    catatanDukung: 'Menghargai keterbukaan informasi publik dan tidak adanya intimidasi terhadap pers.',
    catatanNetral: 'Menjaga independensi pemberitaan seputar suksesi Panglima TNI.',
    catatanTolak: 'Mengecam penggunaan dana buzzer dan operasi opini gelap terhadap jurnalis.',
  },
  {
    id: 'msy_5',
    nama: 'Tgk. H. Muhammad Nurdin Al-Asyi',
    jabatan: 'Tokoh Ulama & Pemimpin Dayah Pidie, Aceh',
    instansi: 'Majelis Permusyawaratan Ulama & Adat Aceh',
    bobotPengaruh: 'Kuat',
    offset: 4,
    boostFlags: ['pahlawan_evakuasi'],
    penaltyFlags: ['korupsi_bansos_aceh'],
    catatanDukung: 'Masih mengenang dan mendoakan Anda yang menyelamatkan ratusan pengungsi banjir Pidie.',
    catatanNetral: 'Menjaga hubungan harmonis rakyat Aceh dengan prajurit teritorial.',
    catatanTolak: 'Menyayangkan kebocoran bantuan sembako saat warga ditimpa bencana.',
  },
  {
    id: 'msy_6',
    nama: 'Pdt. Yosua Kogoya, S.Th.',
    jabatan: 'Ketua Dewan Gereja & Tokoh Adat Lembah Baliem, Papua',
    instansi: 'Forum Kerukunan Adat Papua Pegunungan',
    bobotPengaruh: 'Kuat',
    offset: 3,
    boostFlags: ['pembebas_sandera'],
    penaltyFlags: ['korupsi_heli_papua'],
    catatanDukung: 'Menghormati keberhasilan operasi pembebasan sandera tanpa korban masyarakat adat.',
    catatanNetral: 'Mengharapkan pendekatan kemanusiaan di Papua terus dijaga.',
    catatanTolak: 'Kecewa akibat keterlambatan suplai obat pos pedalaman.',
  },
  {
    id: 'msy_7',
    nama: 'Andi Mallarangeng Karaeng Tunru',
    jabatan: 'Pemangku Adat & Tokoh Masyarakat Makassar',
    instansi: 'Dewan Adat Sulawesi Selatan',
    bobotPengaruh: 'Kuat',
    offset: 2,
    boostFlags: ['binter_teladan'],
    penaltyFlags: ['beking_nikel'],
    catatanDukung: 'Mengingat kesediaan Anda berunding tanpa senjata meredakan konflik lahan Makassar.',
    catatanNetral: 'Menjaga tradisi kemanunggalan TNI dan rakyat Bugis–Makassar.',
    catatanTolak: 'Mengecam penggunaan aparat menekan warga dalam sengketa konsesi nikel.',
  },
  {
    id: 'msy_8',
    nama: 'K.H. Ahmad Mustofa Bisri',
    jabatan: 'Sesepuh Ulama & Tokoh Kebangsaan Jawa Tengah–Timur',
    instansi: 'Forum Tokoh Lintas Iman Nusantara',
    bobotPengaruh: 'Sangat Kuat',
    offset: 2,
    preferIntegrity: true,
    boostFlags: ['nikah_sederhana_bersih', 'pengorbanan_keluarga_bersih', 'benteng_netralitas'],
    catatanDukung: 'Memberikan doa restu atas kesederhanaan hidup dan amanah kepemimpinan Anda.',
    catatanNetral: 'Mengingatkan pentingnya kejujuran moral di atas kekuasaan.',
    catatanTolak: 'Prihatin melihat gaya hidup mewah dan godaan korupsi merusak keteladanan.',
  },
  {
    id: 'msy_9',
    nama: 'Dr. Alissa Wahid Putri',
    jabatan: 'Koordinator Jaringan Masyarakat Peduli Perdamaian',
    instansi: 'Forum Toleransi & Advokasi Sipil',
    bobotPengaruh: 'Kuat',
    offset: 1,
    preferIntegrity: true,
    boostFlags: ['binter_teladan', 'benteng_netralitas'],
    catatanDukung: 'Mendukung rekam jejak Anda merangkul tokoh lokal dalam setiap konflik sosial.',
    catatanNetral: 'Memantau kepatuhan aparat pada prinsip supremasi sipil.',
    catatanTolak: 'Menolak pendekatan represif dalam penyelesaian sengketa proyek strategis.',
  },
  {
    id: 'msy_10',
    nama: 'Agus Setiawan Nugroho',
    jabatan: 'Ketua Konfederasi Serikat Buruh Kota Industri Surabaya',
    instansi: 'Aliansi Buruh & Pekerja Jawa Timur',
    bobotPengaruh: 'Kuat',
    offset: 0,
    boostFlags: ['benteng_netralitas'],
    penaltyFlags: ['korupsi_industri_sby'],
    catatanDukung: 'Mengapresiasi keberhasilan Anda membela akses jalan kampung buruh dari pemagaran.',
    catatanNetral: 'Menjaga jarak wajar dengan aparat keamanan kawasan.',
    catatanTolak: 'Memimpin aksi kecaman karena aparat membela kepentingan pengembang.',
  },
  {
    id: 'msy_11',
    nama: 'Dr. Hendra Gunawan, M.Sc.',
    jabatan: 'Ketua Forum Relawan Bencana Nusantara',
    instansi: 'Jaringan Relawan Penanggulangan Bencana',
    bobotPengaruh: 'Kuat',
    offset: 3,
    boostFlags: ['pahlawan_evakuasi'],
    catatanDukung: 'Bersaksi atas dedikasi Anda memimpin penyelamatan warga dan membasmi penimbun BBM megathrust.',
    catatanNetral: 'Bekerja sama di lapangan bersama batalyon Zeni saat tanggap darurat.',
    catatanTolak: 'Kecewa bila kepentingan bisnis didahulukan di atas pengungsi.',
  },
  {
    id: 'msy_12',
    nama: 'Ir. Rina Suryani Pramono',
    jabatan: 'Direktur Wahana Lingkungan & Pengawas Tambang Rakyat',
    instansi: 'Koalisi Advokasi Lingkungan Hidup',
    bobotPengaruh: 'Kuat',
    offset: 0,
    boostFlags: ['tutup_tambang_ilegal'],
    penaltyFlags: ['beking_tambang', 'beking_nikel'],
    catatanDukung: 'Memuji keberanian Anda menyegel alat berat tambang ilegal di perbatasan Kalimantan.',
    catatanNetral: 'Mengawasi dampak tambang terhadap sungai dan desa warga.',
    catatanTolak: 'Mengungkap dugaan setoran tambang ilegal dalam daftar kritik publik.',
  },
  {
    id: 'msy_13',
    nama: 'Datuk H. Syahrul Ramadhan',
    jabatan: 'Ketua Lembaga Adat Melayu Pesisir Selat Malaka',
    instansi: 'Lembaga Adat Melayu Sumatera Utara',
    bobotPengaruh: 'Menengah',
    offset: 2,
    boostFlags: ['binter_teladan', 'tegas_penyelundup'],
    catatanDukung: 'Menyokong penjagaan kedaulatan selat tanpa mengusik kampung nelayan tradisional.',
    catatanNetral: 'Menerima koordinasi sosial dengan jajaran Kodam I.',
    catatanTolak: 'Menjaga jarak karena isu pembebasan lahan proyek pangkalan.',
  },
  {
    id: 'msy_14',
    nama: 'Prof. Dr. Anak Agung Gde Putra',
    jabatan: 'Ketua Forum Rektor Universitas Pertahanan & Ilmu Sosial',
    instansi: 'Konsorsium Akademisi Kebangsaan',
    bobotPengaruh: 'Kuat',
    offset: 1,
    boostFlags: ['alutsista_mandiri', 'fast_track_brigjen'],
    catatanDukung: 'Mengutip kajian peperangan siber dan visi Tri-Matra Anda dalam forum ilmiah.',
    catatanNetral: 'Menimbang kontribusi intelektual para perwira tinggi.',
    catatanTolak: 'Mengkritisi politisasi kampus dan pencapaian pangkat lewat patronase.',
  },
  {
    id: 'msy_15',
    nama: 'Siti Aisyah Kartika, S.E.',
    jabatan: 'Koordinator Forum Ibu Rumah Tangga & UMKM Keluarga Prajurit',
    instansi: 'Komunitas Ekonomi Mandiri Keluarga Sipil-Militer',
    bobotPengaruh: 'Menengah',
    offset: 3,
    boostFlags: ['usaha_halal_keluarga', 'agribisnis_halal_keluarga', 'nikah_sederhana_bersih'],
    catatanDukung: 'Menjadikan keteladanan hidup bersahaja dan usaha halal keluarga Anda inspirasi warga.',
    catatanNetral: 'Berinteraksi positif dalam kegiatan sosial kemasyarakatan.',
    catatanTolak: 'Merasa terasing akibat kesenjangan gaya hidup mewah oknum pejabat.',
  },
  {
    id: 'msy_16',
    nama: 'Dr. Bhima Yudhistira Putra',
    jabatan: 'Direktur Riset Anggaran & Ekonomi Pertahanan Publik',
    instansi: 'Center for Public Budget Integrity',
    bobotPengaruh: 'Kuat',
    offset: 0,
    preferIntegrity: true,
    boostFlags: ['alutsista_mandiri', 'jaga_dana_latihan'],
    penaltyFlags: ['korupsi_satelit_mabes', 'alutsista_rentan'],
    catatanDukung: 'Menghitung penghematan triliunan rupiah negara dari penolakan mark-up kontrak Anda.',
    catatanNetral: 'Menganalisis postur belanja pertahanan secara data kuantitatif.',
    catatanTolak: 'Mempublikasikan laporan kerugian negara atas kontrak satelit bermasalah.',
  },
  {
    id: 'msy_17',
    nama: 'Bagas Adhi Nugraha',
    jabatan: 'Ketua Aliansi Badan Eksekutif Mahasiswa (BEM) Nusantara',
    instansi: 'Aliansi Mahasiswa Indonesia',
    bobotPengaruh: 'Kuat',
    offset: -1,
    preferIntegrity: true,
    boostFlags: ['benteng_netralitas', 'meritokrasi_murni'],
    penaltyFlags: ['koalisi_jegal_matra', 'langgar_netralitas'],
    catatanDukung: 'Mengakui Anda sebagai jenderal bersih yang menjaga jarak dari permainan oligarki.',
    catatanNetral: 'Mengawal isu supremasi sipil dan profesionalisme TNI.',
    catatanTolak: 'Menggelar aksi unjuk rasa menolak figur yang diusung koalisi oligarki.',
  },
  {
    id: 'msy_18',
    nama: 'H. Rusdianto Karomah',
    jabatan: 'Ketua Asosiasi Petani & Nelayan Perbatasan NKRI',
    instansi: 'Forum Rakyat Perbatasan (Nunukan–Atambua–Natuna)',
    bobotPengaruh: 'Menengah',
    offset: 3,
    boostFlags: ['tegas_penyelundup', 'tutup_tambang_ilegal'],
    catatanDukung: 'Berterima kasih karena pos perbatasan bersih dari pungli penyelundup dan cukong.',
    catatanNetral: 'Menghormati kehadiran TNI menjaga batas wilayah.',
    catatanTolak: 'Mengeluh karena maraknya beking penyelundup dan tambang ilegal.',
  },
  {
    id: 'msy_19',
    nama: 'dr. Ratna Puspitasari, Sp.JP.',
    jabatan: 'Ketua Ikatan Tenaga Medis Relawan Bencana & RS Daerah',
    instansi: 'Perhimpunan Medis Tanggap Darurat',
    bobotPengaruh: 'Menengah',
    offset: 2,
    boostFlags: ['pahlawan_evakuasi', 'tolak_amplop_rs'],
    catatanDukung: 'Mengingat kesigapan tim Anda mengevakuasi lansia dan mengirim stok obat pedalaman.',
    catatanNetral: 'Mendukung operasi kemanusiaan terpadu di wilayah bencana.',
    catatanTolak: 'Kritis bila anggaran logistik kemanusiaan tersendat.',
  },
  {
    id: 'msy_20',
    nama: 'Romo Franziskus Xaverius Susilo',
    jabatan: 'Tokoh Kemanusiaan & Pemantau Etika Publik Nasional',
    instansi: 'Forum Moral Bangsa',
    bobotPengaruh: 'Kuat',
    offset: 1,
    preferIntegrity: true,
    boostFlags: ['pengorbanan_keluarga_bersih', 'meritokrasi_murni'],
    catatanDukung: 'Menghormati konsistensi nurani Anda di tengah tekanan kebutuhan pribadi dan kekuasaan.',
    catatanNetral: 'Menyerukan integritas bagi seluruh calon pimpinan TNI.',
    catatanTolak: 'Menyesalkan pengorbanan moral demi ambisi kekuasaan.',
  },
  {
    id: 'msy_21',
    nama: 'Ahmad Hanafi Rais, M.A.',
    jabatan: 'Pemimpin Redaksi Majalah Investigasi Nasional',
    instansi: 'Pers Investigasi Independen',
    bobotPengaruh: 'Sangat Kuat',
    offset: -1,
    preferIntegrity: true,
    penaltyFlags: ['korupsi_satelit_mabes', 'korupsi_pangkalan_medan', 'koalisi_jegal_matra'],
    catatanDukung: 'Menulis profil positif tentang ketegasan Anda menyingkirkan makelar alutsista.',
    catatanNetral: 'Menelusuri rekam jejak seluruh kandidat Panglima TNI secara imbang.',
    catatanTolak: 'Menerbitkan laporan utama menyoroti jejak transaksi gelap dan nepotisme.',
  },
  {
    id: 'msy_22',
    nama: 'H. Deden Hidayat, S.Pd.',
    jabatan: 'Ketua Forum Masyarakat Desa Penyangga Proyek Strategis',
    instansi: 'Paguyuban Warga Adat & Agraria',
    bobotPengaruh: 'Menengah',
    offset: 1,
    boostFlags: ['binter_teladan'],
    penaltyFlags: ['beking_nikel', 'korupsi_industri_sby'],
    catatanDukung: 'Membela nama Anda karena menolak menurunkan pasukan untuk penggusuran paksa.',
    catatanNetral: 'Mengharapkan penyelesaian ganti rugi lahan yang bermartabat.',
    catatanTolak: 'Menyimpan luka akibat intimidasi lahan oleh aparat bersenjata.',
  },
];

const BAWAHAN_SEEDS: RosterSeed[] = [
  {
    id: 'bwh_1',
    nama: 'Letjen TNI Teguh Wibisono',
    jabatan: 'Panglima Komando Gabungan Wilayah / Wakasad Pendamping',
    instansi: 'Mabes TNI / Mabesad',
    bobotPengaruh: 'Sangat Kuat',
    offset: 3,
    boostFlags: ['meritokrasi_murni', 'branch_prestasi_pamen'],
    catatanDukung: 'Siap menjalankan seluruh direktif operasi gabungan tanpa keraguan.',
    catatanNetral: 'Menjalankan perintah komando secara prosedural.',
    catatanTolak: 'Keberatan dengan instruksi bermuatan politik fraksi.',
  },
  {
    id: 'bwh_2',
    nama: 'Mayjen TNI Arifin Jaya',
    jabatan: 'Kepala Staf Kodam (Kasdam) / Komandan Divisi Tempur',
    instansi: 'Komando Daerah Militer',
    bobotPengaruh: 'Sangat Kuat',
    offset: 2,
    boostFlags: ['jaga_dana_latihan'],
    catatanDukung: 'Menjadi tangan kanan andal menjaga disiplin staf dan kesiapan tempur.',
    catatanNetral: 'Mengawal administrasi markas sesuai aturan dinas.',
    catatanTolak: 'Tertekan oleh intervensi titipan jabatan dan pemotongan hak satuan.',
  },
  {
    id: 'bwh_3',
    nama: 'Brigjen TNI Surya Baskara',
    jabatan: 'Komandan Korem Tipe A & Komandan Satgas Zeni',
    instansi: 'Komando Resor Militer Strategis',
    bobotPengaruh: 'Kuat',
    offset: 2,
    boostFlags: ['pahlawan_evakuasi', 'benteng_netralitas'],
    catatanDukung: 'Menggerakkan seluruh Kodim jajaran mendukung penuh komando Anda.',
    catatanNetral: 'Melaksanakan pembinaan teritorial wilayah sesuai direktif.',
    catatanTolak: 'Moral menurun akibat isu pelanggaran netralitas.',
  },
  {
    id: 'bwh_4',
    nama: 'Kolonel Inf. Eko Prasetyo',
    jabatan: 'Asisten Operasi (Asops) Kasdam / Pasiops Pilihan',
    instansi: 'Staf Operasi Kodam',
    bobotPengaruh: 'Kuat',
    offset: 3,
    boostFlags: ['jaga_dana_latihan', 'meritokrasi_murni'],
    catatanDukung: 'Setia sejak Anda membela meritokrasi penempatan perwira muda.',
    catatanNetral: 'Menyusun rencana latihan dan pergeseran pasukan.',
    catatanTolak: 'Kecewa karena posisi operasional diisi kandidat titipan.',
  },
  {
    id: 'bwh_5',
    nama: 'Kolonel Cke. Hendra Kurniawan',
    jabatan: 'Kepala Perhubungan & Sandi Komando (Kahubdam)',
    instansi: 'Perhubungan Kodam',
    bobotPengaruh: 'Kuat',
    offset: 2,
    boostFlags: ['alutsista_mandiri'],
    catatanDukung: 'Menjamin jaringan komunikasi radio taktis bebas dari sabotase siber.',
    catatanNetral: 'Memelihara perangkat sandi satuan tetap aktif.',
    catatanTolak: 'Kesulitan bekerja akibat pengadaan alat komunikasi berkualitas rendah.',
  },
  {
    id: 'bwh_6',
    nama: 'Letkol Inf. Bagus Santosa',
    jabatan: 'Kepala Staf Korem (Kasrem) / Mantan Pasiops Batalyon',
    instansi: 'Markas Korem Strategis',
    bobotPengaruh: 'Kuat',
    offset: 1,
    boostFlags: ['ajudan_bupati_bersih', 'ajudan_gubernur_bersih'],
    catatanDukung: 'Mengawal ketat transparansi administrasi dan logistik komando.',
    catatanNetral: 'Menjaga kelancaran koordinasi staf harian.',
    catatanTolak: 'Jengkel karena temuan audit tidak kunjung dibenahi.',
  },
  {
    id: 'bwh_7',
    nama: 'Letkol Cke. Danang Setiawan',
    jabatan: 'Kepala Pengujian Teknis & Siber Alutsista',
    instansi: 'Tim Penguji Teknis TNI AD',
    bobotPengaruh: 'Kuat',
    offset: 2,
    boostFlags: ['alutsista_mandiri', 'alutsista_uji'],
    penaltyFlags: ['alutsista_rentan'],
    catatanDukung: 'Menghormati keberanian Anda memveto radar rentan penyadapan.',
    catatanNetral: 'Melakukan uji teknis berdasarkan standar laboratorium.',
    catatanTolak: 'Frustrasi karena rekomendasi keamanan siber diabaikan demi komisi.',
  },
  {
    id: 'bwh_8',
    nama: 'Mayor Inf. Rahmat Hidayat',
    jabatan: 'Kepala Staf Kodim (Kasdim) & Koordinator Pengawasan Wilayah',
    instansi: 'Komando Distrik Militer',
    bobotPengaruh: 'Kuat',
    offset: 2,
    boostFlags: ['benteng_netralitas', 'binter_teladan'],
    catatanDukung: 'Melaksanakan perintah netralitas dan penertiban administrasi dalam hitungan hari.',
    catatanNetral: 'Mengkoordinasikan kinerja para Danramil.',
    catatanTolak: 'Merasa terbebani tekanan politik lokal yang diarahkan ke Kodim.',
  },
  {
    id: 'bwh_9',
    nama: 'Mayor Inf. Andi Pratama',
    jabatan: 'Wakil Komandan Batalyon Raider / Pasukan Pemukul',
    instansi: 'Batalyon Infanteri Raider',
    bobotPengaruh: 'Kuat',
    offset: 3,
    boostFlags: ['branch_militer_prestasi', 'pembebas_sandera'],
    catatanDukung: 'Berdiri di barisan terdepan membela kehormatan batalyon di bawah komando Anda.',
    catatanNetral: 'Menjaga kesiapsiagaan tempur satuan.',
    catatanTolak: 'Kecewa akibat hak amunisi latihan dan perlengkapan dipotong.',
  },
  {
    id: 'bwh_10',
    nama: 'Kapten Inf. Irfan Hakim',
    jabatan: 'Komandan Kompi Raider Penyerbu / Regu Infiltrasi',
    instansi: 'Kompi Pemukul Batalyon',
    bobotPengaruh: 'Kuat',
    offset: 4,
    boostFlags: ['pembebas_sandera', 'jaga_dana_latihan'],
    catatanDukung: 'Percaya penuh pada strategi senyap Anda yang selalu menjaga nyawa anggota.',
    catatanNetral: 'Siap menjalankan tugas kompi di medan apa pun.',
    catatanTolak: 'Kehilangan kepercayaan akibat perintah ceroboh di medan kontak.',
  },
  {
    id: 'bwh_11',
    nama: 'Kapten Inf. Deni Kurniawan',
    jabatan: 'Perwira Seksi Logistik & Kesehatan Satgas',
    instansi: 'Staf Logistik Satuan',
    bobotPengaruh: 'Menengah',
    offset: 1,
    penaltyFlags: ['korupsi_heli_papua', 'korupsi_bbm_awal'],
    catatanDukung: 'Menjamin setiap pos terpencil mendapat obat, pangan, dan munisi penuh.',
    catatanNetral: 'Mengelola distribusi perbekalan sesuai daftar kontrak.',
    catatanTolak: 'Kesal karena jatah logistik dan BBM anggota bocor ke tangan broker.',
  },
  {
    id: 'bwh_12',
    nama: 'Kapten Inf. Sujono',
    jabatan: 'Komandan Koramil Kota (Danramil) — Sektor Teritorial',
    instansi: 'Koramil Kota / Wilayah',
    bobotPengaruh: 'Menengah',
    offset: 1,
    boostFlags: ['benteng_netralitas', 'binter_teladan'],
    penaltyFlags: ['langgar_netralitas'],
    catatanDukung: 'Lega dan bangga bertugas tanpa harus melanggar netralitas pemilu.',
    catatanNetral: 'Menjalankan pembinaan wilayah di tingkat kecamatan.',
    catatanTolak: 'Tertekan dipaksa memobilisasi warga untuk kandidat politik tertentu.',
  },
  {
    id: 'bwh_13',
    nama: 'Kapten Inf. Bima Sakti',
    jabatan: 'Komandan Kompi Pengamanan & Penyekat Wilayah',
    instansi: 'Kompi Senapan Batalyon',
    bobotPengaruh: 'Menengah',
    offset: 2,
    boostFlags: ['binter_teladan'],
    catatanDukung: 'Menghormati keberanian Anda memimpin langsung musyawarah warga di garis depan.',
    catatanNetral: 'Menjaga barikade dan ketertiban lapangan.',
    catatanTolak: 'Enggan menurunkan pasukan untuk penggusuran korporasi.',
  },
  {
    id: 'bwh_14',
    nama: 'Letda Inf. Arman Maulana',
    jabatan: 'Komandan Peleton Evakuasi & Pasukan Muda',
    instansi: 'Peleton Tempur Batalyon',
    bobotPengaruh: 'Menengah',
    offset: 3,
    boostFlags: ['pahlawan_evakuasi', 'anti_nepotisme_ton'],
    catatanDukung: 'Menjadikan kepemimpinan Anda panutan utama para perwira remaja.',
    catatanNetral: 'Menjalankan perintah komandan kompi secara disiplin.',
    catatanTolak: 'Patah semangat melihat promosi senioritas dikalahkan nepotisme.',
  },
  {
    id: 'bwh_15',
    nama: 'Peltu Heru Santoso',
    jabatan: 'Bintara Seksi Operasi (Basiops) & Pelatih Lapangan',
    instansi: 'Staf Operasi Batalyon',
    bobotPengaruh: 'Menengah',
    offset: 2,
    boostFlags: ['jaga_dana_latihan'],
    catatanDukung: 'Sangat bersemangat menyiapkan peta taktis karena jatah peluru latihan tidak dipotong.',
    catatanNetral: 'Mengurus jadwal latihan dan administrasi pergeseran pasukan.',
    catatanTolak: 'Mengeluh karena program latihan tempur dikebiri demi seremonial.',
  },
  {
    id: 'bwh_16',
    nama: 'Pelda Slamet Riyadi',
    jabatan: 'Bintara Tata Usaha & Urusan Dalam (Batuud)',
    instansi: 'Administrasi Kompi',
    bobotPengaruh: 'Menengah',
    offset: 1,
    boostFlags: ['bina_bintara_senior'],
    catatanDukung: 'Menjaga arsip logistik dan kesejahteraan prajurit kompi tanpa cela.',
    catatanNetral: 'Mengendalikan administrasi personel dan gudang kompi.',
    catatanTolak: 'Tertekan oleh permintaan tanda tangan nota penerimaan barang fiktif.',
  },
  {
    id: 'bwh_17',
    nama: 'Serma Mulyadi',
    jabatan: 'Koordinator Bintara Pembina Desa (Babinsa)',
    instansi: 'Jajaran Babinsa Desa',
    bobotPengaruh: 'Kuat',
    offset: 2,
    boostFlags: ['benteng_netralitas', 'binter_teladan'],
    catatanDukung: 'Membawa rasa hormat warga desa kepada Anda berkat keberpihakan kepada rakyat.',
    catatanNetral: 'Melaksanakan deteksi dini dan pendampingan desa binaan.',
    catatanTolak: 'Ditekan warga desa karena aparat membekingi pengembang/tambang.',
  },
  {
    id: 'bwh_18',
    nama: 'Serka Agus Supriyanto',
    jabatan: 'Bintara Peleton Senior (Baton) — Pengawal Awal Karier',
    instansi: 'Kompi Senapan B',
    bobotPengaruh: 'Menengah',
    offset: 4,
    boostFlags: ['bina_bintara_senior', 'audit_peleton_bersih'],
    catatanDukung: 'Sangat setia setelah Anda menyelesaikan problem gudang secara bermartabat.',
    catatanNetral: 'Menjalankan tugas pembinaan anggota baru di barak.',
    catatanTolak: 'Kecewa berat akibat pemotongan jatah makan dan BBM peleton.',
  },
  {
    id: 'bwh_19',
    nama: 'Sertu Ilham Fauzi',
    jabatan: 'Bintara Kesehatan & Operator Radio Darurat Lapangan',
    instansi: 'Tim Kesehatan & Komunikasi Kompi',
    bobotPengaruh: 'Menengah',
    offset: 2,
    boostFlags: ['pahlawan_evakuasi'],
    catatanDukung: 'Mengingat perjuangan bersama mengevakuasi warga Aceh dan korban bencana.',
    catatanNetral: 'Menjaga jaringan komunikasi posko tetap siap pakai.',
    catatanTolak: 'Terpukul ketika pos terdepan kekurangan obat akibat korupsi carter heli.',
  },
  {
    id: 'bwh_20',
    nama: 'Praka Riko Firmansyah',
    jabatan: 'Perwakilan Tamtama & Prajurit Penjaga Pos Perbatasan',
    instansi: 'Regu Senjata Bantuan & Tamtama',
    bobotPengaruh: 'Menengah',
    offset: 1,
    boostFlags: ['jaga_dana_latihan', 'tegas_penyelundup', 'nikah_sederhana_bersih'],
    penaltyFlags: ['korupsi_bbm_awal', 'korupsi_medis_keluarga', 'beking_tambang'],
    catatanDukung: 'Menghormati komandan yang hidup bersahaja dan membela keselamatan prajurit.',
    catatanNetral: 'Patuh menjalankan tugas jaga pos sesuai perintah atasan.',
    catatanTolak: 'Muak melihat truk rusak karena suku cadang palsu dan penjagaan tambang ilegal.',
  },
  {
    id: 'bwh_early_1',
    nama: 'Serda Dwi Cahyono',
    jabatan: 'Komandan Regu Pengintai 1 (Danru 1)',
    instansi: 'Peleton 2 — Kompi Senapan B',
    bobotPengaruh: 'Menengah',
    offset: 3,
    boostFlags: ['tegas_penyelundup', 'audit_peleton_bersih'],
    penaltyFlags: ['terima_upeti_pamtas'],
    catatanDukung: 'Tumbuh dari Danru muda di peleton Anda hingga menjadi pengawal senior yang loyal.',
    catatanNetral: 'Menjaga kesiapan regu pengintai dan patroli wilayah.',
    catatanTolak: 'Merasa dikhianati ketika pos perbatasan berkompromi dengan penyelundup.',
  },
];

const SEEDS_BY_SLOT: Record<RosterBuildContext['slotId'], RosterSeed[]> = {
  elit_parlemen: ELIT_POLITIK_SEEDS,
  atasan: ATASAN_SEEDS,
  pengusaha: PENGUSAHA_SEEDS,
  sejawat: SEJAWAT_SEEDS,
  masyarakat: MASYARAKAT_SEEDS,
  bawahan: BAWAHAN_SEEDS,
};

interface ProgressionRule {
  minRank: number;
  unlockFlags?: string[];
  minRankWithFlag?: number;
  asal: string;
  perjalanan: 'Dari Awal Hingga Kini' | 'Kenalan Tengah Jalan' | 'Jaringan Tingkat Tinggi';
  evolveNama?: (rankIndex: number, flags: string[]) => string;
  evolveJabatan?: (rankIndex: number, flags: string[]) => string;
}

const PROGRESSION_RULES: Record<string, ProgressionRule> = {
  // ---- ELIT POLITIK & KEPALA DAERAH ----
  pol_local_1: {
    minRank: 3,
    asal: 'Kenalan Sejak Awal (Letda — Pos Perbatasan)',
    perjalanan: 'Dari Awal Hingga Kini',
    evolveJabatan: (r) =>
      r >= 8
        ? 'Ketua Asosiasi Pemerintah Kecamatan Perbatasan (Kenalan Sejak Letda)'
        : 'Camat Wilayah Penyangga Pos & Tokoh Kecamatan',
  },
  pol_local_2: {
    minRank: 3,
    asal: 'Kenalan Sejak Awal (Letda — Karawang)',
    perjalanan: 'Dari Awal Hingga Kini',
    evolveJabatan: (r) =>
      r >= 9
        ? 'Politisi Senior DPR Provinsi / Mantan DPRD Karawang (Kenalan Sejak Letda)'
        : 'Anggota DPRD Kabupaten Karawang (Komisi Infrastruktur)',
  },
  pol_17: {
    minRank: 7,
    minRankWithFlag: 5,
    unlockFlags: ['branch_ajudan_bupati'],
    asal: 'Kenalan Tengah Jalan (Ajudan Bupati / Dandim)',
    perjalanan: 'Kenalan Tengah Jalan',
  },
  pol_18: {
    minRank: 7,
    minRankWithFlag: 5,
    unlockFlags: ['branch_ajudan_bupati'],
    asal: 'Kenalan Tengah Jalan (Kapten — Ajudan / Karawang)',
    perjalanan: 'Kenalan Tengah Jalan',
  },
  pol_19: {
    minRank: 7,
    asal: 'Kenalan Tengah Jalan (Letkol — Forkopimda Kalimantan)',
    perjalanan: 'Kenalan Tengah Jalan',
  },
  pol_15: {
    minRank: 7,
    asal: 'Kenalan Tengah Jalan (Letkol — Makassar/Sulsel)',
    perjalanan: 'Kenalan Tengah Jalan',
  },
  pol_12: {
    minRank: 8,
    minRankWithFlag: 5,
    unlockFlags: ['branch_ajudan_gubernur'],
    asal: 'Kenalan Jalur Ajudan Gubernur / Kolonel',
    perjalanan: 'Kenalan Tengah Jalan',
  },
  pol_16: {
    minRank: 8,
    asal: 'Kenalan Tengah Jalan (Kolonel — Sektor Perbatasan)',
    perjalanan: 'Kenalan Tengah Jalan',
  },
  pol_6: { minRank: 8, asal: 'Kenalan Rapat Kerja Senayan (Kolonel)', perjalanan: 'Jaringan Tingkat Tinggi' },
  pol_7: { minRank: 8, asal: 'Kenalan Komisi I DPR (Kolonel)', perjalanan: 'Jaringan Tingkat Tinggi' },
  pol_8: { minRank: 8, asal: 'Kenalan Komisi I DPR (Kolonel)', perjalanan: 'Jaringan Tingkat Tinggi' },
  pol_9: { minRank: 8, asal: 'Kenalan Pembahasan Anggaran (Kolonel)', perjalanan: 'Jaringan Tingkat Tinggi' },
  pol_10: { minRank: 8, asal: 'Kenalan Komisi I DPR (Kolonel)', perjalanan: 'Jaringan Tingkat Tinggi' },
  pol_11: { minRank: 8, asal: 'Kenalan Komisi I DPR (Kolonel)', perjalanan: 'Jaringan Tingkat Tinggi' },
  pol_13: {
    minRank: 9,
    minRankWithFlag: 5,
    unlockFlags: ['branch_ajudan_gubernur'],
    asal: 'Kenalan Tingkat Pati (Brigjen Kasdam Surabaya)',
    perjalanan: 'Jaringan Tingkat Tinggi',
  },
  pol_20: { minRank: 9, asal: 'Kenalan Tingkat Pati (Brigjen Kasdam Surabaya)', perjalanan: 'Jaringan Tingkat Tinggi' },
  pol_1: { minRank: 8, asal: 'Kenalan Tingkat Kolonel/Pati (Kemhan RI)', perjalanan: 'Jaringan Tingkat Tinggi' },
  pol_2: {
    minRank: 10,
    minRankWithFlag: 8,
    unlockFlags: ['branch_ajudan_presiden'],
    asal: 'Kenalan Lingkaran Istana (Ajudan Presiden / Mayjen)',
    perjalanan: 'Jaringan Tingkat Tinggi',
  },
  pol_22: {
    minRank: 10,
    minRankWithFlag: 8,
    unlockFlags: ['branch_ajudan_presiden', 'branch_ajudan_gubernur'],
    asal: 'Kenalan Proyek Strategis & Istana (Kolonel/Pati)',
    perjalanan: 'Jaringan Tingkat Tinggi',
  },
  pol_14: { minRank: 10, asal: 'Kenalan Tingkat Mayjen (Pangdam Sumut)', perjalanan: 'Jaringan Tingkat Tinggi' },
  pol_3: { minRank: 10, asal: 'Kenalan Tingkat Pati (Kemenko Polkam)', perjalanan: 'Jaringan Tingkat Tinggi' },
  pol_4: { minRank: 9, asal: 'Kenalan Evaluasi Anggaran Pati (Kemenkeu)', perjalanan: 'Jaringan Tingkat Tinggi' },
  pol_5: { minRank: 9, asal: 'Kenalan Koordinasi Wilayah Pati (Kemendagri)', perjalanan: 'Jaringan Tingkat Tinggi' },
  pol_21: { minRank: 10, asal: 'Kenalan Bursa Pimpinan Puncak (Mayjen–Jenderal)', perjalanan: 'Jaringan Tingkat Tinggi' },

  // ---- ATASAN & PURNAWIRAWAN ----
  ats_early_1: {
    minRank: 3,
    asal: 'Kenalan Sejak Awal (Letda — Danki Pertama)',
    perjalanan: 'Dari Awal Hingga Kini',
    evolveNama: (r) =>
      r >= 9
        ? 'Kolonel Inf. (Purn.) Rony Firmansyah'
        : r >= 7
          ? 'Letkol Inf. Rony Firmansyah'
          : r >= 5
            ? 'Mayor Inf. Rony Firmansyah'
            : 'Kapten Inf. Rony Firmansyah',
    evolveJabatan: (r) =>
      r >= 9
        ? 'Mantan Danki Pertama Anda (Purnawirawan Senior)'
        : r >= 5
          ? 'Perwira Staf Kodam — Mantan Danki Kompi B Anda'
          : 'Komandan Kompi Senapan B (Danki Pertama)',
  },
  ats_19: {
    minRank: 3,
    asal: 'Kenalan Sejak Awal (Letda — Danyon Pertama)',
    perjalanan: 'Dari Awal Hingga Kini',
    evolveNama: (r) =>
      r >= 9
        ? 'Brigjen TNI (Purn.) Dharmawan Putra'
        : r >= 5
          ? 'Kolonel Inf. Dharmawan Putra'
          : 'Letkol Inf. Dharmawan Putra',
    evolveJabatan: (r) =>
      r >= 9
        ? 'Mantan Danyon Pertama & Ketua Paguyuban Purnawirawan'
        : r >= 5
          ? 'Senior Pembina Kodam (Eks Danyon Pertama Anda)'
          : 'Komandan Batalyon Pertama Anda',
  },
  ats_11: {
    minRank: 0,
    asal: 'Kenalan Sejak Akademi Militer',
    perjalanan: 'Dari Awal Hingga Kini',
    evolveNama: (r) =>
      r >= 9 ? 'Mayjen TNI (Purn.) Hendri Gunawan' : 'Mayjen TNI Hendri Gunawan',
    evolveJabatan: (r) =>
      r >= 9
        ? 'Mantan Gubernur Akmil & Penasihat Senior Mabes'
        : 'Gubernur Akademi Militer (Akmil)',
  },
  ats_17: {
    minRank: 0,
    asal: 'Kenalan Sejak Awal (Danmentar / Pengasuh)',
    perjalanan: 'Dari Awal Hingga Kini',
    evolveNama: (r) =>
      r >= 9
        ? 'Mayjen TNI Bambang Sutrisno'
        : r >= 5
          ? 'Brigjen TNI Bambang Sutrisno'
          : 'Kolonel Inf. Bambang Sutrisno',
    evolveJabatan: (r) =>
      r >= 9
        ? 'Asisten Personel (Aspers) Kasad'
        : r >= 5
          ? 'Kepala Staf Personel / Pembina Pendidikan'
          : 'Komandan Resimen Taruna (Danmentar)',
  },
  ats_20: {
    minRank: 4,
    asal: 'Kenalan Tengah Jalan (Lettu — Operasi Aceh)',
    perjalanan: 'Kenalan Tengah Jalan',
    evolveNama: (r) =>
      r >= 8 ? 'Brigjen TNI Wibowo Kusumo' : 'Kolonel Inf. Wibowo Kusumo',
    evolveJabatan: (r) =>
      r >= 8
        ? 'Mantan Danrem Aceh & Tim Pakar Mabesad'
        : 'Komandan Korem / Dansatgas Operasi Aceh',
  },
  ats_12: {
    minRank: 7,
    minRankWithFlag: 5,
    unlockFlags: ['branch_ajudan_gubernur'],
    asal: 'Kenalan Tengah Jalan (Pangdam Pembina Wilayah)',
    perjalanan: 'Kenalan Tengah Jalan',
    evolveNama: (r) =>
      r >= 10 ? 'Mayjen TNI (Purn.) Wahyu Indrawan' : 'Mayjen TNI Wahyu Indrawan',
    evolveJabatan: (r) =>
      r >= 10 ? 'Mantan Pangdam Pembina Anda' : 'Panglima Kodam Pembina Wilayah',
  },
  ats_16: { minRank: 8, asal: 'Kenalan Pendidikan Sesko TNI (Kolonel)', perjalanan: 'Kenalan Tengah Jalan' },
  ats_10: {
    minRank: 10,
    minRankWithFlag: 8,
    unlockFlags: ['branch_ajudan_presiden'],
    asal: 'Kenalan Atasan Istana (Kolonel Ajudan Presiden / Pati)',
    perjalanan: 'Jaringan Tingkat Tinggi',
  },
  ats_8: { minRank: 9, asal: 'Kenalan Dewan Pertimbangan Pati (Brigjen)', perjalanan: 'Jaringan Tingkat Tinggi' },
  ats_9: { minRank: 9, asal: 'Kenalan Staf Strategis Mabes (Brigjen)', perjalanan: 'Jaringan Tingkat Tinggi' },
  ats_13: { minRank: 9, asal: 'Kenalan Pengawasan Mabesad (Brigjen–Mayjen)', perjalanan: 'Jaringan Tingkat Tinggi' },
  ats_14: { minRank: 9, asal: 'Kenalan Jaringan Purnawirawan Pati', perjalanan: 'Jaringan Tingkat Tinggi' },
  ats_15: { minRank: 9, asal: 'Kenalan Operasi Gabungan Pati (Brigjen–Mayjen)', perjalanan: 'Jaringan Tingkat Tinggi' },
  ats_18: { minRank: 9, asal: 'Kenalan Mabes TNI (Brigjen Kasdam)', perjalanan: 'Jaringan Tingkat Tinggi' },
  ats_1: { minRank: 10, asal: 'Kenalan Forum Purnawirawan Puncak (Mayjen–Jenderal)', perjalanan: 'Jaringan Tingkat Tinggi' },
  ats_2: { minRank: 10, asal: 'Kenalan Sesepuh TNI AD (Mayjen–Jenderal)', perjalanan: 'Jaringan Tingkat Tinggi' },
  ats_3: { minRank: 10, asal: 'Kenalan Pimpinan Tertinggi TNI (Mayjen–Jenderal)', perjalanan: 'Jaringan Tingkat Tinggi' },
  ats_4: { minRank: 8, asal: 'Kenalan Pimpinan Matra Darat (Kolonel–Jenderal)', perjalanan: 'Jaringan Tingkat Tinggi' },
  ats_5: { minRank: 10, asal: 'Kenalan Purnawirawan Intelijen Bintang 4', perjalanan: 'Jaringan Tingkat Tinggi' },
  ats_6: { minRank: 9, asal: 'Kenalan Forum PPAD Bintang 3–4', perjalanan: 'Jaringan Tingkat Tinggi' },
  ats_7: { minRank: 10, asal: 'Kenalan Purnawirawan Senior Kabinet', perjalanan: 'Jaringan Tingkat Tinggi' },
  ats_21: { minRank: 11, asal: 'Kenalan Persaingan Lintas Matra (Letjen–Jenderal)', perjalanan: 'Jaringan Tingkat Tinggi' },
  ats_22: { minRank: 11, asal: 'Kenalan Persaingan Lintas Matra (Letjen–Jenderal)', perjalanan: 'Jaringan Tingkat Tinggi' },

  // ---- PENGUSAHA & KONGLOMERAT ----
  pgh_local_1: {
    minRank: 3,
    asal: 'Kenalan Sejak Awal (Letda — Bengkel Satuan)',
    perjalanan: 'Dari Awal Hingga Kini',
    evolveJabatan: (r) =>
      r >= 8
        ? 'Pemilik Jaringan Bengkel & Pengadaan Kendaraan Wilayah (Sejak Letda)'
        : 'Pemilik Bengkel & Pemasok Suku Cadang Truk Satuan',
  },
  pgh_local_2: {
    minRank: 3,
    asal: 'Kenalan Sejak Awal (Letda — Perbatasan Pamtas)',
    perjalanan: 'Dari Awal Hingga Kini',
    evolveJabatan: (r) =>
      r >= 8
        ? 'Pemodal Besar Tambang & Logistik Lintas Batas (Kenalan Sejak Letda)'
        : 'Pemodal Tambang & Pembalakan Kayu Perbatasan',
  },
  pgh_20: {
    minRank: 3,
    asal: 'Kenalan Sejak Awal (Letda — Koperasi Satuan)',
    perjalanan: 'Dari Awal Hingga Kini',
    evolveJabatan: (r) =>
      r >= 9
        ? 'Koordinator Pengusaha Rekanan Koperasi & Pengadaan TNI'
        : r >= 6
          ? 'Rekanan Logistik & Katering Satuan Menengah'
          : 'Pemasok Sembako & Kebutuhan Koperasi Peleton',
  },
  pgh_7: { minRank: 6, asal: 'Kenalan Tengah Jalan (Mayor — Carter Heli Papua)', perjalanan: 'Kenalan Tengah Jalan' },
  pgh_3: { minRank: 7, asal: 'Kenalan Tengah Jalan (Letkol — Tambang Nikel)', perjalanan: 'Kenalan Tengah Jalan' },
  pgh_19: { minRank: 9, minRankWithFlag: 5, unlockFlags: ['branch_ajudan_bupati', 'branch_ajudan_gubernur'], asal: 'Kenalan Tengah Jalan (Sumatera / Proyek Daerah)', perjalanan: 'Kenalan Tengah Jalan' },
  pgh_4: { minRank: 8, minRankWithFlag: 5, unlockFlags: ['branch_ajudan_gubernur'], asal: 'Kenalan Kawasan Industri (Ajudan Gubernur / Kolonel)', perjalanan: 'Kenalan Tengah Jalan' },
  pgh_5: { minRank: 8, minRankWithFlag: 5, unlockFlags: ['branch_ajudan_bupati', 'branch_ajudan_gubernur'], asal: 'Kenalan Infrastruktur & Hibah Daerah', perjalanan: 'Kenalan Tengah Jalan' },
  pgh_13: { minRank: 6, asal: 'Kenalan Logistik Darurat (Mayor–Mayjen)', perjalanan: 'Kenalan Tengah Jalan' },
  pgh_1: { minRank: 8, asal: 'Kenalan Konsorsium Alutsista (Kolonel–Jenderal)', perjalanan: 'Jaringan Tingkat Tinggi' },
  pgh_2: { minRank: 8, asal: 'Kenalan Pengadaan Radar/Satelit (Kolonel–Jenderal)', perjalanan: 'Jaringan Tingkat Tinggi' },
  pgh_6: { minRank: 9, asal: 'Kenalan Lingkaran Industri Nasional (Pati)', perjalanan: 'Jaringan Tingkat Tinggi' },
  pgh_8: { minRank: 8, asal: 'Kenalan Konglomerat Energi Kalimantan (Kolonel–Pati)', perjalanan: 'Jaringan Tingkat Tinggi' },
  pgh_9: { minRank: 9, asal: 'Kenalan Proyek Konstruksi Pangkalan (Pati)', perjalanan: 'Jaringan Tingkat Tinggi' },
  pgh_10: { minRank: 9, asal: 'Kenalan Pemilik Media Nasional (Pati)', perjalanan: 'Jaringan Tingkat Tinggi' },
  pgh_11: { minRank: 9, asal: 'Kenalan Pengusaha Perkebunan & PSN (Pati)', perjalanan: 'Jaringan Tingkat Tinggi' },
  pgh_12: { minRank: 10, asal: 'Kenalan Konglomerat Energi Nasional (Mayjen–Jenderal)', perjalanan: 'Jaringan Tingkat Tinggi' },
  pgh_14: { minRank: 10, asal: 'Kenalan Pimpinan Kadin Nasional (Mayjen–Jenderal)', perjalanan: 'Jaringan Tingkat Tinggi' },
  pgh_15: { minRank: 9, asal: 'Kenalan Pengusaha Pelabuhan Strategis (Pati)', perjalanan: 'Jaringan Tingkat Tinggi' },
  pgh_16: { minRank: 8, asal: 'Kenalan Vendor Drone & Teknologi Pertahanan (Kolonel–Pati)', perjalanan: 'Jaringan Tingkat Tinggi' },
  pgh_17: { minRank: 8, asal: 'Kenalan Industri Elektronika Pertahanan (Kolonel–Pati)', perjalanan: 'Jaringan Tingkat Tinggi' },
  pgh_18: { minRank: 10, asal: 'Kenalan Konglomerat Penyiaran (Mayjen–Jenderal)', perjalanan: 'Jaringan Tingkat Tinggi' },

  // ---- TEMAN SEJAWAT & RIVAL ----
  sjw_6: {
    minRank: 0,
    asal: 'Kenalan Sejak Awal (Taruna/Letda — Sahabat Tim Strategi)',
    perjalanan: 'Dari Awal Hingga Kini',
    evolveNama: (r) =>
      r >= 10
        ? 'Mayjen TNI Kevin Mahendra'
        : r >= 9
          ? 'Brigjen TNI Kevin Mahendra'
          : r >= 8
            ? 'Kolonel Inf. Kevin Mahendra'
            : r >= 6
              ? 'Mayor/Letkol Inf. Kevin Mahendra'
              : r >= 5
                ? 'Kapten Inf. Kevin Mahendra'
                : r >= 3
                  ? 'Letda/Lettu Inf. Kevin Mahendra'
                  : 'Sermatutar Kevin Mahendra',
    evolveJabatan: (r) =>
      r >= 10
        ? 'Pangdam VI / Sahabat Satu Tim Riset Sejak Awal'
        : r >= 8
          ? 'Perwira Staf Strategis (Sahabat Sejak Awal)'
          : r >= 5
            ? 'Rekan Diskusi Taktis Sejak Letting Awal'
            : 'Rekan Satu Tim Riset Strategi',
  },
  sjw_7: {
    minRank: 0,
    asal: 'Kenalan Sejak Awal (Taruna/Letda — Rekan Barak)',
    perjalanan: 'Dari Awal Hingga Kini',
    evolveNama: (r) =>
      r >= 10
        ? 'Mayjen TNI Gilang Ramadhan'
        : r >= 9
          ? 'Brigjen TNI Gilang Ramadhan'
          : r >= 7
            ? 'Letkol/Kolonel Inf. Gilang Ramadhan'
            : r >= 5
              ? 'Kapten/Mayor Inf. Gilang Ramadhan'
              : r >= 3
                ? 'Letda/Lettu Inf. Gilang Ramadhan'
                : 'Sertar Gilang Ramadhan',
    evolveJabatan: (r) =>
      r >= 10
        ? 'Danpussenif / Rekan Barak Sejak Awal Karier'
        : r >= 6
          ? 'Komandan Satuan Tempur (Rekan Barak)'
          : 'Rekan Barak Satu Letting',
  },
  sjw_8: {
    minRank: 3,
    asal: 'Kenalan Sejak Awal (Letda — Eks Danton 1 Satu Kompi)',
    perjalanan: 'Dari Awal Hingga Kini',
    evolveNama: (r) =>
      r >= 10
        ? 'Mayjen TNI Bagas Prasetyo'
        : r >= 8
          ? 'Kolonel/Brigjen TNI Bagas Prasetyo'
          : r >= 5
            ? 'Kapten/Letkol Inf. Bagas Prasetyo'
            : 'Letda/Lettu Inf. Bagas Prasetyo',
    evolveJabatan: (r) =>
      r >= 10
        ? 'Pangdivif Kostrad (Eks Danton 1 Satu Kompi Anda)'
        : r >= 6
          ? 'Danyon/Danbrig Tempur (Eks Danton 1)'
          : 'Komandan Peleton 1 Kompi B',
  },
  sjw_17: {
    minRank: 3,
    asal: 'Kenalan Sejak Awal (Letda — Saingan Sekompi)',
    perjalanan: 'Dari Awal Hingga Kini',
    evolveNama: (r) =>
      r >= 9
        ? 'Brigjen TNI Surya Darmawan'
        : r >= 6
          ? 'Letkol/Kolonel Inf. Surya Darmawan'
          : r >= 5
            ? 'Kapten/Mayor Inf. Surya Darmawan'
            : 'Letda/Lettu Inf. Surya Darmawan',
    evolveJabatan: (r) =>
      r >= 9
        ? 'Kasdam Wilayah Timur (Saingan Sejak Letda)'
        : r >= 6
          ? 'Dandim Sektor Tetangga (Saingan Ketat)'
          : 'Saingan Ketat Berebut Kuota Promosi',
  },
  sjw_12: {
    minRank: 4,
    asal: 'Kenalan Tengah Jalan (Lettu — Kompi Kavaleri Aceh)',
    perjalanan: 'Kenalan Tengah Jalan',
    evolveNama: (r) =>
      r >= 10
        ? 'Mayjen TNI Satria Nugraha'
        : r >= 8
          ? 'Kolonel/Brigjen Kav. Satria Nugraha'
          : r >= 5
            ? 'Kapten/Letkol Kav. Satria Nugraha'
            : 'Lettu Kav. Satria Nugraha',
    evolveJabatan: (r) =>
      r >= 10
        ? 'Komandan Pusat Kesenjataan Kavaleri (Danpussenkav)'
        : 'Rekan Kompi Kavaleri Penyangga',
  },
  sjw_20: {
    minRank: 5,
    asal: 'Kenalan Tengah Jalan (Kapten — Pasi Intel Batalyon)',
    perjalanan: 'Kenalan Tengah Jalan',
    evolveNama: (r) =>
      r >= 9
        ? 'Brigjen TNI Fajar Wibowo'
        : r >= 7
          ? 'Letkol/Kolonel Inf. Fajar Wibowo'
          : 'Kapten/Mayor Inf. Fajar Wibowo',
    evolveJabatan: (r) =>
      r >= 9 ? 'Wakil Kepala Bais TNI' : 'Rekan Pasi Intelijen Batalyon/Korem',
  },
  sjw_18: {
    minRank: 5,
    asal: 'Kenalan Tengah Jalan (Kapten–Mayor — Rekan Seskoad)',
    perjalanan: 'Kenalan Tengah Jalan',
    evolveNama: (r) =>
      r >= 9
        ? 'Brigjen TNI Baskoro Aji'
        : r >= 7
          ? 'Letkol/Kolonel Inf. Baskoro Aji'
          : 'Kapten/Mayor Inf. Baskoro Aji',
    evolveJabatan: (r) =>
      r >= 9 ? 'Danrem Tipe A (Rekan Alumni Seskoad)' : 'Kepala Seksi Operasi Brigade',
  },
  sjw_13: {
    minRank: 6,
    asal: 'Kenalan Tengah Jalan (Mayor — Rekan Satgas Zeni)',
    perjalanan: 'Kenalan Tengah Jalan',
    evolveNama: (r) =>
      r >= 10
        ? 'Mayjen TNI Hendrawan Putra'
        : r >= 8
          ? 'Kolonel/Brigjen Czi. Hendrawan Putra'
          : 'Mayor/Letkol Czi. Hendrawan Putra',
    evolveJabatan: (r) =>
      r >= 10
        ? 'Kepala Pusat Zeni TNI AD (Kapusziad)'
        : 'Komandan Zeni Satuan Penyangga',
  },
  sjw_14: {
    minRank: 7,
    asal: 'Kenalan Tengah Jalan (Letkol — Korem & Pomdam)',
    perjalanan: 'Kenalan Tengah Jalan',
    evolveNama: (r) =>
      r >= 10
        ? 'Mayjen TNI Aditya Mahendra'
        : r >= 9
          ? 'Brigjen TNI Aditya Mahendra'
          : 'Letkol/Kolonel Cpm. Aditya Mahendra',
    evolveJabatan: (r) =>
      r >= 10
        ? 'Komandan Pusat Polisi Militer TNI AD (Danpuspomad)'
        : 'Rekan Pemeriksa & Pengawal Netralitas',
  },
  sjw_15: { minRank: 8, asal: 'Kenalan Tengah Jalan (Kolonel — Brigade Arhanud)', perjalanan: 'Kenalan Tengah Jalan' },
  sjw_19: { minRank: 8, asal: 'Kenalan Tengah Jalan (Kolonel — Sesko TNI)', perjalanan: 'Kenalan Tengah Jalan' },
  sjw_9: { minRank: 10, minRankWithFlag: 8, unlockFlags: ['branch_ajudan_presiden'], asal: 'Kenalan Istana (Sesama Ajudan Presiden — TNI AL)', perjalanan: 'Jaringan Tingkat Tinggi' },
  sjw_10: { minRank: 10, minRankWithFlag: 8, unlockFlags: ['branch_ajudan_presiden'], asal: 'Kenalan Istana (Sesama Ajudan Presiden — TNI AU)', perjalanan: 'Jaringan Tingkat Tinggi' },
  sjw_11: { minRank: 10, minRankWithFlag: 8, unlockFlags: ['branch_ajudan_presiden'], asal: 'Kenalan Istana (Sesama Ajudan Presiden — Polri)', perjalanan: 'Jaringan Tingkat Tinggi' },
  sjw_16: { minRank: 9, asal: 'Kenalan Tingkat Pati (Asrena KSAD)', perjalanan: 'Jaringan Tingkat Tinggi' },
  sjw_5: { minRank: 10, asal: 'Kenalan Tingkat Pati (Pangkostrad / Mayjen–Letjen)', perjalanan: 'Jaringan Tingkat Tinggi' },
  sjw_1: { minRank: 10, asal: 'Kenalan Tingkat Pati (Rival Utama Bursa KASAD)', perjalanan: 'Jaringan Tingkat Tinggi' },
  sjw_4: { minRank: 11, asal: 'Kenalan Bursa Puncak Mabesad (Letjen–Jenderal)', perjalanan: 'Jaringan Tingkat Tinggi' },
  sjw_2: { minRank: 11, asal: 'Kenalan Bursa Panglima TNI (Rival KSAL)', perjalanan: 'Jaringan Tingkat Tinggi' },
  sjw_3: { minRank: 11, asal: 'Kenalan Bursa Panglima TNI (Rival KSAU)', perjalanan: 'Jaringan Tingkat Tinggi' },

  // ---- MASYARAKAT SIPIL ----
  msy_22: {
    minRank: 3,
    asal: 'Kenalan Sejak Awal (Letda — Warga Sekitar Markas)',
    perjalanan: 'Dari Awal Hingga Kini',
    evolveJabatan: (r) =>
      r >= 8
        ? 'Ketua Forum Masyarakat Desa Penyangga Proyek Strategis'
        : 'Tokoh Masyarakat Desa Penyangga Markas Awal',
  },
  msy_18: {
    minRank: 3,
    asal: 'Kenalan Sejak Awal (Letda — Warga Perbatasan Pamtas)',
    perjalanan: 'Dari Awal Hingga Kini',
  },
  msy_12: {
    minRank: 3,
    asal: 'Kenalan Sejak Awal (Letda — Pengawas Tambang Lokal)',
    perjalanan: 'Dari Awal Hingga Kini',
  },
  msy_5: { minRank: 4, asal: 'Kenalan Tengah Jalan (Lettu — Pidie, Aceh)', perjalanan: 'Kenalan Tengah Jalan' },
  msy_19: { minRank: 4, asal: 'Kenalan Tengah Jalan (Lettu — Relawan Medis Bencana)', perjalanan: 'Kenalan Tengah Jalan' },
  msy_6: { minRank: 6, asal: 'Kenalan Tengah Jalan (Mayor — Wamena, Papua)', perjalanan: 'Kenalan Tengah Jalan' },
  msy_7: { minRank: 7, asal: 'Kenalan Tengah Jalan (Letkol — Makassar, Sulsel)', perjalanan: 'Kenalan Tengah Jalan' },
  msy_15: { minRank: 5, asal: 'Kenalan Tengah Jalan (Kapten — Forum Keluarga Prajurit)', perjalanan: 'Kenalan Tengah Jalan' },
  msy_11: { minRank: 7, asal: 'Kenalan Tengah Jalan (Letkol — Forum Relawan Bencana)', perjalanan: 'Kenalan Tengah Jalan' },
  msy_17: { minRank: 8, asal: 'Kenalan Tingkat Nasional (Kolonel — Aliansi Mahasiswa)', perjalanan: 'Jaringan Tingkat Tinggi' },
  msy_21: { minRank: 8, asal: 'Kenalan Tingkat Nasional (Kolonel — Pers Investigasi)', perjalanan: 'Jaringan Tingkat Tinggi' },
  msy_16: { minRank: 8, asal: 'Kenalan Tingkat Nasional (Kolonel — Pengamat Anggaran)', perjalanan: 'Jaringan Tingkat Tinggi' },
  msy_10: { minRank: 9, minRankWithFlag: 5, unlockFlags: ['branch_ajudan_gubernur'], asal: 'Kenalan Daerah Industri (Ajudan Gubernur / Brigjen Surabaya)', perjalanan: 'Kenalan Tengah Jalan' },
  msy_13: { minRank: 10, asal: 'Kenalan Tingkat Pati (Mayjen — Pangdam Medan)', perjalanan: 'Jaringan Tingkat Tinggi' },
  msy_14: { minRank: 9, asal: 'Kenalan Akademisi Pertahanan (Brigjen–Jenderal)', perjalanan: 'Jaringan Tingkat Tinggi' },
  msy_1: { minRank: 9, asal: 'Kenalan Tingkat Pati (Pengamat Militer Nasional)', perjalanan: 'Jaringan Tingkat Tinggi' },
  msy_2: { minRank: 8, asal: 'Kenalan Tingkat Nasional (Koalisi HAM & Sipil)', perjalanan: 'Jaringan Tingkat Tinggi' },
  msy_3: { minRank: 8, asal: 'Kenalan Tingkat Nasional (Pemantau Anti-Korupsi)', perjalanan: 'Jaringan Tingkat Tinggi' },
  msy_4: { minRank: 9, asal: 'Kenalan Tingkat Pati (Ketua Dewan Pers Nasional)', perjalanan: 'Jaringan Tingkat Tinggi' },
  msy_8: { minRank: 9, asal: 'Kenalan Tokoh Kebangsaan Nasional (Pati)', perjalanan: 'Jaringan Tingkat Tinggi' },
  msy_9: { minRank: 9, asal: 'Kenalan Jaringan Perdamaian Nasional (Pati)', perjalanan: 'Jaringan Tingkat Tinggi' },
  msy_20: { minRank: 10, asal: 'Kenalan Pemantau Etika Publik (Mayjen–Jenderal)', perjalanan: 'Jaringan Tingkat Tinggi' },

  // ---- BAWAHAN & PRAJURIT ----
  bwh_18: {
    minRank: 3,
    asal: 'Kenalan Sejak Awal (Letda — Bintara Peleton Anda)',
    perjalanan: 'Dari Awal Hingga Kini',
    evolveNama: (r) =>
      r >= 9
        ? 'Peltu (Purn.) Agus Supriyanto'
        : r >= 6
          ? 'Pelda Agus Supriyanto'
          : 'Serka Agus Supriyanto',
    evolveJabatan: (r) =>
      r >= 9
        ? 'Eks Baton Awal Karier & Sesepuh Bintara-Tamtama'
        : r >= 6
          ? 'Bintara Pembina Senior (Eks Baton Anda)'
          : 'Bintara Peleton (Baton) Pengawal Awal Karier',
  },
  bwh_20: {
    minRank: 3,
    asal: 'Kenalan Sejak Awal (Letda — Tamtama Peleton Anda)',
    perjalanan: 'Dari Awal Hingga Kini',
    evolveNama: (r) =>
      r >= 9
        ? 'Serka Riko Firmansyah'
        : r >= 6
          ? 'Koptu Riko Firmansyah'
          : 'Praka Riko Firmansyah',
    evolveJabatan: (r) =>
      r >= 9
        ? 'Mantan Tamtama Peleton Awal (Kini Perwakilan Bintara)'
        : r >= 6
          ? 'Mantan Penjaga Pos Perbatasan Anda'
          : 'Penembak Senjata Bantuan Peleton Anda',
  },
  bwh_early_1: {
    minRank: 3,
    asal: 'Kenalan Sejak Awal (Letda — Danru 1 Peleton Anda)',
    perjalanan: 'Dari Awal Hingga Kini',
    evolveNama: (r) => (r >= 9 ? 'Pelda Dwi Cahyono' : 'Serda Dwi Cahyono'),
    evolveJabatan: (r) =>
      r >= 9
        ? 'Mantan Danru 1 Peleton Anda (Tetap Setia Hingga Kini)'
        : 'Komandan Regu Pengintai 1 (Danru 1)',
  },
  bwh_14: {
    minRank: 4,
    asal: 'Kenalan Tengah Jalan (Lettu — Danton Bawahan Anda di Aceh)',
    perjalanan: 'Dari Awal Hingga Kini',
    evolveNama: (r) =>
      r >= 10
        ? 'Letkol Inf. Arman Maulana'
        : r >= 7
          ? 'Kapten/Mayor Inf. Arman Maulana'
          : 'Letda Inf. Arman Maulana',
    evolveJabatan: (r) =>
      r >= 10
        ? 'Komandan Batalyon (Mantan Danton Bawahan Anda)'
        : r >= 7
          ? 'Eks Danton Evakuasi Bawahan Anda'
          : 'Komandan Peleton Evakuasi & Pasukan Muda',
  },
  bwh_16: { minRank: 4, asal: 'Kenalan Tengah Jalan (Lettu — Batuud Kompi Aceh)', perjalanan: 'Kenalan Tengah Jalan' },
  bwh_19: { minRank: 4, asal: 'Kenalan Tengah Jalan (Lettu — Medis & Radio Aceh)', perjalanan: 'Kenalan Tengah Jalan' },
  bwh_15: { minRank: 5, asal: 'Kenalan Tengah Jalan (Kapten — Basiops Staf)', perjalanan: 'Kenalan Tengah Jalan' },
  bwh_10: { minRank: 6, asal: 'Kenalan Tengah Jalan (Mayor — Kompi Raider Papua)', perjalanan: 'Kenalan Tengah Jalan' },
  bwh_11: { minRank: 6, asal: 'Kenalan Tengah Jalan (Mayor — Pasilog Satgas Papua)', perjalanan: 'Kenalan Tengah Jalan' },
  bwh_9: { minRank: 7, asal: 'Kenalan Tengah Jalan (Letkol — Wadanyon)', perjalanan: 'Kenalan Tengah Jalan' },
  bwh_8: { minRank: 7, asal: 'Kenalan Tengah Jalan (Letkol — Kasdim)', perjalanan: 'Kenalan Tengah Jalan' },
  bwh_12: { minRank: 7, asal: 'Kenalan Tengah Jalan (Letkol — Danramil)', perjalanan: 'Kenalan Tengah Jalan' },
  bwh_13: { minRank: 7, asal: 'Kenalan Tengah Jalan (Letkol — Kompi Penyekat)', perjalanan: 'Kenalan Tengah Jalan' },
  bwh_17: { minRank: 7, asal: 'Kenalan Tengah Jalan (Letkol — Koordinator Babinsa)', perjalanan: 'Kenalan Tengah Jalan' },
  bwh_6: { minRank: 8, asal: 'Kenalan Tingkat Pamen (Kolonel — Kasrem)', perjalanan: 'Kenalan Tengah Jalan' },
  bwh_7: { minRank: 8, asal: 'Kenalan Tingkat Pamen (Kolonel — Tim Uji Siber)', perjalanan: 'Kenalan Tengah Jalan' },
  bwh_4: { minRank: 9, asal: 'Kenalan Tingkat Pati (Brigjen — Asops Kasdam)', perjalanan: 'Jaringan Tingkat Tinggi' },
  bwh_5: { minRank: 9, asal: 'Kenalan Tingkat Pati (Brigjen — Kahubdam)', perjalanan: 'Jaringan Tingkat Tinggi' },
  bwh_2: { minRank: 10, asal: 'Kenalan Tingkat Pati (Mayjen — Kasdam Bawahan)', perjalanan: 'Jaringan Tingkat Tinggi' },
  bwh_3: { minRank: 10, asal: 'Kenalan Tingkat Pati (Mayjen — Danrem Bawahan)', perjalanan: 'Jaringan Tingkat Tinggi' },
  bwh_1: { minRank: 11, asal: 'Kenalan Tingkat Puncak (Letjen–Jenderal — Mabes)', perjalanan: 'Jaringan Tingkat Tinggi' },
};

function isSeedUnlocked(
  seed: RosterSeed,
  rankIndex: number,
  flags: string[],
): boolean {
  const rule = PROGRESSION_RULES[seed.id];
  if (!rule) return true;
  if (
    rule.unlockFlags &&
    rule.minRankWithFlag !== undefined &&
    rule.unlockFlags.some((f) => flags.includes(f))
  ) {
    return rankIndex >= rule.minRankWithFlag;
  }
  return rankIndex >= rule.minRank;
}

function applyRosterMatraText(text: string, matra: MatraTNI): string {
  if (matra === 'TNI AD') return text;
  let next = localizeTextForMatra(text, matra);
  if (matra === 'TNI AL') {
    next = next
      .replace(/Letjen TNI/g, 'Laksdya TNI')
      .replace(/Mayjen TNI/g, 'Laksda TNI')
      .replace(/Letjen/g, 'Laksdya')
      .replace(/Mayjen/g, 'Laksda')
      .replace(/\bInf\.\s*/g, 'Laut (P) ')
      .replace(/\bKav\.\s*/g, 'Mar. ')
      .replace(/\bCzi\.\s*/g, 'Laut (T) ')
      .replace(/\bCpm\.\s*/g, 'Pomal ');
  } else if (matra === 'TNI AU') {
    next = next
      .replace(/Letjen TNI/g, 'Marsdya TNI')
      .replace(/Mayjen TNI/g, 'Marsda TNI')
      .replace(/Letjen/g, 'Marsdya')
      .replace(/Mayjen/g, 'Marsda')
      .replace(/\bInf\.\s*/g, 'Pnb ')
      .replace(/\bKav\.\s*/g, 'Pas ')
      .replace(/\bCzi\.\s*/g, 'Tek ')
      .replace(/\bCpm\.\s*/g, 'Pomau ');
  } else if (matra === 'Polri') {
    next = next
      .replace(/Letjen TNI/g, 'Komjen Pol.')
      .replace(/Mayjen TNI/g, 'Irjen Pol.')
      .replace(/Brigjen TNI/g, 'Brigjen Pol.')
      .replace(/Letjen/g, 'Komjen Pol.')
      .replace(/Mayjen/g, 'Irjen Pol.')
      .replace(/Brigjen/g, 'Brigjen Pol.')
      .replace(/\bKolonel\b/g, 'Kombes Pol.')
      .replace(/\bLetkol\b/g, 'AKBP')
      .replace(/\bMayor\b/g, 'Kompol')
      .replace(/\bKapten\b/g, 'AKP')
      .replace(/\bLettu\b/g, 'Iptu')
      .replace(/\bLetda\b/g, 'Ipda')
      .replace(/\bInf\.\s*/g, '')
      .replace(/\bKav\.\s*/g, '')
      .replace(/\bCzi\.\s*/g, '')
      .replace(/\bCpm\.\s*/g, 'Propam ');
  }
  return next;
}

export function buildSlotSupporterRoster(
  ctx: RosterBuildContext,
): {
  tokoh: PoliticalSupporterFigure[];
  totalPotensi: number;
} {
  const activeMatra = normalizeMatra(ctx.matra);
  const matraRivals = getMatraRivals(activeMatra);
  const seeds = SEEDS_BY_SLOT[ctx.slotId];
  const unlockedSeeds = seeds.filter((seed) =>
    isSeedUnlocked(seed, ctx.rankIndex, ctx.flags),
  );

  const tokoh = unlockedSeeds.map((seed) => {
    const rule = PROGRESSION_RULES[seed.id];
    let score = ctx.baseScore + seed.offset;

    if (seed.boostFlags) {
      for (const flag of seed.boostFlags) {
        if (ctx.flags.includes(flag)) {
          score += 9;
        }
      }
    }

    if (seed.penaltyFlags) {
      for (const flag of seed.penaltyFlags) {
        if (ctx.flags.includes(flag)) {
          score -= 15;
        }
      }
    }

    if (seed.preferIntegrity) {
      score += Math.round((ctx.stats.integritas - 58) * 0.32);
      score -= ctx.korupsiCount * 6;
      score -= ctx.nepotismeCount * 3;
    }

    if (seed.preferPatronage) {
      score += Math.round((ctx.stats.dukungan_politik - 54) * 0.25);
      score += Math.min(12, ctx.korupsiCount * 3 + ctx.nepotismeCount * 3);
      if (ctx.flags.includes('alutsista_mandiri')) score -= 6;
    }

    // Extra responsiveness when rank enters Perwira Tinggi / Puncak
    if (ctx.rankIndex >= 9 && seed.bobotPengaruh === 'Sangat Kuat') {
      score += ctx.slotId === 'sejawat' && seed.offset < 0 ? -2 : 2;
    }

    const finalScore = clamp(score);
    const sikap = resolveSikap(finalScore);
    const rawCatatan =
      finalScore >= 58
        ? seed.catatanDukung
        : finalScore >= 42
          ? seed.catatanNetral
          : seed.catatanTolak;

    const evolvedNama = rule?.evolveNama
      ? rule.evolveNama(ctx.rankIndex, ctx.flags)
      : seed.nama;
    const evolvedJabatan = rule?.evolveJabatan
      ? rule.evolveJabatan(ctx.rankIndex, ctx.flags)
      : seed.jabatan;

    let nama = evolvedNama;
    let jabatan = evolvedJabatan;
    let instansi = seed.instansi;
    let catatan = rawCatatan;
    let asalPertemuan = rule?.asal ?? 'Jaringan Penugasan Dinas';

    if (activeMatra === 'Polri') {
      if (seed.id === 'sjw_2') {
        nama = matraRivals.rival1.nama;
        jabatan = `${matraRivals.rival1.jabatan} — Rival Bursa Kapolri`;
        instansi = 'Inspektorat Pengawasan Umum Mabes Polri';
        asalPertemuan = 'Kenalan Bursa Puncak Trunojoyo (Rival Irwasum)';
        catatan =
          finalScore >= 58
            ? 'Menghormati paket reformasi pengawasan internal dan sinergi anggaran Polri yang Anda tawarkan.'
            : finalScore >= 42
              ? 'Bersaing ketat dengan Anda memperebutkan kursi Wakapolri dan Kapolri RI.'
              : 'Menggalang blok auditor senior di Mabes Polri untuk menjegal pencalonan Anda.';
      } else if (seed.id === 'sjw_3') {
        nama = matraRivals.rival2.nama;
        jabatan = `${matraRivals.rival2.jabatan} — Rival Bursa Kapolri`;
        instansi = 'Badan Pemelihara Keamanan Mabes Polri';
        asalPertemuan = 'Kenalan Bursa Puncak Trunojoyo (Rival Kabaharkam)';
        catatan =
          finalScore >= 58
            ? 'Menyetujui peta jalan kamtibmas presisi dan pengamanan wilayah yang Anda susun.'
            : finalScore >= 42
              ? 'Beradu gagasan pemeliharaan keamanan nasional di hadapan Komisi III DPR RI.'
              : 'Mengkritik rekam jejak reserse Anda dan melobi fraksi agar mendukung blok Baharkam.';
      } else if (seed.id === 'sjw_4') {
        nama = 'Komjen Pol. Bimo Prakoso, S.I.K.';
        jabatan = 'Kepala Badan Reserse Kriminal (Kabareskrim) Penerus Anda';
        instansi = 'Bareskrim Mabes Polri Trunojoyo';
        asalPertemuan = 'Kenalan Bursa Pimpinan Tinggi Mabes Polri (Irjen–Komjen)';
        catatan = applyRosterMatraText(rawCatatan, activeMatra);
      } else if (seed.id === 'sjw_11') {
        nama = 'Brigjen TNI Reza Aditama, M.Han.';
        jabatan = 'Komandan Korem Strategis — Eks Sesama Ajudan Presiden (TNI AD)';
        instansi = 'Markas Besar TNI Angkatan Darat';
        asalPertemuan = 'Kenalan Istana (Sesama Ajudan Presiden — TNI AD)';
        catatan =
          finalScore >= 58
            ? 'Menjamin sinergi pengamanan wilayah teritorial TNI–Polri berjalan tanpa gesekan.'
            : finalScore >= 42
              ? 'Berkoordinasi rutin pada operasi keamanan nasional lintas institusi.'
              : 'Menjaga jarak bila muncul polemik penegakan hukum di daerah.';
      } else if (seed.id === 'pol_11') {
        nama = seed.nama;
        jabatan = `Anggota Komisi III DPR RI (Kaukus ${matraRivals.summaryLabel})`;
        instansi = seed.instansi;
        catatan =
          finalScore >= 58
            ? 'Mulai terbuka setelah Anda memaparkan reformasi penyidikan transparan dan akuntabel.'
            : finalScore >= 42
              ? `Cenderung menimbang kandidat Kapolri dari ${matraRivals.summaryLabel}.`
              : 'Gencar mencecar catatan penegakan hukum Anda dalam uji kelayakan Komisi III DPR.';
      } else if (seed.id === 'ats_3') {
        nama = 'Jenderal Polisi (Purn.) Wibowo Sakti, M.Si.';
        jabatan = 'Kapolri (Petahana Menjelang Purna Tugas)';
        instansi = 'Markas Besar Polri Trunojoyo';
        asalPertemuan = 'Rapat Pimpinan Polri & Sidang Wanjakti';
        catatan =
          finalScore >= 58
            ? 'Menyerahkan rekomendasi kuat kepada Presiden RI atas kendali Trunojoyo Anda.'
            : finalScore >= 42
              ? 'Menguji netralitas Anda menghadapi persaingan Irwasum dan Kabaharkam.'
              : 'Berkeberatan karena dinamika internal pejabat utama Polri belum terkelola rapi.';
      } else if (seed.id === 'ats_21') {
        nama = 'Komjen Pol. (Purn.) Chappy Prasetyo, S.H.';
        jabatan = 'Purnawirawan Senior Polri & Anggota Kompolnas';
        instansi = 'Komisi Kepolisian Nasional (Kompolnas)';
        catatan =
          finalScore >= 58
            ? 'Mengakui visi Polri Presisi dan reformasi kultural yang Anda jalankan.'
            : finalScore >= 42
              ? 'Mengamati ketat persaingan Anda melawan kandidat Irwasum dan Kabaharkam.'
              : 'Mendorong kandidat senior pengawasan internal demi pembenahan etik Polri.';
      } else if (seed.id === 'ats_22') {
        nama = 'Komjen Pol. (Purn.) Marsetio Sudarmaji';
        jabatan = 'Purnawirawan Senior Reserse & Dewan Pakar Hukum Pidana';
        instansi = 'Dewan Pertimbangan Kebijakan Hukum';
        catatan =
          finalScore >= 58
            ? 'Mendukung konsep penyidikan ilmiah berbasis digital yang Anda bangun.'
            : finalScore >= 42
              ? 'Mengharapkan kepemimpinan Kapolri yang tegas namun menjaga soliditas korps.'
              : 'Memperkuat koalisi pengusul kandidat pemeliharaan keamanan nasional.';
      } else if (seed.id === 'sjw_9' || seed.id === 'sjw_10') {
        nama = applyRosterMatraText(evolvedNama, 'TNI AD');
        jabatan = applyRosterMatraText(evolvedJabatan, 'TNI AD');
        instansi = seed.instansi;
        catatan = applyRosterMatraText(rawCatatan, activeMatra);
      } else {
        nama = applyRosterMatraText(evolvedNama, activeMatra);
        jabatan = applyRosterMatraText(evolvedJabatan, activeMatra);
        instansi = applyRosterMatraText(seed.instansi, activeMatra);
        catatan = applyRosterMatraText(rawCatatan, activeMatra);
        asalPertemuan = applyRosterMatraText(asalPertemuan, activeMatra);
      }
    } else if (activeMatra !== 'TNI AD') {
      if (seed.id === 'sjw_2') {
        nama = matraRivals.rival1.nama;
        jabatan = `${matraRivals.rival1.jabatan} — Rival Matra Darat`;
        instansi = 'Markas Besar TNI AD';
        asalPertemuan = `Kenalan Bursa Panglima TNI (Rival ${matraRivals.rival1.singkat})`;
        catatan =
          finalScore >= 58
            ? 'Menghormati kesepakatan integrasi pertahanan lintas matra yang Anda tawarkan.'
            : finalScore >= 42
              ? 'Bersaing memperebutkan kursi Wakil Panglima & Panglima TNI.'
              : `Menggalang kaukus matra darat untuk mengalahkan kandidat ${activeMatra}.`;
      } else if (seed.id === 'sjw_3') {
        nama = matraRivals.rival2.nama;
        jabatan = `${matraRivals.rival2.jabatan} — Rival ${activeMatra === 'TNI AL' ? 'Matra Udara' : 'Matra Laut'}`;
        instansi =
          activeMatra === 'TNI AL'
            ? 'Markas Besar TNI Angkatan Udara'
            : 'Markas Besar TNI Angkatan Laut';
        asalPertemuan = `Kenalan Bursa Panglima TNI (Rival ${matraRivals.rival2.singkat})`;
        catatan =
          finalScore >= 58
            ? 'Menyetujui peta jalan pertahanan terpadu lintas matra Anda.'
            : finalScore >= 42
              ? 'Beradu visi modernisasi pertahanan di hadapan Komisi I DPR.'
              : `Mengkritik struktur anggaran Anda dan melobi blok ${matraRivals.rival2.singkat}.`;
      } else if (seed.id === 'sjw_4') {
        nama =
          activeMatra === 'TNI AL'
            ? 'Laksamana TNI Bimo Prakoso'
            : 'Marsekal TNI Bimo Prakoso';
        jabatan =
          activeMatra === 'TNI AL'
            ? 'Kepala Staf Angkatan Laut (Penerus Anda di Mabesal)'
            : 'Kepala Staf Angkatan Udara (Penerus Anda di Mabesau)';
        instansi =
          activeMatra === 'TNI AL' ? 'Markas Besar TNI AL' : 'Markas Besar TNI AU';
        asalPertemuan =
          activeMatra === 'TNI AL'
            ? 'Kenalan Bursa Puncak Mabesal (Laksdya–Laksamana)'
            : 'Kenalan Bursa Puncak Mabesau (Marsdya–Marsekal)';
        catatan = applyRosterMatraText(rawCatatan, activeMatra);
      } else if (seed.id === 'sjw_9' && activeMatra === 'TNI AL') {
        nama = 'Brigjen TNI Dimas Wirawan, S.E.';
        jabatan = 'Asisten Perencanaan KASAD — Eks Sesama Ajudan Presiden (TNI AD)';
        instansi = 'Markas Besar TNI AD';
        asalPertemuan = 'Kenalan Istana (Sesama Ajudan Presiden — TNI AD)';
        catatan =
          finalScore >= 58
            ? 'Persahabatan sesama ajudan Istana membantu meredam ketegangan dengan perwira AD.'
            : finalScore >= 42
              ? 'Menghormati Anda sebagai rekan seangkatan tugas kepresidenan.'
              : 'Berdiri di barisan pendukung KASAD pada persaingan akhir.';
      } else if (seed.id === 'sjw_10' && activeMatra === 'TNI AU') {
        nama = 'Brigjen TNI Rangga Kusuma, M.Han.';
        jabatan = 'Asisten Operasi KASAD — Eks Sesama Ajudan Presiden (TNI AD)';
        instansi = 'Markas Besar TNI AD';
        asalPertemuan = 'Kenalan Istana (Sesama Ajudan Presiden — TNI AD)';
        catatan =
          finalScore >= 58
            ? 'Membuka jembatan komunikasi informal menuju perwira tinggi TNI AD.'
            : finalScore >= 42
              ? 'Menjaga netralitas pergaulan alumni Istana.'
              : 'Mendukung KASAD saat perdebatan postur matra memanas.';
      } else if (seed.id === 'pol_11') {
        nama = seed.nama;
        jabatan = `Anggota Komisi I DPR RI (Kaukus ${matraRivals.summaryLabel})`;
        instansi = seed.instansi;
        catatan =
          finalScore >= 58
            ? 'Mulai terbuka setelah Anda menawarkan doktrin gabungan tiga matra.'
            : finalScore >= 42
              ? `Cenderung mengutamakan calon Panglima dari ${matraRivals.summaryLabel}.`
              : `Gencar melobi DPR menolak giliran kandidat ${activeMatra}.`;
      } else if (seed.id === 'ats_21' && activeMatra === 'TNI AU') {
        nama = 'Jenderal TNI (Purn.) Subagyo Prasetyo';
        jabatan = 'Purnawirawan Senior Matra Darat & Pengamat Pertahanan';
        catatan =
          finalScore >= 58
            ? 'Mengakui visi tri-matra adil Anda mampu menyatukan AD, AL, dan AU.'
            : finalScore >= 42
              ? 'Mengamati ketat persaingan Anda melawan kandidat KASAD dan KASAL.'
              : 'Mendukung penuh KASAD dalam bursa pimpinan puncak TNI.';
      } else if (seed.id === 'ats_22' && activeMatra === 'TNI AL') {
        nama = 'Jenderal TNI (Purn.) Mulyono Sudarmaji';
        jabatan = 'Purnawirawan Senior Matra Darat & Dewan Pertimbangan';
        instansi = 'Dewan Pertimbangan Pertahanan Darat';
        catatan =
          finalScore >= 58
            ? 'Menerima konsep pertahanan maritim-darat terpadu yang Anda tawarkan.'
            : finalScore >= 42
              ? 'Mengharapkan keseimbangan giliran pimpinan puncak tiga matra.'
              : 'Memperkuat koalisi kaukus darat di balik pencalonan KASAD.';
      } else if (
        seed.id === 'ats_3' ||
        seed.id === 'ats_21' ||
        seed.id === 'ats_22' ||
        seed.id === 'sjw_9' ||
        seed.id === 'sjw_10' ||
        seed.id === 'sjw_11'
      ) {
        // Cross-matra figures that remain authentic as-is
      } else {
        nama = applyRosterMatraText(evolvedNama, activeMatra);
        jabatan = applyRosterMatraText(evolvedJabatan, activeMatra);
        instansi = applyRosterMatraText(seed.instansi, activeMatra);
        catatan = applyRosterMatraText(rawCatatan, activeMatra);
        asalPertemuan = applyRosterMatraText(asalPertemuan, activeMatra);
      }
    }

    return {
      id: seed.id,
      nama,
      jabatan,
      instansi,
      bobotPengaruh: seed.bobotPengaruh,
      skorDukungan: finalScore,
      sikap,
      asalPertemuan,
      statusPerjalanan: rule?.perjalanan ?? 'Kenalan Tengah Jalan',
      catatan,
    };
  });

  return {
    tokoh,
    totalPotensi: seeds.length,
  };
}
