import { formatRupiah } from '../finance';
import type { MatrixVariantSpec, StageExtraVariants } from './types';

function v(spec: MatrixVariantSpec): MatrixVariantSpec {
  return spec;
}

export const MID_STAGE_MATRIX_VARIANTS: Record<string, StageExtraVariants> = {
  // =========================================================================
  // TAHUN 2033 (y4 — USIA 29 — KAPTEN -> MAYOR) — 3 STAGES x 4 TRACKS = 12
  // =========================================================================
  y4_c1_anggaran_latihan: {
    1: v({
      track: 1,
      jabatan: (kec) => `Pasiops & Koordinator Latihan Wilayah (${kec})`,
      lokasi_kerja: 'Semarang, Jawa Tengah — Markas Batalyon Kodam IV',
      scene: {
        preset: 'LAPANGAN_HUTAN',
        judul: 'Latihan Tembak Dekat Desa & Tuntutan Kompensasi Panen Warga',
        lokasi: 'Daerah Latihan Tempur Kodam IV',
        mood: 'hujan_badai',
        hotspots: [
          {
            id: 'hs_patroli',
            label: 'Cek Batas Aman Lahan Sawah',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'patroli_lapangan',
            efek_teks: 'Getaran latihan artileri dan lintasan rantis menggeser jadwal panen desa tetangga.',
          },
        ],
      },
      buildSituation: ({ actualRank, lokasiKerja, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nSebagai ${actualRank} di ${lokasiKerja}, latihan gabungan antar-kompi berbenturan dengan jadwal panen petani di tepi daerah latihan. Kepala desa mengancam menutup akses jembatan desa, sementara staf menyarankan memberi uang damai gelap dari pos amunisi.`,
      choices: [
        {
          kode: 'A',
          teks: 'Geser jadwal tembak berat ke akhir pekan dan kerahkan prajurit membantu panen warga secara terbuka.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 6, integritas: 6, kemampuan_taktis: 4, dukungan_politik: -1 },
          addFlag: 'jaga_dana_latihan',
          outcomeText:
            'Panen selesai cepat berkat tenaga prajurit dan latihan tempur berjalan penuh tanpa pemotongan munisi.',
        },
        {
          kode: 'B',
          teks: 'Potong 20% jatah latihan tembak lalu pakai selisih anggaran sebagai uang damai oknum desa.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 5, integritas: -10, loyalitas_pasukan: -6 },
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText:
            'Pembayaran tunai gelap terbongkar saat pemeriksaan keuangan Kodam akhir triwulan.',
        },
        {
          kode: 'C',
          teks: 'Gunakan rute lingkar hutan agar kendaraan tempur tidak melintasi jembatan desa meski konsumsi solar meningkat.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, integritas: 3, dukungan_politik: 2 },
          outcomeText:
            'Kesiapan tempur dan kenyamanan warga sama-sama terjaga melalui perencanaan jalur taktis.',
        },
        {
          kode: 'D',
          teks: 'Buka pos pengaduan ganti rugi resmi bersama pemerintah kecamatan yang dibayar langsung via kas negara sah.',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 5, dukungan_politik: 4, kemampuan_taktis: 2 },
          outcomeText:
            'Kompensasi resmi berjalan akuntabel tanpa celah penyimpangan anggaran latihan.',
        },
      ],
    }),
    2: v({
      track: 2,
      jabatan: (kec) => `Pasiops & Pemeriksa Pengadaan (${kec})`,
      lokasi_kerja: 'Semarang / Jakarta — Markas Staf Operasi',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Pengadaan Tenda Peleton & Rompi Latihan: Diskon Mutu Pabrikan',
        lokasi: 'Ruang Rapat Pengadaan Batalyon',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Audit Contoh Kain Tenda Lapangan',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Kontraktor menawarkan cashback Rp 160 juta bila menerima bahan tenda tipis kelas dua.',
          },
        ],
      },
      buildSituation: ({ actualRank, lokasiKerja, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenjabat ${actualRank} Pasiops di ${lokasiKerja}, Anda ditunjuk memeriksa kelayakan tenda peleton dan matras lapangan sebelum pengiriman ke batalyon. Pabrikan menyodorkan barang kelas dua yang tipis dengan kompensasi cashback Rp 160 juta untuk "keperluan pribadi panitia".`,
      choices: [
        {
          kode: 'A',
          teks: 'Terima cashback Rp 160 juta dan loloskan tenda kelas dua karena latihan batalyon hanya 3 minggu.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 5, integritas: -12, loyalitas_pasukan: -7 },
          saldoDelta: 160_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText:
            'Tenda robek diterjang angin malam gunung; prajurit basah kuyup dan tim inspektorat menyita faktur pabrikan.',
        },
        {
          kode: 'B',
          teks: 'Tolak seluruh barang di gerbang, denda keterlambatan pabrikan, dan wajibkan penggantian bahan anti-badai sesuai kontrak.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 8, loyalitas_pasukan: 6, kemampuan_taktis: 4, dukungan_politik: -4 },
          addFlag: 'jaga_dana_latihan',
          outcomeText:
            'Batalyon mendapat tenda tahan badai bermutu tinggi, walau mitra pabrikan mengadu ke pejabat logistik.',
        },
        {
          kode: 'C',
          teks: 'Lakukan uji semprot air langsung di lapangan di hadapan tim Pasi Logistik untuk memaksa perbaikan mutu tanpa memutus kontrak.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, integritas: 5, dukungan_politik: 2 },
          outcomeText:
            'Uji lapangan objektif menutup peluang pabrikan berdalih sehingga barang pengganti dikirim tepat waktu.',
        },
        {
          kode: 'D',
          teks: 'Minta garansi penggantian tambahan dan pemotongan nilai tagihan 25% secara sah ke kas negara.',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 4, kemampuan_taktis: 4, dukungan_politik: 1 },
          outcomeText:
            'Penghematan anggaran resmi tercatat rapi di laporan akhir satuan.',
        },
      ],
    }),
    3: v({
      track: 3,
      jabatan: (kec) => `Pasiops Batalyon ${kec}`,
      lokasi_kerja: 'Semarang / Jakarta — Markas Batalyon',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Persaingan Seskoad: Laporan Prestasi Latihan Diambil Senior',
        lokasi: 'Ruang Staf Operasi Kodam',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_peta',
            label: 'Cek Nama Penyusun Naskah Latihan',
            aksi_visual: 'toggle_class',
            target_svg_id: 'peta_situasi',
            efek_teks: 'Perwira senior mencoret nama Anda dari tim penyusun konsep taktik unggulan menjelang Seskoad.',
          },
        ],
      },
      buildSituation: ({ actualRank, lokasiKerja, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenjalankan tugas Pasiops (${actualRank}) di ${lokasiKerja}, modul latihan pertempuran kota yang Anda susun berbulan-bulan dipilih Kodam sebagai percontohan. Namun Wakil Komandan meminta nama Anda diganti dengan namanya di lembar pengesahan dengan imbalan "jalur mulus mutasi Jakarta".`,
      choices: [
        {
          kode: 'A',
          teks: 'Serahkan kredit karya penuh ke Wakil Komandan agar beliau mengawal mutasi Anda ke staf elite pusat.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 8, integritas: -7, loyalitas_pasukan: -5 },
          isNepotisme: true,
          outcomeText:
            'Wakil Komandan memuji keluwesan Anda, namun staf muda kehilangan respek karena Anda menjual hasil kerja tim.',
        },
        {
          kode: 'B',
          teks: 'Cantumkan seluruh anggota tim penyusun termasuk Wakil Komandan sebagai pengarah dan Anda sebagai penyusun teknis utama.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, dukungan_politik: 4, integritas: 3, loyalitas_pasukan: 2 },
          addFlag: 'jaga_dana_latihan',
          outcomeText:
            'Pembagian kredit yang adil meredam ego atasan sekaligus mempertahankan pengakuan atas kompetensi Anda.',
        },
        {
          kode: 'C',
          teks: 'Tolak penghapusan nama tim dan presentasikan langsung modul tersebut dalam forum evaluasi Kodam.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 7, kemampuan_taktis: 6, loyalitas_pasukan: 5, dukungan_politik: -6 },
          outcomeText:
            'Pangdam mengapresiasi kecemerlangan paparan Anda, tetapi Wakil Komandan memendam sakit hati.',
        },
        {
          kode: 'D',
          teks: 'Lepaskan naskah lama secara terbuka dan rancang modul simulasi tempur baru yang lebih tajam untuk paparan Seskoad.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 7, integritas: 4, loyalitas_pasukan: 3, dukungan_politik: -1 },
          outcomeText:
            'Inovasi modul kedua justru membuktikan kapasitas asli Anda di hadapan dewan penguji.',
        },
      ],
    }),
    4: v({
      track: 4,
      jabatan: (kec) => `Pasiops Batalyon ${kec}`,
      lokasi_kerja: 'Semarang, Jawa Tengah — Markas Batalyon',
      scene: {
        preset: 'LAPANGAN_HUTAN',
        judul: 'Kecelakaan Latihan Panjat Tebing & Tekanan Menutup Penyebab Alat Rusak',
        lokasi: 'Tebing Latihan Batalyon',
        mood: 'darurat_merah',
        hotspots: [
          {
            id: 'hs_patroli',
            label: 'Periksa Tali Karmantel Latihan',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'patroli_lapangan',
            efek_teks: 'Seorang prajurit cedera patah tulang karena tali latihan usang belum diganti.',
          },
        ],
      },
      buildSituation: ({ actualRank, lokasiKerja, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nSaat memimpin latihan teknik tempur sebagai ${actualRank} di ${lokasiKerja}, satu tali pengaman usang putus hingga menyebabkan seorang sersan jatuh dan patah kaki. Pasi Logistik meminta Anda menulis laporan kecelakaan sebagai "kesalahan prosedur prajurit" agar pengadaan tali usang tahun lalu tidak diaudit.`,
      choices: [
        {
          kode: 'A',
          teks: 'Laporkan jujur kerusakan material tali usang, tarik seluruh perlengkapan sejenis, dan kawal santunan medis penuh sang sersan.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 8, loyalitas_pasukan: 8, kemampuan_taktis: 4, dukungan_politik: -4 },
          addFlag: 'jaga_dana_latihan',
          outcomeText:
            'Seluruh tali usang dimusnahkan seketika; prajurit batalyon sangat menghormati pembelaan Anda atas nyawa mereka.',
        },
        {
          kode: 'B',
          teks: 'Salahkan kelalaian individu sang sersan dalam laporan resmi demi menyelamatkan nama staf logistik batalyon.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 5, integritas: -11, loyalitas_pasukan: -8 },
          blocksPromotion: true,
          outcomeText:
            'Tim investigasi menemukan serat tali rapuh di gudang dan menjatuhkan sanksi kelalaian komando pada Anda.',
        },
        {
          kode: 'C',
          teks: 'Gunakan dana pribadi & iuran perwira (-Rp 18 jt) membiayai operasi cepat di RS spesialis sambil menyerahkan laporan objektif.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 7, integritas: 6, dukungan_politik: -1 },
          saldoDelta: -18_000_000,
          outcomeText:
            'Sang sersan pulih sempurna dan kembali berdinas berkat dukungan tulus Anda.',
        },
        {
          kode: 'D',
          teks: 'Bentuk komite keselamatan latihan batalyon bersama dokter satuan untuk memverifikasi kelayakan seluruh peralatan sebelum tiap latihan.',
          risiko_perkiraan: 'Rendah',
          deltas: { kemampuan_taktis: 6, integritas: 5, loyalitas_pasukan: 4 },
          outcomeText:
            'Standar keselamatan baru mencegah insiden berulang sepanjang masa tugas Anda.',
        },
      ],
    }),
  },

  y4_c2_nepotisme_seskoad: {
    1: v({
      track: 1,
      jabatan: (kec) => `Kandidat Seskoad — Sektor Teritorial (${kec})`,
      lokasi_kerja: 'Kodam IV / Bandung — Panitia Seleksi',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Naskah Teritorial Seskoad: Tawaran Data Rekayasa dari Konsultan Pemda',
        lokasi: 'Kantor Perencanaan & Seleksi Kodam',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Periksa Karya Tulis Ilmiah Seskoad',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Konsultan menyodorkan naskah jadi beserta janji rekomendasi kepala daerah.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nSalah satu penentu kelulusan masuk Sekolah Staf dan Komando (Seskoad) adalah karya tulis teritorial. Konsultan mitra pemerintah daerah menawarkan naskah lengkap berlabel terbaik plus dorongan jaringan kepala daerah—asalkan Anda memasukkan rekomendasi proyek perusahaan mereka dalam naskah doktrin.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tolak naskah titipan; susun sendiri kajian berbasis data empiris desa binaan dan hasil patroli nyata Anda.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, kemampuan_taktis: 7, loyalitas_pasukan: 4, dukungan_politik: -3 },
          outcomeText:
            'Penguji Seskoad mengagumi orisinalitas data lapangan Anda saat uji lisan.',
        },
        {
          kode: 'B',
          teks: 'Gunakan naskah rekayasa konsultan demi mengamankan skor tertinggi serta bantuan lobi politik daerah.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 7, integritas: -11, kemampuan_taktis: -4 },
          isNepotisme: true,
          blocksPromotion: true,
          outcomeText:
            'Saat tanya jawab panel ahli, Anda kewalahan menjawab detail statistik rekayasa dan nilai jatuh.',
        },
        {
          kode: 'C',
          teks: 'Undang pakar akademis universitas negeri memvalidasi data riset lapangan Anda secara sah tanpa agenda bisnis.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, integritas: 5, dukungan_politik: 2 },
          outcomeText:
            'Karya tulis terverifikasi kokoh secara ilmiah maupun praktis.',
        },
        {
          kode: 'D',
          teks: 'Wawancarai langsung 30 kepala keluarga perbatasan dan bintara Babinsa sebagai lampiran jujur suara rakyat.',
          risiko_perkiraan: 'Rendah',
          deltas: { loyalitas_pasukan: 6, integritas: 6, dukungan_politik: 1 },
          outcomeText:
            'Sentuhan nyata suara prajurit dan rakyat membedakan naskah Anda dari kandidat lain.',
        },
      ],
    }),
    2: v({
      track: 2,
      jabatan: (kec) => `Kandidat Seskoad (${kec})`,
      lokasi_kerja: 'Bandung — Panitia Seleksi Pusat Seskoad',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Bocoran Soal Psikotes & Taktik Seskoad Senilai Rp 150 Juta',
        lokasi: 'Asrama Peserta Seleksi Seskoad',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Cek Amplop Latihan Soal Malam',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Sindikat oknum panitia menjual paket jawaban ujian esai taktis Seskoad.',
          },
        ],
      },
      buildSituation: ({ saldoTabungan, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nSemalam sebelum ujian taktis penentu masuk Seskoad (saldo ${formatRupiah(saldoTabungan)}), seorang alumni yang mengaku dekat panitia menawarkan paket bocoran esai operasi gabungan senilai Rp 150 juta dengan jaminan "langsung lolos peringkat atas".`,
      choices: [
        {
          kode: 'A',
          teks: 'Bayar Rp 150 juta untuk mengamankan tiket masuk Seskoad tanpa risiko gagal di tahun ini.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 5, integritas: -13, kemampuan_taktis: -5 },
          saldoDelta: -150_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText:
            'Panitia mendeteksi kemiripan kalimat jawaban belasan peserta dan membatalkan kelulusan mereka secara memalukan.',
        },
        {
          kode: 'B',
          teks: 'Tolak mentah-mentah tawaran curang, hadapi ujian dengan kemampuan taktis murni, dan laporkan nomor sindikat secara rahasia ke Danseskoad.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 8, kemampuan_taktis: 6, loyalitas_pasukan: 4, dukungan_politik: -4 },
          outcomeText:
            'Soal diganti mendadak di pagi hari; Anda lulus cemerlang lewat keahlian sendiri sementara penggunting bocoran gugur.',
        },
        {
          kode: 'C',
          teks: 'Tolak tegas tawaran sambil mengajak rekan satu asrama belajar diskusi kasus taktis bersama malam itu.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, loyalitas_pasukan: 6, integritas: 5 },
          outcomeText:
            'Persiapan kolektif membantu Anda dan rekan satu belajar lolos terhormat.',
        },
        {
          kode: 'D',
          teks: 'Mundurkan diri dari lingkaran obrolan oknum tersebut dan fokus meninjau ulang buku petunjuk operasi gabungan.',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 5, kemampuan_taktis: 4, dukungan_politik: 1 },
          outcomeText:
            'Anda melewati seleksi tanpa noda sedikit pun.',
        },
      ],
    }),
    3: v({
      track: 3,
      jabatan: (kec) => `Kandidat Seskoad (${kec})`,
      lokasi_kerja: 'Kodam IV / Bandung',
      scene: {
        preset: 'ISTANA_PRESIDEN',
        judul: 'Koalisi Letting & Tukar Suara Promosi Menuju Mayor',
        lokasi: 'Ruang Pertemuan Alumni',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_meja',
            label: 'Tinjau Pakta Dukungan Alumni',
            aksi_visual: 'toggle_class',
            target_svg_id: 'meja_kabinet',
            efek_teks: 'Kelompok alumni menawarkan dorongan suara di dewan jika Anda menandatangani pakta gerbong.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenjelang penetapan peserta Seskoad dan promosi Mayor, sebuah faksi alumni senior mengajak Anda bergabung ke "pakta gerbong" agar nama Anda didorong ke Mabesad—dengan syarat kelak Anda ikut menjegal kandidat dari faksi lawan dalam sidang jabatan.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tanda tangani pakta gerbong demi mempercepat pengamanan posisi Mayor dan dukungan jaringan senior.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 8, integritas: -9, loyalitas_pasukan: -5 },
          isNepotisme: true,
          blocksPromotion: true,
          outcomeText:
            'Keterlibatan faksi eksklusif tercium tim pengawasan pimpinan dan menimbulkan kecurigaan terhadap netralitas Anda.',
        },
        {
          kode: 'B',
          teks: 'Jaga hubungan baik dengan semua senior lintas angkatan tanpa terikat pakta eksklusif menjegal siapa pun.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 6, dukungan_politik: 3, kemampuan_taktis: 4, loyalitas_pasukan: 3 },
          outcomeText:
            'Reputasi Anda sebagai perwira pemersatu justru disukai pimpinan dari berbagai latar belakang.',
        },
        {
          kode: 'C',
          teks: 'Tolak mentah pertemuan faksi dan fokus membuktikan diri pada ujian kesegaran jasmani serta paparan strategi.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, kemampuan_taktis: 6, loyalitas_pasukan: 4, dukungan_politik: -4 },
          outcomeText:
            'Skor fisik dan strategi tertinggi membungkam suara-suara politik.',
        },
        {
          kode: 'D',
          teks: 'Usulkan forum diskusi doktrin lintas angkatan terbuka agar senioritas berubah menjadi pembinaan ilmu kemiliteran.',
          risiko_perkiraan: 'Rendah',
          deltas: { kemampuan_taktis: 5, integritas: 5, dukungan_politik: 1 },
          outcomeText:
            'Forum intelektual Anda meraih apresiasi para dosen Seskoad.',
        },
      ],
    }),
    4: v({
      track: 4,
      jabatan: (kec) => `Kandidat Seskoad (${kec})`,
      lokasi_kerja: 'Bandung — Kampus Seskoad',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Keluarga Muda vs Beban Kuliah Intensif Seskoad',
        lokasi: 'Asrama Siswa Seskoad, Bandung',
        mood: 'cerah_resmi',
        hotspots: [
          {
            id: 'hs_lampu',
            label: 'Cek Jadwal Riset & Ujian Lisan',
            aksi_visual: 'toggle_class',
            target_svg_id: 'lampu_komando',
            efek_teks: 'Kesehatan anak terganggu di rumah saat malam terakhir persiapan ujian paparan.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nPada minggu penentuan seleksi Seskoad, anak balita Anda demam tinggi di asrama sementara pasangan kesulitan menjaga sendirian. Di sisi lain, panitia menilai keaktifan kerja kelompok malam ini—atau ada opsi menyewa jasa joki makalah untuk menyelesaikannya secara instan.`,
      choices: [
        {
          kode: 'A',
          teks: 'Antar anak ke klinik dinas hingga stabil, lalu susul tim diskusi dan kerjakan sendiri bagian kajian Anda hingga dini hari.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, loyalitas_pasukan: 6, kemampuan_taktis: 6, dukungan_politik: -1 },
          outcomeText:
            'Disiplin membagi tanggung jawab keluarga dan dinas mengantarkan paparan Anda menjadi salah satu yang terbaik.',
        },
        {
          kode: 'B',
          teks: 'Gunakan jasa penulis bayaran (-Rp 15 jt) untuk menyelesaikan kajian agar Anda fokus mengurus keluarga.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 2, integritas: -10, kemampuan_taktis: -5 },
          saldoDelta: -15_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText:
            'Pemeriksaan kemiripan teks mengungkap penggunaan joki dan menahan kelulusan Anda.',
        },
        {
          kode: 'C',
          teks: 'Berterus terang kepada ketua sindikat diskusi agar jadwal kerja tim dimajukan satu jam sehingga Anda bisa bergantian menjaga anak.',
          risiko_perkiraan: 'Rendah',
          deltas: { loyalitas_pasukan: 6, integritas: 5, dukungan_politik: 2 },
          outcomeText:
            'Rekan satu kelompok memaklumi keterbukaan Anda dan saling membantu menyelesaikan materi tepat waktu.',
        },
        {
          kode: 'D',
          teks: 'Minta bantuan keluarga besar datang mendampingi pasangan (-Rp 6 jt akomodasi) sementara Anda menuntaskan kajian tanpa cela.',
          risiko_perkiraan: 'Rendah',
          deltas: { kemampuan_taktis: 5, integritas: 4, dukungan_politik: 1 },
          saldoDelta: -6_000_000,
          outcomeText:
            'Dukungan keluarga besar menjaga fokus ujian hingga Anda lulus masuk jalur Mayor.',
        },
      ],
    }),
  },

  y4_c3_bongkar_sindikat: {
    1: v({
      track: 1,
      jabatan: (kec) => `Lulusan Seskoad / Calon Wadanyon (${kec})`,
      lokasi_kerja: 'Semarang / Daerah Binaan Kodam',
      scene: {
        preset: 'DAERAH_KONFLIK',
        judul: 'Pencurian Pupuk Subsidi & Senjata Rakitan di Gudang Teritorial',
        lokasi: 'Gudang Koperasi Wilayah & Pos Koramil',
        mood: 'darurat_merah',
        hotspots: [
          {
            id: 'hs_titik',
            label: 'Cek Lokasi Gudang Penimbunan',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'titik_taktis',
            efek_teks: 'Ditemukan gudang penimbunan pupuk dan amunisi rakitan milik oknum ormas binaan pejabat.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nJelang pengukuhan Mayor, tim patroli Anda menemukan gudang penimbunan pupuk subsidi dan bahan peledak ikan milik oknum tokoh daerah yang dekat dengan pejabat Kodam. Bila ditindak keras, promosi awal Anda di Jawa berisiko digeser ke wilayah konflik Timur.`,
      choices: [
        {
          kode: 'A',
          teks: 'Sita seluruh barang bukti, serahkan ke penyidik militer-kepolisian, dan bersiap menghadapi mutasi berat ke Timur.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 8, loyalitas_pasukan: 7, kemampuan_taktis: 4, dukungan_politik: -5 },
          addFlag: 'mutasi_papua_keras',
          outcomeText:
            'Pupuk subsidi kembali mengalir ke petani, namun tangan kuat pejabat terkait mendorong mutasi Anda ke Papua.',
        },
        {
          kode: 'B',
          teks: 'Tutup mata terhadap penimbunan pupuk dan hanya menyita bahan peledak demi menjaga hubungan pejabat lokal (+Rp 180 jt).',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 7, integritas: -11, loyalitas_pasukan: -6 },
          saldoDelta: 180_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText:
            'Uang suap Rp 180 juta terbongkar saat pelaku tertangkap polisi dan menyeret catatan Anda.',
        },
        {
          kode: 'C',
          teks: 'Serahkan koordinat gudang lewat saluran intelijen anonim agar penggerebekan dipimpin langsung tim Mabes tanpa eksposur pribadi.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, integritas: 4, dukungan_politik: 1 },
          outcomeText:
            'Sindikat dibongkar tim gabungan tanpa menghambat penetapan Mayor Anda.',
        },
        {
          kode: 'D',
          teks: 'Ajak tokoh adat dan koperasi petani mengawal pengembalian seluruh stok pupuk ke lumbung desa dalam 24 jam sambil menyegel bahan peledak.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 6, integritas: 5, kemampuan_taktis: 3, dukungan_politik: -1 },
          outcomeText:
            'Petani tertolong seketika dan ancaman ledakan sirna.',
        },
      ],
    }),
    2: v({
      track: 2,
      jabatan: (kec) => `Lulusan Seskoad / Calon Wadanyon (${kec})`,
      lokasi_kerja: 'Semarang / Jakarta — Gudang Suku Cadang',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Kartel Suku Cadang Rantis: Penjualan Ban & Aki Kendaraan Tempur',
        lokasi: 'Bengkel Pemeliharaan Kendaraan Satuan',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Audit Nomor Seri Aki & Ban Rantis',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Suku cadang baru ditukar dengan komponen bekas dan dijual ke bengkel sipil.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenjelang promosi Mayor, pemeriksaan mendadak menemukan belasan aki berat dan ban kendaraan taktis baru ditukar komponen bekas di bengkel satuan. Kepala bengkel mengaku disuruh perwira senior yang mengancam akan menjegal berkas Mayor Anda bila kasus ini dibuka.`,
      choices: [
        {
          kode: 'A',
          teks: 'Bekukan bengkel, kumpulkan bukti fisik, dan serahkan berkas penyidikan ke Polisi Militer tanpa gentar ancaman.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 8, kemampuan_taktis: 5, loyalitas_pasukan: 6, dukungan_politik: -5 },
          addFlag: 'mutasi_papua_keras',
          outcomeText:
            'Kendaraan tempur batalyon kembali prima, walau perwira senior yang terdesak mendorong mutasi jauh Anda ke Timur.',
        },
        {
          kode: 'B',
          teks: 'Simpan bukti sebagai alat tawar politik (+Rp 175 jt uang tutup mulut) agar SK Mayor keluar mulus.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 6, integritas: -12, loyalitas_pasukan: -7 },
          saldoDelta: 175_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText:
            'Dua rantis mogok saat konvoi pengamanan karena aki bekas, membuka audit menyeluruh yang menjatuhkan Anda.',
        },
        {
          kode: 'C',
          teks: 'Wajibkan kepala bengkel menarik kembali seluruh suku cadang asli dalam 48 jam serta terapkan kode bar permanen.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, integritas: 4, loyalitas_pasukan: 3 },
          outcomeText:
            'Komponen rantis kembali 100% dan sistem pengawasan bengkel membaik cepat.',
        },
        {
          kode: 'D',
          teks: 'Serahkan hasil pemeriksaan tertutup langsung ke Danyon baru yang dikenal bersih agar penertiban berjalan struktural.',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 5, dukungan_politik: 2, kemampuan_taktis: 3 },
          outcomeText:
            'Penertiban berjalan rapi lewat jalur komando tanpa bentrok personal.',
        },
      ],
    }),
    3: v({
      track: 3,
      jabatan: (kec) => `Lulusan Seskoad / Calon Wadanyon (${kec})`,
      lokasi_kerja: 'Semarang / Jakarta — Markas Komando',
      scene: {
        preset: 'ISTANA_PRESIDEN',
        judul: 'Sidang Mayor: Penarikan Kembali Surat Mutasi Rekan oleh Faksi Elit',
        lokasi: 'Makodam Wilayah',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_draf',
            label: 'Cek Daftar Penugasan Mayor Baru',
            aksi_visual: 'toggle_class',
            target_svg_id: 'draf_kebijakan',
            efek_teks: 'Nama perwira berprestasi digeser mendadak ke pos sepi demi menyelamatkan kroni faksi.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenjelang pengesahan kenaikan pangkat Mayor, Anda diajak melihat draf mutasi terbaru: posisi Wadanyon tempur prestisius ditawarkan kepada Anda, tetapi dengan menggeser rekan letting terbaik Anda ke pos terpencil akibat titipan keluarga pejabat. Anda diminta tanda tangan setuju secepatnya.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tandatangani penerimaan mutasi tanpa menyoal penggeseran rekan letting asal jabatan basah masuk genggaman.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 8, integritas: -9, loyalitas_pasukan: -6 },
          isNepotisme: true,
          outcomeText:
            'Anda meraih kursi Wadanyon prestisius, tetapi retaknya persahabatan seangkatan membuat dukungan sejawat anjlok.',
        },
        {
          kode: 'B',
          teks: 'Tolak kursi hasil penggeseran tidak adil dan minta dewan menempatkan Anda ke pos operasi wilayah konflik sesuai merit.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 8, loyalitas_pasukan: 6, kemampuan_taktis: 5, dukungan_politik: -5 },
          addFlag: 'mutasi_papua_keras',
          outcomeText:
            'Rekan seangkatan sangat terharu atas kesetiaan Anda, walau faksi pejabat marah dan mengirim Anda ke penugasan berat di Timur.',
        },
        {
          kode: 'C',
          teks: 'Usulkan pemekaran pembagian dua posisi staf-operasi sehingga kedua kandidat berprestasi sama-sama memperoleh jalur pengembangan adil.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 5, dukungan_politik: 4, integritas: 3, loyalitas_pasukan: 2 },
          outcomeText:
            'Penataan komando diterima dewan tanpa mengorbankan rekan Anda.',
        },
        {
          kode: 'D',
          teks: 'Serahkan sepenuhnya kepada Pangdam setelah memberi catatan resmi atas kelayakan profesional rekan Anda.',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 5, loyalitas_pasukan: 3, dukungan_politik: 1 },
          outcomeText:
            'Anda tetap naik Mayor dengan hati bersih dan catatan objektif.',
        },
      ],
    }),
    4: v({
      track: 4,
      jabatan: (kec) => `Lulusan Seskoad / Calon Wadanyon (${kec})`,
      lokasi_kerja: 'Semarang / Jakarta',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Dana Pensiun Koperasi Kompi Dibobol Bendahara Lama',
        lokasi: 'Ruang Rapat Koperasi Batalyon',
        mood: 'darurat_merah',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Periksa Buku Simpanan Prajurit',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Tabungan wajib 90 prajurit hilang Rp 400 juta akibat investasi bodong bendahara koperasi.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenjelang serah terima ke pangkat Mayor, ditemukan pembobolan simpanan koperasi 90 prajurit senilai Rp 400 juta oleh bendahara lama yang merupakan sepupu pejabat Kodam. Pelaku memohon kasus ditutup secara kekeluargaan dan berjanji mencicil selama 5 tahun.`,
      choices: [
        {
          kode: 'A',
          teks: 'Bekukan seluruh aset pribadi pelaku, laporkan ke Pomdam, dan paksa pengembalian penuh hak prajurit secepatnya.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 8, loyalitas_pasukan: 8, kemampuan_taktis: 3, dukungan_politik: -5 },
          addFlag: 'mutasi_papua_keras',
          outcomeText:
            'Uang tabungan prajurit kembali 100%, meski kerabat pejabat Kodam marah dan mendorong pemindahan Anda ke Papua.',
        },
        {
          kode: 'B',
          teks: 'Setujui penyelesaian kekeluargaan diam-diam plus menerima uang jasa mediasi Rp 120 juta.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 5, integritas: -12, loyalitas_pasukan: -8 },
          saldoDelta: 120_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText:
            'Cicilan macet di bulan kedua dan kemarahan keluarga prajurit meledak ke inspektorat.',
        },
        {
          kode: 'C',
          teks: 'Sita jaminan sertifikat aset pelaku dengan akta notaris resmi di bawah pengawasan Paku untuk melunasi kas dalam 30 hari.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, integritas: 5, loyalitas_pasukan: 5, dukungan_politik: 1 },
          outcomeText:
            'Pengembalian terjamin secara hukum perdata-militer tanpa mempermalukan nama satuan.',
        },
        {
          kode: 'D',
          teks: 'Gunakan sisa laba koperasi + talangan pribadi (-Rp 25 jt) menenangkan kebutuhan mendesak prajurit sambil memproses kasusnya.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 7, integritas: 6, dukungan_politik: -1 },
          saldoDelta: -25_000_000,
          outcomeText:
            'Solidaritas Anda menjaga kepercayaan prajurit tetap utuh sepanjang masa transisi.',
        },
      ],
    }),
  },

  // =========================================================================
  // TAHUN 2036 (y5 — USIA 32 — MAYOR -> LETKOL — PAPUA) — 3 STAGES x 4 = 12
  // =========================================================================
  y5_c1_sandera_papua: {
    1: v({
      track: 1,
      jabatan: (kec) => `Wadanyon Satgas Teritorial — Sektor ${kec}`,
      lokasi_kerja: 'Wamena, Papua Pegunungan — Pos Distrik Pedalaman',
      scene: {
        preset: 'DAERAH_KONFLIK',
        judul: 'Konflik Puskesmas Distrik: Evakuasi Nakes & Pendekatan Tokoh Adat',
        lokasi: 'Distrik Pedalaman Wamena, Papua',
        mood: 'darurat_merah',
        hotspots: [
          {
            id: 'hs_titik',
            label: 'Pantau Akses Bukit Puskesmas',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'titik_taktis',
            efek_teks: 'Tiga tenaga kesehatan dan empat guru disekap kelompok bersenjata di bukit seberang.',
          },
        ],
      },
      buildSituation: ({ actualRank, lokasiKerja, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMutasi menempatkan Anda sebagai ${actualRank} di ${lokasiKerja}. Pagi ini kelompok bersenjata menduduki bangunan puskesmas pembantu dan menyandera tenaga kesehatan serta guru distrik. Kepala suku menawarkan perundingan damai di lapangan terbuka dengan syarat pos tidak mengerahkan kendaraan lapis baja.`,
      choices: [
        {
          kode: 'A',
          teks: 'Kirim tim pengintai menyekat rute gunung senyap sementara Anda berjalan kaki bersama pendeta & kepala suku mengevakuasi nakes.',
          risiko_perkiraan: 'Tinggi',
          deltas: { kemampuan_taktis: 8, loyalitas_pasukan: 6, integritas: 6, dukungan_politik: 2 },
          percepatanTahun: 1,
          addFlag: 'pembebas_sandera',
          outcomeText:
            'Ketujuh sandera bebas selamat tanpa setetes pun darah warga tertumpah; prestasi ini membuka poin percepatan pangkat!',
        },
        {
          kode: 'B',
          teks: 'Serbu langsung bangunan puskesmas dengan tembakan gencar demi menghancurkan moral lawan secepatnya.',
          risiko_perkiraan: 'Tinggi',
          deltas: { kemampuan_taktis: -6, loyalitas_pasukan: -6, integritas: -6 },
          blocksPromotion: true,
          outcomeText:
            'Kerusakan fasilitas kesehatan dan luka warga sipil memicu penyelidikan keras dari Komando Gabungan.',
        },
        {
          kode: 'C',
          teks: 'Kepung desa dan tutup pasokan bahan pokok hingga kelompok menyerahkan sandera.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 3, kemampuan_taktis: 3, loyalitas_pasukan: -3, integritas: -2 },
          outcomeText:
            'Sandera dilepas setelah tiga hari, namun warga sipil kampung ikut menderita kelangkaan pangan.',
        },
        {
          kode: 'D',
          teks: 'Gelar bakti medis darurat di desa bawah dan kirim kurir keluarga untuk membujuk pembebasan sandera secara damai.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 5, loyalitas_pasukan: 5, dukungan_politik: 3 },
          outcomeText:
            'Kepercayaan warga meredam ancaman kekerasan hingga sandera kembali utuh.',
        },
      ],
    }),
    2: v({
      track: 2,
      jabatan: (kec) => `Wadanyon Satgas — Operasi ${kec}`,
      lokasi_kerja: 'Wamena, Papua Pegunungan — Sektor Operasi Timur',
      scene: {
        preset: 'DAERAH_KONFLIK',
        judul: 'Aliran Amunisi Gelap & Dana Tekanan Pemda Distrik',
        lokasi: 'Jalur Logistik Pegunungan Tengah',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_barikade',
            label: 'Periksa Boks Logistik Kargo Sipil',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'barikade_tempur',
            efek_teks: 'Ditemukan pelindung rompi & baterai radio militer di kargo gelap oknum pemasok.',
          },
        ],
      },
      buildSituation: ({ actualRank, lokasiKerja, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nSebagai ${actualRank} di ${lokasiKerja}, operasi penyekatan malam Anda memutus jalur logistik kelompok bersenjata yang ternyata mendapat pasokan makanan taktis dan radio lapangan lewat oknum makelar kota. Makelar itu menghubungi Anda menawari Rp 400 juta agar berita acara penyitaan tidak menyebut nama jaringan mereka.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tolak uang suap, serahkan seluruh jaringan makelar ke Densus/Polisi Militer, dan tutup total suplai musuh.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 8, kemampuan_taktis: 7, loyalitas_pasukan: 6, dukungan_politik: -4 },
          percepatanTahun: 1,
          addFlag: 'pembebas_sandera',
          outcomeText:
            'Terputusnya suplai memaksa kelompok bersenjata mundur jauh ke hutan; prestasi telak ini mengukir poin percepatan karier!',
        },
        {
          kode: 'B',
          teks: 'Hilangkan nama makelar dari laporan dan terima uang kompromi Rp 400 juta.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 5, integritas: -13, loyalitas_pasukan: -7 },
          saldoDelta: 400_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText:
            'Dua bulan berselang makelar sama memasok bahan peledak yang melukai anggota patroli Anda.',
        },
        {
          kode: 'C',
          teks: 'Jadikan makelar umpan pengintaian di bawah pengawasan ketat intelijen untuk membekuk koordinator utamanya.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 7, integritas: 3, dukungan_politik: 2 },
          outcomeText:
            'Operasi kontra-intelijen mengungkap rantai pemasok utama tanpa kerugian di pihak satuan.',
        },
        {
          kode: 'D',
          teks: 'Perketat pemeriksaan seluruh kargo pesawat perintis di bandara pedalaman bersama otoritas bandara.',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 5, kemampuan_taktis: 4, loyalitas_pasukan: 3 },
          outcomeText:
            'Pengawasan kargo menutup jalur penyelundupan secara sistematis.',
        },
      ],
    }),
    3: v({
      track: 3,
      jabatan: (kec) => `Wadanyon Satgas — Operasi ${kec}`,
      lokasi_kerja: 'Wamena, Papua Pegunungan',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Konflik Kewenangan Komando: Perintah Kilat Staf Politik Jakarta',
        lokasi: 'Posko Takts Satgas Pegunungan',
        mood: 'darurat_merah',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Bandingkan Telegram Jakarta vs Peta Medan',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Pejabat Jakarta menuntut serangan dini hari demi laporan pidato, padahal kabut jarak pandang 5 meter.',
          },
        ],
      },
      buildSituation: ({ actualRank, lokasiKerja, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenjabat ${actualRank} di ${lokasiKerja}, Anda membayangi markas kelompok penyandera pekerja menara. Tepat saat kabut pekat menyelimuti jurang, staf pejabat tinggi dari Jakarta memerintahkan Anda menyerbu sebelum pukul 06.00 agar keberhasilan bisa diumumkan dalam konferensi pers ibu kota pagi ini.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tegaskan kondisi kabut fatal via sandi resmi ke Dansatgas, tunda penyerbuan hingga jendela terang pertama, lalu pimpin penyergapan presisi.',
          risiko_perkiraan: 'Tinggi',
          deltas: { kemampuan_taktis: 9, loyalitas_pasukan: 7, integritas: 5, dukungan_politik: -3 },
          percepatanTahun: 1,
          addFlag: 'pembebas_sandera',
          outcomeText:
            'Kesabaran taktis menaklukkan sasaran tanpa satu pun korban jiwa prajurit maupun sandera—mencatat prestasi gemilang!',
        },
        {
          kode: 'B',
          teks: 'Paksakan serbuan menembus kabut nol jarak pandang demi memenuhi tenggat konferensi pers pejabat Jakarta.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 4, kemampuan_taktis: -7, loyalitas_pasukan: -7, integritas: -4 },
          blocksPromotion: true,
          outcomeText:
            'Dua regu nyaris baku tembak kawan sendiri di tengah kabut dan tiga prajurit terperosok jurang.',
        },
        {
          kode: 'C',
          teks: 'Kirim drone termal malam ini untuk mengunci koordinat lawan sambil menyiapkan pengamanan perimeter hingga fajar.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, integritas: 4, dukungan_politik: 2, loyalitas_pasukan: 3 },
          outcomeText:
            'Data termal yang akurat meluluhkan tekanan Jakarta dan operasi berakhir sukses.',
        },
        {
          kode: 'D',
          teks: 'Tawarkan evakuasi jalur belakang melalui mediasi distrik jika pergerakan udara tertunda cuaca buruk.',
          risiko_perkiraan: 'Rendah',
          deltas: { dukungan_politik: 3, integritas: 3, kemampuan_taktis: 3 },
          outcomeText:
            'Penanganan berjalan terukur tanpa memaksakan manuver berisiko tinggi.',
        },
      ],
    }),
    4: v({
      track: 4,
      jabatan: (kec) => `Wadanyon Satgas — Operasi ${kec}`,
      lokasi_kerja: 'Wamena, Papua Pegunungan',
      scene: {
        preset: 'LAPANGAN_HUTAN',
        judul: 'Pos Terkepung Cuaca: Prajurit Luka Berat & Pilihan Misi Penyelamatan',
        lokasi: 'Pos Tinggi Pegunungan Tengah',
        mood: 'hujan_badai',
        hotspots: [
          {
            id: 'hs_patroli',
            label: 'Cek Posisi Pos Atas & Evakuasi Medis',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'patroli_lapangan',
            efek_teks: 'Dua prajurit pos terdepan tertembak saat patroli; jalur balik disergap penembak jitu bukit.',
          },
        ],
      },
      buildSituation: ({ actualRank, lokasiKerja, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nDi ketinggian ${lokasiKerja} sebagai ${actualRank}, dua prajurit regu pengintai tertembak saat mengejar penyandera dan terjebak di lereng licin. Dokter menyarankan evakuasi darat 2 jam ke depan sangat berisiko disergap sebelum bantuan udara datang besok pagi.`,
      choices: [
        {
          kode: 'A',
          teks: 'Pimpin langsung regu pengaman bergerak merayap memanfaatkan kabut malam menjemput kedua prajurit luka sebelum pendarahan fatal.',
          risiko_perkiraan: 'Tinggi',
          deltas: { loyalitas_pasukan: 9, kemampuan_taktis: 8, integritas: 5, dukungan_politik: -1 },
          percepatanTahun: 1,
          addFlag: 'pembebas_sandera',
          outcomeText:
            'Keberanian Anda menembus malam menyelamatkan nyawa kedua prajurit—seluruh batalyon bersorak dan catatan prestasi naik tajam!',
        },
        {
          kode: 'B',
          teks: 'Perintahkan regu bertahan di lubang perlindungan tanpa menjemput demi menjaga keamanan batalyon induk.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 2, kemampuan_taktis: -3, loyalitas_pasukan: -8 },
          blocksPromotion: true,
          outcomeText:
            'Satu prajurit gugur kehabisan darah sebelum fajar, memukul telak semangat tempur seluruh kompi.',
        },
        {
          kode: 'C',
          teks: 'Kerahkan mortir asap penutup arah bukit dan gerakkan kendaraan rantis hingga titik aman terdekat.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 7, loyalitas_pasukan: 6, integritas: 3 },
          outcomeText:
            'Tembakan asap menutup pandangan penembak jitu hingga korban ditarik keluar selamat.',
        },
        {
          kode: 'D',
          teks: 'Koordinasikan panduan dokter via radio terus-menerus serta kirim drone pengantar kotak darah dan torniket.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 5, loyalitas_pasukan: 5, integritas: 4 },
          outcomeText:
            'Pertolongan pertama terjaga hingga tim penyelamat tiba bersama fajar.',
        },
      ],
    }),
  },

  y5_c2_korupsi_heli: {
    1: v({
      track: 1,
      jabatan: (kec) => `Wadanyon Satgas — Logistik Wilayah (${kec})`,
      lokasi_kerja: 'Wamena, Papua Pegunungan',
      scene: {
        preset: 'BENCANA_ALAM',
        judul: 'Komodifikasi Penerbangan Kemanusiaan: Pengusaha Bahan Bangunan vs Pasien',
        lokasi: 'Lapangan Terbang Perintis Pedalaman',
        mood: 'hujan_badai',
        hotspots: [
          {
            id: 'hs_heli',
            label: 'Cek Muatan Pesawat Perintis',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'tim_evakuasi',
            efek_teks: 'Pengusaha lokal membayar tarif gelap agar kargo komersialnya menggantikan jatah beras warga.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nDi bandara perintis pegunungan yang bergantung pada penerbangan subsidi, pengusaha lokal menawarkan "uang pengamanan slot terbang" Rp 380 juta agar beras dan obat puskesmas digeser besok dan diganti muatan semen serta bahan toko bangunannya hari ini.`,
      choices: [
        {
          kode: 'A',
          teks: 'Kunci slot pesawat 100% untuk pangan, obat puskesmas, dan perlengkapan prajurit pos terdepan.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 8, loyalitas_pasukan: 7, kemampuan_taktis: 3, dukungan_politik: -4 },
          outcomeText:
            'Pos terpencil dan klinik desa terjamin pasokannya, meski pengusaha terkait mengadu ke pejabat pemda.',
        },
        {
          kode: 'B',
          teks: 'Izinkan kargo pengusaha mendahului logistik dinas dengan menerima komisi Rp 380 juta.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 5, integritas: -13, loyalitas_pasukan: -7 },
          saldoDelta: 380_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText:
            'Cuaca memburuk berhari-hari dan kelaparan melanda pos jauh, memicu audit penerbangan satgas.',
        },
        {
          kode: 'C',
          teks: 'Alokasikan ruang kosong tersisa secara resmi jika muatan vital dinas sudah terisi penuh dengan setoran resmi ke kas negara.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 5, integritas: 3, dukungan_politik: 3 },
          outcomeText:
            'Prioritas dinas terjaga penuh sekaligus meredam keluhan logistik sipil.',
        },
        {
          kode: 'D',
          teks: 'Serahkan pengaturan jadwal sipil murni ke syahbandar udara sementara TNI menjaga keamanan landasan.',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 5, dukungan_politik: 1, loyalitas_pasukan: 2 },
          outcomeText:
            'Pemisahan otoritas membersihkan nama satuan dari tuduhan bermain slot penerbangan.',
        },
      ],
    }),
    2: v({
      track: 2,
      jabatan: (kec) => `Wadanyon Satgas — Logistik Udara (${kec})`,
      lokasi_kerja: 'Wamena, Papua Pegunungan',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Penggelapan Avtur Penerbangan & Nota Servis Heli Fiktif',
        lokasi: 'Depo Bahan Bakar Penerbangan Satgas',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Audit Faktur Avtur & Suku Cadang',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Tagihan penggantian rotor dan 4.000 liter avtur dicatat tanpa perawatan fisik nyata.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nTeknisi kontraktor helikopter sewaan melaporkan tagihan penggantian komponen utama rotor serta 4.000 liter avtur bernilai miliaran, padahal komponen baru tidak pernah dipasang. Mereka menawarkan Rp 480 juta agar Anda langsung meneken berita acara laik terbang.`,
      choices: [
        {
          kode: 'A',
          teks: 'Teken berita acara laik terbang (+Rp 480 jt) karena selama ini heli beroperasi tanpa keluhan pilot.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 5, integritas: -14, loyalitas_pasukan: -7, kemampuan_taktis: -4 },
          saldoDelta: 480_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText:
            'Heli mendarat darurat di lembah akibat getaran rotor usang; nyawa kru nyaris hilang dan tanda tangan Anda diperiksa Pomdam.',
        },
        {
          kode: 'B',
          teks: 'Tunda penerbangan sementara, lakukan inspeksi fisik komponen bersama ahli teknik TNI, dan laporkan penipuan tagihan.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 8, kemampuan_taktis: 6, loyalitas_pasukan: 5, dukungan_politik: -5 },
          outcomeText:
            'Anda menyelamatkan kru udara dari kecelakaan fatal dan menghentikan pencurian uang negara.',
        },
        {
          kode: 'C',
          teks: 'Wajibkan kontraktor memasang komponen baru langsung di hadapan pengawas sebelum satu rupiah pun tagihan diproses.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, integritas: 5, dukungan_politik: 1 },
          outcomeText:
            'Kelaikan terbang terpenuhi dan anggaran selamat dari pembayaran fiktif.',
        },
        {
          kode: 'D',
          teks: 'Batalkan pembayaran komponen fiktif dan alihkan dukungan angkut sementara lewat jalur sungai-darat berpengawalan.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 4, integritas: 5, kemampuan_taktis: 3 },
          outcomeText:
            'Pasokan pos tidak lumpuh meski kontraktor nakal diputus kontraknya.',
        },
      ],
    }),
    3: v({
      track: 3,
      jabatan: (kec) => `Wadanyon Satgas — Operasi ${kec}`,
      lokasi_kerja: 'Wamena, Papua Pegunungan',
      scene: {
        preset: 'ISTANA_PRESIDEN',
        judul: 'Carter Heli Khusus untuk Rombongan Pengusaha Mitra Pejabat Pusat',
        lokasi: 'Lanud & Ruang VIP Satgas',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_meja',
            label: 'Cek Daftar Penumpang Terbang',
            aksi_visual: 'toggle_class',
            target_svg_id: 'meja_kabinet',
            efek_teks: 'Mitra bisnis pejabat pusat meminta heli tempur/carter satgas mengawal survei tambang pribadinya.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nSeorang pengusaha pertambangan yang datang bersama rekomendasi staf pejabat Jakarta meminta menggunakan jam terbang helikopter satgas untuk meninjau lokasi konsesi emas pribadinya—disertai "dana operasional khusus" Rp 420 juta ke saku Anda.`,
      choices: [
        {
          kode: 'A',
          teks: 'Izinkan penggunaan heli dinas dengan dalih patroli teritorial dan terima uang operasional Rp 420 juta.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 8, integritas: -13, loyalitas_pasukan: -7 },
          saldoDelta: 420_000_000,
          isKorupsi: true,
          isNepotisme: true,
          blocksPromotion: true,
          outcomeText:
            'Foto pengusaha turun dari helikopter bertuliskan TNI di lokasi tambang swasta viral dan memicu skandal besar.',
        },
        {
          kode: 'B',
          teks: 'Tolak tegas penggunaan aset operasi militer untuk survei bisnis swasta meski berisiko dimusuhi staf pejabat Jakarta.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 8, loyalitas_pasukan: 6, kemampuan_taktis: 4, dukungan_politik: -6 },
          outcomeText:
            'Netralitas dan kewibawaan aset negara terjaga penuh.',
        },
        {
          kode: 'C',
          teks: 'Arahkan pengusaha menyewa maskapai sipil murni dengan prosedur izin wilayah dari pemerintah daerah tanpa melibatkan TNI.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 5, integritas: 4, dukungan_politik: 2 },
          outcomeText:
            'Tamu dilayani sopan sesuai aturan tanpa menyeret militer ke bisnis tambang.',
        },
        {
          kode: 'D',
          teks: 'Minta izin tertulis langsung dari Panglima Kodam/Satgas agar tanggung jawab persetujuan tidak bertumpu di tingkat Wadanyon.',
          risiko_perkiraan: 'Rendah',
          deltas: { dukungan_politik: 2, integritas: 3, kemampuan_taktis: 2 },
          outcomeText:
            'Pengusaha mengurungkan niat saat diminta izin tertulis resmi komando atas.',
        },
      ],
    }),
    4: v({
      track: 4,
      jabatan: (kec) => `Wadanyon Satgas — Logistik & Moril (${kec})`,
      lokasi_kerja: 'Wamena, Papua Pegunungan',
      scene: {
        preset: 'BENCANA_ALAM',
        judul: 'Cuti Prajurit Macet: Pemerasan Tiket Penerbangan Anggota di Bandara',
        lokasi: 'Bandara Perintis Papua',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_heli',
            label: 'Cek Antrean Anggota Pulang Cuti',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'tim_evakuasi',
            efek_teks: 'Calo tiket memeras prajurit yang hendak pulang cuti darurat menengok keluarga sakit.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nBelasan prajurit yang selesai masa jaga pos terpencil tertahan berminggu-minggu karena oknum calo bandara meminta pungutan liar Rp 5 juta per kursi untuk bisa naik pesawat angkut—dan oknum koordinator menawari setoran Rp 300 juta kepada Anda agar membiarkan antrean gelap terus berjalan.`,
      choices: [
        {
          kode: 'A',
          teks: 'Bubarkan praktik calo, atur antrean transparan berdasar tanggal masuk pos & darurat keluarga, dan kawal langsung keberangkatan prajurit.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 8, integritas: 7, kemampuan_taktis: 4, dukungan_politik: -3 },
          outcomeText:
            'Seluruh prajurit pulang tepat waktu bertemu keluarga; kesetiaan bawah terhadap Anda mengakar kuat.',
        },
        {
          kode: 'B',
          teks: 'Biarkan koordinator mengatur antrean cepat dan terima jatah bulanan Rp 300 juta.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 4, integritas: -13, loyalitas_pasukan: -9 },
          saldoDelta: 300_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText:
            'Seorang kopral yang kehilangan kesempatan melihat ayahnya sebelum wafat melapor terbuka ke inspektorat.',
        },
        {
          kode: 'C',
          teks: 'Tambah kuota pesawat angkut logistik yang pulang kosong sebagai angkutan resmi rotasi prajurit.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 7, loyalitas_pasukan: 6, integritas: 4 },
          outcomeText:
            'Kapasitas penerbangan pulang teroptimalkan dengan biaya negara nol tambahan.',
        },
        {
          kode: 'D',
          teks: 'Talangi sementara biaya tiket komersial 3 prajurit darurat keluarga (-Rp 15 jt pribadi) sambil membersihkan daftar antrean.',
          risiko_perkiraan: 'Rendah',
          deltas: { loyalitas_pasukan: 7, integritas: 5, dukungan_politik: 1 },
          saldoDelta: -15_000_000,
          outcomeText:
            'Tiga prajurit kritis berangkat sore itu juga dan seluruh tim tergerak memperbaiki sistem antrean.',
        },
      ],
    }),
  },

  y5_c3_jebakan_fitnah: {
    1: v({
      track: 1,
      jabatan: (kec) => `Calon Danyon — Evaluasi Akhir Satgas (${kec})`,
      lokasi_kerja: 'Wamena, Papua Pegunungan',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Petisi Palsu Warga Atas Nama Tokoh Adat Menjegal Promosi Letkol',
        lokasi: 'Makosatgas Pegunungan',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Verifikasi Tanda Tangan Petisi Adat',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Rival mengirim petisi fiktif menuduh satuan Anda merusak kebun masyarakat.',
          },
        ],
      },
      buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenjelang penutup penugasan Timur menuju Letnan Kolonel (${actualRank}), kubu pesaing mengirimkan surat petisi berstempel palsu yang mengatasnamakan tokoh adat lokal, menuduh pos Anda mengintimidasi warga agar nama Anda dicoret dari bursa Danyon.`,
      choices: [
        {
          kode: 'A',
          teks: 'Bawa tim pencari fakta netral langsung ke kampung untuk meminta klarifikasi tatap muka dengan para tetua adat asli.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, loyalitas_pasukan: 6, kemampuan_taktis: 4, dukungan_politik: -2 },
          outcomeText:
            'Para tetua adat membantah keras petisi palsu dan justru memberikan surat penghargaan terbuka.',
        },
        {
          kode: 'B',
          teks: 'Bayar beberapa tokoh bayaran (-Rp 120 jt) untuk membuat petisi tandingan menjelekkan rival.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 3, integritas: -11, loyalitas_pasukan: -6 },
          saldoDelta: -120_000_000,
          blocksPromotion: true,
          outcomeText:
            'Sandiwara petisi tandingan terbongkar tim intelijen dan menggagalkan promosi Letkol Anda.',
        },
        {
          kode: 'C',
          teks: 'Lampirkan rekaman video kegiatan bakti sosial dan kesaksian puskesmas distrik ke Dewan Karier tanpa keributan media.',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 5, kemampuan_taktis: 5, dukungan_politik: 2 },
          outcomeText:
            'Rekam jejak visual yang rapi meruntuhkan tuduhan palsu secara senyap.',
        },
        {
          kode: 'D',
          teks: 'Usulkan audit pembuktian terbalik di hadapan dewan atas seluruh laporan pelanggaran sektor.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 5, integritas: 5, loyalitas_pasukan: 4, dukungan_politik: -3 },
          outcomeText:
            'Hasil audit membebaskan nama Anda dan mengesahkan kelayakan promosi Letnan Kolonel.',
        },
      ],
    }),
    2: v({
      track: 2,
      jabatan: (kec) => `Calon Danyon — Evaluasi Akhir Satgas (${kec})`,
      lokasi_kerja: 'Wamena, Papua Pegunungan',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Tuduhan Selisih Dana Operasi Satgas Sebelum Pelantikan Letkol',
        lokasi: 'Ruang Pemeriksa Keuangan Satgas',
        mood: 'darurat_merah',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Bandingkan Buku Kas & Rekening Pos',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Ditemukan bon fiktif atas nama tanda tangan Anda yang dipalsukan staf lama.',
          },
        ],
      },
      buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenjelang penutup tahun pangkat ${actualRank} menuju Letkol, tim auditor menemukan beberapa kuitansi fiktif berstempel pos Anda bernilai Rp 350 juta. Staf administrasi yang bersekongkol dengan pesaing Anda menawari penyelesaian "damai tutup buku" bila Anda mundur dari bursa Danyon tahun ini.`,
      choices: [
        {
          kode: 'A',
          teks: 'Minta uji forensik tanda tangan resmi dan buka seluruh catatan transaksi bank pribadi untuk membongkar pemalsuan.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 8, kemampuan_taktis: 5, loyalitas_pasukan: 4, dukungan_politik: -3 },
          outcomeText:
            'Uji lab forensik membuktikan tanda tangan Anda dipalsukan, meloloskan Anda ke kursi Letnan Kolonel!',
        },
        {
          kode: 'B',
          teks: 'Tutup kasus secara diam-diam dengan membayar ganti rugi dari uang gelap makelar (+Rp 250 jt selisih sisa).',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 4, integritas: -12, loyalitas_pasukan: -6 },
          saldoDelta: 250_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText:
            'Jejak transfer dari makelar terbaca tim audit lanjutan dan menahan kenaikan pangkat Anda.',
        },
        {
          kode: 'C',
          teks: 'Konfrontasi staf pemalsu bersama Paku dan perintahkan penyetoran kembali dana ke kas negara dalam 24 jam.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, integritas: 4, dukungan_politik: 2, loyalitas_pasukan: 2 },
          outcomeText:
            'Kerugian negara pulih penuh dan berkas promosi Anda tetap mulus.',
        },
        {
          kode: 'D',
          teks: 'Serahkan bukti pemalsuan langsung ke Polisi Militer dan percayakan pengawasan pengganti kepada perwira keuangan.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 7, loyalitas_pasukan: 5, dukungan_politik: -4 },
          outcomeText:
            'Proses hukum membersihkan reputasi Anda secara tuntas walau kelompok pemalsu mengancam balik.',
        },
      ],
    }),
    3: v({
      track: 3,
      jabatan: (kec) => `Calon Danyon — Evaluasi Akhir Satgas (${kec})`,
      lokasi_kerja: 'Wamena / Makodam',
      scene: {
        preset: 'ISTANA_PRESIDEN',
        judul: 'Sidang Letkol: Tawaran Rekomendasi Danyon Bersyarat dari Elite',
        lokasi: 'Makodam Wilayah',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_draf',
            label: 'Periksa Daftar Calon Danyon Baru',
            aksi_visual: 'toggle_class',
            target_svg_id: 'draf_kebijakan',
            efek_teks: 'Dua calon memperebutkan kursi Batalyon Strategis; patron politik meminta komitmen pengamanan bisnis.',
          },
        ],
      },
      buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenutup tahun tugas sebagai ${actualRank}, nama Anda masuk tiga kandidat kuat Komandan Batalyon Strategis (Letnan Kolonel). Seorang penghubung politik menjanjikan suara bulat penilai asal Anda siap menugaskan satuan kelak menjaga kepentingan bisnis kayu dan nikel mitra mereka.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tolak komitmen pengamanan bisnis swasta; paparkan program pembinaan tempur murni di depan dewan seleksi.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, kemampuan_taktis: 6, loyalitas_pasukan: 5, dukungan_politik: -4 },
          outcomeText:
            'Integritas Anda menawan Pangdam sehingga SK Letkol dan jabatan Danyon jatuh ke tangan Anda.',
        },
        {
          kode: 'B',
          teks: 'Terima komitmen tersebut agar lobi politik mengalahkan dua pesaing langsung dari Jakarta.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 8, integritas: -10, loyalitas_pasukan: -6 },
          isNepotisme: true,
          blocksPromotion: true,
          outcomeText:
            'Kebocoran pesan kesepakatan di grup perwira membuyarkan peluang Anda di sidang akhir.',
        },
        {
          kode: 'C',
          teks: 'Fokus menjaga hubungan baik tanpa janji terikat dan tonjolkan catatan nol pelanggaran sepanjang penugasan Papua.',
          risiko_perkiraan: 'Rendah',
          deltas: { kemampuan_taktis: 5, integritas: 5, dukungan_politik: 2 },
          outcomeText:
            'Kombinasi rekam jejak bersih dan komunikasi matang meloloskan Anda ke Letnan Kolonel.',
        },
        {
          kode: 'D',
          teks: 'Usulkan mekanisme fit-and-proper terbuka seluruh kandidat Danyon termasuk uji kepemimpinan lapangan.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, loyalitas_pasukan: 5, integritas: 4, dukungan_politik: -2 },
          outcomeText:
            'Keunggulan taktis lapangan menempatkan Anda di peringkat pertama tak terbantahkan.',
        },
      ],
    }),
    4: v({
      track: 4,
      jabatan: (kec) => `Calon Danyon — Evaluasi Akhir Satgas (${kec})`,
      lokasi_kerja: 'Wamena, Papua Pegunungan',
      scene: {
        preset: 'LAPANGAN_HUTAN',
        judul: 'Trauma Pasca-Tempur Pasukan & Tuntutan Rotasi Lebih Cepat',
        lokasi: 'Barak Pemulihan Satgas Timur',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_patroli',
            label: 'Cek Kesehatan Mental Prajurit',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'patroli_lapangan',
            efek_teks: 'Enam anggota mengalami gangguan tidur berat pasca-kontak namun takut melapor karena stigma lemah.',
          },
        ],
      },
      buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenjelang purna tugas satgas di pangkat ${actualRank} menuju Letnan Kolonel, enam anggota regu paling berani mengalami gangguan stres pasca-trauma akibat berbulan-bulan kontak senjata. Staf operasi menyarankan Anda membiarkan laporan kesehatan tertulis "100% bugar" agar nilai kesiapan satuan tetap sempurna menjelang evaluasi.`,
      choices: [
        {
          kode: 'A',
          teks: 'Laporkan kondisi psikologis secara jujur, datangkan psikolog klinis TNI, dan ajukan pemulihan bertahap bagi keenam anggota.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, loyalitas_pasukan: 8, kemampuan_taktis: 4, dukungan_politik: -2 },
          outcomeText:
            'Keenam prajurit pulih sehat tanpa insiden fatal dan seluruh batalyon mencintai kepedulian manusiawi Anda.',
        },
        {
          kode: 'B',
          teks: 'Tulis laporan 100% bugar dan paksa mereka tetap memegang senjata penuh demi mengamankan predikat satuan teladan.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 4, integritas: -10, loyalitas_pasukan: -8, kemampuan_taktis: -4 },
          blocksPromotion: true,
          outcomeText:
            'Insiden ledakan emosi berujung pelanggaran senjata api di barak menggagalkan promosi Anda.',
        },
        {
          kode: 'C',
          teks: 'Rotasikan keenam prajurit tersebut ke tugas administrasi dalam markas sementara waktu tanpa catatan stigma negatif.',
          risiko_perkiraan: 'Rendah',
          deltas: { loyalitas_pasukan: 6, kemampuan_taktis: 5, integritas: 4 },
          outcomeText:
            'Masa pemulihan aman menjaga keselamatan dan kehormatan prajurit sekaligus kelancaran tugas.',
        },
        {
          kode: 'D',
          teks: 'Gelar program konseling terpadu bersama pemuka agama dan keluarga (-Rp 12 jt biaya pribadi dukungan) sebelum kembali ke induk satuan.',
          risiko_perkiraan: 'Rendah',
          deltas: { loyalitas_pasukan: 7, integritas: 5, dukungan_politik: 1 },
          saldoDelta: -12_000_000,
          outcomeText:
            'Pendekatan spiritual dan keluarga mengembalikan semangat tempur dan ketenangan batin pasukan.',
        },
      ],
    }),
  },

  // =========================================================================
  // TAHUN 2039 (y6 — USIA 35 — LETKOL / DANYON — SULAWESI) — 3 STAGES x 4 = 12
  // =========================================================================
  y6_c1_danyon_binter: {
    1: v({
      track: 1,
      jabatan: (kec) => `Komandan Batalyon (Danyon) — Satuan ${kec}`,
      lokasi_kerja: 'Makassar, Sulawesi Selatan — Markas Batalyon Strategis',
      scene: {
        preset: 'BENCANA_ALAM',
        judul: 'Banjir Bandang Makassar & Sengketa Pengamanan Bendungan',
        lokasi: 'Daerah Aliran Sungai & Bendungan Sulsel',
        mood: 'hujan_badai',
        hotspots: [
          {
            id: 'hs_gelombang',
            label: 'Pantau Pintu Air Bendungan Kritis',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'gelombang_air',
            efek_teks: 'Pintu bendungan harus dibuka darurat; petani hilir dan pengembang perumahan berdebat keras.',
          },
        ],
      },
      buildSituation: ({ actualRank, lokasiKerja, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMutasi menempatkan Anda sebagai ${actualRank} Danyon di ${lokasiKerja}. Hujan ekstrem membuat debit bendungan kritis: bila pintu air dibuka penuh, sawah rakyat terendam; bila ditahan, bendungan berisiko jebol menghantam kompleks perumahan elit mitra penguasa kota.`,
      choices: [
        {
          kode: 'A',
          teks: 'Terapkan pembukaan pintu bertahap berbasis hitungan hidrologi dan kerahkan batalyon mengevakuasi warga hilir terlebih dahulu.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 7, loyalitas_pasukan: 6, integritas: 6, dukungan_politik: -1 },
          addFlag: 'binter_teladan',
          outcomeText:
            'Tidak ada korban jiwa dan struktur bendungan selamat; rakyat maupun prajurit memuji kepemimpinan krisis Anda.',
        },
        {
          kode: 'B',
          teks: 'Tahan pintu air berlebih demi melindungi proyek perumahan elit sesuai desakan pengembang kota.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 7, kemampuan_taktis: -6, integritas: -8, loyalitas_pasukan: -7 },
          blocksPromotion: true,
          outcomeText:
            'Tanggul sayap jebol malam harinya merendam permukiman luas dan menyulut teguran keras.',
        },
        {
          kode: 'C',
          teks: 'Kerahkan Zeni batalyon menggali saluran limpasan darurat ke rawa kosong sebelum pintu air utama dibuka.',
          risiko_perkiraan: 'Tinggi',
          deltas: { kemampuan_taktis: 8, loyalitas_pasukan: 5, integritas: 4, dukungan_politik: 1 },
          outcomeText:
            'Saluran limpasan memangkas debit puncak dan mengamankan kedua kawasan.',
        },
        {
          kode: 'D',
          teks: 'Dirikan posko komando bersama gubernur, pengelola bendungan, dan tokoh warga agar setiap keputusan diumumkan serentak.',
          risiko_perkiraan: 'Rendah',
          deltas: { dukungan_politik: 5, integritas: 4, loyalitas_pasukan: 3 },
          outcomeText:
            'Kepanikan massa mereda dan evakuasi berjalan tertib.',
        },
      ],
    }),
    2: v({
      track: 2,
      jabatan: (kec) => `Komandan Batalyon (Danyon) — Satuan ${kec}`,
      lokasi_kerja: 'Makassar, Sulawesi Selatan',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Dana Pengamanan Pelabuhan Ekspor: Pungli Kontainer & Mafia Impor',
        lokasi: 'Dermaga Logistik Sulawesi Selatan',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Audit Surat Tugas Penjagaan Dermaga',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Oknum pengamanan pelabuhan menyalahgunakan nama batalyon untuk memungut uang kontainer.',
          },
        ],
      },
      buildSituation: ({ actualRank, lokasiKerja, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenjabat ${actualRank} Danyon di ${lokasiKerja}, Anda menemukan oknum yang mencatut nama prajurit pengamanan objek vital pelabuhan untuk memungut uang "pelancar keluar kontainer" bernilai ratusan juta per bulan—dan menyetor amplop ke kas staf lama.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tarik surat tugas oknum nakal seketika, proses ke Pomdam, dan bersihkan seluruh pungutan liar di dermaga.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 8, kemampuan_taktis: 5, loyalitas_pasukan: 6, dukungan_politik: -4 },
          addFlag: 'binter_teladan',
          outcomeText:
            'Arus logistik pelabuhan kembali normal tanpa pungli dan wibawa batalyon pulih bersih.',
        },
        {
          kode: 'B',
          teks: 'Ambil alih kendali pungutan sebagai "dana taktis pembinaan batalyon" (+Rp 600 jt) agar tetap terkontrol.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 6, integritas: -13, loyalitas_pasukan: -7 },
          saldoDelta: 600_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText:
            'Operasi tangkap tangan KPK/Tim Siber Pungli di pelabuhan menyeret jejak komando Anda.',
        },
        {
          kode: 'C',
          teks: 'Alihkan seluruh pengawasan dermaga ke kamera CCTV terintegrasi pelabuhan dan putar regu jaga setiap 7 hari.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, integritas: 5, dukungan_politik: 1 },
          outcomeText:
            'Rotasi mingguan memutus peluang kongkalikong antara penjaga dan makelar kontainer.',
        },
        {
          kode: 'D',
          teks: 'Beri peringatan keras satu kali sambil mencopot perwira lapangan yang terlibat agar nama batalyon tidak tercoreng di pers.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 4, kemampuan_taktis: 3, integritas: 1 },
          outcomeText:
            'Pungli berhenti senyap tanpa kegaduhan publik, walau sebagian staf berharap tindakan hukum penuh.',
        },
      ],
    }),
    3: v({
      track: 3,
      jabatan: (kec) => `Komandan Batalyon (Danyon) — Satuan ${kec}`,
      lokasi_kerja: 'Makassar, Sulawesi Selatan',
      scene: {
        preset: 'ISTANA_PRESIDEN',
        judul: 'Konflik Elite Provinsi: Pengawalan Aset Mantan Kepala Daerah vs Petahana',
        lokasi: 'Makodam & Gedung Negara Sulsel',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_draf',
            label: 'Cek Nota Permintaan Pengawalan VVIP',
            aksi_visual: 'toggle_class',
            target_svg_id: 'draf_kebijakan',
            efek_teks: 'Dua kubu politik provinsi saling tuding dan mendesak batalyon menurunkan pasukan.',
          },
        ],
      },
      buildSituation: ({ actualRank, lokasiKerja, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nSebagai ${actualRank} Danyon di ${lokasiKerja}, dua kubu elit politik provinsi terlibat perseteruan panas menjelang pengesahan anggaran daerah. Kubu gubernur petahana meminta batalyon Anda menyegel balai rapat oposisi yang dituding menguasai aset negara.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tolak penyegelan sepihak dan tegaskan TNI hanya bergerak atas perintah resmi Pangdam atau putusan pengadilan.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, loyalitas_pasukan: 6, kemampuan_taktis: 4, dukungan_politik: -5 },
          addFlag: 'binter_teladan',
          outcomeText:
            'Netralitas TNI terjaga sempurna; kedua kubu akhirnya menyelesaikan sengketa lewat jalur hukum.',
        },
        {
          kode: 'B',
          teks: 'Turunkan satu kompi mengepung balai rapat oposisi demi mengamankan dukungan penuh gubernur petahana.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 8, integritas: -11, loyalitas_pasukan: -7 },
          isNepotisme: true,
          blocksPromotion: true,
          outcomeText:
            'Pengerahan pasukan tempur untuk urusan politik memicu kecaman luas di Senayan dan Mabes TNI.',
        },
        {
          kode: 'C',
          teks: 'Tawarkan diri sebagai fasilitator keamanan netral pertemuan tertutup kedua tokoh di Makorem tanpa membawa senjata berat.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 5, kemampuan_taktis: 5, integritas: 2 },
          outcomeText:
            'Ketegangan mereda di meja dialog tanpa keterlibatan politik praktis.',
        },
        {
          kode: 'D',
          teks: 'Tempatkan penjagaan pasif hanya di objek vital listrik dan air bersih agar warga tidak menjadi korban konflik elit.',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 5, loyalitas_pasukan: 4, kemampuan_taktis: 3 },
          outcomeText:
            'Layanan publik aman dan batalyon terhindar dari pusaran politik.',
        },
      ],
    }),
    4: v({
      track: 4,
      jabatan: (kec) => `Komandan Batalyon (Danyon) — Satuan ${kec}`,
      lokasi_kerja: 'Makassar, Sulawesi Selatan',
      scene: {
        preset: 'LAPANGAN_HUTAN',
        judul: 'Bentrok Antar-Oknum Prajurit & Polisi Lokal di Hiburan Malam',
        lokasi: 'Markas Batalyon & Polres Kota',
        mood: 'darurat_merah',
        hotspots: [
          {
            id: 'hs_patroli',
            label: 'Pantau Apel Pagi & Pemeriksaan Provos',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'patroli_lapangan',
            efek_teks: 'Ketegangan antar-anggota muda nyaris berujung penyerbuan markas kepolisian.',
          },
        ],
      },
      buildSituation: ({ actualRank, lokasiKerja, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenjelang dini hari di ${lokasiKerja}, dua anggota muda batalyon Anda terlibat cekcok dengan oknum aparat kepolisian hingga terluka. Puluhan prajurit di barak mulai terpancing emosi dan bersiap menggeruduk kantor polisi setempat untuk membalas.`,
      choices: [
        {
          kode: 'A',
          teks: 'Berdiri di gerbang batalyon menahan seluruh prajurit, serahkan pelaku ke proses hukum gabungan TNI–Polri, dan kunjungi langsung Kapolres pagi itu.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 7, kemampuan_taktis: 7, loyalitas_pasukan: 5, dukungan_politik: 3 },
          addFlag: 'binter_teladan',
          outcomeText:
            'Penyerbuan berhasil dicegah tepat di gerbang! Sinergi tegas Anda dan Kapolres menjadi contoh nasional.',
        },
        {
          kode: 'B',
          teks: 'Biarkan beberapa prajurit senior "memberi pelajaran lapangan" ke pos polsek terdekat sebelum Anda datang melerai.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: -5, integritas: -12, loyalitas_pasukan: -5, kemampuan_taktis: -5 },
          blocksPromotion: true,
          outcomeText:
            'Penyerangan pos polsek terekam CCTV dan berujung pencopotan langsung oleh Pangdam.',
        },
        {
          kode: 'C',
          teks: 'Kumpulkan seluruh batalyon di lapangan apel tengah malam, beri arahan disiplin tegas, dan bentuk tim pendamping hukum internal.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 6, integritas: 5, kemampuan_taktis: 5 },
          outcomeText:
            'Prajurit merasa dibela secara adil lewat hukum sehingga emosi kolektif cepat terkendali.',
        },
        {
          kode: 'D',
          teks: 'Terapkan jam malam ketat asrama selama 14 hari sambil menggandeng Polres menggelar patroli dan olahraga bersama.',
          risiko_perkiraan: 'Rendah',
          deltas: { kemampuan_taktis: 4, dukungan_politik: 3, loyalitas_pasukan: 3, integritas: 3 },
          outcomeText:
            'Persaudaraan lapangan antar-anggota cepat pulih kembali.',
        },
      ],
    }),
  },

  y6_c2_korupsi_nikel: {
    1: v({
      track: 1,
      jabatan: (kec) => `Komandan Batalyon (Danyon) — Satuan ${kec}`,
      lokasi_kerja: 'Sulawesi — Wilayah Pesisir & Nelayan',
      scene: {
        preset: 'BENCANA_ALAM',
        judul: 'Limbah Smelter Mencemari Laut Nelayan & Lobi Pengamanan Demo',
        lokasi: 'Pesisir Laut & Kawasan Industri Smelter',
        mood: 'darurat_merah',
        hotspots: [
          {
            id: 'hs_gelombang',
            label: 'Cek Perubahan Warna Air Teluk Nelayan',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'gelombang_air',
            efek_teks: 'Ratusan perahu nelayan memblokade dermaga smelter yang membuang limbah panas ke teluk.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nDi wilayah pesisir sekitar batalyon, ratusan nelayan mengepung dermaga smelter nikel karena hasil tangkapan mati terkena limbah panas. Pimpinan smelter menawarkan "hibah fasilitas olahraga batalyon" senilai Rp 1,3 miliar agar Anda memaksa perahu nelayan mundur.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tolak hibah bersyarat; kawal dialog damai sambil mendesak perusahaan menutup pipa limbah dan mengganti rugi nelayan.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 8, loyalitas_pasukan: 6, kemampuan_taktis: 4, dukungan_politik: -5 },
          outcomeText:
            'Nelayan membuka blokade setelah perusahaan menandatangani perbaikan instalasi limbah.',
        },
        {
          kode: 'B',
          teks: 'Terima hibah Rp 1,3 miliar dan kerahkan perahu karet membubarkan kepungan nelayan di teluk.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 7, integritas: -13, loyalitas_pasukan: -7 },
          saldoDelta: 1_300_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText:
            'Bentrokan di perairan memicu kecaman luas dan sorotan komando pusat.',
        },
        {
          kode: 'C',
          teks: 'Jaga keselamatan kapal kedua belah pihak dari benturan fisik dan serahkan pemeriksaan baku mutu air ke KLHK.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 5, integritas: 4, dukungan_politik: 1 },
          outcomeText:
            'Tidak ada perahu tenggelam maupun gesekan hukum bagi batalyon.',
        },
        {
          kode: 'D',
          teks: 'Kerahkan tim kesehatan dan dapur lapangan batalyon membantu kampung nelayan yang terpuruk sembari memediasi pemda.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 6, integritas: 5, dukungan_politik: 2 },
          outcomeText:
            'Kehadiran tulus prajurit mendinginkan amarah warga teluk.',
        },
      ],
    }),
    2: v({
      track: 2,
      jabatan: (kec) => `Komandan Batalyon (Danyon) — Satuan ${kec}`,
      lokasi_kerja: 'Makassar, Sulawesi Selatan',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Penyelundupan Bijih Nikel Ilegal Lewat Pelabuhan Militer Lama',
        lokasi: 'Dermaga Tua & Pos Penjagaan Pantai',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Audit Manifes Tongkang Malam',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Dua tongkang bermuatan nikel tanpa izin ekspor sandar di dermaga dekat markas.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nPatroli malam batalyon menemukan dua tongkang mengangkut bijih nikel ilegal tanpa dokumen resmi bersiap berlayar dari dermaga lama dekat asrama. Sindikat penambang menawarkan uang damai Rp 1,6 miliar tunai agar pos Anda menutup mata semalam saja.`,
      choices: [
        {
          kode: 'A',
          teks: 'Sita kedua tongkang, tahan awak kapal, dan serahkan bukti ke TNI AL serta penyidik kementerian.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 8, kemampuan_taktis: 6, loyalitas_pasukan: 5, dukungan_politik: -5 },
          outcomeText:
            'Negara terselamatkan dari kebocoran sumber daya bernilai puluhan miliar.',
        },
        {
          kode: 'B',
          teks: 'Lepaskan kedua tongkang sebelum fajar dan terima setoran Rp 1,6 miliar.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 5, integritas: -14, loyalitas_pasukan: -7 },
          saldoDelta: 1_600_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText:
            'Patroli KRI di laut lepas mencegat tongkang yang mengaku baru bertolak dari area pengawasan Anda.',
        },
        {
          kode: 'C',
          teks: 'Laporkan posisi GPS tongkang langsung ke Pangkalan TNI AL terdekat untuk penyergapan di laut.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, integritas: 5, dukungan_politik: 2 },
          outcomeText:
            'Operasi gabungan darat-laut berhasil bersih tanpa insiden di darat.',
        },
        {
          kode: 'D',
          teks: 'Pasang blokade rantai pelabuhan hingga otoritas Bea Cukai dan Polisi Militer tiba mengambil alih proses hukum.',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 6, loyalitas_pasukan: 4, kemampuan_taktis: 3 },
          outcomeText:
            'Batas kewenangan hukum dijaga rapi tanpa peluang suap.',
        },
      ],
    }),
    3: v({
      track: 3,
      jabatan: (kec) => `Komandan Batalyon (Danyon) — Satuan ${kec}`,
      lokasi_kerja: 'Makassar, Sulawesi Selatan',
      scene: {
        preset: 'ISTANA_PRESIDEN',
        judul: 'Dana Hibah Politik Konglomerat Tambang untuk Acara HUT Batalyon',
        lokasi: 'Hotel & Markas Batalyon Makassar',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_meja',
            label: 'Cek Daftar Sponsor Acara Satuan',
            aksi_visual: 'toggle_class',
            target_svg_id: 'meja_kabinet',
            efek_teks: 'Raja nikel lokal ingin menanggung acara mewah HUT batalyon plus hadiah mobil dinas.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenjelang HUT batalyon yang akan dihadiri pejabat pusat, pengusaha tambang terbesar di provinsi menawarkan menanggung seluruh pesta mewah, kembang api, dan tambahan kendaraan operasional (+Rp 1,2 miliar nilai manfaat)—asal diberi panggung sambutan kehormatan bersama Anda.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tolak sponsor korporasi; gelar syukuran khidmat bersama prajurit, anak yatim, dan purnawirawan sesuai anggaran dinas.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 8, loyalitas_pasukan: 7, dukungan_politik: -4 },
          outcomeText:
            'Kesederhanaan acara membuat tamu pusat kagum pada jati diri batalyon Anda.',
        },
        {
          kode: 'B',
          teks: 'Terima sponsor penuh dan kendaraan dinas tambahan (+Rp 1,2 M nilai) demi pamer kekuatan di depan pejabat.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 7, integritas: -12, loyalitas_pasukan: -6 },
          saldoDelta: 1_200_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText:
            'Pesta glamor berlatar logo pengusaha tambang menuai kritik tajam dari inspektorat.',
        },
        {
          kode: 'C',
          teks: 'Batasi keterlibatan pengusaha hanya lewat sumbangan sembako untuk warga sekitar melalui pemda tanpa panggung di markas.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 4, dukungan_politik: 4, integritas: 1 },
          outcomeText:
            'Warga terbantu sementara markas militer tetap steril dari branding swasta.',
        },
        {
          kode: 'D',
          teks: 'Gunakan dana koperasi satuan + sumbangan sukarela perwira (-Rp 30 jt pribadi) untuk lomba olahraga rakyat bersih.',
          risiko_perkiraan: 'Rendah',
          deltas: { loyalitas_pasukan: 6, integritas: 6, dukungan_politik: 1 },
          saldoDelta: -30_000_000,
          outcomeText:
            'Prajurit dan warga bersatu akrab tanpa beban utang budi kepada taipan.',
        },
      ],
    }),
    4: v({
      track: 4,
      jabatan: (kec) => `Komandan Batalyon (Danyon) — Satuan ${kec}`,
      lokasi_kerja: 'Makassar, Sulawesi Selatan',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Tawaran Pekerjaan Sampingan Prajurit Jadi Pengawal Tambang Gelap',
        lokasi: 'Markas Batalyon Makassar',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Cek Daftar Izin Keluar Kesatrian',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Dua belas bintara-tamtama kedapatan menerima upah menjaga tambang saat akhir pekan.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nProvos batalyon melaporkan bahwa dua belas prajurit diam-diam bekerja sebagai pengawal bayaran di tambang nikel ilegal saat akhir pekan untuk menambah penghasilan keluarga. Pemilik tambang menawari "kontrak resmi keamanan koperasi" Rp 950 juta untuk dilegalkan.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tarik segera seluruh 12 prajurit, beri pembinaan disiplin tegas tanpa pemecatan, dan benahi koperasi kesejahteraan resmi di asrama.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, loyalitas_pasukan: 7, kemampuan_taktis: 4, dukungan_politik: -3 },
          outcomeText:
            'Prajurit berhenti menjadi centeng ilegal dan kesejahteraan mereka tertopang lewat usaha halal koperasi.',
        },
        {
          kode: 'B',
          teks: 'Legalkan lewat koperasi bayangan batalyon dan terima kontrak Rp 950 juta agar semua pihak kebagian.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 5, integritas: -13, loyalitas_pasukan: -7 },
          saldoDelta: 950_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText:
            'Terjadinya bentrok bersenjata di tambang langsung menyeret komandan batalyon ke mahkamah disiplin.',
        },
        {
          kode: 'C',
          teks: 'Buka kerja sama resmi penjagaan objek vital nasional bersertifikat negara yang sah bersama BUMN agar prajurit mendapat uang lembur legal.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 5, loyalitas_pasukan: 6, integritas: 3, dukungan_politik: 2 },
          outcomeText:
            'Penghasilan tambahan anggota tersalur secara konstitusional.',
        },
        {
          kode: 'D',
          teks: 'Proses hukum dua koordinator utama sesuai aturan militer sambil membebaskan prajurit baru yang hanya ikut ajakan.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 6, kemampuan_taktis: 4, loyalitas_pasukan: 3 },
          outcomeText:
            'Ketegasan adil memulihkan disiplin barak dalam sebulan.',
        },
      ],
    }),
  },

  y6_c3_nepotisme_menantu: {
    1: v({
      track: 1,
      jabatan: (kec) => `Komandan Batalyon (Danyon) — Satuan ${kec}`,
      lokasi_kerja: 'Makodam Sulawesi Selatan',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Proyek TMMD Batalyon: Menantu Pejabat Minta Kursi Dansatgas',
        lokasi: 'Makodam Wilayah Sulsel',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_peta',
            label: 'Periksa Susunan Tim TMMD Desa',
            aksi_visual: 'toggle_class',
            target_svg_id: 'peta_situasi',
            efek_teks: 'Menantu pejabat ingin memimpin TMMD desa tanpa pengalaman teritorial agar cepat meraih piagam.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenjelang penutup tahun tugas di Sulawesi, batalyon Anda ditugaskan menggelar program TNI Manunggal Membangun Desa (TMMD) bergengsi. Panglima Wilayah menitipkan keponakan istrinya yang berpangkat Kapten sebagai pemimpin lapangan proyek tersebut—padahal perwira Zeni terbaik Anda sudah menyiapkan cetak birunya.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tunjuk perwira Zeni penyusun cetak biru sebagai pemimpin TMMD dan tempatkan Kapten titipan di pos humas pendamping.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, integritas: 4, dukungan_politik: 1, loyalitas_pasukan: 3 },
          outcomeText:
            'Pembangunan jalan dan jembatan desa tuntas bermutu tinggi tanpa menyinggung langsung pejabat wilayah.',
        },
        {
          kode: 'B',
          teks: 'Serahkan pimpinan penuh TMMD kepada Kapten titipan demi mengamankan SK Dandim Surabaya tahun depan.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 8, integritas: -9, loyalitas_pasukan: -7 },
          isNepotisme: true,
          blocksPromotion: true,
          outcomeText:
            'Proyek desa molor dari jadwal karena minim pengawasan teknis, memicu kekecewaan warga dan tim pemeriksa.',
        },
        {
          kode: 'C',
          teks: 'Tolak tegas penunjukan titipan dengan menyerahkan rekam kompetensi dua kandidat langsung ke rapat staf.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 8, loyalitas_pasukan: 6, dukungan_politik: -6 },
          outcomeText:
            'Perwira profesional memegang kendali penuh meski Panglima Wilayah menandai kekakuan Anda.',
        },
        {
          kode: 'D',
          teks: 'Bentuk komando kembar lapangan berbasis sistem target harian sehingga kedua perwira wajib menandatangani progres bersama.',
          risiko_perkiraan: 'Rendah',
          deltas: { kemampuan_taktis: 4, dukungan_politik: 3, integritas: 2 },
          outcomeText:
            'Target fisik tetap tercapai berdasar laporan progres terukur.',
        },
      ],
    }),
    2: v({
      track: 2,
      jabatan: (kec) => `Komandan Batalyon (Danyon) — Satuan ${kec}`,
      lokasi_kerja: 'Makodam Sulawesi Selatan',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Titipan Rekanan CV Putra Jenderal di Lelang Pemeliharaan Barak',
        lokasi: 'Kantor Pengadaan Batalyon',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Periksa Dokumen Lelang CV Titipan',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Perusahaan keluarga atasan menawarkan harga 22% lebih mahal dari harga perkiraan sendiri.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nPada akhir tahun anggaran di Makassar, CV milik kerabat dekat atasan wilayah mengikuti lelang renovasi asrama batalyon dengan harga 22% di atas harga wajar. Utusan atasan berbisik agar Anda mendiskualifikasi dua pesaing lain secara teknis demi mengamankan kursi Dandim berikutnya.`,
      choices: [
        {
          kode: 'A',
          teks: 'Diskualifikasi pesaing sehat dan menangkan CV kerabat atasan sesuai arahan tidak tertulis.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 8, integritas: -11, loyalitas_pasukan: -6 },
          isNepotisme: true,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText:
            'Dua vendor yang digagalkan menggugat ke pengawasan lelang negara dan membongkar manipulasi syarat.',
        },
        {
          kode: 'B',
          teks: 'Jalankan lelang elektronik terbuka sesuai skor harga dan mutu murni; menangkan vendor paling kompetitif.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 8, kemampuan_taktis: 5, loyalitas_pasukan: 5, dukungan_politik: -5 },
          outcomeText:
            'Asrama terbangun berkualitas hemat anggaran, meski atasan wilayah membatalkan makan malam tahunan bersama Anda.',
        },
        {
          kode: 'C',
          teks: 'Undang auditor BPKP mengawal panitia lelang sejak pembukaan sampul penawaran.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 6, kemampuan_taktis: 5, dukungan_politik: -1 },
          outcomeText:
            'CV bermasalah gugur otomatis karena sistem penilaian BPKP.',
        },
        {
          kode: 'D',
          teks: 'Batalkan paket pemeliharaan besar dan pecah menjadi swakelola resmi oleh peleton Zeni batalyon sendiri.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 6, kemampuan_taktis: 5, integritas: 4, dukungan_politik: -2 },
          outcomeText:
            'Swakelola oleh Zeni menuntaskan renovasi dua kali lebih cepat tanpa celah lelang makelar.',
        },
      ],
    }),
    3: v({
      track: 3,
      jabatan: (kec) => `Komandan Batalyon (Danyon) — Satuan ${kec}`,
      lokasi_kerja: 'Makodam Sulawesi Selatan',
      scene: {
        preset: 'ISTANA_PRESIDEN',
        judul: 'Kursi Sekolah Staf TNI: Rekomendasi Tunggal vs Putra Panglima Wilayah',
        lokasi: 'Makodam Wilayah',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_draf',
            label: 'Cek Daftar Nominasi Susdandim',
            aksi_visual: 'toggle_class',
            target_svg_id: 'draf_kebijakan',
            efek_teks: 'Panglima wilayah menginginkan menantunya didorong lebih dulu menuju kursi Dandim kota besar.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenjelang penutup tahun di Sulawesi Selatan, Panglima Wilayah meminta pendapat resmi Anda terkait urutan prioritas promosi menuju Susdandim. Beliau mendorong menantunya ke urutan pertama dan menjanjikan memuluskan kepindahan Anda ke kota ekonomi besar apabila Anda memberi penilaian "Sangat Menonjol" palsu untuk sang menantu.`,
      choices: [
        {
          kode: 'A',
          teks: 'Beri penilaian objektif sesuai fakta lapangan dan ajukan perwira senior berprestasi di urutan pertama.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 8, loyalitas_pasukan: 7, dukungan_politik: -6 },
          outcomeText:
            'Rekan dan bawahan menaruh hormat mendalam pada prinsip keadilan Anda, meski hubungan dengan Panglima Wilayah menegang.',
        },
        {
          kode: 'B',
          teks: 'Tandatangani penilaian istimewa untuk menantu Panglima demi melapangkan langkah menuju Surabaya.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 9, integritas: -9, loyalitas_pasukan: -8 },
          isNepotisme: true,
          addFlag: 'nepotisme_pasiops',
          outcomeText:
            'Panglima menepuk bahu Anda hangat, tetapi tiga perwira senior batalyon kecewa berat melihat prestasi dikalahkan koneksi.',
        },
        {
          kode: 'C',
          teks: 'Serahkan rekomendasi dengan penilaian kinerja terukur kuantitatif tanpa menuliskan peringkat subjektif siapa pun.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 5, integritas: 4, dukungan_politik: 2 },
          outcomeText:
            'Data objektif berbicara sendiri saat diverifikasi dewan personel pusat.',
        },
        {
          kode: 'D',
          teks: 'Rekomendasikan kedua kandidat masuk gelombang berbeda berdasar kebutuhan penugasan wilayah masing-masing.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 5, kemampuan_taktis: 3, integritas: -1 },
          outcomeText:
            'Panglima menerima pembagian gelombang tanpa kehilangan muka.',
        },
      ],
    }),
    4: v({
      track: 4,
      jabatan: (kec) => `Komandan Batalyon (Danyon) — Satuan ${kec}`,
      lokasi_kerja: 'Makassar, Sulawesi Selatan',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Pengorbanan Perwira Lapangan: Kenaikan Pangkat Anggota Teladan yang Terjegal',
        lokasi: 'Aula Batalyon Strategis',
        mood: 'cerah_resmi',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Tinjau Berkas Penghargaan Anggota',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Satu kuota penghargaan luar biasa batalyon hendak dibelokkan dari prajurit heroik ke kerabat atasan.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenutup tahun di Makassar, batalyon menerima satu kuota Penghargaan Kenaikan Pangkat Luar Biasa untuk anggota berjasa. Anda hendak mengusulkan Serda paling berdedikasi yang menyelamatkan warga dan rekan saat banjir, namun asisten personel Kodam menelepon meminta kuota diberikan kepada ajudan keluarga pejabat.`,
      choices: [
        {
          kode: 'A',
          teks: 'Pertahankan penuh usulan Serda teladan di hadapan Panglima Wilayah dan lampirkan kronologi lengkap kepahlawanannya.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, loyalitas_pasukan: 9, kemampuan_taktis: 3, dukungan_politik: -4 },
          outcomeText:
            'Sang Serda naik pangkat di hadapan seluruh batalyon; tangis bangga prajurit menjadikan komando Anda kokoh luar biasa.',
        },
        {
          kode: 'B',
          teks: 'Ubah usulan kepada ajudan pejabat demi menjaga keharmonisan menjelang kepindahan Anda ke kota besar.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 7, integritas: -9, loyalitas_pasukan: -9 },
          isNepotisme: true,
          blocksPromotion: true,
          outcomeText:
            'Seluruh kompi merasa dikhianati dan moral satuan merosot tajam di akhir masa komando Anda.',
        },
        {
          kode: 'C',
          teks: 'Usulkan penghargaan luar biasa tetap untuk Serda sambil memberi piagam prestasi staf terpisah kepada ajudan pejabat.',
          risiko_perkiraan: 'Rendah',
          deltas: { loyalitas_pasukan: 6, integritas: 5, dukungan_politik: 2 },
          outcomeText:
            'Penghargaan paling terhormat tetap jatuh ke tangan prajurit yang paling berhak.',
        },
        {
          kode: 'D',
          teks: 'Berikan bonus penghargaan pribadi (-Rp 25 jt) kepada sang Serda apabila usul dinas sempat dijegal sambil tetap mengajukan banding.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 8, integritas: 6, dukungan_politik: -1 },
          saldoDelta: -25_000_000,
          outcomeText:
            'Banding resmi dan kepedulian pribadi Anda membuat hak sang Serda akhirnya tetap diloloskan pusat.',
        },
      ],
    }),
  },

  // =========================================================================
  // TAHUN 2042 (y7 — USIA 38 — DANDIM -> KOLONEL — SURABAYA) — 3 STAGES x 4 = 12
  // =========================================================================
  y7_c1_dandim_pilkada: {
    1: v({
      track: 1,
      jabatan: () => 'Komandan Kodim (Dandim) — Wilayah Ekonomi Strategis',
      lokasi_kerja: 'Surabaya, Jawa Timur — Makodim Kota Industri',
      scene: {
        preset: 'DAERAH_KONFLIK',
        judul: 'Kericuhan Buruh & Kampanye Hitam Jelang Pemilihan Wali Kota',
        lokasi: 'Kawasan Industri & Balai Kota Surabaya',
        mood: 'darurat_merah',
        hotspots: [
          {
            id: 'hs_barikade',
            label: 'Cek Perimeter Balai Kota',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'barikade_tempur',
            efek_teks: 'Massa pendukung calon yang didiskualifikasi mengepung kantor KPU dan kawasan pabrik.',
          },
        ],
      },
      buildSituation: ({ actualRank, lokasiKerja, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMemasuki penugasan ${actualRank} Dandim di ${lokasiKerja}, tensi Pilkada meledak saat massa simpatisan calon yang kalah mengepung kantor KPU dan jalur utama industri. Tim salah satu kandidat menawarkan "dana koordinasi" Rp 350 juta agar Koramil melunakkan penyekatan di sektor pabrik.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tegakkan barikade pengamanan netral bersama Kepolisian, jaga objek vital industri, dan tolak uang siapa pun.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 8, kemampuan_taktis: 6, loyalitas_pasukan: 5, dukungan_politik: -3 },
          addFlag: 'benteng_netralitas',
          outcomeText:
            'KPU dan kawasan industri aman tanpa korban; kredibilitas Kodim Surabaya dipuji se-Jawa Timur.',
        },
        {
          kode: 'B',
          teks: 'Terima dana koordinasi Rp 350 juta dan biarkan koridor penyekatan melonggar agar massa menekan KPU.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 6, integritas: -13, loyalitas_pasukan: -7 },
          saldoDelta: 350_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          addFlag: 'langgar_netralitas',
          outcomeText:
            'Perusakan pagar KPU menimbulkan kerusuhan luas dan Pangdam meninjau langsung kelalaian pos Anda.',
        },
        {
          kode: 'C',
          teks: 'Ajak tokoh buruh, ulama kota, dan ketua KPU berdialog di aula Makodim untuk menyepakati penyaluran aspirasi damai.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 6, dukungan_politik: 5, integritas: 4 },
          outcomeText:
            'Kesepakatan damai meredam kerusuhan tanpa perlu tindakan represif.',
        },
        {
          kode: 'D',
          teks: 'Tugaskan Babinsa menyaring provokator luar kawasan industri sekaligus mengawal keamanan pabrik selama 72 jam penuh.',
          risiko_perkiraan: 'Rendah',
          deltas: { kemampuan_taktis: 6, integritas: 4, dukungan_politik: 2 },
          outcomeText:
            'Aktivitas ekonomi kota tidak lumpuh dan ketertiban kembali normal.',
        },
      ],
    }),
    2: v({
      track: 2,
      jabatan: () => 'Komandan Kodim (Dandim) — Wilayah Ekonomi Strategis',
      lokasi_kerja: 'Surabaya, Jawa Timur — Makodim Kota Industri',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Dana Pengamanan Pemilu Daerah: Kuitansi Fiktif Makan Rapat',
        lokasi: 'Makodim & Kantor Kesbangpol Kota',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Periksa SPJ Dana Pengamanan Pilkada',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Sekda kota menyelipkan kelebihan anggaran Rp 450 juta pada pos pengamanan Pilkada Kodim.',
          },
        ],
      },
      buildSituation: ({ actualRank, lokasiKerja, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nSebagai ${actualRank} Dandim di ${lokasiKerja}, Anda mengelola dana hibah pengamanan Pilkada bersama Kesbangpol. Kepala bidang menawarkan skema SPJ ganda: mencatat jumlah personel piket dua kali lipat dan membagi selisih Rp 450 juta untuk "hubungan harmonis Forkopimda".`,
      choices: [
        {
          kode: 'A',
          teks: 'Tanda tangani SPJ sesuai jumlah personel riil di lapangan dan kembalikan sisa anggaran sah ke kas daerah.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 8, loyalitas_pasukan: 6, kemampuan_taktis: 4, dukungan_politik: -4 },
          addFlag: 'benteng_netralitas',
          outcomeText:
            'Pengembalian sisa dana hibah menjadi berita positif di BPK RI, meski beberapa oknum birokrat kota kesal.',
        },
        {
          kode: 'B',
          teks: 'Setujui SPJ ganda (+Rp 450 jt) untuk memperkuat jaringan politik menjelang seleksi Kolonel.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 7, integritas: -14, loyalitas_pasukan: -7 },
          saldoDelta: 450_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          addFlag: 'langgar_netralitas',
          outcomeText:
            'Audit BPKP pada dana hibah Pilkada membongkar nama-nama personel ganda.',
        },
        {
          kode: 'C',
          teks: 'Gunakan sisa dana secara sah lewat adendum terbuka untuk menambah uang makan dan rompi pengamanan Babinsa.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 7, integritas: 4, kemampuan_taktis: 3, dukungan_politik: 1 },
          outcomeText:
            'Seluruh dana terserap langsung untuk kesejahteraan prajurit pengamanan TPS secara legal.',
        },
        {
          kode: 'D',
          teks: 'Minta bendahara Kodim langsung menyalurkan honor via transfer bank ke rekening masing-masing prajurit.',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 7, kemampuan_taktis: 5, loyalitas_pasukan: 4 },
          outcomeText:
            'Sistem non-tunai memutus rapat celah korupsi sejak hari pertama.',
        },
      ],
    }),
    3: v({
      track: 3,
      jabatan: () => 'Komandan Kodim (Dandim) — Wilayah Ekonomi Strategis',
      lokasi_kerja: 'Surabaya, Jawa Timur',
      scene: {
        preset: 'ISTANA_PRESIDEN',
        judul: 'Undangan Makan Malam Rahasia Calon Petahana di Hotel Bintang Lima',
        lokasi: 'Hotel Pusat Kota Surabaya',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_meja',
            label: 'Cek Daftar Undangan Forkopimda',
            aksi_visual: 'toggle_class',
            target_svg_id: 'meja_kabinet',
            efek_teks: 'Calon petahana mengundang Dandim dan Kapolres dalam pertemuan tertutup non-resmi.',
          },
        ],
      },
      buildSituation: ({ actualRank, lokasiKerja, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nDi tengah masa tenang Pilkada di ${lokasiKerja}, Anda sebagai ${actualRank} Dandim diundang secara pribadi dalam jamuan makan malam tertutup calon petahana bersama petinggi partai koalisi—dengan pesan bahwa "kehadiran Anda menentukan kelancaran kursi Danrem".`,
      choices: [
        {
          kode: 'A',
          teks: 'Tolak hadir pada jamuan tertutup kandidat mana pun dan gelar inspeksi kesiapan posko netralitas malam itu.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 8, loyalitas_pasukan: 6, dukungan_politik: -5 },
          addFlag: 'benteng_netralitas',
          outcomeText:
            'Foto inspeksi Anda di pos netralitas meruntuhkan rumor keberpihakan Kodim.',
        },
        {
          kode: 'B',
          teks: 'Hadiri pertemuan tertutup tersebut untuk membuka komunikasi politik menjelang pengusulan Kolonel.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 8, integritas: -11, loyalitas_pasukan: -6 },
          isNepotisme: true,
          blocksPromotion: true,
          addFlag: 'langgar_netralitas',
          outcomeText:
            'Foto mobil dinas Anda di parkiran hotel bocor ke media nasional dan memicu sidang etik.',
        },
        {
          kode: 'C',
          teks: 'Undang seluruh pasangan calon secara terbuka ke Makodim keesokan harinya dalam deklarasi Pilkada Damai resmi.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, integritas: 5, dukungan_politik: 4 },
          outcomeText:
            'Semua kubu menghormati posisi netral namun komunikatif Kodim.',
        },
        {
          kode: 'D',
          teks: 'Delegasikan urusan komunikasi pemerintahan hanya ke rapat resmi kantor KPU/Bawaslu bersama seluruh unsur Forkopimda.',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 5, kemampuan_taktis: 4, dukungan_politik: 1 },
          outcomeText:
            'Aturan dinas terjaga rapi tanpa pertemuan gelap.',
        },
      ],
    }),
    4: v({
      track: 4,
      jabatan: () => 'Komandan Kodim (Dandim) — Wilayah Ekonomi Strategis',
      lokasi_kerja: 'Surabaya, Jawa Timur',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Babinsa Dijebak Amplop Kampanye oleh Tim Sukses Kelurahan',
        lokasi: 'Koramil & Makodim Surabaya',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Periksa Rekaman Video Pengaduan',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Seorang Babinsa difoto sedang menerima bungkusan amplop dari koordinator kampanye.',
          },
        ],
      },
      buildSituation: ({ actualRank, lokasiKerja, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nPada masa pemungutan suara di ${lokasiKerja}, beredar video seorang Babinsa di bawah komando Anda menerima amplop dari tim sukses di warung kopi. Ternyata Babinsa itu dijebak oleh oknum koordinator untuk melemahkan wibawa Anda sebagai ${actualRank} Dandim.`,
      choices: [
        {
          kode: 'A',
          teks: 'Buka pemeriksaan terbuka bersama Bawaslu dan Pomdam; hukum Babinsa secara proporsional sekaligus proses oknum penyuap.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, kemampuan_taktis: 5, loyalitas_pasukan: 4, dukungan_politik: -2 },
          addFlag: 'benteng_netralitas',
          outcomeText:
            'Transparansi cepat mematahkan upaya penggiringan opini publik melawan Kodim.',
        },
        {
          kode: 'B',
          teks: 'Diam-diam mutasikan Babinsa ke daerah terpencil dan minta tim sukses menghapus video asal kasus ditutup.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 4, integritas: -10, loyalitas_pasukan: -7 },
          blocksPromotion: true,
          outcomeText:
            'Video justru disebar lebih luas dengan tuduhan Kodim menutupi pelanggaran pemilu.',
        },
        {
          kode: 'C',
          teks: 'Dampingi Babinsa mengembalikan uang bukti ke Bawaslu pada jam yang sama dan gelar apel netralitas ulang.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 6, loyalitas_pasukan: 7, kemampuan_taktis: 4 },
          outcomeText:
            'Pelaporan sukarela dan pengembalian bukti membalikkan simpati masyarakat kepada satuan.',
        },
        {
          kode: 'D',
          teks: 'Terapkan aturan wajib kamera tubuh atau pasangan patroli berdua bagi seluruh Babinsa hingga pemilu tuntas.',
          risiko_perkiraan: 'Rendah',
          deltas: { kemampuan_taktis: 6, integritas: 4, loyalitas_pasukan: 3 },
          outcomeText:
            'Jebakan politik terhadap prajurit lapangan tidak lagi mempan.',
        },
      ],
    }),
  },

  y7_c2_korupsi_lahan: {
    1: v({
      track: 1,
      jabatan: () => 'Komandan Kodim (Dandim) — Wilayah Ekonomi Strategis',
      lokasi_kerja: 'Surabaya, Jawa Timur',
      scene: {
        preset: 'DAERAH_KONFLIK',
        judul: 'Sengketa Lahan Makam & Kampung Tua vs Pusat Perbelanjaan Raksasa',
        lokasi: 'Kawasan Pinggir Kota Surabaya',
        mood: 'darurat_merah',
        hotspots: [
          {
            id: 'hs_titik',
            label: 'Periksa Batas Kampung Tua',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'titik_taktis',
            efek_teks: 'Pengembang mengklaim lahan kampung berdasar girik tua dan meminta dukungan ekskavator.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nDi Surabaya, konglomerat properti hendak menggusur kampung tua berpenghuni 300 keluarga untuk memperluas kawasan komersial. Mereka menawarkan "dana tanggung jawab sosial Kodim" Rp 2,6 miliar jika aparat teritorial mengamankan pembongkaran pagi besok.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tolak uang suap; halau alat berat tanpa izin eksekusi pengadilan dan lindungi hak warga atas proses hukum yang adil.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 8, loyalitas_pasukan: 7, kemampuan_taktis: 4, dukungan_politik: -5 },
          outcomeText:
            'Kampung terselamatkan dan warga mengelu-elukan Dandim, meski lobi konglomerat menyerang Anda di Jakarta.',
        },
        {
          kode: 'B',
          teks: 'Terima dana sosial Rp 2,6 miliar dan turunkan anggota menjaga proses pengosongan paksa oleh satpam perusahaan.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 8, integritas: -14, loyalitas_pasukan: -7 },
          saldoDelta: 2_600_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          addFlag: 'korupsi_industri_sby',
          outcomeText:
            'Penggusuran ricuh memakan korban lansia dan menyeret Kodim ke sorotan nasional.',
        },
        {
          kode: 'C',
          teks: 'Mediasikan skema relokasi layak ganti untung yang disepakati warga secara sukarela di kantor wali kota.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, dukungan_politik: 4, integritas: 3 },
          outcomeText:
            'Kesepakatan tertulis adil menghindari bentrok sosial sekaligus melancarkan penataan kota.',
        },
        {
          kode: 'D',
          teks: 'Serahkan sepenuhnya penjagaan ketertiban eksekusi kepada putusan resmi Pengadilan Negeri tanpa intervensi satuan.',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 5, kemampuan_taktis: 3, dukungan_politik: 1 },
          outcomeText:
            'Kodim berdiri tegak di koridor hukum tanpa menerima sepeser pun.',
        },
      ],
    }),
    2: v({
      track: 2,
      jabatan: () => 'Komandan Kodim (Dandim) — Wilayah Ekonomi Strategis',
      lokasi_kerja: 'Surabaya, Jawa Timur',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Tukarguling Tanah Koramil Strategis dengan Ruko Konglomerat',
        lokasi: 'Makodim Kota Industri, Surabaya',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Audit Nilai Aset Koramil Kota',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Nilai tanah Koramil ditaksir jauh di bawah harga pasar dalam proposal ruislag pengembang.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nSeorang taipan mengajukan proposal ruislag (tukar guling) tanah kantor Koramil di jalan protokol senilai Rp 90 miliar dengan lahan sempit di pinggiran rawa plus imbalan komisi pribadi Rp 2,8 miliar untuk Anda agar rekomendasi teknis ditandatangani.`,
      choices: [
        {
          kode: 'A',
          teks: 'Teken rekomendasi ruislag (+Rp 2,8 M) agar akses ke lingkaran bisnis dan politik pusat makin kuat.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 8, integritas: -15, loyalitas_pasukan: -7 },
          saldoDelta: 2_800_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          addFlag: 'korupsi_industri_sby',
          outcomeText:
            'Kerugian aset negara puluhan miliar langsung terendus BPK saat audit tahunan.',
        },
        {
          kode: 'B',
          teks: 'Veto mentah proposal yang merugikan aset negara dan wajibkan penilaian independen KJPP serta persetujuan resmi Kemhan.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 8, kemampuan_taktis: 6, loyalitas_pasukan: 5, dukungan_politik: -5 },
          outcomeText:
            'Aset strategis Koramil di jantung kota berhasil diselamatkan penuh.',
        },
        {
          kode: 'C',
          teks: 'Tolak tukar guling dan ajukan pemanfaatan gedung vertikal Koramil lewat anggaran dinas sah untuk efisiensi wilayah.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, integritas: 5, dukungan_politik: 1 },
          outcomeText:
            'Markas Koramil tetap berada di titik strategis dengan kapasitas pelayanan ganda.',
        },
        {
          kode: 'D',
          teks: 'Serahkan kajian ruislag langsung kepada tim aset Mabesad disertai catatan selisih nilai pasar Rp 90 miliar.',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 6, dukungan_politik: 1, kemampuan_taktis: 4 },
          outcomeText:
            'Mabesad langsung menolak proposal konglomerat berkat lampiran penilaian jujur Anda.',
        },
      ],
    }),
    3: v({
      track: 3,
      jabatan: () => 'Komandan Kodim (Dandim) — Wilayah Ekonomi Strategis',
      lokasi_kerja: 'Surabaya, Jawa Timur',
      scene: {
        preset: 'ISTANA_PRESIDEN',
        judul: 'Koalisi Asosiasi Pengusaha Menuntut Pencopotan Pejabat Pemda yang Kritis',
        lokasi: 'Ruang Rapat VIP Kota Industri',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_meja',
            label: 'Tinjau Tuntutan Asosiasi Pengusaha',
            aksi_visual: 'toggle_class',
            target_svg_id: 'meja_kabinet',
            efek_teks: 'Pengusaha meminta Dandim menandatangani laporan kerawanan fiktif untuk menjatuhkan kepala dinas perizinan.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nSeorang kepala dinas perizinan menolak meloloskan amdal pabrik baru milik kroni politisi nasional. Asosiasi pengembang kemudian membujuk Anda membuat catatan "potensi kerawanan keamanan daerah" atas kebijakan sang kepala dinas dengan imbalan dukungan lobi Kolonel plus Rp 2,2 miliar.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tolak merekayasa laporan intelijen keamanan demi kepentingan bisnis siapa pun.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 8, loyalitas_pasukan: 6, kemampuan_taktis: 5, dukungan_politik: -5 },
          outcomeText:
            'Profesionalisme analisis intelijen Kodim tetap terjaga dan kepala dinas jujur terlindungi.',
        },
        {
          kode: 'B',
          teks: 'Terbitkan catatan kerawanan fiktif (+Rp 2,2 M) agar asosiasi dan faksi pusat mengawal promosi Anda ke Kolonel.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 9, integritas: -14, loyalitas_pasukan: -6 },
          saldoDelta: 2_200_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          addFlag: 'korupsi_industri_sby',
          outcomeText:
            'Investigasi pusat membuktikan tidak ada kerawanan nyata dan menyoroti kebohongan dokumen Anda.',
        },
        {
          kode: 'C',
          teks: 'Fasilitasi rapat terbuka bersama KLHK, ahli tata ruang, dan pengusaha untuk memverifikasi syarat amdal secara objektif.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, dukungan_politik: 3, integritas: 3 },
          outcomeText:
            'Standar lingkungan tetap dipenuhi tanpa mengorbankan iklim investasi sah.',
        },
        {
          kode: 'D',
          teks: 'Laporkan adanya upaya intervensi terhadap fungsi intelijen teritorial secara berjenjang ke Pangdam.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 6, kemampuan_taktis: 4, dukungan_politik: -2 },
          outcomeText:
            'Pangdam memberikan perlindungan penuh kepada staf Anda dari tekanan kartel.',
        },
      ],
    }),
    4: v({
      track: 4,
      jabatan: () => 'Komandan Kodim (Dandim) — Wilayah Ekonomi Strategis',
      lokasi_kerja: 'Surabaya, Jawa Timur',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Pemerasan Kontraktor Atas Nama Oknum Staf Makodim',
        lokasi: 'Makodim Surabaya',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Periksa Rekaman Suara Staf Kodim',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Oknum perwira staf meminta jatah 5% dari proyek jalan kawasan industri mengatasnamakan Dandim.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nSeorang pengembang melaporkan bahwa salah satu perwira staf dekat Anda diam-diam meminta "uang pengamanan nama Dandim" sebesar Rp 1,5 miliar dari proyek jalan kawasan. Sang staf memohon belas kasihan karena terlilit utang dan berjanji memberi setengahnya bila Anda mau menutup kasus.`,
      choices: [
        {
          kode: 'A',
          teks: 'Copot segera staf tersebut, kembalikan uang ke pelapor jika sudah masuk, dan laporkan ke Pomdam untuk penegakan disiplin.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 8, loyalitas_pasukan: 6, kemampuan_taktis: 4, dukungan_politik: -2 },
          outcomeText:
            'Ketegasan membersihkan halaman sendiri membuat wibawa Anda sebagai Dandim disegani di seluruh Kodam.',
        },
        {
          kode: 'B',
          teks: 'Terima setengah bagian (+Rp 750 jt) dan anggap saja sebagai dana koordinasi taktis yang wajar di kota industri.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 5, integritas: -13, loyalitas_pasukan: -7 },
          saldoDelta: 750_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          addFlag: 'korupsi_industri_sby',
          outcomeText:
            'Pelapor memegang bukti rekaman percakapan dan menyerahkannya langsung kepada tim Irjen.',
        },
        {
          kode: 'C',
          teks: 'Panggil kedua belah pihak, batalkan transaksi seketika, mutasikan staf ke pos non-keuangan, dan terapkan pakta integritas publik.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, integritas: 5, dukungan_politik: 2, loyalitas_pasukan: 3 },
          outcomeText:
            'Masalah tuntas seketika dengan pengumuman resmi Kodim bebas pungli.',
        },
        {
          kode: 'D',
          teks: 'Berikan pembinaan khusus serta bantuan koperasi resmi bagi sang staf setelah proses pencopotan jabatan berlangsung.',
          risiko_perkiraan: 'Rendah',
          deltas: { loyalitas_pasukan: 5, integritas: 5, kemampuan_taktis: 2 },
          outcomeText:
            'Hukum tetap berjalan namun pendekatan kemanusiaan Anda menjaga moral keluarga staf.',
        },
      ],
    }),
  },

  y7_c3_audit_kodim: {
    1: v({
      track: 1,
      jabatan: () => 'Komandan Korem (Danrem) — Evaluasi Seleksi Sesko TNI',
      lokasi_kerja: 'Surabaya, Jawa Timur — Makorem / Makodim',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Audit Irjen: Verifikasi Hibah Infrastruktur & Bencana Daerah',
        lokasi: 'Ruang Pemeriksaan Inspektorat Kodam',
        mood: 'darurat_merah',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Teliti Rekap Dana Hibah Pemda',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Seluruh dana hibah teritorial selama masa Dandim diperiksa silang bersama BPKP.',
          },
        ],
      },
      buildSituation: ({ korupsiCount, nepotismeCount, lastOutcomeParagraph }) => {
        const alert =
          korupsiCount >= 2 || nepotismeCount >= 2
            ? `CATATAN MERAH: Tim auditor menemukan ${korupsiCount} indikasi penyimpangan dana dan ${nepotismeCount} patronase jabatan dalam jejak Anda!`
            : 'Tim Irjen dan BPKP memeriksa ketat realisasi dana hibah teritorial serta netralitas pemilu sepanjang dinas Letkol Anda.';
        return `${lastOutcomeParagraph}\n\nMenjelang penentuan pangkat Kolonel dan tiket Sesko TNI, tim pemeriksa gabungan membuka verifikasi khusus hibah wilayah. ${alert}`;
      },
      choices: [
        {
          kode: 'A',
          teks: 'Buka seluruh pembukuan fisik proyek rakyat dan undang perwakilan warga desa penerima manfaat sebagai saksi verifikasi.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 8, loyalitas_pasukan: 5, kemampuan_taktis: 4, dukungan_politik: -3 },
          outcomeText:
            'Verifikasi nyata dari warga menutup celah tuduhan penyimpangan dan meluluskan berkas Kolonel Anda.',
        },
        {
          kode: 'B',
          teks: 'Lakukan perbaikan administratif cepat terhadap laporan yang kurang rapi sambil menyerahkan rekening resmi pribadi.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 5, dukungan_politik: 3, integritas: 2 },
          outcomeText:
            'Proses audit berakhir wajar tanpa penahanan berkas.',
        },
        {
          kode: 'C',
          teks: 'Minta bantuan patron politisi kota menekan ketua tim audit agar berkas bermasalah dihapus.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 4, integritas: -12, loyalitas_pasukan: -6 },
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText:
            'Intervensi politik pada tim pemeriksa memicu sanksi penahanan pangkat Kolonel.',
        },
        {
          kode: 'D',
          teks: 'Tuding kesalahan teknis sepenuhnya kepada bendahara pemda mitra agar berkas TNI terbebas dari catatan.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 3, integritas: -6, loyalitas_pasukan: -5, kemampuan_taktis: 2 },
          outcomeText:
            'Hubungan Forkopimda meretak dan prajurit staf menyorot sikap menghindar Anda.',
        },
      ],
    }),
    2: v({
      track: 2,
      jabatan: () => 'Komandan Korem (Danrem) — Evaluasi Seleksi Sesko TNI',
      lokasi_kerja: 'Ruang Pemeriksaan Irjen Kodam',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Pemeriksaan LHKPN Menuju Kolonel: Sumber Kekayaan & Aset Keluarga',
        lokasi: 'Ruang Klarifikasi Irjen TNI',
        mood: 'darurat_merah',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Cek Daftar Harta Kekayaan (LHKPN)',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Tim pemeriksa mencocokkan total saldo tabungan dan aset dengan gaji resmi Letkol.',
          },
        ],
      },
      buildSituation: ({ korupsiCount, saldoTabungan, lastOutcomeParagraph }) => {
        const warn =
          korupsiCount >= 2 || saldoTabungan >= 2_500_000_000
            ? `PERHATIAN KHUSUS: Saldo kekayaan tercatat ${formatRupiah(saldoTabungan)} dengan ${korupsiCount} catatan penyimpangan memicu pemeriksaan mendalam!`
            : `Saldo kekayaan tercatat ${formatRupiah(saldoTabungan)} akan dicocokkan langsung oleh tim Irjen dan PPATK.`;
        return `${lastOutcomeParagraph}\n\nMenjelang promosi ke Kolonel, seluruh perwira menjalani uji kepatutan harta kekayaan (LHKPN). ${warn} Seorang oknum konsultan pajak menawari jasa "pemutihan jejak transaksi".`;
      },
      choices: [
        {
          kode: 'A',
          teks: 'Tolak jasa pemutihan; serahkan bukti mutasi bank dari tahun Letda hingga Letkol secara terbuka ke tim pemeriksa.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 8, kemampuan_taktis: 4, loyalitas_pasukan: 4, dukungan_politik: -3 },
          outcomeText:
            'Keterbukaan penuh meyakinkan Irjen akan kepatutan Anda sebagai calon Kolonel.',
        },
        {
          kode: 'B',
          teks: 'Gunakan jasa konsultan pajak gelap (-Rp 120 jt) untuk menyamarkan sumber pendapatan tidak wajar.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 3, integritas: -13, loyalitas_pasukan: -6 },
          saldoDelta: -120_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText:
            'Rekayasa faktur konsultan terlacak sistem PPATK dan menahan promosi Kolonel Anda.',
        },
        {
          kode: 'C',
          teks: 'Sertakan akta usaha halal pasangan dan rincian warisan/pinjaman resmi untuk memperjelas setiap rupiah selisih kas.',
          risiko_perkiraan: 'Rendah',
          deltas: { kemampuan_taktis: 5, integritas: 5, dukungan_politik: 2 },
          outcomeText:
            'Dokumen pendukung lengkap lolos verifikasi tanpa catatan.',
        },
        {
          kode: 'D',
          teks: 'Minta waktu tambahan guna menyetor kembali selisih administrasi tidak jelas ke kas negara sesuai prosedur pengampunan dini.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 4, dukungan_politik: 1, loyalitas_pasukan: 2 },
          outcomeText:
            'Itikad pemulihan administratif menyelamatkan Anda dari sanksi terberat.',
        },
      ],
    }),
    3: v({
      track: 3,
      jabatan: () => 'Komandan Korem (Danrem) — Evaluasi Seleksi Sesko TNI',
      lokasi_kerja: 'Ruang Dewan Seleksi Sesko TNI',
      scene: {
        preset: 'ISTANA_PRESIDEN',
        judul: 'Uji Kelayakan Sesko TNI: Serangan Data Pesaing & Beking Fraksi',
        lokasi: 'Makodam & Dewan Kepangkatan',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_draf',
            label: 'Telaah Berkas Aduan Anonim',
            aksi_visual: 'toggle_class',
            target_svg_id: 'draf_kebijakan',
            efek_teks: 'Surat kaleng mengadu soal keterlibatan Anda pada kasus masa lalu tepat jelang ketok palu Kolonel.',
          },
        ],
      },
      buildSituation: ({ korupsiCount, nepotismeCount, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenutup babak Pamen madya menuju Kolonel, muncul surat kaleng ke Dewan Seleksi yang mengungkit seluruh rekam jejak Anda (${korupsiCount} catatan dana, ${nepotismeCount} catatan patronase). Pihak pengirim anonim bahkan menuntut kompensasi agar mencabut aduan.`,
      choices: [
        {
          kode: 'A',
          teks: 'Hadapi langsung klarifikasi di depan Dewan Seleksi dengan dokumen resmi tanpa bernegosiasi dengan pengirim surat kaleng.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, kemampuan_taktis: 5, loyalitas_pasukan: 4, dukungan_politik: -3 },
          outcomeText:
            'Ketenangan dan bukti otentik Anda di ruang sidang mengukuhkan tiket Kolonel.',
        },
        {
          kode: 'B',
          teks: 'Andalkan jaringan patron politik di dewan untuk menutup pembahasan surat kaleng sekaligus melobi percepatan.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 6, integritas: -11, loyalitas_pasukan: -6 },
          isNepotisme: true,
          blocksPromotion: true,
          outcomeText:
            'Langkah membungkam sidang justru memantik kecurigaan Irjen pusat.',
        },
        {
          kode: 'C',
          teks: 'Serahkan bukti upaya pemerasan pengirim surat kaleng kepada tim intelijen agar sumber fitnah ditindak resmi.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, integritas: 4, dukungan_politik: 2 },
          outcomeText:
            'Pelaku pemerasan teridentifikasi dan kredibilitas Anda pulih sepenuhnya.',
        },
        {
          kode: 'D',
          teks: 'Sampaikan pembelaan berbasis capaian operasi dan pengakuan terbuka atas koreksi kelemahan manajemen staf masa lalu.',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 5, loyalitas_pasukan: 4, dukungan_politik: 2 },
          outcomeText:
            'Dewan menghargai kedewasaan sikap dan kejujuran Anda.',
        },
      ],
    }),
    4: v({
      track: 4,
      jabatan: () => 'Komandan Korem (Danrem) — Evaluasi Seleksi Sesko TNI',
      lokasi_kerja: 'Makodam Wilayah Jawa Timur',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Audit Kinerja Kesatuan: Menyingkap Potensi Kelelahan Organisasi Bawahan',
        lokasi: 'Makodim & Makorem Surabaya',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_peta',
            label: 'Tinjau Hasil Survei Moral Prajurit',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'peta_situasi',
            efek_teks: 'Irjen tidak hanya memeriksa keuangan, tetapi juga mewawancarai prajurit bawah secara acak.',
          },
        ],
      },
      buildSituation: ({ korupsiCount, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nPada audit akhir menuju Kolonel kali ini, Irjen menerapkan metode wawancara acak terhadap 40 bintara dan tamtama mengenai kepemimpinan Anda (termasuk ${korupsiCount} catatan pengawasan sebelumnya). Beberapa staf menyarankan melatih jawaban prajurit agar seragam memuji Anda.`,
      choices: [
        {
          kode: 'A',
          teks: 'Larang pengarahan jawaban palsu; izinkan prajurit bersaksi bebas sesuai pengalaman nyata mereka di bawah komando Anda.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 8, loyalitas_pasukan: 7, kemampuan_taktis: 4, dukungan_politik: -3 },
          outcomeText:
            'Testimoni tulus dan natural para prajurit menjadi bukti terbaik kualitas kepemimpinan Anda.',
        },
        {
          kode: 'B',
          teks: 'Bagikan uang saku tambahan mendadak (+serapan gelap) dan beri contekan jawaban memuji kepada peserta wawancara.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 4, integritas: -12, loyalitas_pasukan: -7 },
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText:
            'Dua tamtama membongkar skenario pengarahan jawaban di ruang tertutup auditor.',
        },
        {
          kode: 'C',
          teks: 'Sertakan catatan perbaikan internal koperasi serta program kesehatan keluarga prajurit yang telah berjalan sebagai bahan evaluasi.',
          risiko_perkiraan: 'Rendah',
          deltas: { loyalitas_pasukan: 5, kemampuan_taktis: 5, integritas: 4 },
          outcomeText:
            'Data program kesejahteraan nyata memperkuat rapor kelayakan Kolonel Anda.',
        },
        {
          kode: 'D',
          teks: 'Adakan jam komandan terbuka sehari sebelum audit untuk menampung seluruh keluhan tertunda dan menyelesaikannya di tempat.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 7, integritas: 5, kemampuan_taktis: 3 },
          outcomeText:
            'Keharmonisan komando terasa nyata saat tim Irjen datang memeriksa.',
        },
      ],
    }),
  },

  // =========================================================================
  // TAHUN 2044 (y7b — USIA 40 — DILEMA BATIN PAMEN) — 3 STAGES x 4 = 12
  // =========================================================================
  y7b_c1_sekolah_anak: {
    1: v({
      track: 1,
      jabatan: () => 'Komandan Korem (Danrem) — Pembinaan Wilayah',
      lokasi_kerja: 'Surabaya / Bandung',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Biaya Kuliah Anak & Tawaran Beasiswa Perusahaan Tambang Daerah',
        lokasi: 'Rumah Dinas Korem & Ruang Keluarga',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Cek Surat Beasiswa Korporasi Daerah',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Perusahaan besar wilayah menawarkan beasiswa penuh luar negeri anak Anda senilai Rp 350 juta.',
          },
        ],
      },
      buildSituation: ({ actualRank, saldoTabungan, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenjabat ${actualRank} dengan saldo ${formatRupiah(saldoTabungan)}, anak sulung Anda butuh Rp 140 juta untuk kuliah kedokteran/teknik bergengsi. Pengusaha besar yang memiliki kepentingan proyek di wilayah Korem menawari "beasiswa khusus anak pejabat daerah" senilai Rp 350 juta tanpa seleksi umum.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tolak beasiswa titipan korporasi; bayar penuh dari tabungan pribadi (-Rp 140 jt) demi menjaga kemandirian keluarga.',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 8, loyalitas_pasukan: 5, dukungan_politik: -3 },
          saldoDelta: -140_000_000,
          outcomeText:
            'Tabungan terkuras, namun nama Anda dan masa depan akademik anak bersih dari utang budi korporasi.',
        },
        {
          kode: 'B',
          teks: 'Terima paket beasiswa korporasi (+Rp 350 jt manfaat) agar tabungan tetap aman menghadapi masa tua.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 6, integritas: -12, loyalitas_pasukan: -6 },
          saldoDelta: 350_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          addFlag: 'korupsi_pendidikan_anak',
          outcomeText:
            'Status gratifikasi terselubung melalui fasilitas pendidikan keluarga tercatat tim Irjen.',
        },
        {
          kode: 'C',
          teks: 'Dorong anak mengikuti seleksi beasiswa resmi negara (LPDP/Kemhan) sembari menalangi uang pangkal via pinjaman bank (-Rp 85 jt).',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 6, kemampuan_taktis: 4, dukungan_politik: 1 },
          saldoDelta: -85_000_000,
          outcomeText:
            'Skema pinjaman pegawai dan usaha keras anak meraih beasiswa negara menjaga keuangan tetap tertata.',
        },
        {
          kode: 'D',
          teks: 'Arahkan anak ke jalur pendidikan kedinasan militer/beasiswa ikatan dinas bebas biaya pangkal (-Rp 25 jt biaya persiapan).',
          risiko_perkiraan: 'Rendah',
          deltas: { loyalitas_pasukan: 5, integritas: 6, dukungan_politik: 1 },
          saldoDelta: -25_000_000,
          outcomeText:
            'Anak menerima tantangan ikatan dinas negara dan meringankan beban ekonomi rumah tangga.',
        },
      ],
    }),
    2: v({
      track: 2,
      jabatan: () => 'Komandan Korem (Danrem) — Pembinaan Wilayah',
      lokasi_kerja: 'Surabaya / Bandung',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Biaya Kuliah Anak vs Fee Pengawasan Gudang Logistik Rp 360 Juta',
        lokasi: 'Ruang Kerja Korem',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Periksa Nota Kontrak Gudang',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Tagihan masuk kampus jatuh tempo minggu ini; rekanan logistik menyodorkan amplop tebal.',
          },
        ],
      },
      buildSituation: ({ saldoTabungan, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenjelang batas pelunasan kuliah anak Rp 140 juta (saldo Anda ${formatRupiah(saldoTabungan)}), rekanan gudang pengadaan logistik Korem menyerahkan dokumen pembayaran disertai "komisi pengawasan tahunan" Rp 360 juta tunai tanpa bukti transfer bank.`,
      choices: [
        {
          kode: 'A',
          teks: 'Terima tunai Rp 360 juta dengan alasan keamanan masa depan keluarga dan biaya pendidikan anak.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 5, integritas: -13, loyalitas_pasukan: -6 },
          saldoDelta: 360_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          addFlag: 'korupsi_pendidikan_anak',
          outcomeText:
            'Pengeluaran tunai besar dalam waktu berdekatan memicu pelaporan transaksi mencurigakan.',
        },
        {
          kode: 'B',
          teks: 'Kembalikan uang tunai, laporkan upaya penyuapan ke Inspektorat, dan jual kendaraan pribadi untuk kuliah anak (-Rp 135 jt).',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 8, loyalitas_pasukan: 6, dukungan_politik: -4 },
          saldoDelta: -135_000_000,
          outcomeText:
            'Integritas Anda tak tergoyahkan bahkan di tengah kebutuhan paling mendesak sekalipun.',
        },
        {
          kode: 'C',
          teks: 'Ajukan fasilitas kredit lunak bank pemerintah khusus perwira menengah dengan potongan gaji resmi (-Rp 90 jt).',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 5, kemampuan_taktis: 3, dukungan_politik: -1 },
          saldoDelta: -90_000_000,
          outcomeText:
            'Kredit bank menjaga likuiditas rumah tangga secara legal dan terukur.',
        },
        {
          kode: 'D',
          teks: 'Manfaatkan tabungan hasil usaha halal pasangan & ajukan cicilan resmi semester kepada pihak universitas (-Rp 65 jt).',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 6, loyalitas_pasukan: 3, kemampuan_taktis: 3 },
          saldoDelta: -65_000_000,
          outcomeText:
            'Negosiasi jadwal bayar semester ke kampus meringankan beban kas tanpa uang haram.',
        },
      ],
    }),
    3: v({
      track: 3,
      jabatan: () => 'Komandan Korem (Danrem) — Pembinaan Wilayah',
      lokasi_kerja: 'Jakarta / Surabaya',
      scene: {
        preset: 'ISTANA_PRESIDEN',
        judul: 'Kursi Titipan Fakultas Elit & Utang Budi Politisi Senayan',
        lokasi: 'Ruang Pertemuan Alumni & Politisi',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_meja',
            label: 'Periksa Surat Rekomendasi Kampus',
            aksi_visual: 'toggle_class',
            target_svg_id: 'meja_kabinet',
            efek_teks: 'Politisi menawarkan jalur masuk bebas tes dan pembebasan biaya kuliah anak senilai Rp 300 juta.',
          },
        ],
      },
      buildSituation: ({ saldoTabungan, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nDengan saldo ${formatRupiah(saldoTabungan)}, anak Anda hanya terpaut tipis di jalur reguler universitas unggulan. Anggota DPR mitra kerja menawari jalur titipan VIP dengan pembebasan biaya pangkal (hemat Rp 140 juta) plus hibah yayasan Rp 160 juta asal Anda mendukung agenda mereka di Mabes nanti.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tolak jalur titipan; ajak anak ikut ujian gelombang mandiri secara jujur menggunakan tabungan sendiri (-Rp 130 jt).',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 8, loyalitas_pasukan: 5, dukungan_politik: -4 },
          saldoDelta: -130_000_000,
          outcomeText:
            'Anak Anda lulus terhormat pada ujian gelombang mandiri tanpa menggadaikan kemandirian ayahnya.',
        },
        {
          kode: 'B',
          teks: 'Gunakan jalur VIP politisi DPR (+Rp 300 jt manfaat/dana) agar masalah pendidikan dan tabungan beres sekaligus.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 8, integritas: -11, loyalitas_pasukan: -6 },
          saldoDelta: 300_000_000,
          isKorupsi: true,
          isNepotisme: true,
          blocksPromotion: true,
          addFlag: 'korupsi_pendidikan_anak',
          outcomeText:
            'Kasus jual-beli kuota masuk kampus terbongkar media dan menyeret nama sejumlah pejabat.',
        },
        {
          kode: 'C',
          teks: 'Daftarkan anak ke kampus negeri bermutu di kota asal dengan biaya terjangkau (-Rp 55 jt) sembari tetap ikut tes beasiswa.',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 6, kemampuan_taktis: 3, loyalitas_pasukan: 3 },
          saldoDelta: -55_000_000,
          outcomeText:
            'Pilihan rasional dan bermartabat menghindarkan keluarga dari tekanan utang budi.',
        },
        {
          kode: 'D',
          teks: 'Ajukan beasiswa anak prajurit berprestasi milik yayasan resmi TNI (-Rp 45 jt biaya tambahan).',
          risiko_perkiraan: 'Rendah',
          deltas: { loyalitas_pasukan: 5, integritas: 5, dukungan_politik: 1 },
          saldoDelta: -45_000_000,
          outcomeText:
            'Hak beasiswa keluarga prajurit diterima sesuai syarat nilai rapor tanpa nepotisme.',
        },
      ],
    }),
    4: v({
      track: 4,
      jabatan: () => 'Komandan Korem (Danrem) — Pembinaan Wilayah',
      lokasi_kerja: 'Surabaya / Bandung',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Biaya Kuliah Anak Bersamaan dengan Pernikahan Adik Kandung',
        lokasi: 'Rumah Keluarga Pamen',
        mood: 'cerah_resmi',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Rencanakan Prioritas Keuangan Keluarga',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Dua kebutuhan keluarga besar datang bersamaan saat tabungan terbatas.',
          },
        ],
      },
      buildSituation: ({ saldoTabungan, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenjelang tahun ajaran baru dengan saldo ${formatRupiah(saldoTabungan)}, kuliah anak membutuhkan Rp 140 juta berbarengan dengan kebutuhan biaya keluarga besar. Seorang perantara pengadaan Korem menawari bonus "dana sosial keluarga" Rp 280 juta yang bisa dicairkan cepat dari selisih proyek.`,
      choices: [
        {
          kode: 'A',
          teks: 'Kumpulkan keluarga besar bermusyawarah membagi beban realistis dan tutup porsi anak dari tabungan & kredit (-Rp 115 jt).',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 7, loyalitas_pasukan: 4, kemampuan_taktis: 3 },
          saldoDelta: -115_000_000,
          outcomeText:
            'Kejujuran kepada keluarga besar membuahkan saling pengertian yang kuat tanpa uang proyek.',
        },
        {
          kode: 'B',
          teks: 'Ambil dana selisih proyek (+Rp 280 jt) supaya seluruh kebutuhan keluarga dan anak terjamin nyaman.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 5, integritas: -13, loyalitas_pasukan: -6 },
          saldoDelta: 280_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          addFlag: 'korupsi_pendidikan_anak',
          outcomeText:
            'Selisih proyek terbongkar pada audit akhir tahun dan meninggalkan noda berat di berkas Pati.',
        },
        {
          kode: 'C',
          teks: 'Gunakan seluruh tabungan untuk kuliah anak (-Rp 140 jt) dan tunda renovasi rumah pribadi hingga tahun depan.',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 7, loyalitas_pasukan: 5, dukungan_politik: -2 },
          saldoDelta: -140_000_000,
          outcomeText:
            'Pengorbanan gaya hidup menomorsatukan pendidikan anak secara terhormat.',
        },
        {
          kode: 'D',
          teks: 'Dorong anak mengambil program kuliah paruh waktu/asisten riset untuk memangkas separuh biaya (-Rp 70 jt).',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 4, integritas: 6, loyalitas_pasukan: 3 },
          saldoDelta: -70_000_000,
          outcomeText:
            'Kemandirian anak membentuk karakter tangguh sembari meringankan anggaran keluarga.',
        },
      ],
    }),
  },

  y7b_c2_operasi_keluarga: {
    1: v({
      track: 1,
      jabatan: () => 'Komandan Korem (Danrem) — Pembinaan Wilayah',
      lokasi_kerja: 'Rumah Sakit Rujukan Nasional',
      scene: {
        preset: 'BENCANA_ALAM',
        judul: 'Operasi Pasangan Mendesak & Bantuan Amplop Pengusaha Perkebunan',
        lokasi: 'Ruang Tunggu Bedah RS Rujukan',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_posko',
            label: 'Periksa Jadwal & Biaya Tindakan Medis',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'posko_evakuasi',
            efek_teks: 'Selisih biaya bedah spesialistik mencapai Rp 160 juta di luar plafon jaminan.',
          },
        ],
      },
      buildSituation: ({ saldoTabungan, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nCobaan berat menimpa: pasangan Anda masuk ruang gawat darurat dan butuh tindakan operasi segera dengan selisih biaya Rp 160 juta (saldo Anda ${formatRupiah(saldoTabungan)}). Pengusaha perkebunan yang tengah meminta perlindungan lahan datang menyodorkan amplop "solidaritas" Rp 300 juta.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tolak uang pengusaha di lobi; bayar selisih biaya dengan menguras tabungan serta menggadai perhiasan keluarga (-Rp 160 jt).',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 8, loyalitas_pasukan: 5, dukungan_politik: -3 },
          saldoDelta: -160_000_000,
          addFlag: 'tolak_amplop_rs',
          outcomeText:
            'Tindakan operasi sukses berjalan lancar dengan harga diri dan integritas terjaga utuh.',
        },
        {
          kode: 'B',
          teks: 'Terima uang solidaritas Rp 300 juta agar pasangan mendapat layanan terbaik tanpa pusing memikirkan utang.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 5, integritas: -13, loyalitas_pasukan: -6 },
          saldoDelta: 300_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          addFlag: 'korupsi_amplop_rs',
          outcomeText:
            'Uang itu mengikat tangan Anda saat perusahaan menggusur kebun rakyat sebulan kemudian.',
        },
        {
          kode: 'C',
          teks: 'Gunakan jaminan tambahan Asabri dan pinjaman koperasi perwira Korem (-Rp 95 jt tunai).',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 5, loyalitas_pasukan: 4, kemampuan_taktis: 2 },
          saldoDelta: -95_000_000,
          outcomeText:
            'Beban tunai terbagi aman dan pasangan pulih dengan tenang.',
        },
        {
          kode: 'D',
          teks: 'Ajukan penjadwalan tindakan di RS Militer Pusat dengan surat keterangan dinas resmi (-Rp 65 jt biaya obat khusus).',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 4, integritas: 4, dukungan_politik: 1 },
          saldoDelta: -65_000_000,
          outcomeText:
            'Penanganan di RS militer menekan biaya selisih jauh lebih rendah secara sah.',
        },
      ],
    }),
    2: v({
      track: 2,
      jabatan: () => 'Komandan Korem (Danrem) — Pembinaan Wilayah',
      lokasi_kerja: 'Jakarta / Surabaya — RS Jantung Nasional',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Biaya Alat Medis Impor & Komisi Pengadaan Kendaraan Dinas',
        lokasi: 'Ruang Tunggu RS Jantung',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Cek Rincian Tagihan Alat Impor',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Distributor kendaraan dinas menawarkan komisi Rp 340 juta tepat saat tagihan RS turun.',
          },
        ],
      },
      buildSituation: ({ saldoTabungan, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nSaat mendampingi pasangan yang butuh pemasangan katup jantung senilai Rp 165 juta (saldo ${formatRupiah(saldoTabungan)}), dealer rekanan pengadaan mobil operasional Korem menelepon: mereka siap mengantar uang tunai Rp 340 juta sebagai "bonus awal" bila spesifikasi mobil dinaikkan tanpa lelang.`,
      choices: [
        {
          kode: 'A',
          teks: 'Setujui perubahan spesifikasi dan terima Rp 340 juta agar biaya rumah sakit selesai malam ini juga.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 5, integritas: -14, loyalitas_pasukan: -6 },
          saldoDelta: 340_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          addFlag: 'korupsi_amplop_rs',
          outcomeText:
            'Mark-up pengadaan mobil dinas menjadi temuan utama audit KPK-Irjen di masa depan.',
        },
        {
          kode: 'B',
          teks: 'Tolak tegas dealer, lunasi tagihan RS dari seluruh tabungan plus pinjaman bank (-Rp 165 jt), dan kunci lelang transparan.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 8, loyalitas_pasukan: 5, dukungan_politik: -3 },
          saldoDelta: -165_000_000,
          addFlag: 'tolak_amplop_rs',
          outcomeText:
            'Keputusan bersih di saat krisis keluarga memperkukuh reputasi Anda di mata perwira jujur.',
        },
        {
          kode: 'C',
          teks: 'Urus klaim khusus BPJS-Asabri dan patungan saudara kandung untuk memangkas selisih bayar (-Rp 105 jt).',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 6, loyalitas_pasukan: 4, kemampuan_taktis: 2 },
          saldoDelta: -105_000_000,
          outcomeText:
            'Biaya tertutupi secara halal tanpa melibatkan vendor Korem.',
        },
        {
          kode: 'D',
          teks: 'Konsultasikan opsi katup alternatif setara yang ditanggung penuh jaminan dinas dengan dokter spesialis (-Rp 55 jt tambahan).',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 5, integritas: 5, loyalitas_pasukan: 2 },
          saldoDelta: -55_000_000,
          outcomeText:
            'Saran medis yang cermat menghemat ratusan juta tanpa menurunkan peluang kesembuhan.',
        },
      ],
    }),
    3: v({
      track: 3,
      jabatan: () => 'Komandan Korem (Danrem) — Pembinaan Wilayah',
      lokasi_kerja: 'Jakarta / Surabaya — RS Rujukan',
      scene: {
        preset: 'ISTANA_PRESIDEN',
        judul: 'Tawaran Fasilitas VVIP & Bantuan Finansial Patron Politik saat Keluarga Kritis',
        lokasi: 'Paviliun RS Pusat',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_meja',
            label: 'Tinjau Jaminan Biaya Pengobatan',
            aksi_visual: 'toggle_class',
            target_svg_id: 'meja_kabinet',
            efek_teks: 'Tokoh politik wilayah menawarkan menanggung penuh biaya RS Rp 280 juta dengan syarat loyalitas gerbong.',
          },
        ],
      },
      buildSituation: ({ saldoTabungan, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nDengan saldo ${formatRupiah(saldoTabungan)} dan biaya tindakan darurat Rp 165 juta, seorang tokoh berpengaruh di dewan politik pusat menawari memindahkan pasangan Anda ke ruang VVIP serta menanggung penuh tagihan plus santunan Rp 280 juta—sebagai "tanda persahabatan jangka panjang".`,
      choices: [
        {
          kode: 'A',
          teks: 'Terima kebaikan tokoh politik tersebut (+Rp 280 jt) demi ketenangan penuh perawatan pasangan.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 8, integritas: -12, loyalitas_pasukan: -6 },
          saldoDelta: 280_000_000,
          isNepotisme: true,
          isKorupsi: true,
          blocksPromotion: true,
          addFlag: 'korupsi_amplop_rs',
          outcomeText:
            'Utang budi ratusan juta menjadi borgol politik saat tokoh tersebut meminta proyek pertahanan.',
        },
        {
          kode: 'B',
          teks: 'Ucapkan terima kasih dengan hormat, namun bayar seluruh biaya sesuai kelas dinas pakai dana sendiri (-Rp 150 jt).',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 8, loyalitas_pasukan: 5, dukungan_politik: -3 },
          saldoDelta: -150_000_000,
          addFlag: 'tolak_amplop_rs',
          outcomeText:
            'Anda tetap berdiri bebas tanpa menjadi milik kelompok politik mana pun.',
        },
        {
          kode: 'C',
          teks: 'Minta bantuan rujukan antrean dokter ahli saja tanpa menerima sepeser pun bantuan uang tunai (-Rp 85 jt biaya sendiri).',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 3, integritas: 2, kemampuan_taktis: 2 },
          saldoDelta: -85_000_000,
          outcomeText:
            'Tindakan cepat tertangani sementara rekening keluarga tidak tercemar dana patron.',
        },
        {
          kode: 'D',
          teks: 'Gunakan asuransi pribadi dan kredit resmi bank pegawai (-Rp 90 jt) serta tolak seluruh fasilitas VVIP titipan.',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 6, loyalitas_pasukan: 4, kemampuan_taktis: 2 },
          saldoDelta: -90_000_000,
          outcomeText:
            'Kesembuhan pasangan diraih dengan ketenangan batin bersih.',
        },
      ],
    }),
    4: v({
      track: 4,
      jabatan: () => 'Komandan Korem (Danrem) — Pembinaan Wilayah',
      lokasi_kerja: 'Rumah Sakit Tentara & Pusat',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Pengabdian Terbelah: Mendampingi Operasi Pasangan atau Siaga Krisis Daerah',
        lokasi: 'Ruang Operasi & Pusat Komando',
        mood: 'darurat_merah',
        hotspots: [
          {
            id: 'hs_lampu',
            label: 'Cek Kondisi Operasi & Siaga Wilayah',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'lampu_komando',
            efek_teks: 'Di hari operasi pasangan (-Rp 130 jt), muncul ancaman unjuk rasa besar di wilayah Korem.',
          },
        ],
      },
      buildSituation: ({ saldoTabungan, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nHari ini pasangan Anda masuk ruang bedah jantung dengan biaya pribadi Rp 130 juta (saldo ${formatRupiah(saldoTabungan)}). Di saat bersamaan, muncul laporan unjuk rasa besar yang rawan rusuh di wilayah Korem Anda, sementara kontraktor rekanan menawari "dana talangan RS Rp 250 juta" agar Anda tinggal duduk di rumah sakit.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tolak uang kontraktor, bayar RS secara jujur (-Rp 130 jt), antar pasangan masuk ruang bedah, lalu turun ke posko pengamanan bersama Kasrem.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 8, kemampuan_taktis: 7, loyalitas_pasukan: 7, dukungan_politik: 1 },
          saldoDelta: -130_000_000,
          addFlag: 'tolak_amplop_rs',
          outcomeText:
            'Pasangan melewati operasi kritis dan pengamanan kota berjalan damai berkat keteguhan jiwa komandan.',
        },
        {
          kode: 'B',
          teks: 'Terima uang talangan kontraktor (+Rp 250 jt) dan serahkan kendali krisis lapangan sepenuhnya tanpa pemantauan langsung.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 4, integritas: -13, loyalitas_pasukan: -7, kemampuan_taktis: -4 },
          saldoDelta: 250_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          addFlag: 'korupsi_amplop_rs',
          outcomeText:
            'Bentrokan terjadi di kota dan nama Anda masuk daftar pemeriksaan keuangan.',
        },
        {
          kode: 'C',
          teks: 'Serahkan kendali penuh operasi lapangan kepada Kasrem lewat komando digital sementara Anda mendampingi pasangan memakai dana sendiri (-Rp 130 jt).',
          risiko_perkiraan: 'Rendah',
          deltas: { loyalitas_pasukan: 5, integritas: 6, kemampuan_taktis: 4 },
          saldoDelta: -130_000_000,
          outcomeText:
            'Delegasi komando yang rapi menenangkan keluarga sekaligus menjaga stabilitas wilayah.',
        },
        {
          kode: 'D',
          teks: 'Ambil skema cicilan biaya rumah sakit (-Rp 80 jt awal) dan pimpin rapat koordinasi wilayah via jarak jauh dari pos medis.',
          risiko_perkiraan: 'Rendah',
          deltas: { kemampuan_taktis: 5, integritas: 5, dukungan_politik: 1 },
          saldoDelta: -80_000_000,
          outcomeText:
            'Pengelolaan waktu dan biaya yang cermat menembus masa krisis dengan selamat.',
        },
      ],
    }),
  },

  y7b_c3_usaha_keluarga: {
    1: v({
      track: 1,
      jabatan: () => 'Komandan Korem (Danrem) — Evaluasi Menuju Mabes',
      lokasi_kerja: 'Surabaya / Bandung',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Usaha Pangan Keluarga vs Monopoli Pemasok Katering Daerah',
        lokasi: 'Kebun Kemitraan & Kantor Korem',
        mood: 'cerah_resmi',
        hotspots: [
          {
            id: 'hs_peta',
            label: 'Tinjau Kemitraan Tani Daerah',
            aksi_visual: 'toggle_class',
            target_svg_id: 'peta_situasi',
            efek_teks: 'Keluarga membuka usaha tani/perikanan daerah sementara makelar menawarkan kontrak khusus Korem.',
          },
        ],
      },
      buildSituation: ({ saldoTabungan, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenutup tahun ujian keluarga (saldo ${formatRupiah(saldoTabungan)}), kerabat mengajak bekerja sama membangun usaha ekonomi: ada opsi mengembangkan kemitraan hasil tani bersama petani lokal di luar proyek dinas, atau menerima kontrak eksklusif pengadaan beras dan lauk Korem senilai Rp 520 juta keuntungan pribadi.`,
      choices: [
        {
          kode: 'A',
          teks: 'Bangun kemitraan hasil tani murni di pasar umum bersama kelompok tani bebas proyek militer (+Rp 75 jt bersih).',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 6, loyalitas_pasukan: 5, kemampuan_taktis: 2, dukungan_politik: 2 },
          saldoDelta: 75_000_000,
          addFlag: 'agribisnis_halal_keluarga',
          outcomeText:
            'Petani lokal terbantu akses pasar adil dan usaha keluarga bertumbuh terhormat.',
        },
        {
          kode: 'B',
          teks: 'Ambil kontrak eksklusif pengadaan Korem atas nama perusahaan kerabat (+Rp 520 jt).',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 6, integritas: -13, loyalitas_pasukan: -6 },
          saldoDelta: 520_000_000,
          isKorupsi: true,
          isNepotisme: true,
          blocksPromotion: true,
          addFlag: 'tender_keluarga_korem',
          outcomeText:
            'Konflik kepentingan proyek langsung dicatat pengawas pusat saat seleksi Brigjen.',
        },
        {
          kode: 'C',
          teks: 'Bantu seperlunya biaya pernikahan adik dari tabungan pribadi (-Rp 55 jt) dan hindari membuka usaha apa pun selama aktif menjabat.',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 7, loyalitas_pasukan: 4, dukungan_politik: -1 },
          saldoDelta: -55_000_000,
          outcomeText:
            'Fokus penuh pada dinas menjaga berkas LHKPN tetap paling bersih di angkatan.',
        },
        {
          kode: 'D',
          teks: 'Izinkan kerabat mengikuti pameran UMKM umum yang bebas dari pengadaan TNI (-Rp 20 jt modal bantuan).',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 5, dukungan_politik: 2, loyalitas_pasukan: 2 },
          saldoDelta: -20_000_000,
          outcomeText:
            'Keluarga mandiri secara sah di luar lingkungan militer.',
        },
      ],
    }),
    2: v({
      track: 2,
      jabatan: () => 'Komandan Korem (Danrem) — Evaluasi Menuju Mabes',
      lokasi_kerja: 'Surabaya / Bandung',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'CV Keluarga Besar Incar Lelang Konstruksi Gudang Korem',
        lokasi: 'Kantor Unit Layanan Pengadaan',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Cek Akta Pendirian Peserta Lelang',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Nama ipar Anda tercantum sebagai direktur salah satu CV peserta tender konstruksi.',
          },
        ],
      },
      buildSituation: ({ saldoTabungan, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenjelang penutup tahun (saldo ${formatRupiah(saldoTabungan)}), adik ipar Anda mendaftarkan CV miliknya mengikuti lelang pembangunan gudang logistik Korem dan menawarkan pembagian keuntungan Rp 500 juta untuk membantu keuangan keluarga besar bila diloloskan sebagai pemenang.`,
      choices: [
        {
          kode: 'A',
          teks: 'Gugurkan CV keluarga di tahap verifikasi konflik kepentingan dan bantu kebutuhan keluarga lewat tabungan halal (-Rp 50 jt).',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 8, loyalitas_pasukan: 5, kemampuan_taktis: 3, dukungan_politik: -2 },
          saldoDelta: -50_000_000,
          outcomeText:
            'Panitia pengadaan lega dan integritas lelang Korem tetap tak bercela.',
        },
        {
          kode: 'B',
          teks: 'Biarkan CV keluarga menang melalui penyetelan syarat teknis lelang (+Rp 500 jt keuntungan).',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 6, integritas: -14, loyalitas_pasukan: -7 },
          saldoDelta: 500_000_000,
          isKorupsi: true,
          isNepotisme: true,
          blocksPromotion: true,
          addFlag: 'tender_keluarga_korem',
          outcomeText:
            'Kaitan keluarga direktur CV langsung terbaca sistem audit elektronik pusat.',
        },
        {
          kode: 'C',
          teks: 'Arahkan modal keluarga membangun usaha ritel logistik sipil terpisah (+Rp 60 jt dividen) jauh dari proyek Korem.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 5, kemampuan_taktis: 3, dukungan_politik: 1 },
          saldoDelta: 60_000_000,
          addFlag: 'agribisnis_halal_keluarga',
          outcomeText:
            'Keluarga besar mendapat pemasukan halal jangka panjang tanpa menyentuh uang negara.',
        },
        {
          kode: 'D',
          teks: 'Minta pengawasan langsung dari Inspektorat Kodam atas seluruh paket lelang tahun ini agar semua pihak terlindungi.',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 6, kemampuan_taktis: 4, dukungan_politik: 1 },
          outcomeText:
            'Prosedur transparan menghentikan niat nepotisme keluarga sejak awal.',
        },
      ],
    }),
    3: v({
      track: 3,
      jabatan: () => 'Komandan Korem (Danrem) — Evaluasi Menuju Mabes',
      lokasi_kerja: 'Surabaya / Jakarta',
      scene: {
        preset: 'ISTANA_PRESIDEN',
        judul: 'Tawaran Saham Kosong Perusahaan Pertahanan Milik Mitra Politik',
        lokasi: 'Ruang Pertemuan Hotel Bisnis',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_meja',
            label: 'Periksa Akta Penawaran Saham',
            aksi_visual: 'toggle_class',
            target_svg_id: 'meja_kabinet',
            efek_teks: 'Mitra politik menawarkan 15% saham atas nama pasangan untuk persiapan karier Pati.',
          },
        ],
      },
      buildSituation: ({ saldoTabungan, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nDengan saldo ${formatRupiah(saldoTabungan)}, seorang pengusaha mitra fraksi Senayan menawarkan pemberian "saham kosong" 15% senilai Rp 540 juta di perusahaan penyedia seragam dan tenda atas nama pasangan Anda—tanpa modal setor—sebagai bekal menghadapi tingginya biaya politik pergaulan Perwira Tinggi.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tolak tegas kepemilikan saham terafiliasi rekanan militer; kembangkan aset keluarga di bidang perdagangan sipil legal (+Rp 55 jt).',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 8, loyalitas_pasukan: 5, kemampuan_taktis: 3, dukungan_politik: -3 },
          saldoDelta: 55_000_000,
          addFlag: 'agribisnis_halal_keluarga',
          outcomeText:
            'Nama pasangan dan rekening keluarga bersih 100% dari konflik kepentingan pengadaan.',
        },
        {
          kode: 'B',
          teks: 'Terima saham atas nama pasangan (+Rp 540 jt) demi modal jejaring menuju Brigadir Jenderal.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 8, integritas: -13, loyalitas_pasukan: -6 },
          saldoDelta: 540_000_000,
          isKorupsi: true,
          isNepotisme: true,
          blocksPromotion: true,
          addFlag: 'tender_keluarga_korem',
          outcomeText:
            'Penelusuran LHKPN lanjutan membuka hubungan afiliasi saham pasangan dengan vendor militer.',
        },
        {
          kode: 'C',
          teks: 'Sampaikan kepada pengusaha bahwa keluarga hanya bersedia investasi saham publik pasar modal resmi bebas vendor TNI (-Rp 45 jt investasi).',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 6, kemampuan_taktis: 4, dukungan_politik: 1 },
          saldoDelta: -45_000_000,
          outcomeText:
            'Investasi terbuka di bursa efek menjaga transparansi penuh LHKPN.',
        },
        {
          kode: 'D',
          teks: 'Gunakan tabungan untuk modal pendidikan keluarga dan tolak seluruh keterlibatan bisnis eksternal (-Rp 40 jt).',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 7, loyalitas_pasukan: 4, dukungan_politik: -1 },
          saldoDelta: -40_000_000,
          outcomeText:
            'Fokus tunggal pada kehormatan perwira menenangkan hati Anda dan keluarga.',
        },
      ],
    }),
    4: v({
      track: 4,
      jabatan: () => 'Komandan Korem (Danrem) — Evaluasi Menuju Mabes',
      lokasi_kerja: 'Surabaya / Bandung',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Kesejahteraan Keluarga Besar vs Kemandirian Calon Perwira Tinggi',
        lokasi: 'Kediaman Pamen',
        mood: 'cerah_resmi',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Cek Rincian Modal Usaha Halal',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Adik dan keponakan meminta bantuan modal kerja serta surat rekomendasi proyek.',
          },
        ],
      },
      buildSituation: ({ saldoTabungan, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenjelang akhir masa Pamen (saldo ${formatRupiah(saldoTabungan)}), keluarga besar mengharapkan posisi tinggi Anda memberi "jalan pintas" proyek kepada dua keponakan yang baru lulus kuliah—atau ada kesempatan membangun koperasi tani/kuliner bersih yang memakan modal dan waktu.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tolak membuat surat rekomendasi proyek apa pun; beri modal awal usaha kuliner/agribisnis murni (+Rp 60 jt hasil) dengan syarat kerja keras mandiri.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, loyalitas_pasukan: 5, kemampuan_taktis: 2 },
          saldoDelta: 60_000_000,
          addFlag: 'agribisnis_halal_keluarga',
          outcomeText:
            'Para keponakan belajar mandiri dari bawah dan usaha keluarga berkembang sehat tanpa menyalahgunakan pangkat.',
        },
        {
          kode: 'B',
          teks: 'Terbitkan memo pengantar tidak resmi ke dinas pemda dan mitra Korem demi memudahkan bisnis keponakan (+Rp 460 jt bagian).',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 6, integritas: -12, loyalitas_pasukan: -6 },
          saldoDelta: 460_000_000,
          isKorupsi: true,
          isNepotisme: true,
          blocksPromotion: true,
          addFlag: 'tender_keluarga_korem',
          outcomeText:
            'Memo pengantar berpangkat Kolonel tersebar dan memicu sorotan penyalahgunaan wewenang.',
        },
        {
          kode: 'C',
          teks: 'Biayai kursus sertifikasi keahlian profesional bagi keponakan (-Rp 45 jt) agar mampu bersaing di sektor swasta murni.',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 6, kemampuan_taktis: 3, loyalitas_pasukan: 3 },
          saldoDelta: -45_000_000,
          outcomeText:
            'Investasi ilmu membekali keluarga tanpa ketergantungan pada jabatan militer Anda.',
        },
        {
          kode: 'D',
          teks: 'Ajak pasangan hidup sederhana bersama anak-anak (-Rp 35 jt bantuan keluarga secukupnya) dan tutup pintu lobi keluarga di kantor.',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 7, loyalitas_pasukan: 5, dukungan_politik: -1 },
          saldoDelta: -35_000_000,
          outcomeText:
            'Batas tegas antara kantor Korem dan urusan keluarga menjadi teladan di lingkungan perwira.',
        },
      ],
    }),
  },
};
