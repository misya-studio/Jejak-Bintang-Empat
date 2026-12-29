import type { MatrixChoiceSpec, MatrixSituationContext } from './matrix/types';
import type { InteractiveHotspot, MoodLighting, ScenePreset } from '../types/game';

export interface MatraStageOverride {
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
  buildSituation: (ctx: MatrixSituationContext) => string;
  choices: MatrixChoiceSpec[];
}

export const AL_EARLY_CASES: Record<string, MatraStageOverride> = {
  akmil_y0_c1: {
    jabatan: (kec) => `Calon Prajurit Taruna (Capratar) — ${kec}`,
    lokasi_kerja: () => 'Akademi Angkatan Laut (AAL), Bumimoro, Surabaya',
    pendidikan: 'Pendidikan Dasar Keprajuritan Bahari AAL Tingkat I',
    scene: {
      preset: 'UPACARA_ISTANA',
      judul: 'Apel Geladak Perdana & Latihan Dayung AAL Bumimoro',
      lokasi: 'Lapangan Arafuru Akademi Angkatan Laut, Surabaya',
      mood: 'cerah_resmi',
      hotspots: [
        {
          id: 'hs_bendera',
          label: 'Periksa Panji Jalesveva Jayamahe',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'bendera_pusaka',
          efek_teks: 'Disiplin kolektif taruna diuji sejak minggu pertama dasar bahari.',
        },
      ],
    },
    buildSituation: ({ nama, kecabangan }) =>
      `Selamat datang di Akademi Angkatan Laut Bumimoro, ${nama}. Sebagai Taruna baru korps ${kecabangan}, regu Anda diuji dalam latihan dayung perahu karet di Selat Madura. Salah satu rekan sekamar Anda terjatuh pingsan akibat kelelahan sebelum apel pemeriksaan pengasuh, dan ketua regu mengajak berbohong agar regu tetap menang poin.`,
    choices: [
      {
        kode: 'A',
        teks: 'Tutup-tutupi kondisi rekan yang pingsan dan paksa dia tetap berdiri agar regu tidak kehilangan nilai.',
        risiko_perkiraan: 'Tinggi',
        deltas: { integritas: -9, loyalitas_pasukan: -6, dukungan_politik: 3, kemampuan_taktis: 1 },
        addFlag: 'akmil_tutup',
        outcomeText: 'Rekan Anda ambruk di tengah barisan dan pengasuh menghukum kejujuran yang dicederai itu.',
      },
      {
        kode: 'B',
        teks: 'Laporkan jujur kondisi rekan ke perwira jaga dan pimpin tim medis darurat bersama sisa regu.',
        risiko_perkiraan: 'Rendah',
        deltas: { integritas: 7, loyalitas_pasukan: 6, kemampuan_taktis: 3, dukungan_politik: -1 },
        addFlag: 'akmil_jujur',
        outcomeText: 'Pengasuh mengapresiasi kejujuran dan kepedulian bahari Anda; solidaritas regu AAL menguat.',
      },
      {
        kode: 'C',
        teks: 'Minta bantuan senior satu angkatan untuk menutupi keterlambatan regu dengan alasan peralatan dayung rusak.',
        risiko_perkiraan: 'Sedang',
        deltas: { dukungan_politik: 5, integritas: -4, loyalitas_pasukan: -2 },
        outcomeText: 'Nilai regu terselamatkan sementara, namun para taruna seangkatan mencatat manipulasi itu.',
      },
      {
        kode: 'D',
        teks: 'Alihkan beban perlengkapan rekan ke punggung Anda sendiri lalu selesaikan apel medis sesuai prosedur.',
        risiko_perkiraan: 'Sedang',
        deltas: { kemampuan_taktis: 5, loyalitas_pasukan: 5, integritas: 4, dukungan_politik: 1 },
        addFlag: 'akmil_jujur',
        outcomeText: 'Ketangguhan fisik dan tanggung jawab kolektif Anda langsung menonjol di Batalyon Taruna AAL.',
      },
    ],
  },

  akmil_y0_c2: {
    jabatan: (kec) => `Sersan Taruna (Sertar) — ${kec}`,
    lokasi_kerja: () => 'Akademi Angkatan Laut (AAL), Bumimoro, Surabaya',
    pendidikan: 'Taruna Tingkat II — Pelayaran & Navigasi Dasar',
    scene: {
      preset: 'LAPANGAN_HUTAN',
      judul: 'Ujian Navigasi Malam & Pendaratan Pantai Pasir Putih',
      lokasi: 'Perairan Situbondo & Pantai Latihan Marinir',
      mood: 'hujan_badai',
      hotspots: [
        {
          id: 'hs_radar',
          label: 'Cek Peta Bathimetri & Sekoci',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'peta_radar',
          efek_teks: 'Arus pasang malam menggeser rute pendaratan sekoci taruna.',
        },
      ],
    },
    buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nMemasuki Tingkat II sebagai ${actualRank} AAL, regu Anda memimpin sekoci navigasi malam di tengah gelombang tinggi Situbondo. Kompas utama mengalami deviasi akibat badai dan bahan bakar motor tempel menipis sebelum titik pendaratan.`,
    choices: [
      {
        kode: 'A',
        teks: 'Terobos gelombang secara nekat dengan kecepatan penuh demi mengejar waktu tercepat tanpa hitung ulang arus.',
        risiko_perkiraan: 'Tinggi',
        deltas: { kemampuan_taktis: -6, loyalitas_pasukan: -7, integritas: -2 },
        blocksPromotion: true,
        outcomeText: 'Sekoci hampir terbalik menabrak karang dangkal; tim penguji mencatat kesalahan fatal navigasi.',
      },
      {
        kode: 'B',
        teks: 'Kalibrasi kompas dengan bintang dan baringan garis pantai, lalu pimpin dayung bergantian hemat BBM hingga titik pendaratan.',
        risiko_perkiraan: 'Sedang',
        deltas: { kemampuan_taktis: 7, loyalitas_pasukan: 5, integritas: 4 },
        addFlag: 'taktik_punggungan',
        outcomeText: 'Regu Anda mendarat tepat di sektor sasaran dengan seluruh perlengkapan utuh dan aman.',
      },
      {
        kode: 'C',
        teks: 'Kirim sinyal radio ke kapal pendamping untuk meminta derek dan ikuti rute aman cadangan.',
        risiko_perkiraan: 'Rendah',
        deltas: { integritas: 3, loyalitas_pasukan: 3, kemampuan_taktis: 2, dukungan_politik: 1 },
        outcomeText: 'Keselamatan regu terjamin penuh walau peringkat kecepatan berada di papan tengah.',
      },
      {
        kode: 'D',
        teks: 'Koordinasikan manuver konvoi dengan regu tetangga yang tersesat agar seluruh peleton mendarat bersamaan.',
        risiko_perkiraan: 'Sedang',
        deltas: { loyalitas_pasukan: 6, kemampuan_taktis: 4, dukungan_politik: 3, integritas: 2 },
        outcomeText: 'Kepemimpinan kolaboratif Anda menuai pujian pengasuh dan mengokohkan solidaritas angkatan.',
      },
    ],
  },

  akmil_y0_c3: {
    jabatan: (kec) => `Sersan Mayor Satu Taruna (Sermatutar) — ${kec}`,
    lokasi_kerja: () => 'Akademi Angkatan Laut (AAL), Bumimoro, Surabaya',
    pendidikan: 'Taruna Tingkat IV — Pelayaran Kartika Jala Krida',
    scene: {
      preset: 'RUANG_ATASAN',
      judul: 'Sidang Penentuan Penempatan Perwira Muda Armada',
      lokasi: 'Ruang Dewan Akademik AAL, Bumimoro',
      mood: 'tegang_malam',
      hotspots: [
        {
          id: 'hs_berkas',
          label: 'Periksa Daftar Penempatan KRI',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'berkas_intel',
          efek_teks: 'Ada lobi penempatan menuju KRI Fregat Utama di Surabaya.',
        },
      ],
    },
    buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nMenjelang pelantikan Perwira Remaja sebagai ${actualRank} AAL sepulang pelayaran Kartika Jala Krida, kerabat seorang pejabat teras TNI AL menawarkan bantuan menempatkan Anda langsung di KRI Fregat tercanggih Koarmada II asalkan menyisihkan jatah rekan peraih Adhi Makayasa.`,
    choices: [
      {
        kode: 'A',
        teks: 'Gunakan lobi kerabat pejabat AL agar langsung masuk KRI Fregat tercanggih dan menyingkirkan pesaing.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 8, integritas: -10, loyalitas_pasukan: -5 },
        isNepotisme: true,
        addFlag: 'relasi_nepotisme_awal',
        outcomeText: 'Nama Anda masuk daftar penempatan kapal elit, tetapi desas-desus jalur titipan beredar di antara letting.',
      },
      {
        kode: 'B',
        teks: 'Tolak tegas lobi kerabat dan serahkan penempatan murni pada peringkat nilai pelayaran AAL.',
        risiko_perkiraan: 'Rendah',
        deltas: { integritas: 7, loyalitas_pasukan: 5, kemampuan_taktis: 4, dukungan_politik: -2 },
        addFlag: 'tolak_lobi_akmil',
        outcomeText: 'Sikap ksatria Anda dihormati Gubernur AAL dan membungkam keraguan para letting.',
      },
      {
        kode: 'C',
        teks: 'Siapkan berkas prestasi navigasi resmi sambil menjaga silaturahmi sopan tanpa meminta hak istimewa.',
        risiko_perkiraan: 'Sedang',
        deltas: { kemampuan_taktis: 4, dukungan_politik: 4, integritas: 3, loyalitas_pasukan: 2 },
        outcomeText: 'Anda memadukan kompetensi pelayaran dengan etika hubungan senior yang sehat.',
      },
      {
        kode: 'D',
        teks: 'Ajukan penugasan sukarela ke KRI Patroli perbatasan Indonesia Timur daripada berebut kursi di pangkalan utama.',
        risiko_perkiraan: 'Sedang',
        deltas: { loyalitas_pasukan: 6, kemampuan_taktis: 5, integritas: 5, dukungan_politik: -3 },
        addFlag: 'tolak_lobi_akmil',
        outcomeText: 'Pilihan jalur tempur terdepan membuat nama Anda dicatat sebagai calon komandan kapal berkarakter.',
      },
    ],
  },

  y1_c1_praspa: {
    jabatan: (kec) => `Perwira Divisi KRI / Danton Muda — ${kec}`,
    lokasi_kerja: () => 'Koarmada II / Unsur KRI Patroli, Surabaya',
    pendidikan: 'Kursus Dasar Perwira Kapal Perang (Dikpapa AL)',
    scene: {
      preset: 'UPACARA_ISTANA',
      judul: 'Praspa Istana & Serah Terima Gudang Senjata KRI Perdana',
      lokasi: 'Istana Negara & Dermaga Ujung Koarmada II, Surabaya',
      mood: 'cerah_resmi',
      hotspots: [
        {
          id: 'hs_pangkat',
          label: 'Periksa Tanda Pangkat Letda Laut',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'bintang_pangkat',
          efek_teks: 'Penugasan perdana Letda Laut di kapal patroli cepat.',
        },
      ],
    },
    buildSituation: ({ nama, kecabangan, lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph ? `${lastOutcomeParagraph}\n\n` : ''}Presiden RI resmi melantik ${nama} sebagai Letnan Dua TNI AL (${kecabangan}). Hari pertama berdinas di Dermaga Ujung, Bintara Divisi senior meminta tanda tangan serah terima gudang amunisi dan suku cadang mesin padahal catatan fisik menunjukkan selisih beberapa peti munisi dan pelumas.`,
    choices: [
      {
        kode: 'A',
        teks: 'Panggil Bintara senior secara pribadi untuk menelusuri selisih dan lakukan berita acara perbaikan terbuka.',
        risiko_perkiraan: 'Sedang',
        deltas: { loyalitas_pasukan: 6, integritas: 5, kemampuan_taktis: 4 },
        addFlag: 'bina_bintara_senior',
        outcomeText: 'Selisih ternyata akibat pencatatan tertunda; Bintara Divisi menjadi sekutu paling setia Anda di atas KRI.',
      },
      {
        kode: 'B',
        teks: 'Perintahkan audit fisik total gudang kapal sebelum mau menandatangani selembar pun berita acara.',
        risiko_perkiraan: 'Sedang',
        deltas: { integritas: 7, kemampuan_taktis: 4, loyalitas_pasukan: -3, dukungan_politik: -2 },
        addFlag: 'audit_peleton_bersih',
        outcomeText: 'Audit ketat menghentikan kebiasaan lama pembiaran selisih gudang meski membuat awak lama canggung.',
      },
      {
        kode: 'C',
        teks: 'Minta petunjuk Kadepsops lalu susun rekonsiliasi bersama disaksikan Perwira Jaga kapal.',
        risiko_perkiraan: 'Rendah',
        deltas: { kemampuan_taktis: 3, dukungan_politik: 4, integritas: 2, loyalitas_pasukan: 2 },
        outcomeText: 'Penanganan prosedural menjaga ketenangan kapal tanpa konflik terbuka dengan awak lama.',
      },
      {
        kode: 'D',
        teks: 'Langsung tanda tangani berita acara agar tidak memicu keributan di minggu pertama bertugas.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 4, integritas: -9, loyalitas_pasukan: -4 },
        blocksPromotion: true,
        addFlag: 'kompromi_inventaris',
        outcomeText: 'Saat inspeksi Koarmada sebulan kemudian, selisih gudang menjadi tanggung jawab penuh Anda.',
      },
    ],
  },

  y1_c2_korupsi_ransum: {
    jabatan: (kec) => `Perwira Divisi Navigasi & Logistik KRI — ${kec}`,
    lokasi_kerja: () => 'Pangkalan TNI AL (Lanal) Natuna, Kepulauan Riau',
    pendidikan: 'Dikspespa Navigasi & Operasi Laut',
    scene: {
      preset: 'RUANG_ATASAN',
      judul: 'Manipulasi Faktur BBM Solar Kapal & Ransum Pelayaran',
      lokasi: 'Ruang Perwira KRI di Dermaga Lanal Ranai, Natuna',
      mood: 'tegang_malam',
      hotspots: [
        {
          id: 'hs_berkas',
          label: 'Audit Nota Pengisian BBM KRI',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'berkas_intel',
          efek_teks: 'Terjadi selisih ribuan liter solar kapal dan kuota ransum berlayar.',
        },
      ],
    },
    buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nSaat KRI sandar mengisi ulang bahan bakar untuk patroli Laut Natuna Utara, rekan Perwira Keuangan kapal dan agen rekanan dermaga menyodorkan skema faktur fiktif 6.000 liter solar dan pemotongan ransum awak untuk membagi jatah "uang lelah pelayaran" Rp 30 juta.`,
    choices: [
      {
        kode: 'A',
        teks: 'Setujui faktur solar fiktif dan terima bagian Rp 30 juta sebagai dana taktis perwira muda.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 5, integritas: -12, loyalitas_pasukan: -7 },
        saldoDelta: 30_000_000,
        isKorupsi: true,
        blocksPromotion: true,
        addFlag: 'korupsi_bbm_awal',
        outcomeText: 'Uang masuk kantong, namun awak kamar mesin curiga kapal kekurangan cadangan solar saat cuaca buruk.',
      },
      {
        kode: 'B',
        teks: 'Tolak tegas tanda tangan dan laporkan ke Komandan KRI agar pengisian solar diukur langsung meteran fisik.',
        risiko_perkiraan: 'Tinggi',
        deltas: { integritas: 8, loyalitas_pasukan: 6, kemampuan_taktis: 3, dukungan_politik: -4 },
        addFlag: 'anti_korupsi_danton',
        outcomeText: 'Komplotan agen dermaga meradang, tetapi seluruh awak KRI menghormati pembelaan Anda atas hak berlayar mereka.',
      },
      {
        kode: 'C',
        teks: 'Minta agen mengganti seluruh nilai selisih menjadi suku cadang pompa dan alat keselamatan sekoci secara resmi.',
        risiko_perkiraan: 'Sedang',
        deltas: { kemampuan_taktis: 4, dukungan_politik: 2, integritas: 2, loyalitas_pasukan: 3 },
        outcomeText: 'Tidak ada uang tunai yang mengalir ke pribadi, dan kesiapan alat keselamatan KRI justru meningkat.',
      },
      {
        kode: 'D',
        teks: 'Tolak pembagian uang tunai namun tunda pelaporan ke atasan sambil mengetatkan pencatatan log kamar mesin sendiri.',
        risiko_perkiraan: 'Sedang',
        deltas: { integritas: 3, dukungan_politik: 2, kemampuan_taktis: 2, loyalitas_pasukan: -2 },
        outcomeText: 'Anda selamat dari suap, tetapi pengawas internal menilai ketegasan Anda belum tuntas ke akarnya.',
      },
    ],
  },

  y1_c3_nepotisme_lomba: {
    jabatan: (kec) => `Perwira Pelaksana Muda KRI — ${kec}`,
    lokasi_kerja: () => 'Pangkalan TNI AL Tarakan & Perairan Ambalat',
    pendidikan: 'Kursus Perang Ranjau & Patroli Laut',
    scene: {
      preset: 'LAPANGAN_HUTAN',
      judul: 'Seleksi Tim Lomba Ketangkasan Armada & Kuota Dikspespa',
      lokasi: 'Lapangan Apel Satuan Kapal Patroli, Tarakan',
      mood: 'tegang_malam',
      hotspots: [
        {
          id: 'hs_patroli',
          label: 'Pantau Tim Lomba Sekoci & Menembak',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'patroli_lapangan',
          efek_teks: 'Dua perwira muda bersaing merebut tiket pendidikan lanjutan.',
        },
      ],
    },
    buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nMenjelang evaluasi akhir ${actualRank}, Satuan menggelar uji ketangkasan awak KRI berhadiah satu kuota beasiswa kursus spesialisasi perwira. Komandan KRI menyarankan Anda memasukkan keponakan Laksamana Muda pengawas ke tim inti meski nilainya paling rendah.`,
    choices: [
      {
        kode: 'A',
        teks: 'Masukkan keponakan Laksamana Muda ke tim inti dan geser prajurit terbaik agar atasan senang.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 7, integritas: -10, loyalitas_pasukan: -8 },
        isNepotisme: true,
        blocksPromotion: true,
        outcomeText: 'Keponakan perwira tinggi lolos dengan skor rendah saat lomba dan moral awak kapal jatuh bebas.',
      },
      {
        kode: 'B',
        teks: 'Pertahankan pemilihan murni berdasarkan catatan waktu dayung, navigasi, dan tembak laut.',
        risiko_perkiraan: 'Sedang',
        deltas: { integritas: 7, loyalitas_pasukan: 6, kemampuan_taktis: 4, dukungan_politik: -3 },
        addFlag: 'anti_nepotisme_ton',
        outcomeText: 'Tim terbaik satuan menjuarai lomba Armada dan membuktikan standar prestasi tidak bisa dibeli.',
      },
      {
        kode: 'C',
        teks: 'Tetapkan kuota uji ulang terbuka disaksikan seluruh awak sehingga yang terpilih memang tercepat di lapangan.',
        risiko_perkiraan: 'Sedang',
        deltas: { kemampuan_taktis: 5, integritas: 5, dukungan_politik: 1, loyalitas_pasukan: 4 },
        addFlag: 'anti_nepotisme_ton',
        outcomeText: 'Transparansi uji terbuka menutup celah protes sekaligus menjaga wibawa Komandan.',
      },
      {
        kode: 'D',
        teks: 'Tempatkan kerabat perwira tinggi tersebut sebagai perwira administrasi logistik tim tanpa menggeser atlet tempur inti.',
        risiko_perkiraan: 'Rendah',
        deltas: { dukungan_politik: 4, kemampuan_taktis: 2, integritas: -2, loyalitas_pasukan: -1 },
        outcomeText: 'Kompromi halus mencegah konflik politik di markas walau awak kritis masih mencium ketidakadilan.',
      },
    ],
  },

  y2_c1_pamtas: {
    jabatan: (kec) => `Perwira Jaga Tempur / Palaksa KRI Patroli — ${kec}`,
    lokasi_kerja: () => 'Perairan Perbatasan Laut Natuna Utara & Selat Malaka',
    pendidikan: 'Dikspespa Pelaut / Operasi Keamanan Laut',
    scene: {
      preset: 'LAPANGAN_HUTAN',
      judul: 'Operasi Pengamanan ZEE & Pencegatan Kapal Ikan Asing',
      lokasi: 'Perairan Perbatasan Laut Natuna Utara',
      mood: 'tegang_malam',
      hotspots: [
        {
          id: 'hs_radar',
          label: 'Pantau Kontak Radar Permukaan',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'peta_radar',
          efek_teks: 'Tiga kapal pukat harimau asing memasuki ZEE Indonesia pada malam berkabut.',
        },
      ],
    },
    buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nSebagai ${actualRank} yang memimpin kapal patroli di Laut Natuna Utara, radar mendeteksi iring-iringan kapal pencuri ikan asing bersama sindikat penyelundup solar bersenjata ringan. Pengusaha pelabuhan setempat mengirim pesan rahasia menawarkan "uang koordinasi" Rp 85 juta agar kapal-kapal tersebut dibiarkan lolos.`,
    choices: [
      {
        kode: 'A',
        teks: 'Gelar manuver penyergapan gelap radar, lepaskan tembakan peringatan terukur, dan adhkapi sindikat tanpa kompromi.',
        risiko_perkiraan: 'Tinggi',
        deltas: { kemampuan_taktis: 7, integritas: 7, loyalitas_pasukan: 5, dukungan_politik: -2 },
        addFlag: 'tegas_penyelundup',
        outcomeText: 'Ketiga kapal asing beserta barang bukti berhasil diamankan ke pangkalan; reputasi tempur Anda melejit.',
      },
      {
        kode: 'B',
        teks: 'Matikan lampu navigasi dan terima uang damai Rp 85 juta untuk meloloskan konvoi penyelundup.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 6, integritas: -12, loyalitas_pasukan: -6 },
        saldoDelta: 85_000_000,
        isKorupsi: true,
        blocksPromotion: true,
        addFlag: 'terima_upeti_pamtas',
        outcomeText: 'Uang haram mengalir, tetapi rekaman satelit maritim dan nelayan lokal mencium pembiaran patroli.',
      },
      {
        kode: 'C',
        teks: 'Laporkan koordinat konvoi ke KRI fregat terdekat untuk pengejaran bersama sesuai prosedur Bakamla–AL.',
        risiko_perkiraan: 'Rendah',
        deltas: { kemampuan_taktis: 4, integritas: 4, dukungan_politik: 3, loyalitas_pasukan: 2 },
        addFlag: 'tegas_penyelundup',
        outcomeText: 'Satu kapal tertangkap dan koordinasi lintas unsur tercatat rapi walau dua lainnya sempat kabur.',
      },
      {
        kode: 'D',
        teks: 'Giring kapal-kapal asing keluar batas ZEE tanpa proses penyitaan demi menghindari eskalasi diplomatik mendadak.',
        risiko_perkiraan: 'Sedang',
        deltas: { dukungan_politik: 5, kemampuan_taktis: 2, integritas: -3, loyalitas_pasukan: -2 },
        outcomeText: 'Perairan aman dari insiden tembakan, tetapi awak kapal kecewa pencuri ikan lolos tanpa hukum.',
      },
    ],
  },

  y2_c2_tambang_ilegal: {
    jabatan: (kec) => `Perwira Operasi Satgas Keamanan Laut — ${kec}`,
    lokasi_kerja: () => 'Kepulauan Bangka Belitung & Pesisir Timur Kalimantan',
    pendidikan: 'Kursus Operasi Amfibi & Hukum Laut Internasional',
    scene: {
      preset: 'DAERAH_KONFLIK',
      judul: 'Penindakan Kapal Isap Pasir Timah Ilegal & Beking Oknum',
      lokasi: 'Perairan Pesisir Pulau Bangka, Kepulauan Bangka Belitung',
      mood: 'darurat_merah',
      hotspots: [
        {
          id: 'hs_taktis',
          label: 'Periksa Titik Kapal Keruk Ilegal',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'titik_taktis',
          efek_teks: 'Puluhan kapal isap liar merusak terumbu karang dan zona tangkap nelayan.',
        },
      ],
    },
    buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nSelama penugasan sebagai ${actualRank}, tim Anda menemukan puluhan ponton tambang pasir laut ilegal yang mengantongi "setoran pengamanan" dari mafia cukong pesisir. Bos konsorsium menawarkan jatah bulanan Rp 120 juta agar zona pengerukan tetap dibuka.`,
    choices: [
      {
        kode: 'A',
        teks: 'Terima uang pengamanan Rp 120 juta dan arahkan patroli menjauhi perairan ponton tambang.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 7, integritas: -12, loyalitas_pasukan: -6 },
        saldoDelta: 120_000_000,
        isKorupsi: true,
        blocksPromotion: true,
        addFlag: 'beking_tambang',
        outcomeText: 'Setoran masuk rekening bayangan, namun nelayan lokal menggelar protes menuding aparat laut membekingi perusak laut.',
      },
      {
        kode: 'B',
        teks: 'Lakukan penyegelan serentak seluruh kapal ponton ilegal dan serahkan dokumen ke kejaksaan maritim.',
        risiko_perkiraan: 'Tinggi',
        deltas: { integritas: 8, loyalitas_pasukan: 6, kemampuan_taktis: 4, dukungan_politik: -4 },
        addFlag: 'tutup_tambang_ilegal',
        outcomeText: 'Cukong murka dan mencoba melobi atasan Anda, namun seluruh nelayan pesisir mengelu-elukan ketegasan TNI AL.',
      },
      {
        kode: 'C',
        teks: 'Ambil sikap kompromi: tertibkan sebagian kapal kecil sambil menunggu surat keputusan pemda.',
        risiko_perkiraan: 'Sedang',
        deltas: { dukungan_politik: 4, kemampuan_taktis: 1, integritas: -4, loyalitas_pasukan: -3 },
        outcomeText: 'Pengerukan besar masih berlanjut dan laporan media mulai menyoroti keraguan penindakan Anda.',
      },
      {
        kode: 'D',
        teks: 'Gelar operasi gabungan bersama Polairud & kejaksaan sebelum menyergap dermaga penampung hasil kerukan.',
        risiko_perkiraan: 'Sedang',
        deltas: { kemampuan_taktis: 5, integritas: 6, dukungan_politik: 2, loyalitas_pasukan: 4 },
        addFlag: 'tutup_tambang_ilegal',
        outcomeText: 'Operasi terpadu mematahkan perlawanan backing politik cukong dengan landasan hukum kokoh.',
      },
    ],
  },

  y2_c3_fitnah_sejawat: {
    jabatan: (kec) => `Perwira Divisi / Palaksa KRI Cepat — ${kec}`,
    lokasi_kerja: () => 'Pangkalan Utama TNI AL IV Batam',
    pendidikan: 'Persiapan Diklapa II TNI AL',
    scene: {
      preset: 'RUANG_ATASAN',
      judul: 'Fitnah Kecelakaan Dermaga & Manuver Rekan Sejawat',
      lokasi: 'Kantor Komandan Satuan Kapal Cepat, Batam',
      mood: 'tegang_malam',
      hotspots: [
        {
          id: 'hs_berkas',
          label: 'Periksa Logbook Olah Gerak KRI',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'berkas_intel',
          efek_teks: 'Rekan pesaing mengubah catatan olah gerak untuk menyalahkan jaga anjungan Anda.',
        },
      ],
    },
    buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nMenjelang usulan promosi ke Kapten sebagai ${actualRank}, sebuah kapal patroli menyerempet tiang dermaga saat sandar malam. Rekan seangkatan yang mengincar jabatan Komandan KRI menyebar laporan bahwa regu jaga Anda memberi aba-aba jarak radar yang salah.`,
    choices: [
      {
        kode: 'A',
        teks: 'Sajikan data rekaman VDR (Voyage Data Recorder) kapal dan kesaksian juru mudi secara terbuka di depan Dansat.',
        risiko_perkiraan: 'Sedang',
        deltas: { integritas: 7, kemampuan_taktis: 6, loyalitas_pasukan: 5, dukungan_politik: -1 },
        outcomeText: 'Rekaman VDR membuktikan manuver darurat justru menyelamatkan lambung kapal; fitnah berbalik mempermalukan pelapor.',
      },
      {
        kode: 'B',
        teks: 'Balas menyebar rumor skandal pribadi rekan tersebut ke perwira staf agar posisinya ikut goyah.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 3, integritas: -9, loyalitas_pasukan: -5 },
        blocksPromotion: true,
        outcomeText: 'Dansat menilai Anda berdua tidak dewasa mengelola konflik perwira dan menunda rekomendasi promosi.',
      },
      {
        kode: 'C',
        teks: 'Terima teguran administratif secara tenang dan ajukan latihan olah gerak malam tambahan bersama awak anjungan.',
        risiko_perkiraan: 'Rendah',
        deltas: { loyalitas_pasukan: 5, dukungan_politik: 3, integritas: 3, kemampuan_taktis: 2 },
        outcomeText: 'Sikap lapang dada Anda menjaga kohesi satuan meski catatan teknis sempat tertunda.',
      },
      {
        kode: 'D',
        teks: 'Lakukan mediasi berwibawa bersama Dansat dan paparkan perbaikan SOP sandar malam untuk seluruh unsur.',
        risiko_perkiraan: 'Sedang',
        deltas: { kemampuan_taktis: 5, dukungan_politik: 5, integritas: 4, loyalitas_pasukan: 3 },
        outcomeText: 'Anda tampil sebagai problem solver maritim yang matang di hadapan atasan.',
      },
    ],
  },

  y3_c1_bencana_aceh: {
    jabatan: (kec) => `Komandan Unsur Bantu / KRI Rumah Sakit — ${kec}`,
    lokasi_kerja: () => 'Pesisir Aceh, Nias & Samudra Hindia',
    pendidikan: 'Diklapa II TNI AL — Operasi Kemanusiaan Laut',
    scene: {
      preset: 'BENCANA_ALAM',
      judul: 'Operasi Amfibi Evakuasi Tsunami & Gempa Pesisir Barat',
      lokasi: 'Perairan Meulaboh & Kepulauan Terluar Sumatra',
      mood: 'hujan_badai',
      hotspots: [
        {
          id: 'hs_posko',
          label: 'Koordinasikan Pendaratan Sekoci Medis',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'posko_evakuasi',
          efek_teks: 'Dermaga hancur; warga terisolasi hanya bisa dijangkau sekoci pendarat dan helikopter KRI.',
        },
      ],
    },
    buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nSebagai ${actualRank} TNI AL, kapal bantu yang Anda komandani dikerahkan menembus gelombang 4 meter menuju pesisir Aceh yang terputus total akibat gempa-tsunami. Dermaga sipil ambruk; ribuan pengungsi terancam kelaparan sementara cuaca memburuk.`,
    choices: [
      {
        kode: 'A',
        teks: 'Labuh jangkar aman jauh di luar teluk dan tunggu tim darat membuka pelabuhan dulu agar kapal tidak berisiko.',
        risiko_perkiraan: 'Tinggi',
        deltas: { kemampuan_taktis: -4, loyalitas_pasukan: -7, integritas: -5, dukungan_politik: 2 },
        blocksPromotion: true,
        outcomeText: 'Keterlambatan evakuasi merenggut korban tambahan di pantai dan menuai sorotan tajam publik.',
      },
      {
        kode: 'B',
        teks: 'Pimpin pendaratan sekoci LCVP langsung ke pantai dangkal bersama Marinir untuk mengevakuasi korban kritis.',
        risiko_perkiraan: 'Tinggi',
        deltas: { loyalitas_pasukan: 8, integritas: 7, kemampuan_taktis: 6, dukungan_politik: 2 },
        addFlag: 'pahlawan_evakuasi',
        outcomeText: 'Ratusan warga terselamatkan di tengah badai; aksi heroik awak kapal Anda menjadi kebanggaan rakyat.',
      },
      {
        kode: 'C',
        teks: 'Bentuk rantai estafet helikopter dek KRI dan posko darurat terukur sambil memetakan kedalaman pantai baru.',
        risiko_perkiraan: 'Sedang',
        deltas: { kemampuan_taktis: 6, integritas: 5, loyalitas_pasukan: 4, dukungan_politik: 3 },
        addFlag: 'pahlawan_evakuasi',
        outcomeText: 'Pengiriman bantuan berlangsung aman, terukur, dan minim kerusakan sekoci.',
      },
      {
        kode: 'D',
        teks: 'Prioritaskan pengamanan logistik pejabat daerah yang ikut meninjau terlebih dahulu sebelum menyentuh dusun terpencil.',
        risiko_perkiraan: 'Sedang',
        deltas: { dukungan_politik: 6, integritas: -5, loyalitas_pasukan: -4 },
        outcomeText: 'Pejabat daerah merasa dilayani, namun prajurit di pantai menggerutu melihat ketimpangan prioritas.',
      },
    ],
  },

  y3_c2_korupsi_bansos: {
    jabatan: (kec) => `Komandan Unsur Angkut Logistik Bencana — ${kec}`,
    lokasi_kerja: () => 'Pelabuhan Sabang & Posko Bantuan Pesisir Aceh',
    pendidikan: 'Manajemen Logistik Operasi Laut',
    scene: {
      preset: 'RUANG_ATASAN',
      judul: 'Penyelewengan Kargo Bantuan di Gudang Pelabuhan Darurat',
      lokasi: 'Dermaga Logistik Gabungan, Sabang',
      mood: 'tegang_malam',
      hotspots: [
        {
          id: 'hs_berkas',
          label: 'Audit Manifes Kargo Kapal Angkut',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'berkas_intel',
          efek_teks: 'Terjadi pengurangan 30% muatan selimut, genset, dan BBM bantuan.',
        },
      ],
    },
    buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nSaat bertugas mengawasi bongkar muat logistik kapal angkut TNI AL di Pelabuhan Darurat, seorang oknum koordinator rekanan menawarkan jatah Rp 150 juta agar Anda menandatangani surat muatan penuh meski 30% bantuan dialihkan ke pasar gelap.`,
    choices: [
      {
        kode: 'A',
        teks: 'Tolak mentah-mentah, sita manifes palsu, dan kawal langsung distribusi tiap kontainer ke tenda pengungsi.',
        risiko_perkiraan: 'Sedang',
        deltas: { integritas: 8, loyalitas_pasukan: 6, kemampuan_taktis: 3, dukungan_politik: -3 },
        addFlag: 'pahlawan_evakuasi',
        outcomeText: 'Seluruh bantuan tiba utuh di tangan pengungsi; oknum rekanan diperiksa polisi militer angkatan laut.',
      },
      {
        kode: 'B',
        teks: 'Minta pembenahan administrasi kargo oleh posko terpadu dan tolak amplop secara halus tanpa membuat kegaduhan.',
        risiko_perkiraan: 'Rendah',
        deltas: { integritas: 4, dukungan_politik: 3, kemampuan_taktis: 2, loyalitas_pasukan: 2 },
        outcomeText: 'Barang kembali dipenuhi sesuai daftar meski aktor penyelewengan tidak diseret ke penyidikan.',
      },
      {
        kode: 'C',
        teks: 'Arahkan bantuan dialihkan ke wilayah basis pemilih pejabat tertentu demi memperkuat relasi daerah.',
        risiko_perkiraan: 'Sedang',
        deltas: { dukungan_politik: 6, integritas: -5, loyalitas_pasukan: -4 },
        outcomeText: 'Elit lokal berterima kasih, tetapi desa terluar kehabisan pasokan air bersih dan genset.',
      },
      {
        kode: 'D',
        teks: 'Tanda tangani manifes penuh dan kantongi bagian Rp 150 juta dari penggelapan bantuan bencana.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 6, integritas: -13, loyalitas_pasukan: -8 },
        saldoDelta: 150_000_000,
        isKorupsi: true,
        blocksPromotion: true,
        addFlag: 'korupsi_bansos_aceh',
        outcomeText: 'Saldo melonjak, namun jurnalis investigasi dan awak kapal mencatat pengkhianatan atas derita korban bencana.',
      },
    ],
  },

  y3_c3_percepatan_kapten: {
    jabatan: (kec) => `Perwira Pertama Berprestasi TNI AL — ${kec}`,
    lokasi_kerja: () => 'Markas Armada II / Pusat Operasi Laut, Surabaya',
    pendidikan: 'Seleksi Jalur Khusus Percepatan Karier TNI AL',
    scene: {
      preset: 'RUANG_ATASAN',
      judul: 'Sidang Penentuan Jalur Karier Perwira Muda TNI AL',
      lokasi: 'Ruang Dewan Staf Armada, Surabaya',
      mood: 'wibawa_komando',
      hotspots: [
        {
          id: 'hs_peta',
          label: 'Pilih Jalur Penugasan Strategis',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'peta_situasi',
          efek_teks: 'Empat lintasan karier terbuka: Pasukan Elit Laut, Ajudan Daerah, atau Komando KRI Reguler.',
        },
      ],
    },
    buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nBerkat catatan pelayaran awal yang menonjol, Dewan Pembinaan Personel TNI AL membuka empat opsi jalur karier lanjutan bagi Anda sebagai ${actualRank}: bergabung ke Satuan Elit Kopaska/KRI Fregat, menjadi Ajudan Bupati, Ajudan Gubernur provinsi maritim, atau meniti Komando KRI Reguler.`,
    choices: [
      {
        kode: 'A',
        teks: 'Masuk Jalur Prestasi Militer: ikuti seleksi Komandan KRI Patroli Cepat / Kopaska dengan syarat uji lapangan terberat.',
        risiko_perkiraan: 'Tinggi',
        deltas: { kemampuan_taktis: 7, loyalitas_pasukan: 6, integritas: 4, dukungan_politik: 1 },
        acceleratesPromotion: true,
        percepatanTahun: 1,
        jalurLabel: 'Jalur Prestasi Militer (Satuan Elit Laut)',
        addFlag: 'branch_militer_prestasi',
        outcomeText: 'Anda menembus seleksi tempur elit laut dan memperoleh percepatan kenaikan pangkat 1 tahun lebih awal.',
      },
      {
        kode: 'B',
        teks: 'Ambil penugasan Ajudan Bupati daerah pesisir strategis untuk membangun jaringan teritorial maritim.',
        risiko_perkiraan: 'Sedang',
        deltas: { dukungan_politik: 6, kemampuan_taktis: 3, integritas: 1, loyalitas_pasukan: 1 },
        jalurLabel: 'Jalur Ajudan Bupati (Pendopo Daerah)',
        addFlag: 'branch_ajudan_bupati',
        outcomeText: 'Pintu lobi kepala daerah dan jaringan pangkalan pesisir terbuka luas untuk langkah karier Anda.',
      },
      {
        kode: 'C',
        teks: 'Masuk Jalur Ajudan Gubernur provinsi kepulauan untuk mempercepat jejaring nasional dan promosi perwira.',
        risiko_perkiraan: 'Sedang',
        deltas: { dukungan_politik: 8, integritas: -1, kemampuan_taktis: 3, loyalitas_pasukan: 1 },
        acceleratesPromotion: true,
        percepatanTahun: 1,
        jalurLabel: 'Jalur Ajudan Gubernur (Percepatan Provinsi)',
        addFlag: 'branch_ajudan_gubernur',
        outcomeText: 'Kedekatan dengan lingkar gubernur maritim mempercepat rotasi pangkat Anda 1 tahun lebih dini.',
      },
      {
        kode: 'D',
        teks: 'Pilih Jalur Reguler Komando Lapangan: tetap membina awak KRI dan mengabdi di pos laut perbatasan.',
        risiko_perkiraan: 'Rendah',
        deltas: { loyalitas_pasukan: 6, integritas: 5, kemampuan_taktis: 5, dukungan_politik: 1 },
        jalurLabel: 'Jalur Reguler Komando Laut',
        addFlag: 'branch_reguler',
        outcomeText: 'Anda memilih jalur klasik pelaut lapangan dengan dukungan penuh anak buah dan senior satuan.',
      },
    ],
  },

  y3b_c1_nikah_keluarga: {
    jabatan: (kec) => `Komandan Unsur Patroli / Pasiops Lanal — ${kec}`,
    lokasi_kerja: () => 'Kompleks TNI AL Surabaya / Pangkalan Utama',
    pendidikan: 'Pembinaan Keluarga Besar Jalasenastri',
    scene: {
      preset: 'RUANG_ATASAN',
      judul: 'Pernikahan Perwira Laut & Godaan Sponsor Rekanan Dermaga',
      lokasi: 'Rumah Dinas & Wisma Perwira Laut, Surabaya',
      mood: 'wibawa_komando',
      hotspots: [
        {
          id: 'hs_berkas',
          label: 'Tinjau Anggaran Upacara Pedang Pora',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'berkas_intel',
          efek_teks: 'Kontraktor galangan kapal menawarkan "hadiah" Rp 90 juta untuk resepsi.',
        },
      ],
    },
    buildSituation: ({ actualRank, saldoTabungan, lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nDi luar jadwal berlayar sebagai ${actualRank}, Anda bersiap melangsungkan pernikahan tradisi Pedang Pora TNI AL. Tabungan Anda masih terbatas, dan seorang kontraktor pemeliharaan kapal menawarkan dana sponsor Rp 90 juta serta amplop pribadi asalkan nanti dibantu saat lelang perbaikan KRI.`,
    choices: [
      {
        kode: 'A',
        teks: 'Terima sponsor kontraktor galangan Rp 90 juta agar pesta megah mengundang banyak perwira tinggi.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 6, integritas: -11, loyalitas_pasukan: -5 },
        saldoDelta: 90_000_000,
        isKorupsi: true,
        blocksPromotion: true,
        addFlag: 'korupsi_nikah',
        outcomeText: 'Resepsi berlangsung mewah, tetapi hutang budi kepada kontraktor galangan mengikat langkah Anda.',
      },
      {
        kode: 'B',
        teks: 'Tolak sponsor rekanan; gelar upacara Pedang Pora sederhana menggunakan tabungan pribadi Rp 22 juta secara halal.',
        risiko_perkiraan: 'Rendah',
        deltas: { integritas: 7, loyalitas_pasukan: 6, kemampuan_taktis: 2, dukungan_politik: 2 },
        saldoDelta: -22_000_000,
        addFlag: 'nikah_sederhana_bersih',
        outcomeText: 'Kesederhanaan yang penuh martabat diiringi restu tulus para awak kapal dan rekan seangkatan.',
      },
      {
        kode: 'C',
        teks: 'Ajukan pinjaman resmi koperasi Primkopal Rp 35 juta dan bayar cicilan bertahap dari gaji dinas.',
        risiko_perkiraan: 'Sedang',
        deltas: { integritas: 4, loyalitas_pasukan: 3, dukungan_politik: 2 },
        saldoDelta: -10_000_000,
        addFlag: 'nikah_sederhana_bersih',
        outcomeText: 'Pernikahan berjalan tertib dengan keuangan bersih dan tercatat di koperasi angkatan laut.',
      },
      {
        kode: 'D',
        teks: 'Tunda resepsi besar dan terima fasilitas gedung dinas gratis yang diurus kolega politik pangkalan.',
        risiko_perkiraan: 'Sedang',
        deltas: { dukungan_politik: 4, integritas: -3, loyalitas_pasukan: -2 },
        outcomeText: 'Biaya ditekan, walau senior tertentu mulai menyindir kedekatan Anda dengan broker gedung pangkalan.',
      },
    ],
  },

  y3b_c2_keluarga_sakit: {
    jabatan: (kec) => `Komandan KRI Patroli / Staf Lanal — ${kec}`,
    lokasi_kerja: () => 'Rumah Sakit TNI AL dr. Ramelan, Surabaya',
    pendidikan: 'Tugas Staf Operasi & Ketahanan Keluarga',
    scene: {
      preset: 'RUANG_ATASAN',
      judul: 'Orang Tua Kritis & Tawaran Biaya RS dari Broker Pelabuhan',
      lokasi: 'Rumah Sakit Angkatan Laut dr. Ramelan, Surabaya',
      mood: 'tegang_malam',
      hotspots: [
        {
          id: 'hs_berkas',
          label: 'Periksa Rincian Biaya Bedah Darurat',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'berkas_intel',
          efek_teks: 'Tindakan operasi lanjutan membutuhkan biaya cepat di luar tanggungan dasar.',
        },
      ],
    },
    buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nUjian berat menimpa keluarga Anda saat ayahanda jatuh sakit keras dan memerlukan operasi jantung segera. Seorang pengusaha logistik pelabuhan datang menjenguk dan menyodorkan cek Rp 100 juta sebagai "bantuan sahabat", sembari menitip pengawalan kontainer impor di dermaga.`,
    choices: [
      {
        kode: 'A',
        teks: 'Terima cek Rp 100 juta dari pengusaha pelabuhan demi menutup biaya operasi tanpa membebani tabungan.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 5, integritas: -11, loyalitas_pasukan: -6 },
        saldoDelta: 100_000_000,
        isKorupsi: true,
        blocksPromotion: true,
        addFlag: 'korupsi_medis_keluarga',
        outcomeText: 'Biaya rumah sakit terbayar cepat, namun Anda terseret komitmen ilegal membekingi kontainer pelabuhan.',
      },
      {
        kode: 'B',
        teks: 'Gunakan tabungan sendiri Rp 35 juta serta ajukan fasilitas BPJS/Rumkital secara resmi, menolak keras uang titipan.',
        risiko_perkiraan: 'Sedang',
        deltas: { integritas: 8, loyalitas_pasukan: 6, kemampuan_taktis: 2, dukungan_politik: -1 },
        saldoDelta: -35_000_000,
        addFlag: 'pengorbanan_keluarga_bersih',
        outcomeText: 'Tabungan menyusut drastis, tetapi hati nurani Anda tetap merdeka dan kisah integritas itu menyebar di kesatuan.',
      },
      {
        kode: 'C',
        teks: 'Gadai aset pribadi atau pinjam resmi dari koperasi perwira tanpa menyentuh uang pengusaha pelabuhan.',
        risiko_perkiraan: 'Sedang',
        deltas: { integritas: 5, loyalitas_pasukan: 4, dukungan_politik: 1 },
        saldoDelta: -18_000_000,
        addFlag: 'pengorbanan_keluarga_bersih',
        outcomeText: 'Operasi berjalan lancar dengan beban cicilan pribadi yang jujur.',
      },
      {
        kode: 'D',
        teks: 'Minta bantuan pribadi seorang atasan senior agar membiayai operasi dengan janji loyalitas politik jangka panjang.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 6, integritas: -5, loyalitas_pasukan: -3 },
        isNepotisme: true,
        outcomeText: 'Beban biaya tertangani oleh patron senior, namun independensi Anda sebagai komandan kini tergadaikan.',
      },
    ],
  },

  y3b_c3_rumah_proyek: {
    jabatan: (kec) => `Perwira Operasi Satuan / Komandan KRI — ${kec}`,
    lokasi_kerja: () => 'Kompleks Perumahan TNI AL Kenjeran, Surabaya',
    pendidikan: 'Pengelolaan Ekonomi Keluarga & Etika Prajurit',
    scene: {
      preset: 'RUANG_ATASAN',
      judul: 'Cicilan Rumah Keluarga & Tawaran Usaha Pasangan di Lanal',
      lokasi: 'Kompleks Dinas & Koperasi Pangkalan AL, Surabaya',
      mood: 'cerah_resmi',
      hotspots: [
        {
          id: 'hs_peta',
          label: 'Tinjau Skema KPR & Usaha Resmi',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'peta_situasi',
          efek_teks: 'Pasangan ingin membuka usaha untuk membantu KPR di tengah aturan netralitas pengadaan.',
        },
      ],
    },
    buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nMenjelang penugasan ${actualRank} yang lebih padat di laut, keluarga membutuhkan rumah tetap dan tambahan penghasilan halal. Seorang kolega menawari usaha katering pasangan Anda masuk langsung menjadi pemasok tunggal pangkalan lewat jalur penunjukan tanpa tender dengan laba Rp 110 juta.`,
    choices: [
      {
        kode: 'A',
        teks: 'Bantu pasangan merintis usaha mandiri di luar lingkungan TNI AL dengan modal tabungan pribadi Rp 20 juta.',
        risiko_perkiraan: 'Rendah',
        deltas: { integritas: 6, loyalitas_pasukan: 4, kemampuan_taktis: 2, dukungan_politik: 1 },
        saldoDelta: -20_000_000,
        addFlag: 'usaha_halal_keluarga',
        outcomeText: 'Usaha keluarga tumbuh mandiri dari nol tanpa menyentuh konflik kepentingan pengadaan pangkalan.',
      },
      {
        kode: 'B',
        teks: 'Gunakan pengaruh jabatan Anda agar koperasi Lanal menunjuk langsung usaha pasangan senilai Rp 110 juta.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 5, integritas: -11, loyalitas_pasukan: -6 },
        saldoDelta: 110_000_000,
        isKorupsi: true,
        blocksPromotion: true,
        addFlag: 'korupsi_rumah_perwira',
        outcomeText: 'Pemasukan cepat memicu kasak-kusuk di lingkungan Lanal dan dicatat dalam berkas pengawasan internal.',
      },
      {
        kode: 'C',
        teks: 'Fokus mencicil KPR dinas secara wajar sambil meningkatkan keahlian navigasi dan pengajaran perwira muda.',
        risiko_perkiraan: 'Rendah',
        deltas: { kemampuan_taktis: 4, integritas: 4, loyalitas_pasukan: 4 },
        outcomeText: 'Kesederhanaan finansial menjaga ketenangan pikiran saat Anda berlayar berbulan-bulan.',
      },
      {
        kode: 'D',
        teks: 'Bekerja sama dengan keluarga besar berinvestasi perikanan rakyat pesisir secara resmi dan dilaporkan di LHKPN.',
        risiko_perkiraan: 'Sedang',
        deltas: { dukungan_politik: 3, integritas: 3, kemampuan_taktis: 3 },
        saldoDelta: 25_000_000,
        outcomeText: 'Investasi transparan menghasilkan tambahan halal dan mempererat hubungan dengan masyarakat pesisir.',
      },
    ],
  },

  y4_c1_anggaran_latihan: {
    jabatan: (kec) => `Perwira Pelaksana KRI / Kasiops Lanal — ${kec}`,
    lokasi_kerja: () => 'Sekolah Staf & Komando AL (Seskoal) / Lanal Batam',
    pendidikan: 'Pendidikan Lanjutan Perwira (Diklapa II AL)',
    scene: {
      preset: 'RUANG_ATASAN',
      judul: 'Pemangkasan Anggaran Latihan Tembak Meriam & Dok Kapal',
      lokasi: 'Ruang Perencanaan Operasi Armada, Jakarta',
      mood: 'tegang_malam',
      hotspots: [
        {
          id: 'hs_berkas',
          label: 'Periksa Alokasi Amunisi & Pelayaran',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'berkas_intel',
          efek_teks: 'Potongan anggaran operasional mengancam latihan penembakan laut.',
        },
      ],
    },
    buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nNaik ke pangkat ${actualRank}, Anda diberi tanggung jawab menyusun anggaran latihan penembakan meriam kapal dan pemeliharaan mesin. Atasan staf membisikkan agar 25% dana latihan disisihkan untuk "biaya seremonial kunjungan pejabat" senilai Rp 95 juta.`,
    choices: [
      {
        kode: 'A',
        teks: 'Pertahankan penuh anggaran latihan tembak laut dan pemeliharaan kapal; tolak pemotongan seremonial.',
        risiko_perkiraan: 'Tinggi',
        deltas: { loyalitas_pasukan: 7, integritas: 7, kemampuan_taktis: 5, dukungan_politik: -4 },
        addFlag: 'jaga_dana_latihan',
        outcomeText: 'Latihan tembak laut berjalan tajam dan awak KRI penuh percaya diri, walau perwira staf kesal.',
      },
      {
        kode: 'B',
        teks: 'Setujui pemangkasan 25% dana latihan demi acara seremonial pejabat pusat.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 6, integritas: -9, loyalitas_pasukan: -7, kemampuan_taktis: -4 },
        blocksPromotion: true,
        addFlag: 'potong_dana_latihan',
        outcomeText: 'Acara berlangsung meriah, namun latihan penembakan dipersingkat dan kesiapan tempur KRI menurun.',
      },
      {
        kode: 'C',
        teks: 'Susun efisiensi logistik konsumsi rapat dan alihkan penghematannya untuk menutup kebutuhan tamu tanpa menyentuh amunisi.',
        risiko_perkiraan: 'Sedang',
        deltas: { kemampuan_taktis: 5, integritas: 4, dukungan_politik: 3, loyalitas_pasukan: 3 },
        outcomeText: 'Latihan tempur tetap penuh sekaligus mencegah konflik terbuka dengan pimpinan staf.',
      },
      {
        kode: 'D',
        teks: 'Laksanakan latihan simulasi komputer anjungan tambahan agar kesiapan awak tetap tinggi meski jam laut dibatasi.',
        risiko_perkiraan: 'Rendah',
        deltas: { kemampuan_taktis: 4, loyalitas_pasukan: 3, integritas: 3, dukungan_politik: 1 },
        outcomeText: 'Inovasi latihan simulator menjaga ketangkasan awak navigasi di tengah keterbatasan.',
      },
    ],
  },

  y4_c2_nepotisme_seskoad: {
    jabatan: (kec) => `Perwira Siswa Seskoal — ${kec}`,
    lokasi_kerja: () => 'Sekolah Staf & Komando Angkatan Laut (Seskoal), Cipulir',
    pendidikan: 'Pendidikan Reguler Seskoal',
    scene: {
      preset: 'RUANG_ATASAN',
      judul: 'Ujian Karya Tulis Strategis Seskoal & Lobi Gerbong Alumni',
      lokasi: 'Kampus Seskoal Cipulir, Jakarta Selatan',
      mood: 'wibawa_komando',
      hotspots: [
        {
          id: 'hs_berkas',
          label: 'Tinjau Naskah Strategi Maritim',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'berkas_intel',
          efek_teks: 'Lulusan terbaik berhak atas penempatan langsung Komandan KRI Fregat.',
        },
      ],
    },
    buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nSebagai Perwira Siswa Seskoal berpangkat ${actualRank}, Anda bersaing meraih peringkat terbaik agar dipromosikan menjadi Komandan KRI utama. Seorang senior penguji menawari bocoran skenario olah yudha serta jatah masuk gerbong khusus asalkan Anda membantu menggarap tesis putra jenderal rekan dekatnya.`,
    choices: [
      {
        kode: 'A',
        teks: 'Ikuti gerbong khusus dan terima bocoran olah yudha agar cepat mengamankan kursi Komandan KRI Fregat.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 8, integritas: -11, loyalitas_pasukan: -5 },
        isKorupsi: true,
        isNepotisme: true,
        blocksPromotion: true,
        addFlag: 'gerbong_fiktif_seskoad',
        outcomeText: 'Nilai olah yudha melambung, tetapi rumor plagiasi dan transaksi jalur belakang tercium komandan kelas.',
      },
      {
        kode: 'B',
        teks: 'Tolak tegas bocoran soal; susun karya tulis doktrin pertahanan alur laut kepulauan berdasarkan riset murni.',
        risiko_perkiraan: 'Sedang',
        deltas: { integritas: 7, kemampuan_taktis: 7, loyalitas_pasukan: 4, dukungan_politik: -2 },
        outcomeText: 'Analisis tajam Anda soal pertahanan ALKI memukau seluruh tim dosen Seskoal.',
      },
      {
        kode: 'C',
        teks: 'Buka forum diskusi terbuka bersama perwira siswa lintas korps untuk bertukar riset secara sportif.',
        risiko_perkiraan: 'Rendah',
        deltas: { kemampuan_taktis: 4, loyalitas_pasukan: 5, dukungan_politik: 4, integritas: 3 },
        outcomeText: 'Diskusi kolektif memperkuat jaringan sehat dengan sesama calon komandan KRI dan pangkalan.',
      },
      {
        kode: 'D',
        teks: 'Ikut membantu mengoreksi tata bahasa tugas putra senior secara terbatas tanpa menyentuh bocoran ujian.',
        risiko_perkiraan: 'Sedang',
        deltas: { dukungan_politik: 3, integritas: -4, kemampuan_taktis: 1 },
        blocksPromotion: true,
        outcomeText: 'Komisi kode etik Seskoal mencatat kejanggalan kerja sama tersebut sebagai pelanggaran ringan akademik.',
      },
    ],
  },

  y4_c3_bongkar_sindikat: {
    jabatan: (kec) => `Komandan KRI Korvet / Pasiops Guspurla — ${kec}`,
    lokasi_kerja: () => 'Perairan Sulawesi & Alur Laut Kepulauan Indonesia II',
    pendidikan: 'Lulusan Seskoal — Operasi Maritim Terpadu',
    scene: {
      preset: 'DAERAH_KONFLIK',
      judul: 'Pembongkaran Jaringan Penyelundup Senjata & Amunisi Laut',
      lokasi: 'Selat Makassar & Perairan Sangihe-Talaud',
      mood: 'darurat_merah',
      hotspots: [
        {
          id: 'hs_taktis',
          label: 'Periksa Kontak Kapal Motor Gelap',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'titik_taktis',
          efek_teks: 'Kapal penyelundup membawa senjata lintas batas di perairan utara.',
        },
      ],
    },
    buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nMenjabat Komandan KRI korvet pada pangkat ${actualRank}, tim intelijen laut mengendus kapal kargo cepat pengangkut senjata gelap di perairan Sangihe yang ternyata dibekingi seorang oknum pejabat daerah. Penyelundup menyodorkan suap Rp 220 juta agar kapal mereka digiring keluar wilayah tanpa pencatatan muatan.`,
    choices: [
      {
        kode: 'A',
        teks: 'Ambil suap Rp 220 juta dan biarkan kapal kargo gelap melintas dengan alasan kerusakan mesin KRI.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 6, integritas: -13, loyalitas_pasukan: -7 },
        saldoDelta: 220_000_000,
        isKorupsi: true,
        blocksPromotion: true,
        outcomeText: 'Senjata ilegal lolos ke daratan konflik; laporan intelijen pusat mulai melacak pergerakan KRI Anda.',
      },
      {
        kode: 'B',
        teks: 'Lakukan VBSS (pemeriksaan kapal di laut), tangkap seluruh awak sindikat, dan serahkan langsung ke Mabesal.',
        risiko_perkiraan: 'Tinggi',
        deltas: { kemampuan_taktis: 7, integritas: 8, loyalitas_pasukan: 6, dukungan_politik: -3 },
        addFlag: 'mutasi_papua_keras',
        outcomeText: 'Tangkapan besar ini membuat oknum pejabat daerah berang, namun KASAL memberi apresiasi tinggi atas ketegasan Anda.',
      },
      {
        kode: 'C',
        teks: 'Kawal ketat kapal menuju pelabuhan resmi bersama tim Bea Cukai dan Kejaksaan demi proses hukum bersih.',
        risiko_perkiraan: 'Sedang',
        deltas: { kemampuan_taktis: 5, integritas: 5, dukungan_politik: 3, loyalitas_pasukan: 4 },
        outcomeText: 'Koordinasi lintas instansi meminimalkan celah intervensi politik selama penyidikan.',
      },
      {
        kode: 'D',
        teks: 'Laporkan diam-diam ke komando atas lalu lakukan pergantian sektor patroli agar tidak bentrok langsung dengan oknum.',
        risiko_perkiraan: 'Sedang',
        deltas: { dukungan_politik: 3, integritas: -3, kemampuan_taktis: 1, loyalitas_pasukan: -2 },
        outcomeText: 'Karier terhindar dari gesekan lokal, walau prajurit menganggap Anda terlalu hati-hati menghadapi sindikat.',
      },
    ],
  },

  y5_c1_sandera_papua: {
    jabatan: (kec) => `Komandan KRI Fregat / Dansatgas Amfibi — ${kec}`,
    lokasi_kerja: () => 'Perairan Fakfak & Laut Arafura, Papua Barat',
    pendidikan: 'Kursus Komando Operasi Gabungan Laut–Udara',
    scene: {
      preset: 'DAERAH_KONFLIK',
      judul: 'Operasi Senyap Pembebasan Sandera Kapal Riset di Teluk Berau',
      lokasi: 'Perairan Teluk Berau & Pesisir Fakfak, Papua',
      mood: 'tegang_malam',
      hotspots: [
        {
          id: 'hs_taktis',
          label: 'Rencanakan Penyergapan Sekoci Kopaska',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'titik_taktis',
          efek_teks: 'Kelompok bersenjata menyandera 12 peneliti kelautan di atas kapal riset.',
        },
      ],
    },
    buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nMenjelang promosi ke ${actualRank} yang lebih senior, Anda ditunjuk memimpin Satgas Gabungan Laut bersama Kopaska dan Marinir untuk membebaskan 12 kru kapal riset nasional yang disandera di perairan dangkal Papua. Cuaca buruk membuat ruang manuver sangat sempit.`,
    choices: [
      {
        kode: 'A',
        teks: 'Gempur langsung kapal dari jarak jauh dengan meriam tanpa memverifikasi posisi para sandera di geladak.',
        risiko_perkiraan: 'Tinggi',
        deltas: { kemampuan_taktis: -7, loyalitas_pasukan: -6, integritas: -5 },
        blocksPromotion: true,
        outcomeText: 'Tembakan ceroboh melukai sandera dan memicu evaluasi keras atas kepemimpinan operasi Anda.',
      },
      {
        kode: 'B',
        teks: 'Pimpin infiltrasi malam dengan perahu karet senyap Kopaska dan evakuasi seluruh sandera tanpa korban jiwa.',
        risiko_perkiraan: 'Tinggi',
        deltas: { kemampuan_taktis: 8, loyalitas_pasukan: 8, integritas: 6, dukungan_politik: 4 },
        acceleratesPromotion: true,
        percepatanTahun: 1,
        addFlag: 'pembebas_sandera',
        outcomeText: 'Seluruh 12 sandera bebas selamat! Prestasi gemilang ini mengganjar percepatan pangkat 1 tahun lebih cepat.',
      },
      {
        kode: 'C',
        teks: 'Lakukan blokade teluk terukur dan negosiasi melalui tokoh adat setempat hingga penyandera menyerah.',
        risiko_perkiraan: 'Sedang',
        deltas: { dukungan_politik: 5, loyalitas_pasukan: 4, integritas: 5, kemampuan_taktis: 4 },
        outcomeText: 'Negosiasi berjalan damai selama empat hari dan mengakhiri krisis tanpa pertumpahan darah.',
      },
      {
        kode: 'D',
        teks: 'Serahkan sepenuhnya taktik penyerbuan ke tim staf sementara Anda mengawasi dari ruang komando KRI.',
        risiko_perkiraan: 'Rendah',
        deltas: { kemampuan_taktis: 3, integritas: 2, loyalitas_pasukan: 1, dukungan_politik: 2 },
        outcomeText: 'Operasi tuntas aman, meski kepemimpinan lapangan dinilai kurang dominan.',
      },
    ],
  },

  y5_c2_korupsi_heli: {
    jabatan: (kec) => `Komandan Unsur Udara KRI / Pangkalan — ${kec}`,
    lokasi_kerja: () => 'Pangkalan TNI AL Sorong & Perairan Timur',
    pendidikan: 'Manajemen Dukungan Udara & Logistik Armada',
    scene: {
      preset: 'BENCANA_ALAM',
      judul: 'Rekayasa Kontrak Helikopter SAR Maritim & Bahan Bakar KRI',
      lokasi: 'Dermaga & Helideck Lantamal Sorong, Papua Barat Daya',
      mood: 'hujan_badai',
      hotspots: [
        {
          id: 'hs_heli',
          label: 'Periksa Suku Cadang Helikopter Anti-Kapal Selam',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'tim_evakuasi',
          efek_teks: 'Vendor menyarankan pengadaan suku cadang bekas bermarkup demi komisi besar.',
        },
      ],
    },
    buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nSebagai ${actualRank} yang memegang kendali operasi dukungan helikopter maritim dan suplai KRI di Sorong, vendor swasta mengajukan kontrak darurat perawatan helikopter evakuasi dengan komponen rekondisi berharga baru—dengan komisi pribadi Rp 280 juta.`,
    choices: [
      {
        kode: 'A',
        teks: 'Teken kontrak rekondisi dan terima komisi Rp 280 juta untuk menutup kebutuhan dana taktis pangkalan.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 6, integritas: -13, loyalitas_pasukan: -8 },
        saldoDelta: 280_000_000,
        isKorupsi: true,
        blocksPromotion: true,
        addFlag: 'korupsi_heli_papua',
        outcomeText: 'Helikopter mengalami gangguan hidrolik saat misi SAR pulau terluar dan memicu audit teknis mendadak.',
      },
      {
        kode: 'B',
        teks: 'Batalkan kontrak vendor curang dan gunakan mekanisme perawatan resmi Pusnerbal demi keselamatan kru.',
        risiko_perkiraan: 'Sedang',
        deltas: { integritas: 8, loyalitas_pasukan: 7, kemampuan_taktis: 4, dukungan_politik: -3 },
        outcomeText: 'Seluruh kru penerbang AL bersujud syukur atas keberanian Anda menolak suku cadang bermasalah.',
      },
      {
        kode: 'C',
        teks: 'Lakukan tender ulang terbuka dengan syarat sertifikasi kelayakan udara ketat di hadapan tim auditor.',
        risiko_perkiraan: 'Rendah',
        deltas: { kemampuan_taktis: 5, integritas: 5, dukungan_politik: 3, loyalitas_pasukan: 3 },
        outcomeText: 'Pengadaan bersih menghasilkan helikopter andal dengan sedikit keterlambatan jadwal.',
      },
      {
        kode: 'D',
        teks: 'Izinkan sewa sementara helikopter sipil rekanan tanpa menandatangani kontrak permanen selama 3 bulan.',
        risiko_perkiraan: 'Sedang',
        deltas: { dukungan_politik: 4, kemampuan_taktis: 2, integritas: -3, loyalitas_pasukan: -1 },
        outcomeText: 'Operasi tidak terhenti, namun biaya sewa mahal mulai disoroti komisi inspektorat armada.',
      },
    ],
  },

  y5_c3_jebakan_fitnah: {
    jabatan: (kec) => `Perwira Menengah Staf Operasi Koarmada — ${kec}`,
    lokasi_kerja: () => 'Markas Komando Armada III Sorong / Mabesal',
    pendidikan: 'Sidang Dewan Kepangkatan Pamen TNI AL',
    scene: {
      preset: 'RUANG_ATASAN',
      judul: 'Jebakan Dokumen Ganda & Persaingan Menuju Pangkat Kolonel',
      lokasi: 'Kantor Asisten Operasi Koarmada',
      mood: 'tegang_malam',
      hotspots: [
        {
          id: 'hs_berkas',
          label: 'Verifikasi Memo Perintah Operasi Rahasia',
          aksi_visual: 'pulse_highlight',
          target_svg_id: 'berkas_intel',
          efek_teks: 'Ada memo palsu yang mencatut tanda tangan Anda untuk penjualan besi tua bangkai KRI.',
        },
      ],
    },
    buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
      `${lastOutcomeParagraph}\n\nSelangkah lagi menuju promosi Perwira Menengah senior dari pangkat ${actualRank}, tim pengawas menemukan memo izin pemotongan bangkai kapal eks-KRI yang mencatut tanda tangan digital Anda untuk dijual ke pengusaha besi tua.`,
    choices: [
      {
        kode: 'A',
        teks: 'Terima tawaran calo dokumen untuk mengaburkan jejak dengan biaya Rp 200 juta demi menyelamatkan promosi cepat.',
        risiko_perkiraan: 'Tinggi',
        deltas: { dukungan_politik: 4, integritas: -12, loyalitas_pasukan: -6 },
        saldoDelta: 200_000_000,
        isKorupsi: true,
        blocksPromotion: true,
        outcomeText: 'Audit digital membongkar upaya penyuapan tambahan dan menghambat kenaikan pangkat Anda.',
      },
      {
        kode: 'B',
        teks: 'Serahkan log server persuratan KRI dan ajukan investigasi forensik digital penuh ke Puspomal.',
        risiko_perkiraan: 'Sedang',
        deltas: { integritas: 8, kemampuan_taktis: 5, loyalitas_pasukan: 5, dukungan_politik: 2 },
        outcomeText: 'Forensik Puspomal membongkar pemalsuan tanda tangan oleh sindikat internal; nama Anda pulih gemilang.',
      },
      {
        kode: 'C',
        teks: 'Tunjukkan bukti pelayaran Anda di luar pangkalan pada tanggal penerbitan memo secara langsung ke Pangkoarmada.',
        risiko_perkiraan: 'Rendah',
        deltas: { kemampuan_taktis: 4, dukungan_politik: 5, integritas: 4, loyalitas_pasukan: 2 },
        outcomeText: 'Alibi resmi log pelayaran membebaskan Anda dengan cepat dan tenang.',
      },
      {
        kode: 'D',
        teks: 'Minta bantuan faksi senior agar kasus ditutup secara kekeluargaan tanpa membawa pelaku pemalsuan ke pengadilan.',
        risiko_perkiraan: 'Sedang',
        deltas: { dukungan_politik: 5, integritas: -4, loyalitas_pasukan: -4 },
        outcomeText: 'Anda terhindar dari sidang etik, tetapi sebagian perwira muda meragukan ketegasan hukum Anda.',
      },
    ],
  },
};
