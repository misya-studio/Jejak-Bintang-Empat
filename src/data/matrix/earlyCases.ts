import { formatRupiah } from '../finance';
import type { MatrixVariantSpec, StageExtraVariants } from './types';

function v(spec: MatrixVariantSpec): MatrixVariantSpec {
  return spec;
}

export const EARLY_STAGE_MATRIX_VARIANTS: Record<string, StageExtraVariants> = {
  // =========================================================================
  // AKADEMI MILITER (2025 — USIA 21) — 3 STAGES x 4 EXTRA TRACKS = 12 CASES
  // =========================================================================
  akmil_y0_c1: {
    1: v({
      track: 1,
      jabatan: 'Taruna Pendamping Bakti Masyarakat — Lembah Tidar',
      lokasi_kerja: 'Desa Binaan Magelang Selatan, Jawa Tengah',
      scene: {
        preset: 'BENCANA_ALAM',
        judul: 'Karya Bakti Taruna & Sengketa Air Irigasi Desa Binaan',
        lokasi: 'Desa Penyangga Akademi Militer, Magelang',
        mood: 'hujan_badai',
        hotspots: [
          {
            id: 'hs_posko',
            label: 'Tinjau Tanggul Saluran Desa',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'posko_evakuasi',
            efek_teks: 'Aliran air sawah tersumbat material longsor menjelang jam apel malam taruna.',
          },
        ],
      },
      buildSituation: ({ nama, kecabangan }) =>
        `Fajar pertama di Lembah Tidar mempertemukan Anda, Capratar ${nama} (${kecabangan}), dengan misi karya bakti di desa penyangga akademi. Longsor kecil menyumbat saluran irigasi warga tepat dua jam sebelum batas waktu apel malam.\n\nKepala desa memohon regu taruna membantu membuka sumbatan, namun ketua pleton mengingatkan keterlambatan apel berujung hukuman pengurangan nilai satu peleton.`,
      choices: [
        {
          kode: 'A',
          teks: 'Kerahkan separuh regu membuka sumbatan dengan teknik galah cepat sambil melaporkan koordinat ke pengasuh jaga.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 5, loyalitas_pasukan: 5, integritas: 2, dukungan_politik: -1 },
          outcomeText:
            'Saluran kembali lancar sebelum malam tiba dan pengasuh mengapresiasi inisiatif terkendali Anda.',
        },
        {
          kode: 'B',
          teks: 'Tarik seluruh regu kembali ke asrama tepat waktu agar catatan apel pleton bersih tanpa risiko sanksi.',
          risiko_perkiraan: 'Rendah',
          deltas: { dukungan_politik: 3, kemampuan_taktis: 1, loyalitas_pasukan: -4, integritas: -2 },
          outcomeText:
            'Apel malam berlangsung tanpa cela, tetapi warga desa kecewa melihat taruna meninggalkan lokasi sebelum tuntas.',
        },
        {
          kode: 'C',
          teks: 'Minta pengelola proyek galian swasta di sekitar desa menurunkan alat berat dengan imbalan rekomendasi akses masuk asrama.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 4, integritas: -7, loyalitas_pasukan: -3 },
          isKorupsi: true,
          outcomeText:
            'Saluran terbuka cepat, tetapi pelibatan kontraktor swasta tanpa izin dinas memicu teguran pengasuh akademi.',
        },
        {
          kode: 'D',
          teks: 'Pimpin seluruh regu bekerja ekstra menembus hujan dan terima risiko berdiri di barisan hukuman apel malam.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 6, loyalitas_pasukan: 7, kemampuan_taktis: 2, dukungan_politik: -4 },
          relasiDeltas: { atasan: -3, sejawat: 5, bawahan: 6 },
          outcomeText:
            'Sawah warga terselamatkan penuh. Anda dihukum lari malam oleh pengasuh, namun warga dan rekan seangkatan menaruh respek tinggi.',
        },
      ],
    }),
    2: v({
      track: 2,
      jabatan: 'Taruna Piket Gudang Perlengkapan Resimen',
      lokasi_kerja: 'Gudang Perlengkapan Chandradimuka, Magelang',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Audit Dini Barak: Selisih Ransel & Sepatu Dinas Taruna Baru',
        lokasi: 'Gudang Perlengkapan Resimen Taruna',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Cocokkan Kartu Stok Perlengkapan',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Dua belas pasang sepatu lapangan baru hilang sebelum pembagian pagi.',
          },
        ],
      },
      buildSituation: ({ nama, kecabangan }) =>
        `Sebagai Capratar ${nama} (${kecabangan}) yang bertugas piket gudang Chandradimuka, Anda mendapati 12 pasang sepatu tempur taruna lenyap dari catatan stok malam sebelum pembagian resmi.\n\nSenior gudang berbisik bahwa sepatu tersebut dipinjamkan diam-diam ke kenalan luar dan meminta Anda mencatatnya sebagai "rusak saat pengiriman" agar tidak membuka penyelidikan.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tutup selisih dengan mencatat rusak pengiriman demi menjaga nama baik senior gudang.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 4, integritas: -9, loyalitas_pasukan: -4 },
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText:
            'Laporan awal tampak rapi, tetapi pemeriksaan acak komandan batalyon menemukan kejanggalan stok dan menahan kenaikan tingkat Anda.',
        },
        {
          kode: 'B',
          teks: 'Tolak pemalsuan berita acara, kunci gudang, dan serahkan buku stok asli kepada perwira pengasuh logistik.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 8, kemampuan_taktis: 3, loyalitas_pasukan: 2, dukungan_politik: -5 },
          addFlag: 'akmil_jujur',
          outcomeText:
            'Dua belas sepatu terlacak kembali ke gudang, namun kelompok senior lama membenci ketegasan Anda sejak minggu pertama.',
        },
        {
          kode: 'C',
          teks: 'Beri batas waktu 3 jam kepada senior gudang mengembalikan seluruh barang sebelum laporan serah terima ditandatangani.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 5, integritas: 4, dukungan_politik: 2, loyalitas_pasukan: -1 },
          outcomeText:
            'Barang kembali utuh sebelum serah terima pagi tanpa memicu kegaduhan resimen, walau Anda memikul beban pengawasan senyap.',
        },
        {
          kode: 'D',
          teks: 'Ajukan penggantian cepat dari kas koperasi kelas (-Rp 2 jt iuran/pribadi) sambil mengubah kunci ganda gudang.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 5, integritas: 2, dukungan_politik: 1, kemampuan_taktis: 2 },
          saldoDelta: -2_000_000,
          outcomeText:
            'Taruna baru tetap mendapat perlengkapan tepat waktu, walau kebocoran stok lama tidak diusut tuntas.',
        },
      ],
    }),
    3: v({
      track: 3,
      jabatan: 'Taruna Calon Ketua Korps Pleton',
      lokasi_kerja: 'Aula Resimen Akademi Militer, Magelang',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Faksi Korps Taruna: Pemilihan Ketua Pleton & Tekanan Senior',
        lokasi: 'Aula Resimen Akademi Militer',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_lampu',
            label: 'Pantau Pertemuan Senior Malam',
            aksi_visual: 'toggle_class',
            target_svg_id: 'lampu_komando',
            efek_teks: 'Kelompok taruna senior menggalang dukungan blok putra daerah.',
          },
        ],
      },
      buildSituation: ({ nama, kecabangan }) =>
        `Di awal masa Chandradimuka, Capratar ${nama} (${kecabangan}) masuk bursa calon Komandan Pleton Taruna. Kelompok senior yang terafiliasi dengan anak pejabat berpengaruh menawarkan suara penuh faksi mereka jika Anda bersedia memberi keleluasaan disiplin kepada anggota geng mereka.`,
      choices: [
        {
          kode: 'A',
          teks: 'Terima dukungan faksi senior dengan kesepakatan dispensasi piket malam bagi anggota inti mereka.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 7, integritas: -8, loyalitas_pasukan: -5 },
          isNepotisme: true,
          addFlag: 'akmil_tutup',
          outcomeText:
            'Anda terpilih cepat sebagai pimpinan pleton, namun taruna non-faksi mulai membenci ketimpangan tugas jaga.',
        },
        {
          kode: 'B',
          teks: 'Tolak transaksi dispensasi dan bangun koalisi lintas daerah berbasis pembagian piket adil dan latihan bersama.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 6, integritas: 5, kemampuan_taktis: 4, dukungan_politik: -2 },
          outcomeText:
            'Anda memenangi kepercayaan pleton secara bermartabat dan mematahkan monopoli kelompok senior.',
        },
        {
          kode: 'C',
          teks: 'Tarik diri dari pencalonan ketua pleton dan fokus mengejar nilai akademik serta menembak terbaik.',
          risiko_perkiraan: 'Rendah',
          deltas: { kemampuan_taktis: 6, integritas: 3, dukungan_politik: -3, loyalitas_pasukan: 1 },
          outcomeText:
            'Anda terbebas dari intrik senioritas dan mencatat skor tembak tertinggi di kompi.',
        },
        {
          kode: 'D',
          teks: 'Terima dukungan mereka di permukaan tanpa janji tertulis, lalu terapkan aturan sama rata setelah resmi dilantik.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 3, kemampuan_taktis: 4, integritas: -2, loyalitas_pasukan: 3 },
          outcomeText:
            'Strategi manuver Anda menyelamatkan aturan pleton, tetapi faksi senior merasa dikhianati dan mengincar kesalahan Anda.',
        },
      ],
    }),
    4: v({
      track: 4,
      jabatan: 'Taruna Pembinaan Fisik & Mental Pleton',
      lokasi_kerja: 'Lapangan Kesamaptaan Akmil, Magelang',
      scene: {
        preset: 'LAPANGAN_HUTAN',
        judul: 'Cedera Rekan saat Lintas Medan & Tradisi Diam',
        lokasi: 'Lintasan Halang Rintang Lembah Tidar',
        mood: 'cerah_resmi',
        hotspots: [
          {
            id: 'hs_patroli',
            label: 'Cek Kondisi Pelari Belakang',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'patroli_lapangan',
            efek_teks: 'Seorang taruna mengalami gejala heatstroke di kilometer ke-7.',
          },
        ],
      },
      buildSituation: ({ nama, kecabangan }) =>
        `Di awal pembinaan sebagai Capratar ${nama} (${kecabangan}), pleton Anda menjalani lari beban 10 kilometer. Seorang rekan sekamar mulai sempoyongan akibat gejala heatstroke pada kilometer ketujuh, sementara senior pengasuh berteriak agar barisan tidak memanggil ambulans supaya tidak memalukan kompi.`,
      choices: [
        {
          kode: 'A',
          teks: 'Hentikan laju regu dan panggil tim medis darurat lapangan seketika meski kompi terancam pengurangan skor disiplin.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, loyalitas_pasukan: 7, kemampuan_taktis: 2, dukungan_politik: -4 },
          addFlag: 'akmil_jujur',
          outcomeText:
            'Nyawa rekan Anda tertolong tepat waktu di klinik. Pengasuh menimbang ulang prosedur latihan siang di kompi.',
        },
        {
          kode: 'B',
          teks: 'Paksa rekan itu terus berlari sambil dipapah agar pleton tetap finis utuh dan memuaskan tuntutan senior.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 3, kemampuan_taktis: -5, loyalitas_pasukan: -7, integritas: -6 },
          blocksPromotion: true,
          outcomeText:
            'Rekan tersebut pingsan di garis finis dan dirawat intensif, membuat Anda disorot karena abai keselamatan.',
        },
        {
          kode: 'C',
          teks: 'Turunkan beban perlengkapan rekan itu dan bagi ke ransel Anda bersama dua taruna terkuat hingga pos medis terdekat.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 6, kemampuan_taktis: 5, integritas: 4, dukungan_politik: -1 },
          outcomeText:
            'Beban terbagi membuat rekan selamat mencapai pos medis secara sadar dan memicu solidaritas luar biasa di regu.',
        },
        {
          kode: 'D',
          teks: 'Ambil inisiatif mengevakuasi rekan ke tempat teduh bersama satu pendamping sementara sisa pleton tetap mengejar waktu finis.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, integritas: 3, loyalitas_pasukan: 3, dukungan_politik: 1 },
          outcomeText:
            'Keputusan taktis menjaga keselamatan korban sekaligus tidak menggugurkan nilai pleton di garis finis.',
        },
      ],
    }),
  },

  akmil_y0_c2: {
    1: v({
      track: 1,
      jabatan: (kec) => `Komandan Regu Latihan Teritorial — ${kec}`,
      lokasi_kerja: 'Desa Penyangga Latihan Sanggabuana, Jawa Barat',
      scene: {
        preset: 'LAPANGAN_HUTAN',
        judul: 'Latihan Pengamanan Hutan: Pemburu Liar & Warga Tersesat',
        lokasi: 'Punggung Bukit Sanggabuana, Karawang',
        mood: 'hujan_badai',
        hotspots: [
          {
            id: 'hs_radar',
            label: 'Tandai Jejak Warga di Lembah',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'peta_radar',
            efek_teks: 'Terdapat dua jejak kaki warga sipil mencari getah damar saat latihan tembak hendak dimulai.',
          },
        ],
      },
      buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenjalankan tugas lapangan ${actualRank} di tepi Hutan Sanggabuana, regu Anda menemukan dua warga pencari getah damar berada di dekat sektor sasaran tembak latihan kompi yang akan dibuka 20 menit lagi—sementara jarak pos menembak membutuhkan 25 menit tempuh kaki.`,
      choices: [
        {
          kode: 'A',
          teks: 'Kirim suar merah darurat penghentian tembak via radio lapangan dan kawal warga keluar zona bahaya secara langsung.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, loyalitas_pasukan: 6, kemampuan_taktis: 4, dukungan_politik: -2 },
          outcomeText:
            'Latihan ditunda 30 menit tetapi nyawa warga terselamatkan. Komandan latihan memuji kesigapan keamanan sektor Anda.',
        },
        {
          kode: 'B',
          teks: 'Teriakkan peringatan dari bukit tanpa mengirim suar agar jadwal penembakan batalyon tidak berantakan.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 3, kemampuan_taktis: -6, integritas: -7, loyalitas_pasukan: -5 },
          blocksPromotion: true,
          outcomeText:
            'Suara teriakan tertutup angin; peluru latihan nyaris mengenai pencari damar dan memicu evaluasi kelalaian serius.',
        },
        {
          kode: 'C',
          teks: 'Pecah regu: dua taruna cepat menyekat sisi timur menuju warga, sisanya menjaga jalur tembak utama.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 7, loyalitas_pasukan: 4, integritas: 3 },
          addFlag: 'taktik_punggungan',
          outcomeText:
            'Warga dipandu keluar hanya dalam 14 menit sehingga jadwal tembak hanya bergeser tipis.',
        },
        {
          kode: 'D',
          teks: 'Arahkan warga berlindung di balik ceruk batu aman di sisi luar batas sektor dan pasang bendera pengaman ganda.',
          risiko_perkiraan: 'Rendah',
          deltas: { kemampuan_taktis: 3, integritas: 4, dukungan_politik: 2, loyalitas_pasukan: 1 },
          outcomeText:
            'Warga tetap aman terlindung hingga sesi tembak selesai, walau harus menunggu di tengah gerimis.',
        },
      ],
    }),
    2: v({
      track: 2,
      jabatan: (kec) => `Komandan Regu Logistik Lapangan — ${kec}`,
      lokasi_kerja: 'Posko Latihan Berganda Sanggabuana',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Sabotase Baterai Radio & Jual Beli Ransum Latihan',
        lokasi: 'Posko Logistik Latihan Sanggabuana',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Periksa Peti Cadangan Radio',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Separuh baterai radio regu diganti baterai bekas lemah oleh oknum katering sipil.',
          },
        ],
      },
      buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nPada latihan berganda sebagai ${actualRank}, Anda mendapati oknum sopir vendor sipil menukar baterai radio lapangan baru dengan baterai bekas serta menawarkan membeli sisa ransum taktis regu Anda senilai Rp 5 juta tunai.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tukar sisa ransum kadaluwarsa untuk kas regu (+Rp 5 jt) sambil tetap menutup mata soal baterai bekas.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 2, integritas: -10, loyalitas_pasukan: -6, kemampuan_taktis: -4 },
          saldoDelta: 5_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText:
            'Radio regu mati total di tengah hutan malam itu, membuat tim penilai menahan kenaikan tingkat Anda.',
        },
        {
          kode: 'B',
          teks: 'Sita baterai baru dari bak truk vendor, laporkan ke komandan detasemen latihan, dan tahan sopir untuk pemeriksaan.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, kemampuan_taktis: 5, loyalitas_pasukan: 5, dukungan_politik: -3 },
          outcomeText:
            'Komunikasi seluruh kompi terselamatkan sepanjang badai malam berkat ketelitian Anda.',
        },
        {
          kode: 'C',
          teks: 'Paksa sopir menukar kembali seluruh baterai sebelum subuh dengan ancaman pelaporan kontrak langsung.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 5, dukungan_politik: 3, integritas: 2, loyalitas_pasukan: 2 },
          outcomeText:
            'Baterai asli kembali tanpa menunda keberangkatan regu, meski sopir nakal tidak diproses pidana.',
        },
        {
          kode: 'D',
          teks: 'Beri baterai cadangan terbaik untuk tim pengintai garis depan dan atur jadwal hidup-mati radio secara hemat.',
          risiko_perkiraan: 'Rendah',
          deltas: { kemampuan_taktis: 4, loyalitas_pasukan: 4, integritas: 1, dukungan_politik: 1 },
          outcomeText:
            'Disiplin radio menjaga kontak hingga pagi meski persoalan vendor baru dilaporkan setelah latihan.',
        },
      ],
    }),
    3: v({
      track: 3,
      jabatan: (kec) => `Komandan Regu Evaluasi — ${kec}`,
      lokasi_kerja: 'Hutan Latihan Sanggabuana, Jawa Barat',
      scene: {
        preset: 'LAPANGAN_HUTAN',
        judul: 'Persaingan Peringkat Regu: Tawaran Jalan Pintas Koordinat Pengasuh',
        lokasi: 'Titik Periksa Alpha, Sanggabuana',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_radar',
            label: 'Verifikasi Titik Periksa Peta',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'peta_radar',
            efek_teks: 'Seorang pengasuh muda membocorkan letak pos tersembunyi kepada regu favoritnya.',
          },
        ],
      },
      buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nDalam kompetisi nilai ${actualRank} untuk menentukan nominasi lulusan terbaik, seorang pengasuh muda asal daerah yang sama diam-diam membisikkan koordinat pos tersembunyi kepada Anda agar regu Anda menyalip regu rival.`,
      choices: [
        {
          kode: 'A',
          teks: 'Manfaatkan koordinat bocoran itu untuk memenangkan perlombaan dan mengamankan nominasi pedang lulusan.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 6, integritas: -10, loyalitas_pasukan: -5, kemampuan_taktis: -2 },
          isNepotisme: true,
          blocksPromotion: true,
          outcomeText:
            'Rival memprotes catatan waktu tidak wajar; audit kompas membongkar kebocoran koordinat dan merusak rapor Anda.',
        },
        {
          kode: 'B',
          teks: 'Tolak bocoran koordinat dan cari pos menggunakan bidikan kompas serta jarak langkah murni.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, kemampuan_taktis: 6, loyalitas_pasukan: 5, dukungan_politik: -3 },
          addFlag: 'taktik_punggungan',
          outcomeText:
            'Regu Anda finis peringkat dua secara terhormat dan seluruh anggota makin percaya pada kepemimpinan Anda.',
        },
        {
          kode: 'C',
          teks: 'Minta pengasuh senior mengacak ulang letak bendera pos untuk seluruh regu agar kompetisi adil.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 5, kemampuan_taktis: 4, dukungan_politik: -4, loyalitas_pasukan: 3 },
          outcomeText:
            'Pengacakan ulang menyelamatkan marwah seleksi, walau pengasuh muda tersebut dendam karena merasa dibuka aibnya.',
        },
        {
          kode: 'D',
          teks: 'Catat lokasi pos dari hasil pengintaian visual di peta sendiri sambil menjaga jarak dari pengasuh muda itu.',
          risiko_perkiraan: 'Rendah',
          deltas: { kemampuan_taktis: 4, dukungan_politik: 2, integritas: 2 },
          outcomeText:
            'Anda terhindar dari skandal sekaligus tetap menembus tiga besar regu tercepat.',
        },
      ],
    }),
    4: v({
      track: 4,
      jabatan: (kec) => `Komandan Regu Pembinaan Doktrin — ${kec}`,
      lokasi_kerja: 'Lembah Sanggabuana, Jawa Barat',
      scene: {
        preset: 'LAPANGAN_HUTAN',
        judul: 'Misi Evakuasi Simulasi & Ketahanan Psikologis Regu',
        lokasi: 'Sektor Selatan Sanggabuana',
        mood: 'hujan_badai',
        hotspots: [
          {
            id: 'hs_patroli',
            label: 'Cek Beban Tandu Simulasi',
            aksi_visual: 'toggle_class',
            target_svg_id: 'patroli_lapangan',
            efek_teks: 'Dua anggota regu kelelahan mental di bawah guyuran hujan es.',
          },
        ],
      },
      buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenjelang subuh pada latihan ${actualRank}, regu Anda harus menggotong tandu beban 75 kg melewati tanjakan berlumpur. Moral dua anggota mulai runtuh dan mendesak mengurangi pemberat pasir tandu secara sembunyi-sembunyi agar bisa lolos pemeriksaan akhir.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tolak mengurangi beban; pasang sistem pikul bergantian tiap 5 menit dan pimpin barisan terberat sendiri.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 8, kemampuan_taktis: 6, integritas: 5, dukungan_politik: -1 },
          addFlag: 'taktik_punggungan',
          outcomeText:
            'Keteladanan Anda membakar semangat regu menuntaskan tanjakan dengan beban utuh 75 kg.',
        },
        {
          kode: 'B',
          teks: 'Buang separuh pasir pemberat di semak demi memastikan seluruh anggota lulus tepat waktu.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 3, integritas: -9, loyalitas_pasukan: -5 },
          blocksPromotion: true,
          outcomeText:
            'Tim penimbang di pos akhir mendapati selisih berat tandu dan menahan kenaikan tingkat Anda.',
        },
        {
          kode: 'C',
          teks: 'Rakit tuas pengungkit bambu lokal sesuai teknik pionir untuk membagi distribusi beban ke bahu 4 orang.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 8, loyalitas_pasukan: 4, integritas: 3 },
          outcomeText:
            'Inovasi pionir Anda mempercepat laju regu tanpa melanggar bobot standar tandu.',
        },
        {
          kode: 'D',
          teks: 'Istirahat 10 menit memberi air hangat dan memeriksa kram otot sebelum melanjutkan dengan kecepatan aman.',
          risiko_perkiraan: 'Rendah',
          deltas: { loyalitas_pasukan: 6, integritas: 4, kemampuan_taktis: -1, dukungan_politik: 1 },
          outcomeText:
            'Tidak ada cedera otot di garis finis walau waktu tempuh regu turun ke papan tengah.',
        },
      ],
    }),
  },

  akmil_y0_c3: {
    1: v({
      track: 1,
      jabatan: (kec) => `Komandan Batalyon Taruna — Korps ${kec}`,
      lokasi_kerja: 'Posko Pengabdian Masyarakat Akademi, Magelang',
      scene: {
        preset: 'UPACARA_ISTANA',
        judul: 'Sidang Penempatan Akhir: Pilihan Daerah Tertinggal vs Kota Nyaman',
        lokasi: 'Balai Sidang Akademi Militer',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_barisan',
            label: 'Tinjau Peta Wilayah Penempatan Baru',
            aksi_visual: 'toggle_class',
            target_svg_id: 'barisan_perwira',
            efek_teks: 'Dibutuhkan perwira muda sukarela untuk mengisi pos perbatasan laut dan darat yang kosong.',
          },
        ],
      },
      buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenutup tahun pendidikan ${actualRank}, Dewan Akademi mengumumkan kekurangan perwira lulusan untuk ditempatkan langsung di satuan teritorial daerah terluar yang minim infrastruktur—sementara kursi staf kota provinsi menanti para peraih lobi.`,
      choices: [
        {
          kode: 'A',
          teks: 'Ajukan diri secara sukarela ke satuan teritorial terluar untuk menguji ketangguhan lapangan sejak Letda.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 7, integritas: 6, kemampuan_taktis: 5, dukungan_politik: -3 },
          addFlag: 'tolak_lobi_akmil',
          outcomeText:
            'Keberanian memilih jalur terberat membuat nama Anda dicatat khusus oleh komando atas.',
        },
        {
          kode: 'B',
          teks: 'Lobi kepala staf penempatan melalui kenalan bupati agar mendapat kursi pembina wilayah kota provinsi.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 8, integritas: -8, loyalitas_pasukan: -4 },
          isNepotisme: true,
          addFlag: 'relasi_nepotisme_awal',
          outcomeText:
            'Anda mendapat kursi kota yang nyaman, namun cap anak titipan mulai beredar di kalangan teman seangkatan.',
        },
        {
          kode: 'C',
          teks: 'Susun kajian kebutuhan logistik daerah terluar dan serahkan penempatan sepenuhnya kepada keputusan dinas.',
          risiko_perkiraan: 'Rendah',
          deltas: { kemampuan_taktis: 5, integritas: 5, dukungan_politik: 1 },
          outcomeText:
            'Dewan menghargai objektivitas kajian Anda sebelum membagi SK penempatan.',
        },
        {
          kode: 'D',
          teks: 'Barter posisi dengan rekan yang butuh dekat orang tua sakit sehingga Anda mengambil pos luar Jawa miliknya.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 6, integritas: 4, dukungan_politik: 2, kemampuan_taktis: 2 },
          outcomeText:
            'Solidaritas Anda menyentuh hati letting, melahirkan dukungan persahabatan jangka panjang.',
        },
      ],
    }),
    2: v({
      track: 2,
      jabatan: (kec) => `Perwira Pengawas Yudisium Taruna — Korps ${kec}`,
      lokasi_kerja: 'Bagian Keuangan & Perlengkapan Akmil, Magelang',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Tawaran Vendor Seragam Wisuda & Potongan Harga Pakaian Dinas',
        lokasi: 'Ruang Panitia Wisuda Akademi',
        mood: 'cerah_resmi',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Cek Kontrak Penjahit Seragam Praspa',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Penjahit seragam perwira menawarkan komisi 15% jika dipilih tanpa lelang.',
          },
        ],
      },
      buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nSebagai pimpinan korps taruna (${actualRank}) yang dipercaya mengoordinasi kelengkapan wisuda Praspa seangkatan, dua penjahit rekanan bersaing keras. Salah satu menawarkan diskon khusus sekaligus amplop pribadi Rp 15 juta jika Anda mengarahkan seluruh pesanan angkatan kepadanya.`,
      choices: [
        {
          kode: 'A',
          teks: 'Terima amplop Rp 15 juta sebagai "dana kas panitia taruna" sambil mengarahkan seluruh angkatan ke vendor itu.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 5, integritas: -10, loyalitas_pasukan: -5 },
          saldoDelta: 15_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText:
            'Kualitas jahitan seragam ternyata buruk dan keluhan angkatan membongkar aliran komisi Anda.',
        },
        {
          kode: 'B',
          teks: 'Gelar uji contoh bahan terbuka di depan perwakilan seluruh kompi dan pilih vendor terbaik berdasarkan suara terbanyak.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, loyalitas_pasukan: 5, kemampuan_taktis: 3, dukungan_politik: -2 },
          addFlag: 'tolak_lobi_akmil',
          outcomeText:
            'Pemilihan transparan menghasilkan seragam berkualitas tinggi dengan harga hemat bagi seluruh taruna.',
        },
        {
          kode: 'C',
          teks: 'Negosiasikan agar komisi Rp 15 juta dikonversi menjadi subsidi penuh biaya jahit bagi taruna keluarga prajurit kurang mampu.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 6, integritas: 3, dukungan_politik: 2 },
          outcomeText:
            'Taruna dari keluarga tamtama terbantu langsung tanpa menyentuh uang tunai pribadi.',
        },
        {
          kode: 'D',
          teks: 'Serahkan sepenuhnya pengadaan seragam kembali kepada koperasi resmi akademi agar bebas risiko konflik.',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 5, kemampuan_taktis: 2, dukungan_politik: 1 },
          outcomeText:
            'Prosedur resmi koperasi mengamankan Anda dari segala spekulasi menjelang pelantikan.',
        },
      ],
    }),
    3: v({
      track: 3,
      jabatan: (kec) => `Perwira Yudisium & Ketua Senat Taruna — ${kec}`,
      lokasi_kerja: 'Ruang Kehormatan Akademi Militer, Magelang',
      scene: {
        preset: 'ISTANA_PRESIDEN',
        judul: 'Undangan Makan Malam Pejabat Pusat Menjelang Praspa',
        lokasi: 'Gedung Tamu Kehormatan Akademi',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_meja',
            label: 'Cek Daftar Tamu VIP',
            aksi_visual: 'toggle_class',
            target_svg_id: 'meja_kabinet',
            efek_teks: 'Jaringan jenderal senior mengajak kandidat terbaik masuk lingkaran binaan mereka.',
          },
        ],
      },
      buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenjelang pelantikan perwira, Anda sebagai ${actualRank} diundang dalam pertemuan tertutup tokoh purnawirawan dan pejabat kementerian. Mereka menjanjikan pengawalan karier cepat asal Anda siap menjadi mata dan telinga jaringan mereka sejak pangkat Letnan Dua.`,
      choices: [
        {
          kode: 'A',
          teks: 'Ikatkan diri dalam jaringan binaan patron senior tersebut agar jalur mutasi strategis langsung terbuka.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 9, integritas: -8, loyalitas_pasukan: -4 },
          isNepotisme: true,
          addFlag: 'relasi_nepotisme_awal',
          outcomeText:
            'Jaringan elite langsung mencatat nama Anda, namun kemandirian sikap Anda mulai tergadai sejak dini.',
        },
        {
          kode: 'B',
          teks: 'Hadir dengan hormat, catat masukan kebangsaan mereka, lalu tegaskan loyalitas Anda hanya pada komando resmi TNI.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 6, kemampuan_taktis: 4, dukungan_politik: 1, loyalitas_pasukan: 3 },
          outcomeText:
            'Sikap elegan menjaga hubungan hangat tanpa menggadaikan garis komando.',
        },
        {
          kode: 'C',
          teks: 'Tolak hadir dengan alasan wajib mendampingi kesiapan apel pasukan taruna di asrama.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 7, integritas: 6, dukungan_politik: -5 },
          addFlag: 'tolak_lobi_akmil',
          outcomeText:
            'Rekan taruna mengagumi fokus Anda, tetapi lingkaran purnawirawan merasa diabaikan.',
        },
        {
          kode: 'D',
          teks: 'Ajukan proposal perbaikan kurikulum taktik modern kepada para senior sebagai diskusi murni profesional.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, dukungan_politik: 4, integritas: 1 },
          outcomeText:
            'Ketajaman pemikiran Anda memikat pengajar senior di luar topik patronase politik.',
        },
      ],
    }),
    4: v({
      track: 4,
      jabatan: (kec) => `Komandan Batalyon Taruna — Korps ${kec}`,
      lokasi_kerja: 'Asrama Taruna Lembah Tidar, Magelang',
      scene: {
        preset: 'UPACARA_ISTANA',
        judul: 'Tugas Akhir Reformasi Pembinaan: Penghapusan Hukuman Fisik Ilegal',
        lokasi: 'Lapangan Apel Resimen Taruna',
        mood: 'cerah_resmi',
        hotspots: [
          {
            id: 'hs_bendera',
            label: 'Tinjau Naskah Pakta Disiplin',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'bendera_pusaka',
            efek_teks: 'Draf penghapusan kekerasan fisik asrama ditentang kelompok senior garis keras.',
          },
        ],
      },
      buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nSebagai ${actualRank}, Anda diminta merumuskan rekomendasi tata tertib angkatan bagi adik tingkat. Sebagian senior menuntut tradisi hukuman fisik malam tetap dipertahankan sebagai "penempa mental", sementara dokter akademi melaporkan peningkatan cedera permanen.`,
      choices: [
        {
          kode: 'A',
          teks: 'Susun sistem pembinaan fisik terukur di siang hari bersama tim jasmani dan hapus total kontak fisik malam.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, kemampuan_taktis: 5, loyalitas_pasukan: 5, dukungan_politik: -3 },
          outcomeText:
            'Rekomendasi Anda diadopsi Gubernur Akademi, meski kelompok senior tradisional menentang keras.',
        },
        {
          kode: 'B',
          teks: 'Pertahankan tradisi hukuman malam apa adanya demi menyenangkan senior dan alumni garis keras.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 5, integritas: -7, loyalitas_pasukan: -6 },
          outcomeText:
            'Kelompok senior senang, namun dua pekan kemudian insiden cedera baru mencoreng reputasi kepemimpinan Anda.',
        },
        {
          kode: 'C',
          teks: 'Bentuk komite gabungan taruna, dokter, dan pengasuh untuk mengawasi ketat setiap bentuk pembinaan.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 4, integritas: 5, dukungan_politik: 2, loyalitas_pasukan: 3 },
          outcomeText:
            'Pengawasan transparan meredam ketegangan tanpa memutus tradisi kebugaran.',
        },
        {
          kode: 'D',
          teks: 'Alihkan energi tradisi keras ke kompetisi olahraga militer dan navigasi alam antar-kompi.',
          risiko_perkiraan: 'Rendah',
          deltas: { loyalitas_pasukan: 6, kemampuan_taktis: 5, integritas: 3 },
          outcomeText:
            'Prestasi jasmani kompi melonjak tanpa ada lagi korban kekerasan internal.',
        },
      ],
    }),
  },

  // =========================================================================
  // TAHUN 2026 (y1 — USIA 22 — LETNAN DUA) — 3 STAGES x 4 EXTRA TRACKS = 12 CASES
  // =========================================================================
  y1_c1_praspa: {
    1: v({
      track: 1,
      jabatan: (kec) => `Danton Pembina Wilayah — Batalyon ${kec}`,
      lokasi_kerja: 'Karawang & Pesisir Utara Jawa Barat',
      scene: {
        preset: 'BENCANA_ALAM',
        judul: 'Praspa & Penyerobotan Tanggul Tambak Warga Dekat Kesatrian',
        lokasi: 'Pesisir Utara Karawang, Jawa Barat',
        mood: 'hujan_badai',
        hotspots: [
          {
            id: 'hs_gelombang',
            label: 'Cek Posisi Rob & Tambak Warga',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'gelombang_air',
            efek_teks: 'Tanggul penahan rob jebol di perbatasan lahan latihan batalyon dan desa nelayan.',
          },
        ],
      },
      buildSituation: ({ nama, kecabangan, actualRank, lokasiKerja, lastOutcomeParagraph }) => {
        const open = lastOutcomeParagraph
          ? `${lastOutcomeParagraph}\n\nResmi menyandang pangkat ${actualRank} di ${lokasiKerja},`
          : `Usai Praspa Istana, ${actualRank} ${nama} (${kecabangan}) langsung bertugas di ${lokasiKerja},`;
        return `${open} peleton Anda ditugaskan menjaga batas lahan latihan pesisir saat banjir rob merobohkan tanggul tambak warga. Kepala desa meminta izin memotong pagar kawat satuan agar alat berat desa bisa menambal tanggul sebelum air asin merusak 200 rumah.`;
      },
      choices: [
        {
          kode: 'A',
          teks: 'Buka koridor akses sementara dengan pengawalan ketat regu bersenjata tanpa senjata tajam untuk menyelamatkan kampung.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 6, integritas: 5, kemampuan_taktis: 4, dukungan_politik: -1 },
          outcomeText:
            'Tanggul tertambal sebelum subuh; warga memuji kepedulian peleton baru Anda.',
        },
        {
          kode: 'B',
          teks: 'Tolak akses demi keamanan pagar kesatrian dan tunggu persetujuan tertulis markas besar esok pagi.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 2, kemampuan_taktis: -4, loyalitas_pasukan: -6, integritas: -3 },
          blocksPromotion: true,
          outcomeText:
            'Air rob merendam ratusan rumah hingga pagi dan memicu protes warga yang menyulitkan evaluasi awal Danki.',
        },
        {
          kode: 'C',
          teks: 'Kerahkan seluruh prajurit peleton mengangkut karung pasir secara manual sepanjang malam di sisi luar pagar.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 7, kemampuan_taktis: 4, integritas: 5, dukungan_politik: 2 },
          outcomeText:
            'Pekerjaan bahu-membahu menjaga aset kesatrian utuh sekaligus melindungi rumah warga.',
        },
        {
          kode: 'D',
          teks: 'Minta bantuan truk sewaan kontraktor lokal (-Rp 5 jt dana pribadi) untuk mengirim batu penahan darurat.',
          risiko_perkiraan: 'Rendah',
          deltas: { dukungan_politik: 4, loyalitas_pasukan: 4, integritas: 2 },
          saldoDelta: -5_000_000,
          outcomeText:
            'Batu penahan tiba cepat berkat uang pribadi Anda, menutup celah tanggul tanpa membuka pagar batalyon.',
        },
      ],
    }),
    2: v({
      track: 2,
      jabatan: (kec) => `Danton 2 & Perwira Pemeriksa Perlengkapan — ${kec}`,
      lokasi_kerja: 'Karawang, Jawa Barat (Markas Batalyon Kostrad)',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Hari Pertama Letda: Rompi Antipeluru Kedaluwarsa di Gudang Kompi',
        lokasi: 'Gudang Senjata & Perlengkapan Kompi',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Periksa Sertifikat Pelat Balistik',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: '28 pelat rompi balistik kompi tercatat baru di kertas, namun fisiknya retak dan usang.',
          },
        ],
      },
      buildSituation: ({ nama, kecabangan, actualRank, lokasiKerja, lastOutcomeParagraph }) => {
        const open = lastOutcomeParagraph
          ? `${lastOutcomeParagraph}\n\nMemasuki penugasan perdana sebagai ${actualRank} di ${lokasiKerja},`
          : `Setelah dilantik sebagai ${actualRank} ${nama} (${kecabangan}) di ${lokasiKerja},`;
        return `${open} Anda menemukan 28 pelat rompi balistik peleton sudah retak meski dokumen serah terima mencantumkan pengadaan baru enam bulan lalu. Danki lama meminta Anda segera meneken berita acara sebelum mutasinya ke Kodam keluar minggu depan.`;
      },
      choices: [
        {
          kode: 'A',
          teks: 'Tolak meneken sebelum dilakukan uji balistik fisik ulang dan lampirkan foto pelat retak ke Pasi Intel.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 8, loyalitas_pasukan: 6, kemampuan_taktis: 3, dukungan_politik: -5 },
          addFlag: 'audit_peleton_bersih',
          outcomeText:
            'Prajurit peleton mendapat penggantian rompi layak pakai, meski Danki lama menaruh dendam mendalam.',
        },
        {
          kode: 'B',
          teks: 'Teken berita acara demi kelancaran mutasi Danki lama dengan imbalan rekomendasi posisi favorit (+Rp 15 jt).',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 6, integritas: -11, loyalitas_pasukan: -6 },
          saldoDelta: 15_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText:
            'Mutasi Danki lama mulus, tetapi temuan pelat retak pada latihan tembak menyorot tanda tangan Anda.',
        },
        {
          kode: 'C',
          teks: 'Beri catatan perbaikan wajib dalam berita acara tanpa menahan mutasi Danki agar penggantian tetap berjalan.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 5, integritas: 3, dukungan_politik: 2, loyalitas_pasukan: 1 },
          outcomeText:
            'Penggantian bertahap berjalan tertib tanpa ledakan konflik internal di awal karier Anda.',
        },
        {
          kode: 'D',
          teks: 'Tarik semua pelat retak untuk dipakai latihan beban saja dan ajukan nota darurat peminjaman rompi dari kompi cadangan.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, loyalitas_pasukan: 4, integritas: 2, dukungan_politik: -1 },
          outcomeText:
            'Keselamatan prajurit terjaga cepat di lapangan sambil memberi waktu staf mengganti aset rusak.',
        },
      ],
    }),
    3: v({
      track: 3,
      jabatan: (kec) => `Danton Protokoler & Penghubung Batalyon — ${kec}`,
      lokasi_kerja: 'Karawang, Jawa Barat (Markas Batalyon Kostrad)',
      scene: {
        preset: 'UPACARA_ISTANA',
        judul: 'Kunjungan Komisi Pertahanan & Bisikan Putra Jenderal',
        lokasi: 'Lapangan Upacara Batalyon, Karawang',
        mood: 'cerah_resmi',
        hotspots: [
          {
            id: 'hs_barisan',
            label: 'Periksa Susunan Peleton Pengawal',
            aksi_visual: 'toggle_class',
            target_svg_id: 'barisan_perwira',
            efek_teks: 'Rombongan pejabat dan komisi pertahanan menilai kesiapan tempur kompi.',
          },
        ],
      },
      buildSituation: ({ nama, kecabangan, actualRank, lokasiKerja, lastOutcomeParagraph }) => {
        const open = lastOutcomeParagraph
          ? `${lastOutcomeParagraph}\n\nMenjabat ${actualRank} di ${lokasiKerja},`
          : `Sebagai ${actualRank} ${nama} (${kecabangan}) di ${lokasiKerja},`;
        return `${open} Anda dipercaya memimpin demonstrasi taktik untuk rombongan anggota Komisi Pertahanan DPR. Salah satu pejabat pendamping meminta Anda menyisipkan putra temannya yang baru masuk kompi sebagai "komandan demo bayangan" agar disorot kamera dan mendapat nilai lebih.`;
      },
      choices: [
        {
          kode: 'A',
          teks: 'Pasang prajurit dan perwira paling terlatih di posisi inti demo sesuai kesiapan lapangan.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, kemampuan_taktis: 6, loyalitas_pasukan: 5, dukungan_politik: -4 },
          outcomeText:
            'Demonstrasi berlangsung memukau tanpa kesalahan, meski pejabat pendamping mencatat ketidakpatuhan Anda.',
        },
        {
          kode: 'B',
          teks: 'Masukkan kandidat titipan ke baris depan kamera demi menanam budi baik di jaringan DPR sejak dini.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 8, integritas: -9, loyalitas_pasukan: -6, kemampuan_taktis: -3 },
          isNepotisme: true,
          blocksPromotion: true,
          outcomeText:
            'Kandidat titipan gagal menguasai gerakan di depan tamu penting dan membuat komandan batalyon malu besar.',
        },
        {
          kode: 'C',
          teks: 'Tempatkan kandidat titipan pada bagian paparan papan taktis non-fisik sambil menyerahkan aksi tempur kepada tim utama.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 4, kemampuan_taktis: 3, integritas: -1 },
          outcomeText:
            'Demo berjalan aman tanpa mengorbankan performa tim inti sekaligus menjaga muka tamu.',
        },
        {
          kode: 'D',
          teks: 'Minta Danyon memimpin langsung penunjukan personel agar komando tetap berada pada jalur struktural.',
          risiko_perkiraan: 'Rendah',
          deltas: { kemampuan_taktis: 3, integritas: 4, dukungan_politik: 1 },
          outcomeText:
            'Tekanan langsung mereda saat tanggung jawab daftar personel dikembalikan ke pimpinan batalyon.',
        },
      ],
    }),
    4: v({
      track: 4,
      jabatan: (kec) => `Danton 2 Pembinaan Prajurit Muda — ${kec}`,
      lokasi_kerja: 'Karawang, Jawa Barat (Markas Batalyon Kostrad)',
      scene: {
        preset: 'LAPANGAN_HUTAN',
        judul: 'Jerat Pinjaman Online Tamtama Baru & Ujian Kepemimpinan',
        lokasi: 'Barak Tamtama Remaja, Karawang',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_patroli',
            label: 'Pantau Apel Malam Barak',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'patroli_lapangan',
            efek_teks: 'Empat prajurit muda peleton Anda terancam desersi karena diteror penagih pinjaman online.',
          },
        ],
      },
      buildSituation: ({ nama, kecabangan, actualRank, lokasiKerja, lastOutcomeParagraph }) => {
        const open = lastOutcomeParagraph
          ? `${lastOutcomeParagraph}\n\nBertugas sebagai ${actualRank} di ${lokasiKerja},`
          : `Memimpin peleton pertama sebagai ${actualRank} ${nama} (${kecabangan}) di ${lokasiKerja},`;
        return `${open} Anda mendapati empat prajurit remaja nyaris melarikan diri dari kesatrian karena terjerat utang pinjaman online berbunga liar sebesar total Rp 24 juta. Danki menyarankan langsung memecat atau menahan mereka di sel provos sebelum mencoreng nama kompi.`;
      },
      choices: [
        {
          kode: 'A',
          teks: 'Bantu lunasi pokok pinjaman lewat koperasi resmi & talangan pribadi (-Rp 8 jt) sambil memutus aplikasi ilegal mereka.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 8, integritas: 5, kemampuan_taktis: 3, dukungan_politik: -1 },
          relasiDeltas: { atasan: 3, sejawat: 2, bawahan: 9 },
          saldoDelta: -8_000_000,
          outcomeText:
            'Keempat prajurit pulih mentalnya dan berbalik menjadi pengawal paling setia sepanjang dinas Anda.',
        },
        {
          kode: 'B',
          teks: 'Serahkan langsung ke sel provos untuk sanksi keras tanpa memeriksa latar belakang ancaman keluarganya.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 2, dukungan_politik: 3, loyalitas_pasukan: -7, integritas: 1 },
          outcomeText:
            'Disiplin formal terpenuhi, tetapi dua prajurit tetap nekat kabur dari pos karena putus asa.',
        },
        {
          kode: 'C',
          teks: 'Libatkan perwira hukum batalyon menindak penagih ilegal sambil menyusun jadwal cicilan resmi lewat gaji bulanan.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 6, kemampuan_taktis: 6, loyalitas_pasukan: 5, dukungan_politik: 1 },
          outcomeText:
            'Kasus selesai tertib lewat mekanisme dinas dan dijadikan model penanganan pinjol se-batalyon.',
        },
        {
          kode: 'D',
          teks: 'Izinkan oknum rentenir dalam satuan meminjamkan dana talangan berbunga ringan demi menutup tagihan seketika.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 3, integritas: -8, loyalitas_pasukan: -4 },
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText:
            'Utang berpindah ke rentenir internal; tiga bulan kemudian bentrok antar-prajurit pecah dan menyorot kelalaian Anda.',
        },
      ],
    }),
  },

  y1_c2_korupsi_ransum: {
    1: v({
      track: 1,
      jabatan: (kec) => `Danton Pendamping Pembinaan Desa — ${kec}`,
      lokasi_kerja: 'Karawang, Jawa Barat',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Dana Karya Bakti Desa: Mark-Up Semen & Upeti Kontraktor',
        lokasi: 'Balai Desa Binaan Batalyon, Karawang',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Cek Nota Material Karya Bakti',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Kualitas semen dan besi jembatan desa dikurangi 30% oleh oknum pemborong.',
          },
        ],
      },
      buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nSebagai ${actualRank} yang memimpin karya bakti pembangunan jembatan desa binaan, Anda mendapati pemborong menyusutkan kualitas semen dan besi hingga 30%, lalu menawarkan "uang pengawasan" Rp 30 juta agar peleton Anda tetap memasang spanduk peresmian.`,
      choices: [
        {
          kode: 'A',
          teks: 'Hentikan pemasangan spanduk dan paksa pemborong mengganti material standar SNI di hadapan warga desa.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 7, loyalitas_pasukan: 6, kemampuan_taktis: 3, dukungan_politik: -5 },
          addFlag: 'anti_korupsi_danton',
          outcomeText:
            'Jembatan desa berdiri kokoh bertahun-tahun dan warga mencintai batalyon Anda, walau pejabat mitra pemborong memusuhi Anda.',
        },
        {
          kode: 'B',
          teks: 'Terima uang pengawasan Rp 30 juta dan biarkan peresmian tetap berlangsung sesuai jadwal tamu kabupaten.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 6, integritas: -11, loyalitas_pasukan: -6 },
          saldoDelta: 30_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText:
            'Jembatan retak saat musim hujan pertama dan warga memviralkan nama satuan Anda.',
        },
        {
          kode: 'C',
          teks: 'Tolak uang tunai dan perintahkan prajurit Zeni memeriksa penguatan rangka besi sebelum beton dicor.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, integritas: 4, loyalitas_pasukan: 3, dukungan_politik: -1 },
          outcomeText:
            'Mutu jembatan memadai secara aman tanpa menghentikan proyek maupun menyentuh uang kotor.',
        },
        {
          kode: 'D',
          teks: 'Laporkan diam-diam ke Pasi Teritorial agar pemborong ditegur dan biaya kurangnya ditutupi swadaya kompi.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 4, dukungan_politik: 2, integritas: 1 },
          outcomeText:
            'Peresmian berjalan tepat waktu tanpa keributan terbuka, walau oknum pemborong tidak disanksi.',
        },
      ],
    }),
    2: v({
      track: 2,
      jabatan: (kec) => `Danton Pemeriksa Gudang Munisi Latihan — ${kec}`,
      lokasi_kerja: 'Lapangan Tembak & Gudang Munisi Batalyon, Karawang',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Jual Beli Selongsong & Kuota Munisi Latihan Tembak',
        lokasi: 'Gudang Munisi Ringan Batalyon',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Periksa Kartu Pengeluaran Butir Munisi',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: '1.200 butir munisi hampa dan tajam dilaporkan habis meski sesi tembak dipersingkat.',
          },
        ],
      },
      buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nUsai latihan menembak kompi sebagai ${actualRank}, petugas gudang melaporkan 1.200 butir amunisi habis padahal dua sesi dibatalkan hujan. Petugas tersebut menawari pembagian "dana perawatan latihan" Rp 40 juta agar sisa fisik disimpan untuk dijual ke klub menembak swasta.`,
      choices: [
        {
          kode: 'A',
          teks: 'Kunci gudang seketika, hitung butir munisi di depan tim Provos, dan serahkan pelaku ke Polisi Militer.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 8, kemampuan_taktis: 5, loyalitas_pasukan: 4, dukungan_politik: -5 },
          addFlag: 'anti_korupsi_danton',
          outcomeText:
            'Kebocoran munisi fatal tercegah sejak dini dan Danyon memuji keberanian Anda, meski oknum lama membenci Anda.',
        },
        {
          kode: 'B',
          teks: 'Setujui berita acara habis terpakai dan terima Rp 40 juta untuk menutup beban hidup perwira muda.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 4, integritas: -13, loyalitas_pasukan: -7 },
          saldoDelta: 40_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText:
            'Peluru ber nomor seri satuan ditemukan di tangan pemburu liar bulan berikutnya dan menahan promosi Anda.',
        },
        {
          kode: 'C',
          teks: 'Kembalikan seluruh sisa butir munisi secara resmi ke gudang pusat dengan alasan efisiensi cuaca tanpa mengusut niat oknum.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 4, kemampuan_taktis: 5, dukungan_politik: 2, loyalitas_pasukan: 1 },
          outcomeText:
            'Seluruh butir munisi aman di gudang negara walau oknum pencetus ide lolos dari sidang disiplin.',
        },
        {
          kode: 'D',
          teks: 'Gunakan sisa munisi itu untuk sesi latihan tambahan khusus bagi penembak runduk terlemah di peleton.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, loyalitas_pasukan: 6, integritas: 2, dukungan_politik: -1 },
          outcomeText:
            'Tidak ada peluru yang hilang dan kemampuan tembak seluruh peleton meningkat drastis.',
        },
      ],
    }),
    3: v({
      track: 3,
      jabatan: (kec) => `Perwira Pengelola Dana Tamu & Kunker — ${kec}`,
      lokasi_kerja: 'Markas Batalyon Kostrad, Karawang',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Dana Jamuan Kunjungan Jenderal: Kuitansi Kosong & Amplop Sisa',
        lokasi: 'Kantor Staf Batalyon',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Periksa Bundel Kuitansi Hotel & Katering',
            aksi_visual: 'toggle_class',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Panitia acara meminta Anda menandatangani kuitansi kosong bernilai puluhan juta.',
          },
        ],
      },
      buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nSebagai ${actualRank} yang ditunjuk menjadi bendahara kecil kunjungan kerja rombongan perwira tinggi pusat, panitia menyodorkan bundel kuitansi hotel dan jamuan yang masih kosong untuk Anda tandatangani agar sisa dana Rp 38 juta dapat dibagi untuk membangun "hubungan baik" ke staf Jakarta.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tanda tangani kuitansi kosong (+Rp 25 jt bagian pribadi) untuk membuka jalan kenalan ke staf pusat.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 7, integritas: -11, loyalitas_pasukan: -5 },
          saldoDelta: 25_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText:
            'Staf tamu senang menerima cenderamata mewah, tetapi selisih pembukuan segera tercium tim pemeriksa Kodam.',
        },
        {
          kode: 'B',
          teks: 'Wajibkan nota terperinci per item belanja dan kembalikan seluruh sisa anggaran tunai ke bendahara resmi satuan.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 8, kemampuan_taktis: 3, loyalitas_pasukan: 4, dukungan_politik: -4 },
          addFlag: 'anti_korupsi_danton',
          outcomeText:
            'Pembukuan acara Anda dijadikan standar bersih oleh Paku batalyon, walau panitia lama menggerutu.',
        },
        {
          kode: 'C',
          teks: 'Alihkan sisa anggaran resmi secara transparan untuk makan siang tambahan regu jaga dan pengemudi tamu.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 6, integritas: 4, dukungan_politik: 2 },
          outcomeText:
            'Seluruh anggaran terserap nyata untuk prajurit pelaksana di bawah tanpa masuk kantong siapa pun.',
        },
        {
          kode: 'D',
          teks: 'Minta perwira senior keuangan mendampingi verifikasi akhir agar Anda tidak ditekan secara sepihak.',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 4, dukungan_politik: 2, kemampuan_taktis: 2 },
          outcomeText:
            'Kuitansi terisi wajar dan hubungan dengan staf tamu tetap berjalan sopan.',
        },
      ],
    }),
    4: v({
      track: 4,
      jabatan: (kec) => `Danton Pemeriksa Kualitas Katering Barak — ${kec}`,
      lokasi_kerja: 'Dapur Umum & Ruang Makan Prajurit, Karawang',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Gizi Tamtama Muda: Daging Kualitas Bawah & Suap Pemasok',
        lokasi: 'Dapur Lapangan Batalyon',
        mood: 'cerah_resmi',
        hotspots: [
          {
            id: 'hs_lampu',
            label: 'Cek Suhu Ruang Simpan Daging',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'lampu_komando',
            efek_teks: 'Pemasok menukar jatah daging segar prajurit dengan daging beku kedaluwarsa.',
          },
        ],
      },
      buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenjelang jadwal makan siang batalyon, Anda sebagai ${actualRank} mendapati pemasok dapur mengirim daging beku berkualitas buruk berbau tengik untuk pasukan. Saat Anda menegur, pemasok menawarkan Rp 28 juta dan jatah daging premium khusus untuk meja perwira saja.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tolak seluruh pasokan daging buruk di pintu gerbang dan ikut makan menu darurat yang sama di meja tamtama.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 8, integritas: 7, kemampuan_taktis: 2, dukungan_politik: -3 },
          addFlag: 'anti_korupsi_danton',
          outcomeText:
            'Pemasok terpaksa mengganti daging segar sore itu juga; seluruh bintara dan tamtama mengenang pengorbanan Anda.',
        },
        {
          kode: 'B',
          teks: 'Terima uang tunai Rp 28 juta serta daging khusus meja perwira asalkan bumbu dapur menutupi bau masakan.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 4, integritas: -12, loyalitas_pasukan: -8 },
          saldoDelta: 28_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText:
            'Dua belas prajurit mengalami keracunan pangan massal malam harinya dan penyelidikan menyeret meja perwira.',
        },
        {
          kode: 'C',
          teks: 'Panggil ahli gizi kesehatan satuan melakukan uji cepat dan tahan pembayaran tagihan vendor sampai kualitas sesuai kontrak.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 5, integritas: 6, loyalitas_pasukan: 4, dukungan_politik: -1 },
          outcomeText:
            'Prosedur kesehatan memaksa vendor memenuhi standar tanpa kegaduhan.',
        },
        {
          kode: 'D',
          teks: 'Ganti sementara menu protein siang itu dari pos koperasi peleton (-Rp 4 jt pribadi) sambil menyurat resmi ke Danki.',
          risiko_perkiraan: 'Rendah',
          deltas: { loyalitas_pasukan: 7, integritas: 5, dukungan_politik: 1 },
          saldoDelta: -4_000_000,
          outcomeText:
            'Prajurit mendapat asupan layak hari itu juga berkat kepedulian pribadi Anda.',
        },
      ],
    }),
  },

  y1_c3_nepotisme_lomba: {
    1: v({
      track: 1,
      jabatan: (kec) => `Danton Pembina Tim Lomba Wilayah — ${kec}`,
      lokasi_kerja: 'Karawang, Jawa Barat',
      scene: {
        preset: 'LAPANGAN_HUTAN',
        judul: 'Seleksi Tim Karya Bakti & Titipan Pemda untuk Penghargaan Nasional',
        lokasi: 'Desa Percontohan Kodam, Karawang',
        mood: 'cerah_resmi',
        hotspots: [
          {
            id: 'hs_patroli',
            label: 'Periksa Daftar Pelaksana Lapangan',
            aksi_visual: 'toggle_class',
            target_svg_id: 'patroli_lapangan',
            efek_teks: 'Bintara Babinsa paling berjasa hendak dicoret agar keponakan camat masuk tim penerima piagam.',
          },
        ],
      },
      buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nDi akhir tahun dinas pertama sebagai ${actualRank}, satuan Anda masuk nominasi lomba Pembinaan Teritorial terbaik. Camat setempat dan perwira staf meminta Anda mencantumkan nama menantu pejabat kabupaten sebagai perwira pelaksana utama piagam penghargaan, menyingkirkan Kopda lapangan yang paling bekerja keras.`,
      choices: [
        {
          kode: 'A',
          teks: 'Masukkan nama menantu pejabat ke urutan teratas piagam agar Pemda melancarkan anggaran hibah pos tahun depan.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 7, integritas: -8, loyalitas_pasukan: -7 },
          isNepotisme: true,
          blocksPromotion: true,
          outcomeText:
            'Bintara lapangan patah arang melihat jerih payahnya dirampas dalam laporan resmi.',
        },
        {
          kode: 'B',
          teks: 'Cantumkan nama Kopda pelaksana lapangan secara penuh dan berikan piagam mitra kehormatan terpisah bagi aparat pemda.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 6, loyalitas_pasukan: 6, dukungan_politik: 3, kemampuan_taktis: 2 },
          outcomeText:
            'Keadilan terjaga bagi prajurit tanpa memutus silaturahmi baik dengan kantor kecamatan.',
        },
        {
          kode: 'C',
          teks: 'Tolak mentah campur tangan sipil dan serahkan daftar riil ke tim penilai pusat apa adanya.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 8, loyalitas_pasukan: 6, dukungan_politik: -5 },
          addFlag: 'anti_nepotisme_ton',
          outcomeText:
            'Tim menang telak berdasar verifikasi lapangan, walau elite kecamatan berbalik dingin.',
        },
        {
          kode: 'D',
          teks: 'Tampilkan presentasi capaian berbasis tim kolektif tanpa menonjolkan satu nama individu pun di panggung.',
          risiko_perkiraan: 'Rendah',
          deltas: { kemampuan_taktis: 4, integritas: 3, dukungan_politik: 1, loyalitas_pasukan: 2 },
          outcomeText:
            'Kegaduhan pribadi mereda meski kontribusi luar biasa prajurit lapangan tidak disorot khusus.',
        },
      ],
    }),
    2: v({
      track: 2,
      jabatan: (kec) => `Danton Penguji Kesiapan Lomba Kostrad — ${kec}`,
      lokasi_kerja: 'Karawang, Jawa Barat',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Rekayasa Perlengkapan Lomba: Senapan Modifikasi Ilegal',
        lokasi: 'Gudang Senjata Kompi B',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Cek Nomor Seri Senjata Tanding',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Oknum pelatih menawarkan memasang komponen optik khusus ilegal di senapan standar lomba.',
          },
        ],
      },
      buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenjelang penutup tahun sebagai ${actualRank}, peleton Anda akan bertanding di Lomba Tembak Reaksi antar-divisi. Pelatih lama menawarkan "jalur aman juara": menyelipkan pelatuk modifikasi dan amunisi pilihan non-standar beserta surat keterangan fiktif dari gudang agar skor batalyon melesat.`,
      choices: [
        {
          kode: 'A',
          teks: 'Gunakan senjata standar pabrikan apa adanya dan kejar keunggulan lewat tambahan porsi latihan bidik kering.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, kemampuan_taktis: 6, loyalitas_pasukan: 5, dukungan_politik: -3 },
          addFlag: 'anti_nepotisme_ton',
          outcomeText:
            'Peleton bertanding bersih dan meraih podium dengan kemampuan murni yang disegani lawan.',
        },
        {
          kode: 'B',
          teks: 'Pasang komponen modifikasi ilegal demi menjamin piala dan bonus komandan batalyon.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 5, integritas: -11, kemampuan_taktis: -4, loyalitas_pasukan: -5 },
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText:
            'Tim pemeriksaan senjata panitia menemukan modifikasi ilegal; regu didiskualifikasi memalukan.',
        },
        {
          kode: 'C',
          teks: 'Ajukan izin resmi penggunaan alat bantu standar yang diperbolehkan aturan baru meski pengurusan berkasnya rumit.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 5, integritas: 4, dukungan_politik: 2 },
          outcomeText:
            'Prosedur resmi membuat regu tetap kompetitif tanpa melanggar regulasi lomba.',
        },
        {
          kode: 'D',
          teks: 'Laporkan praktik curang pelatih lama secara internal dan minta pengawasan ganda di gudang senjata.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 8, loyalitas_pasukan: 4, dukungan_politik: -5, kemampuan_taktis: 2 },
          outcomeText:
            'Gudang bersih dari pelanggaran teknis, tetapi kelompok pelatih lama mulai memusuhi Anda.',
        },
      ],
    }),
    3: v({
      track: 3,
      jabatan: (kec) => `Danton Nominasi Beasiswa Kursus Luar Negeri — ${kec}`,
      lokasi_kerja: 'Markas Batalyon & Staf Personel Divisi',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Kursus Singkat Luar Negeri: Pertukaran Putra Jenderal vs Perwira Berprestasi',
        lokasi: 'Ruang Rapat Staf Personel Divisi',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_peta',
            label: 'Lihat Peringkat Bahasa & Taktik',
            aksi_visual: 'toggle_class',
            target_svg_id: 'peta_situasi',
            efek_teks: 'Kuota pertukaran perwira muda dibuka; Anda masuk dua besar, namun kuota terancam digeser.',
          },
        ],
      },
      buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenjelang akhir tahun pertama sebagai ${actualRank}, dibuka satu kuota kursus perwira muda di luar negeri. Nilai tes bahasa dan taktik Anda berada di peringkat satu, namun seorang senior staf menawarkan: "Relakan kursi ini untuk kerabat pejabat atasan tahun ini, maka kami jamin promosi mulus Anda ke pos strategis tahun depan."`,
      choices: [
        {
          kode: 'A',
          teks: 'Terima barter kursi kursus demi mengamankan dukungan gerbong staf personel di masa depan.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 8, integritas: -8, loyalitas_pasukan: -5 },
          isNepotisme: true,
          blocksPromotion: true,
          outcomeText:
            'Rekan seangkatan mengetahui transaksi barter itu dan menandai Anda sebagai bagian dari politik transaksional.',
        },
        {
          kode: 'B',
          teks: 'Pertahankan hak peringkat pertama Anda dengan menyerahkan hasil tes asli langsung ke asisten personel divisi.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 7, kemampuan_taktis: 5, loyalitas_pasukan: 4, dukungan_politik: -5 },
          addFlag: 'anti_nepotisme_ton',
          outcomeText:
            'Anda tetap berangkat atas dasar prestasi murni, walau kelompok staf personel mulai dingin.',
        },
        {
          kode: 'C',
          teks: 'Ajukan diri menjadi cadangan resmi dengan syarat tes tertulis ulang terbuka bagi seluruh peraih skor top 5.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 5, kemampuan_taktis: 4, dukungan_politik: 1, loyalitas_pasukan: 2 },
          outcomeText:
            'Uji terbuka memperkuat legitimasi prestasi di divisi tanpa konfrontasi kasar.',
        },
        {
          kode: 'D',
          teks: 'Tawarkan rekomendasi agar kerabat pejabat mengambil kuota gelombang teknis logistik terpisah tanpa menggeser kuota tempur Anda.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 4, kemampuan_taktis: 4, integritas: -1 },
          outcomeText:
            'Kedua jalur terpisah meredam ketegangan langsung di ruang staf.',
        },
      ],
    }),
    4: v({
      track: 4,
      jabatan: (kec) => `Danton Pembina Tim Pleton Tangkas — ${kec}`,
      lokasi_kerja: 'Lapangan Batalyon Kostrad, Karawang',
      scene: {
        preset: 'LAPANGAN_HUTAN',
        judul: 'Dilema Prajurit Cedera Lutut Jelang Final Pleton Tangkas',
        lokasi: 'Barak Tim Pleton Tangkas, Karawang',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_patroli',
            label: 'Cek Laporan Dokter Kesatuan',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'patroli_lapangan',
            efek_teks: 'Pelari andalan mengalami cedera meniskus namun memaksa disuntik pereda nyeri demi final.',
          },
        ],
      },
      buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenjelang final lomba antarkompi sebagai ${actualRank}, pelari andalan Anda mengalami pembengkakan lutut serius. Dokter menyarankan istirahat tiga minggu agar tidak cacat permanen, tetapi sang kopral memohon disuntik pereda nyeri agar tetap bisa membela peleton dan memenangkan bonus juara.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tarik pelari cedera dari skuad inti untuk pemulihan penuh dan latih cadangan sepanjang malam.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 6, loyalitas_pasukan: 7, kemampuan_taktis: 3, dukungan_politik: -2 },
          outcomeText:
            'Peleton finis di posisi kedua, tetapi karier jangka panjang sang kopral selamat dan semua prajurit menghormati empati Anda.',
        },
        {
          kode: 'B',
          teks: 'Setujui suntikan pereda nyeri paksa di luar catatan medis resmi demi trofi juara pertama kompi.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 5, integritas: -8, loyalitas_pasukan: -7, kemampuan_taktis: -3 },
          blocksPromotion: true,
          outcomeText:
            'Ligamen sang kopral robek di tengah lintasan, membuat tim dokter dan komandan menyorot keras keputusan Anda.',
        },
        {
          kode: 'C',
          teks: 'Atur ulang peran sang kopral hanya sebagai penembak statis tanpa beban lari cepat jika dokter resmi mengizinkan.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, loyalitas_pasukan: 4, integritas: 3 },
          outcomeText:
            'Strategi rotasi posisi memaksimalkan ketajaman tembaknya tanpa memperparah cedera lutut.',
        },
        {
          kode: 'D',
          teks: 'Minta bantuan fisioterapis profesional (-Rp 3 jt biaya pribadi) serta evaluasi aman pagi hari sebelum putusan final.',
          risiko_perkiraan: 'Rendah',
          deltas: { loyalitas_pasukan: 6, integritas: 4, kemampuan_taktis: 3 },
          saldoDelta: -3_000_000,
          outcomeText:
            'Penilaian medis objektif pagi hari menenangkan seluruh peleton dengan pengorbanan biaya dari Anda.',
        },
      ],
    }),
  },

  // =========================================================================
  // TAHUN 2028 (y2 — USIA 24 — LETDA -> LETTU) — 3 STAGES x 4 EXTRA TRACKS = 12 CASES
  // =========================================================================
  y2_c1_pamtas: {
    1: v({
      track: 1,
      jabatan: (kec) => `Danpos Satgas Pamtas Teritorial — Sektor ${kec}`,
      lokasi_kerja: (flags) =>
        flags.includes('anti_korupsi_danton')
          ? 'Atambua, NTT — Pos Kering Perbatasan (Mutasi Berat)'
          : 'Entikong, Kalimantan Barat — Pos Lintas Batas',
      scene: {
        preset: 'LAPANGAN_HUTAN',
        judul: 'Sengketa Patok Batas & Pasar Tradisional Lintas Negara',
        lokasi: 'Pasar Perbatasan & Patok Negara',
        mood: 'cerah_resmi',
        hotspots: [
          {
            id: 'hs_patroli',
            label: 'Cek Patok Negara & Lapak Warga',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'patroli_lapangan',
            efek_teks: 'Warga dua negara berbelanja kebutuhan pokok tanpa dokumen imigrasi di pasar hutan.',
          },
        ],
      },
      buildSituation: ({ actualRank, lokasiKerja, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMutasi memindahkan Anda sebagai ${actualRank} ke ${lokasiKerja}. Pagi ini warga desa perbatasan mengepung pos meminta pembukaan akses pasar tradisional lintas patok yang ditutup ketat pusat, sementara patroli menemukan pergeseran dua patok batas ke arah kebun warga.`,
      choices: [
        {
          kode: 'A',
          teks: 'Amankan titik patok asli dengan dokumentasi GPS, laporkan ke komando batas, dan fasilitasi jam pasar kemanusiaan terdata.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, integritas: 6, loyalitas_pasukan: 5, dukungan_politik: -1 },
          addFlag: 'tegas_penyelundup',
          outcomeText:
            'Patok negara terjaga sah dan warga tetap mendapat pasokan pangan di bawah pencatatan ketat.',
        },
        {
          kode: 'B',
          teks: 'Tutup total akses warga secara sepihak dengan tembakan peringatan agar bebas dari tugas pengawasan harian.',
          risiko_perkiraan: 'Tinggi',
          deltas: { kemampuan_taktis: -4, loyalitas_pasukan: -5, dukungan_politik: -6, integritas: -2 },
          blocksPromotion: true,
          outcomeText:
            'Ketegangan sosial meledak hingga insiden pelemparan batu yang memicu teguran komando atas.',
        },
        {
          kode: 'C',
          teks: 'Buka gerbang bebas tanpa pencatatan barang dengan imbalan "iuran keamanan pasar" (+Rp 90 jt) dari koordinator lapak.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 5, integritas: -11, loyalitas_pasukan: -5 },
          saldoDelta: 90_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText:
            'Iuran pasar mengalir masuk, tetapi celah bebas pengawasan dimanfaatkan untuk menyelundupkan miras dan narkotika.',
        },
        {
          kode: 'D',
          teks: 'Bangun pos pemeriksaan bersama imigrasi, bea cukai, dan tokoh adat untuk menyaring sembako warga murni.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 5, kemampuan_taktis: 4, integritas: 3, loyalitas_pasukan: 2 },
          outcomeText:
            'Sinergi lintas instansi menjaga stabilitas batas negara tanpa mengorbankan kebutuhan warga.',
        },
      ],
    }),
    2: v({
      track: 2,
      jabatan: (kec) => `Danpos Satgas Pamtas — Sektor ${kec}`,
      lokasi_kerja: 'Nunukan / Atambua — Pos Pengamanan Perbatasan',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Dana Operasi Pos Terpencil: Solar Generator & Uang Lauk Lintas Batas',
        lokasi: 'Pos Komando Terdepan Perbatasan',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Periksa Pengiriman Solar & Ransum Pos',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Oknum pengiriman logistik memotong setengah jatah solar genset dan obat malaria pos Anda.',
          },
        ],
      },
      buildSituation: ({ actualRank, lokasiKerja, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nSebagai ${actualRank} di ${lokasiKerja}, Anda mendapati kiriman solar genset dan obat anti-malaria pos hanya datang setengahnya dari manifes resmi. Oknum perantara logistik di pelabuhan membujuk Anda menandatangani penerimaan penuh dengan kompensasi tunai Rp 110 juta untuk pos.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tandatangani penerimaan penuh dan terima uang kompensasi (+Rp 110 jt) meski pos harus menghemat listrik malam.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 5, integritas: -11, loyalitas_pasukan: -7 },
          saldoDelta: 110_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText:
            'Tiga prajurit tumbang malaria tanpa obat lengkap ketika generator pos mati total.',
        },
        {
          kode: 'B',
          teks: 'Tahan kapal pengangkut dan minta inspektorat satgas menimbang ulang seluruh muatan di dermaga.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 8, loyalitas_pasukan: 6, kemampuan_taktis: 4, dukungan_politik: -5 },
          addFlag: 'tegas_penyelundup',
          outcomeText:
            'Obat dan solar dikirim penuh hari berikutnya; prajurit pos bersorak namun jaringan oknum pelabuhan dendam.',
        },
        {
          kode: 'C',
          teks: 'Catat kekurangan riil di berita acara bermaterai dan paksa perantara melengkapi dalam 72 jam sebelum laporan akhir.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 5, integritas: 5, dukungan_politik: 1, loyalitas_pasukan: 3 },
          outcomeText:
            'Kekurangan logistik pos dipenuhi tepat waktu secara tertib.',
        },
        {
          kode: 'D',
          teks: 'Beli obat malaria darurat di kota terdekat pakai tabungan pribadi (-Rp 12 jt) sembari melaporkan selisih secara berjenjang.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 7, integritas: 6, dukungan_politik: -1 },
          saldoDelta: -12_000_000,
          outcomeText:
            'Kesehatan prajurit pos terlindungi segera di tengah penyelidikan selisih kiriman.',
        },
      ],
    }),
    3: v({
      track: 3,
      jabatan: (kec) => `Danpos Satgas Pamtas — Sektor ${kec}`,
      lokasi_kerja: 'Pos Perbatasan Negara',
      scene: {
        preset: 'DAERAH_KONFLIK',
        judul: 'Tamu Politik Pusat di Perbatasan: Permintaan Pengawalan Konvoi Khusus',
        lokasi: 'Jalur Lintas Negara Perbatasan',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_barikade',
            label: 'Cek Surat Tugas Tamu Pusat',
            aksi_visual: 'toggle_class',
            target_svg_id: 'barikade_tempur',
            efek_teks: 'Pengusaha mitra anggota parlemen meminta truk tanpa manifesnya dikawal masuk gerbang.',
          },
        ],
      },
      buildSituation: ({ actualRank, lokasiKerja, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenjabat ${actualRank} di ${lokasiKerja}, sebuah iring-iringan tamu yang mengaku kerabat politisi senior Senayan datang membawa surat rekomendasi tidak resmi, meminta pos Anda meloloskan dua boks kontainer tertutup melintasi batas negara tanpa pemeriksaan bea cukai.`,
      choices: [
        {
          kode: 'A',
          teks: 'Loloskan kontainer dengan pengawalan khusus demi membangun relasi kuat ke politisi ibu kota.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 8, integritas: -11, loyalitas_pasukan: -5 },
          isNepotisme: true,
          blocksPromotion: true,
          outcomeText:
            'Kontainer ternyata berisi barang elektronik selundupan yang terungkap di pos kota provinsi.',
        },
        {
          kode: 'B',
          teks: 'Wajibkan pembukaan fisik boks bersama petugas bea cukai sesuai hukum negara tanpa memandang surat siapa pun.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 8, kemampuan_taktis: 5, loyalitas_pasukan: 5, dukungan_politik: -6 },
          addFlag: 'tegas_penyelundup',
          outcomeText:
            'Rombongan membatalkan penyeberangan sambil mengancam melobi pencopotan Anda dari pos.',
        },
        {
          kode: 'C',
          teks: 'Tahan kontainer di area karantina resmi dan kontak Dansatgas langsung via sandi untuk verifikasi keabsahan surat.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, integritas: 4, dukungan_politik: 2, loyalitas_pasukan: 2 },
          outcomeText:
            'Verifikasi atasan mengonfirmasi tidak ada misi resmi negara dan rombongan diputar balik secara legal.',
        },
        {
          kode: 'D',
          teks: 'Izinkan personel rombongan masuk setelah diperiksa namun tolak seluruh kendaraan boks tertutup melintasi gerbang.',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 4, dukungan_politik: 3, kemampuan_taktis: 3 },
          outcomeText:
            'Tamu tetap dilayani secara protokoler sementara kedaulatan perbatasan tidak ditembus barang ilegal.',
        },
      ],
    }),
    4: v({
      track: 4,
      jabatan: (kec) => `Danpos Satgas Pamtas — Sektor ${kec}`,
      lokasi_kerja: 'Pos Terpencil Perbatasan Darat',
      scene: {
        preset: 'LAPANGAN_HUTAN',
        judul: 'Klinik Darurat Pos Perbatasan & Kesetiaan Anggota Terisolir',
        lokasi: 'Pos Hutan Perbatasan Darat',
        mood: 'hujan_badai',
        hotspots: [
          {
            id: 'hs_patroli',
            label: 'Periksa Kondisi Anggota Sakit & Warga',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'patroli_lapangan',
            efek_teks: 'Hujan memutus jalur darat; stok oksigen pos menipis saat seorang bayi desa kejang demam.',
          },
        ],
      },
      buildSituation: ({ actualRank, lokasiKerja, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nDi pos terpencil ${lokasiKerja} sebagai ${actualRank}, longsor memutus jalan darat selama empat hari. Tepat malam itu, dua prajurit terserang demam tinggi bersamaan dengan seorang bayi warga desa yang butuh evakuasi ke kota kabupaten—sedangkan hanya ada satu perahu motor dengan bahan bakar terbatas.`,
      choices: [
        {
          kode: 'A',
          teks: 'Prioritaskan dua prajurit dan bayi warga dievakuasi bersama pada malam itu dengan pengawalan tim navigasi terbaik.',
          risiko_perkiraan: 'Tinggi',
          deltas: { kemampuan_taktis: 7, loyalitas_pasukan: 8, integritas: 6, dukungan_politik: 1 },
          outcomeText:
            'Navigasi sungai malam hari menembus arus deras hingga tiba di dermaga RS kabupaten dengan semua nyawa selamat.',
        },
        {
          kode: 'B',
          teks: 'Tunggu bantuan helikopter resmi besok pagi demi menghindari risiko kecelakaan perahu malam.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 2, kemampuan_taktis: -2, loyalitas_pasukan: -5, integritas: 1 },
          outcomeText:
            'Kabut tebal menunda helikopter hingga siang; bayi mengalami komplikasi berat yang menghantui moral pos.',
        },
        {
          kode: 'C',
          teks: 'Gunakan sisa BBM pos untuk membawa bayi dan satu prajurit kritis terlebih dahulu sementara Anda tetap tinggal memimpin pos.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 7, integritas: 6, kemampuan_taktis: 4, dukungan_politik: -1 },
          outcomeText:
            'Kesediaan komandan bertahan di pos dengan jatah darurat memicu penghormatan mendalam seluruh regu.',
        },
        {
          kode: 'D',
          teks: 'Minta bantuan perahu cepat pedagang lintas sungai dengan sewa resmi dari kas pos dan tabungan pribadi (-Rp 10 jt).',
          risiko_perkiraan: 'Rendah',
          deltas: { loyalitas_pasukan: 6, dukungan_politik: 3, integritas: 4 },
          saldoDelta: -10_000_000,
          outcomeText:
            'Dua perahu bergerak beriringan menyelamatkan seluruh pasien tanpa mengurangi penjagaan pos.',
        },
      ],
    }),
  },

  y2_c2_tambang_ilegal: {
    1: v({
      track: 1,
      jabatan: (kec) => `Danpos Pengawasan Hulu — Sektor ${kec}`,
      lokasi_kerja: 'Sungai & Desa Adat Perbatasan',
      scene: {
        preset: 'DAERAH_KONFLIK',
        judul: 'Pencemaran Merkuri Tambang Rakyat vs Korporasi Asing',
        lokasi: 'Desa Adat Hulu Sungai Perbatasan',
        mood: 'darurat_merah',
        hotspots: [
          {
            id: 'hs_titik',
            label: 'Cek Aliran Sungai Tercemar',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'titik_taktis',
            efek_teks: 'Pemuda desa memblokade jembatan menuntut penutupan tambang ilegal yang meracuni ikan.',
          },
        ],
      },
      buildSituation: ({ lokasiKerja, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMasih bertugas di ${lokasiKerja}, ratusan warga adat memblokade jalan menuju kamp penambang ilegal karena sungai mereka keruh tercemar merkuri. Bos tambang meminta Anda memukul mundur blokade warga dengan janji bantuan modal koperasi pos Rp 200 juta.`,
      choices: [
        {
          kode: 'A',
          teks: 'Berdiri di antara dua kubu, tutup operasi pembuangan limbah tambang ke sungai, dan lindungi hak hidup desa adat.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 8, loyalitas_pasukan: 7, kemampuan_taktis: 4, dukungan_politik: -5 },
          addFlag: 'tutup_tambang_ilegal',
          outcomeText:
            'Air sungai berangsur pulih dan warga adat menggelar doa keselamatan bagi pos Anda, meski cukong mengancam.',
        },
        {
          kode: 'B',
          teks: 'Bubarkan blokade warga secara paksa dan terima bantuan koperasi pos (+Rp 200 jt) dari pemilik tambang.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 6, integritas: -13, loyalitas_pasukan: -7 },
          saldoDelta: 200_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText:
            'Bentrokan membuat warga terluka dan rekaman pengerahan pos viral hingga Jakarta.',
        },
        {
          kode: 'C',
          teks: 'Fasilitasi rapat bersama dinas lingkungan kabupaten untuk menuntut penyediaan tangki air bersih warga dan moratorium galian.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 4, kemampuan_taktis: 5, integritas: 3, loyalitas_pasukan: 2 },
          outcomeText:
            'Blokade terbuka tertib sementara mesin penyaring limbah diwajibkan.',
        },
        {
          kode: 'D',
          teks: 'Gunakan satuan untuk mengawal pembagian air bersih tangki ke rumah warga sembari menandai koordinat galian ilegal.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 5, integritas: 4, kemampuan_taktis: 3, dukungan_politik: -2 },
          outcomeText:
            'Data koordinat galian ilegal masuk laporan resmi tanpa menimbulkan benturan langsung.',
        },
      ],
    }),
    2: v({
      track: 2,
      jabatan: (kec) => `Danpos Pengawas Logistik & Aset — ${kec}`,
      lokasi_kerja: 'Perbatasan Kalimantan / NTT',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Penyelundupan BBM Subsidi untuk Alat Berat Tambang Gelap',
        lokasi: 'Pangkalan Bahan Bakar Wilayah Perbatasan',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Cek Tangki Cadangan Solar',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Lima truk tangki subsidi berbelok ke tambang ilegal memakai surat jalan palsu.',
          },
        ],
      },
      buildSituation: ({ lokasiKerja, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nDi sekitar ${lokasiKerja}, tim Anda mencegat lima truk tangki solar bersubsidi rakyat yang hendak dikirim ke ekskavator tambang ilegal menggunakan kop surat mirip instansi keamanan. Pemilik armada menawarkan Rp 240 juta agar tangki tetap jalan.`,
      choices: [
        {
          kode: 'A',
          teks: 'Lepaskan lima tangki solar dengan menerima uang tutup mulut Rp 240 juta.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 5, integritas: -12, loyalitas_pasukan: -6 },
          saldoDelta: 240_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText:
            'Pemalsuan kop surat terendus tim intelijen pusat dan menyeret nama pos Anda.',
        },
        {
          kode: 'B',
          teks: 'Sita seluruh lima truk tangki, proses pemalsuan kop surat ke penyidik, dan alihkan jatah subsidi ke SPBU warga.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 8, kemampuan_taktis: 6, loyalitas_pasukan: 5, dukungan_politik: -5 },
          addFlag: 'tutup_tambang_ilegal',
          outcomeText:
            'Antrean solar nelayan dan petani setempat langsung terurai, meski mafia BBM marah besar.',
        },
        {
          kode: 'C',
          teks: 'Tahan truk hanya untuk mencabut kop surat palsu lalu serahkan kasusnya kepada Polres setempat.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 5, integritas: 4, dukungan_politik: 1 },
          outcomeText:
            'Kewenangan hukum berjalan sesuai batas yurisdiksi tanpa gesekan lintas instansi.',
        },
        {
          kode: 'D',
          teks: 'Gunakan salah satu truk untuk mengembalikan solar langsung ke pangkalan warga sebelum diserahkan ke kejaksaan.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 4, integritas: 2, kemampuan_taktis: 3, dukungan_politik: 1 },
          outcomeText:
            'Kebutuhan warga tertolong cepat, walau prosedur barang bukti harus dijelaskan ulang ke pemeriksa.',
        },
      ],
    }),
    3: v({
      track: 3,
      jabatan: (kec) => `Danpos Satgas Pamtas — Sektor ${kec}`,
      lokasi_kerja: 'Perbatasan Kalimantan / NTT',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Telepon Pejabat Pusat: Lindungi Investor Tambang Mitra Koalisi',
        lokasi: 'Pos Komando Perbatasan',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_peta',
            label: 'Tinjau Titik Konsesi Lintas Batas',
            aksi_visual: 'toggle_class',
            target_svg_id: 'peta_situasi',
            efek_teks: 'Penghubung elite pusat mengklaim tambang ilegal tersebut sedang dalam pengurusan izin.',
          },
        ],
      },
      buildSituation: ({ lokasiKerja, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nSaat bersiap menertibkan lokasi tambang liar di dekat ${lokasiKerja}, seorang staf ahli pejabat di ibu kota menelepon pribadi meminta operasi dibatalkan karena pemilik tambang adalah penyumbang dana politik penting—menjanjikan pengawalan karier ke Jakarta jika Anda patuh.`,
      choices: [
        {
          kode: 'A',
          teks: 'Batalkan patroli penertiban tambang demi memupuk kedekatan dengan lingkaran elit ibu kota.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 8, integritas: -11, loyalitas_pasukan: -6 },
          isNepotisme: true,
          blocksPromotion: true,
          outcomeText:
            'Operasi penindakan dihentikan mendadak; inspektorat mencatat pembatalan janggal dan menjadikannya hambatan pangkat.',
        },
        {
          kode: 'B',
          teks: 'Tetap laksanakan patroli penutupan resmi bersama polisi hutan atas dasar surat perintah tertulis Dansatgas.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 8, kemampuan_taktis: 5, loyalitas_pasukan: 6, dukungan_politik: -6 },
          addFlag: 'tutup_tambang_ilegal',
          outcomeText:
            'Anda tetap tegak di atas perintah resmi TNI meski sambungan ke elit ibu kota terputus dingin.',
        },
        {
          kode: 'C',
          teks: 'Minta staf ahli mengirim instruksi tertulis resmi melalui Pangdam jika memang ada kebijakan pengecualian negara.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, integritas: 5, dukungan_politik: 1 },
          outcomeText:
            'Tidak ada surat resmi yang berani dikeluarkan; tambang tetap ditutup secara elegan tanpa mempermalukan penelepon.',
        },
        {
          kode: 'D',
          teks: 'Lakukan penertiban terbatas di zona penyangga hutan negara sambil memberi tenggat 7 hari mengosongkan alat berat.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 3, kemampuan_taktis: 4, integritas: 1, loyalitas_pasukan: -1 },
          outcomeText:
            'Alat berat ditarik keluar tanpa bentrokan besar, walau hasil galian ilegal sebelumnya tidak disita.',
        },
      ],
    }),
    4: v({
      track: 4,
      jabatan: (kec) => `Danpos Satgas Pamtas — Sektor ${kec}`,
      lokasi_kerja: 'Perbatasan Kalimantan / NTT',
      scene: {
        preset: 'DAERAH_KONFLIK',
        judul: 'Ancaman Terhadap Keluarga Prajurit Pos oleh Preman Tambang',
        lokasi: 'Desa Dekat Pos Perbatasan',
        mood: 'darurat_merah',
        hotspots: [
          {
            id: 'hs_barikade',
            label: 'Perkuat Sektor Jaga Pos',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'barikade_tempur',
            efek_teks: 'Preman tambang mengintimidasi guru dan keluarga petugas pos di pasar desa.',
          },
        ],
      },
      buildSituation: ({ lokasiKerja, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nSetelah pos Anda memperketat patroli di ${lokasiKerja}, kelompok preman bersenjata tajam bayaran cukong tambang mulai mengintimidasi warung tempat anggota pos berbelanja dan mengirim pesan ancaman agar Anda memilih jalan damai.`,
      choices: [
        {
          kode: 'A',
          teks: 'Pimpin langsung pengamanan pasar bersama regu penuh, tangkap preman pengancam bersenjata tajam, dan serahkan ke Polres.',
          risiko_perkiraan: 'Tinggi',
          deltas: { loyalitas_pasukan: 7, kemampuan_taktis: 6, integritas: 5, dukungan_politik: -3 },
          addFlag: 'tutup_tambang_ilegal',
          outcomeText:
            'Wibawa negara kembali tegak; prajurit dan warga merasa terlindungi penuh.',
        },
        {
          kode: 'B',
          teks: 'Larang seluruh anggota keluar pos malam dan biarkan situasi mereda demi menghindari eskalasi.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 2, kemampuan_taktis: -4, loyalitas_pasukan: -6, integritas: -2 },
          outcomeText:
            'Warga merasa ditinggalkan aparat dan moral anggota pos jatuh karena terkesan gentar.',
        },
        {
          kode: 'C',
          teks: 'Minta bantuan regu pengaman dari pos tetangga untuk menyapu jalur pasar serta membuka klinik kesehatan gratis.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, loyalitas_pasukan: 6, integritas: 4, dukungan_politik: 2 },
          outcomeText:
            'Kehadiran pasukan ganda bersama bakti sosial memukul mundur intimidasi secara beradab.',
        },
        {
          kode: 'D',
          teks: 'Undang tokoh adat setempat menjadi penengah untuk mengisolasi preman luar dari dukungan sosial kampung.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 5, dukungan_politik: 4, loyalitas_pasukan: 4 },
          outcomeText:
            'Warga lokal sendiri mengusir para preman bayaran tanpa perlu melepaskan satu tembakan pun.',
        },
      ],
    }),
  },

  y2_c3_fitnah_sejawat: {
    1: v({
      track: 1,
      jabatan: (kec) => `Danpos Evaluasi Promosi — ${kec}`,
      lokasi_kerja: 'Pos Komando Satgas Pamtas',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Kampanye Hitam di Masyarakat Perbatasan Jelang Promosi Lettu',
        lokasi: 'Balai Desa & Makosatgas',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Telusuri Sumber Selebaran Fitnah',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Selebaran palsu menuduh pos Anda memeras petani perbatasan menjelang sidang Lettu.',
          },
        ],
      },
      buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenjelang penutupan tugas ${actualRank} untuk naik ke Letnan Satu, beredar selebaran gelap di desa yang menuding pos Anda memungut upeti panen warga—ternyata dimobilisasi oleh perwira saingan dari pos sektor sebelah untuk menggagalkan promosi Anda.`,
      choices: [
        {
          kode: 'A',
          teks: 'Undang tetua desa, babinsa, dan tim pengawas satgas dalam forum terbuka untuk membuktikan kebohongan selebaran.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, loyalitas_pasukan: 6, kemampuan_taktis: 4, dukungan_politik: -1 },
          outcomeText:
            'Kesaksian tulus kepala adat memulihkan nama bersih Anda di depan tim pemeriksa Satgas.',
        },
        {
          kode: 'B',
          teks: 'Beri uang ganti rugi diam-diam (-Rp 25 jt) agar penyebar selebaran menarik ucapannya tanpa sidang.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 3, integritas: -10, loyalitas_pasukan: -5 },
          saldoDelta: -25_000_000,
          blocksPromotion: true,
          outcomeText:
            'Uang tutup mulut justru dianggap sebagai pengakuan bersalah dan menahan kenaikan ke Lettu.',
        },
        {
          kode: 'C',
          teks: 'Lacak distribusi fotokopi selebaran bersama tim intelijen dan serahkan bukti ke Dansatgas secara senyap.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 7, integritas: 4, dukungan_politik: 2, loyalitas_pasukan: 2 },
          outcomeText:
            'Bukti transaksi pencetakan membungkam perwira rival tanpa memicu keributan antar-pos.',
        },
        {
          kode: 'D',
          teks: 'Abaikan rumor dan ajukan audit sukarela buku tamu serta rekening pos sejak hari pertama bertugas.',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 6, kemampuan_taktis: 3, dukungan_politik: -2, loyalitas_pasukan: 4 },
          outcomeText:
            'Buku catatan bersih menjadi tameng paling kuat saat dewan meneken rekomendasi Lettu Anda.',
        },
      ],
    }),
    2: v({
      track: 2,
      jabatan: (kec) => `Danpos Evaluasi Akhir — ${kec}`,
      lokasi_kerja: 'Pos Komando Satgas Pamtas',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Adu Domba Audit Akhir: Barang Sitaan Gudang Raib Sebelum Serah Terima',
        lokasi: 'Gudang Barang Bukti Satgas',
        mood: 'darurat_merah',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Cek Segel Gudang Barang Bukti',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Sebagian barang sitaan berharga di pos hilang tepat sebelum tim penilai datang.',
          },
        ],
      },
      buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenjelang penutupan penugasan ${actualRank}, dua peti barang sitaan bernilai tinggi di gudang sementara pos menghilang malam sebelum serah terima. Dugaan kuat mengarah pada sabotase oknum yang sakit hati atas ketegasan Anda, sementara kenaikan pangkat ke Lettu menanti tanda tangan.`,
      choices: [
        {
          kode: 'A',
          teks: 'Lapor segera ke Polisi Militer, buka kunci rekaman jaga, dan terima konsekuensi tertundanya serah terima demi pengusutan penuh.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 8, kemampuan_taktis: 5, loyalitas_pasukan: 4, dukungan_politik: -3 },
          outcomeText:
            'Tim investigasi menemukan jejak oknum luar gerbang sehingga nama Anda bersih dari tuduhan penggelapan.',
        },
        {
          kode: 'B',
          teks: 'Pinjam barang pengganti sejenis dari pemasok lokal untuk menutupi kekosongan sementara saat inspeksi berlangsung.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 3, integritas: -11, loyalitas_pasukan: -6 },
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText:
            'Nomor seri barang pengganti tidak cocok dengan berita acara awal dan langsung membekukan berkas Lettu Anda.',
        },
        {
          kode: 'C',
          teks: 'Gelar penyisiran cepat radius 2 km bersama regu lacak sebelum matahari terbit untuk memburu pelaku pencurian.',
          risiko_perkiraan: 'Tinggi',
          deltas: { kemampuan_taktis: 8, loyalitas_pasukan: 6, integritas: 4, dukungan_politik: -1 },
          outcomeText:
            'Regu berhasil mencegat perahu penyelundup barang bukti di tepi sungai tepat sebelum fajar!',
        },
        {
          kode: 'D',
          teks: 'Catat kehilangan resmi di berita acara serah terima sambil melampirkan daftar personel piket malam.',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 5, kemampuan_taktis: 2, dukungan_politik: 1 },
          outcomeText:
            'Kejujuran laporan melindungi Anda dari sanksi pidana, meski penilaian manajemen pos tergores.',
        },
      ],
    }),
    3: v({
      track: 3,
      jabatan: (kec) => `Danpos Evaluasi Promosi — ${kec}`,
      lokasi_kerja: 'Pos Komando Satgas Pamtas',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Sidang Lettu: Rekomendasi Tunggal vs Putra Daerah Pilihan Politik',
        lokasi: 'Makosatgas Perbatasan',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_peta',
            label: 'Cek Daftar Nilai Penugasan Satgas',
            aksi_visual: 'toggle_class',
            target_svg_id: 'peta_situasi',
            efek_teks: 'Satu kuota pangkat dan penghargaan satgas terbaik diperebutkan oleh lobi senior.',
          },
        ],
      },
      buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenutup penugasan perbatasan menuju Letnan Satu, Dansatgas memberi tahu bahwa ada tekanan dari luar untuk mendahulukan kenaikan pangkat seorang perwira kerabat tokoh daerah. Anda diminta "mengalah sementara" pada gelombang pertama kenaikan pangkat dengan janji posisi enak di kota provinsi.`,
      choices: [
        {
          kode: 'A',
          teks: 'Setujui mengalah di gelombang pertama demi janji posisi strategis kota dan restu senior.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 7, integritas: -6, loyalitas_pasukan: -5 },
          isNepotisme: true,
          blocksPromotion: true,
          outcomeText:
            'Janji mutasi enak tidak kunjung turun sementara Anda tertinggal satu tingkat di belakang seangkatan.',
        },
        {
          kode: 'B',
          teks: 'Tolak barter promosi; paparkan catatan operasi bersih Anda di hadapan rapat evaluasi perwira.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, kemampuan_taktis: 5, loyalitas_pasukan: 5, dukungan_politik: -3 },
          outcomeText:
            'Kinerja nyata Anda tidak terbantahkan di rapat evaluasi dan meloloskan pangkat Letnan Satu tepat waktu.',
        },
        {
          kode: 'C',
          teks: 'Usulkan penambahan kuota khusus bagi seluruh Danpos garis depan yang bebas pelanggaran sepanjang tahun.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 4, dukungan_politik: 4, loyalitas_pasukan: 4, integritas: 2 },
          outcomeText:
            'Usulan Anda diterima komando atas sehingga seluruh perwira berprestasi tetap naik tanpa saling menjegal.',
        },
        {
          kode: 'D',
          teks: 'Serahkan sepenuhnya penilaian ke dewan kodam tanpa ikut lobi informal maupun perdebatan terbuka.',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 4, dukungan_politik: 1, loyalitas_pasukan: 2 },
          outcomeText:
            'Proses berjalan wajar dan nama Anda lolos sesuai ambang nilai dinas.',
        },
      ],
    }),
    4: v({
      track: 4,
      jabatan: (kec) => `Danpos Pembinaan Akhir — ${kec}`,
      lokasi_kerja: 'Pos Komando Satgas Pamtas',
      scene: {
        preset: 'LAPANGAN_HUTAN',
        judul: 'Ujian Akhir Regu: Menutup Pelanggaran Disiplin Bintara Teladan',
        lokasi: 'Pos Sektor Pamtas',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_patroli',
            label: 'Cek Laporan Piket Malam',
            aksi_visual: 'toggle_class',
            target_svg_id: 'patroli_lapangan',
            efek_teks: 'Bintara andalan Anda ketahuan meninggalkan pos 3 jam demi menemui istrinya yang melahirkan.',
          },
        ],
      },
      buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nSeminggu sebelum evaluasi akhir pangkat ${actualRank} menuju Letnan Satu, seorang Sersan paling berjasa yang selama ini menjaga prestasi pos Anda kedapatan meninggalkan pos tanpa izin tertulis selama 4 jam demi menengok istrinya yang melahirkan kritis di puskesmas terdekat.`,
      choices: [
        {
          kode: 'A',
          teks: 'Terapkan sanksi pembinaan disiplin tertulis secara proporsional disertai surat keterangan kondisi darurat kemanusiaan ke Dansatgas.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 6, loyalitas_pasukan: 5, kemampuan_taktis: 4, dukungan_politik: 1 },
          outcomeText:
            'Keseimbangan hukum dan empati Anda dihormati Dansatgas maupun seluruh prajurit pos.',
        },
        {
          kode: 'B',
          teks: 'Hapus seluruh catatan piket malam itu agar rapor pos terlihat 100% sempurna menjelang promosi Lettu.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 3, integritas: -10, kemampuan_taktis: -3, loyalitas_pasukan: 2 },
          blocksPromotion: true,
          outcomeText:
            'Pemeriksaan silang buku piket oleh tim pengawas menemukan penghapusan halaman dan menahan berkas Lettu Anda.',
        },
        {
          kode: 'C',
          teks: 'Jatuhkan hukuman disiplin terberat dan ajukan pemecatan tanpa mendengar keterangan medis istrinya.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 2, integritas: 3, loyalitas_pasukan: -8, dukungan_politik: 2 },
          outcomeText:
            'Aturan dijalankan kaku, tetapi seluruh anggota pos kehilangan kedekatan emosional dengan Anda.',
        },
        {
          kode: 'D',
          teks: 'Beri izin susulan tertulis berbasis keadaan darurat, ambil alih jaga malam pos oleh Anda sendiri, dan sampaikan bantuan pribadi (-Rp 6 jt).',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 8, integritas: 5, kemampuan_taktis: 3, dukungan_politik: -2 },
          saldoDelta: -6_000_000,
          outcomeText:
            'Pengorbanan Anda turun menjaga pos dan membantu persalinan membuat loyalitas anggota tak tergoyahkan.',
        },
      ],
    }),
  },

  // =========================================================================
  // TAHUN 2030 (y3 — USIA 26 — LETTU -> KAPTEN & CABANG) — 3 STAGES x 4 EXTRA TRACKS = 12 CASES
  // =========================================================================
  y3_c1_bencana_aceh: {
    1: v({
      track: 1,
      jabatan: (kec) => `Danki Satgas Bencana & Teritorial — ${kec}`,
      lokasi_kerja: 'Aceh Tenggara — Wilayah Bencana & Terisolir',
      scene: {
        preset: 'BENCANA_ALAM',
        judul: 'Gempa & Konflik Pembagian Tenda antar-Desa Terisolir',
        lokasi: 'Lembah Terisolir Aceh',
        mood: 'hujan_badai',
        hotspots: [
          {
            id: 'hs_posko',
            label: 'Cek Distribusi Tenda & Obat',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'posko_evakuasi',
            efek_teks: 'Dua kelompok desa nyaris bentrok memperebutkan truk bantuan yang tiba di persimpangan.',
          },
        ],
      },
      buildSituation: ({ actualRank, lokasiKerja, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMutasi menempatkan Anda sebagai ${actualRank} di ${lokasiKerja}. Gempa susulan merusak dua kecamatan; dua kelompok warga nyaris bentrok memperebutkan truk logistik di persimpangan jalan sementara pemimpin lokal mendesak prioritas untuk desa pemilihnya.`,
      choices: [
        {
          kode: 'A',
          teks: 'Turunkan prajurit tanpa senjata laras panjang membagi bantuan secara merata berdasar jumlah jiwa di kedua desa.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 7, integritas: 6, kemampuan_taktis: 4, dukungan_politik: -2 },
          addFlag: 'pahlawan_evakuasi',
          outcomeText:
            'Pembagian adil langsung memadamkan keributan dan mengangkat wibawa satuan di mata warga.',
        },
        {
          kode: 'B',
          teks: 'Ikuti arahan politisi lokal mengawal seluruh truk menuju desa basis suaranya demi dukungan daerah.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 7, integritas: -8, loyalitas_pasukan: -7 },
          blocksPromotion: true,
          outcomeText:
            'Ketidakadilan distribusi diberitakan nasional dan memicu evaluasi pencopotan oleh Pangdam.',
        },
        {
          kode: 'C',
          teks: 'Dirikan satu posko terpusat di lapangan kecamatan dan undang kedua kepala desa menjadi saksi pembagian.',
          risiko_perkiraan: 'Rendah',
          deltas: { kemampuan_taktis: 5, integritas: 4, dukungan_politik: 2, loyalitas_pasukan: 2 },
          outcomeText:
            'Transparansi lapangan meredam curiga, walau lansia harus berjalan menuju posko pusat.',
        },
        {
          kode: 'D',
          teks: 'Kirim pasukan berjalan kaki menembus jalur bukit membawa logistik ringan ke desa paling terpencil malam ini juga.',
          risiko_perkiraan: 'Tinggi',
          deltas: { kemampuan_taktis: 7, loyalitas_pasukan: 6, integritas: 5, dukungan_politik: -1 },
          outcomeText:
            'Desa terdalam tertolong tepat waktu sebelum hujan kembali memutus jalan setapak.',
        },
      ],
    }),
    2: v({
      track: 2,
      jabatan: (kec) => `Danki Logistik Bencana — ${kec}`,
      lokasi_kerja: 'Pidie, Aceh — Posko Utama Bencana',
      scene: {
        preset: 'BENCANA_ALAM',
        judul: 'Helikopter Bantuan Digunakan Mengangkut Barang Pribadi Pejabat',
        lokasi: 'Landasan Darurat Aceh',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_heli',
            label: 'Periksa Muatan Helikopter Bantuan',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'tim_evakuasi',
            efek_teks: 'Pejabat daerah meminta satu sorti heli kemanusiaan mengevakuasi brankas dan kendaraan antik pribadinya.',
          },
        ],
      },
      buildSituation: ({ actualRank, lokasiKerja, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenjabat ${actualRank} pengendali pendaratan di ${lokasiKerja}, satu-satunya helikopter angkut berat siap terbang menuju lembah terisolir. Seorang pejabat teras provinsi mendesak agar satu sorti terbang dipakai menyelamatkan aset berharga miliknya sebelum warga dievakuasi.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tolak tegas permintaan pribadi dan muat 100% pasien kritis serta tim medis ke dalam kabin helikopter.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 8, loyalitas_pasukan: 7, kemampuan_taktis: 4, dukungan_politik: -5 },
          addFlag: 'pahlawan_evakuasi',
          outcomeText:
            'Seluruh pasien darurat selamat di RS rujukan, walau pejabat provinsi tersebut menandai Anda sebagai perwira keras kepala.',
        },
        {
          kode: 'B',
          teks: 'Izinkan sorti khusus aset pejabat demi imbalan dukungan percepatan jaringan di ibu kota provinsi.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 7, integritas: -12, loyalitas_pasukan: -7 },
          isNepotisme: true,
          blocksPromotion: true,
          outcomeText:
            'Penundaan evakuasi menyebabkan dua warga terluka parah terlambat ditangani dan memicu kemarahan publik.',
        },
        {
          kode: 'C',
          teks: 'Laporkan permintaan tersebut ke Posko Pusat BNPB–Kodam agar penolakan turun langsung dari otoritas pusat.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 5, integritas: 4, dukungan_politik: 1 },
          outcomeText:
            'Perintah pusat mengunci prioritas evakuasi manusia tanpa membuat Anda bentrok langsung secara personal.',
        },
        {
          kode: 'D',
          teks: 'Kirim tim darat berjalan kaki mengamankan dokumen resmi kantor daerah sementara helikopter tetap fokus evakuasi medis.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, loyalitas_pasukan: 5, integritas: 4, dukungan_politik: 1 },
          outcomeText:
            'Arsip vital pemerintahan dan nyawa warga terselamatkan bersamaan.',
        },
      ],
    }),
    3: v({
      track: 3,
      jabatan: (kec) => `Danki Operasi Teritorial — ${kec}`,
      lokasi_kerja: 'Aceh — Sektor Pengamanan Pemulihan',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Kamera Media & Berebut Klaim Evakuasi di Tengah Banjir',
        lokasi: 'Posko Informasi Bencana Aceh',
        mood: 'cerah_resmi',
        hotspots: [
          {
            id: 'hs_peta',
            label: 'Tinjau Titik Sorot Media Nasional',
            aksi_visual: 'toggle_class',
            target_svg_id: 'peta_situasi',
            efek_teks: 'Tim humas pejabat pusat ingin pasukan mengulang adegan evakuasi demi liputan televisi.',
          },
        ],
      },
      buildSituation: ({ actualRank, lokasiKerja, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nSaat memimpin posko lapangan sebagai ${actualRank} di ${lokasiKerja}, tim protokol rombongan pejabat pusat meminta Anda menarik dua perahu karet dari sektor banjir aktif untuk mengawal sesi foto pejabat membagikan mi instan demi tayangan berita sore.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tolak menarik perahu karet dari zona merah dan arahkan pejabat langsung turun membantu di posko dapur umum.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, loyalitas_pasukan: 7, kemampuan_taktis: 4, dukungan_politik: -4 },
          addFlag: 'pahlawan_evakuasi',
          outcomeText:
            'Evakuasi berjalan tanpa jeda menyelamatkan puluhan keluarga meski tim protokol merasa kurang terlayani.',
        },
        {
          kode: 'B',
          teks: 'Tarik dua perahu karet untuk mengawal liputan media pejabat demi menaikkan simpati elite pusat kepada Anda.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 7, loyalitas_pasukan: -8, integritas: -8 },
          blocksPromotion: true,
          outcomeText:
            'Warga yang menunggu evakuasi memvideokan pengalihan perahu dan memicu kritik pedas dari Mabes.',
        },
        {
          kode: 'C',
          teks: 'Tugaskan perahu cadangan yang sedang perbaikan ringan untuk pengamanan dermaga tanpa mengganggu regu inti.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 5, dukungan_politik: 4, integritas: 1 },
          outcomeText:
            'Operasi penyelamatan tetap penuh dan jadwal kunjungan pusat selesai tertib.',
        },
        {
          kode: 'D',
          teks: 'Ajak satu wartawan bersama tim evakuasi asli di lapangan agar liputan menangkap kerja nyata prajurit tanpa rekayasa.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 5, dukungan_politik: 4, integritas: 4 },
          outcomeText:
            'Siaran langsung kerja tulus prajurit di tengah banjir justru melambungkan citra TNI secara alami.',
        },
      ],
    }),
    4: v({
      track: 4,
      jabatan: (kec) => `Danki Penanggulangan Bencana — ${kec}`,
      lokasi_kerja: 'Aceh — Posko Kesehatan & Pengungsi',
      scene: {
        preset: 'BENCANA_ALAM',
        judul: 'Wabah Diare di Tenda Pengungsian & Kelelahan Ekstrem Pasukan',
        lokasi: 'Tenda Pengungsi Aceh',
        mood: 'hujan_badai',
        hotspots: [
          {
            id: 'hs_posko',
            label: 'Cek Sumber Air Bersih Pengungsi',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'posko_evakuasi',
            efek_teks: 'Pasukan sudah 6 hari tidak tidur penuh; wabah diare mulai menyerang balita di tenda.',
          },
        ],
      },
      buildSituation: ({ actualRank, lokasiKerja, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nPada hari keenam operasi di ${lokasiKerja}, pasukan Anda kelelahan berat sementara wabah diare mulai merebak di tenda anak-anak akibat air tercemar. Di saat yang sama, datang perintah seremonial pembersihan jalan kota untuk menyambut tamu kementerian esok pagi.`,
      choices: [
        {
          kode: 'A',
          teks: 'Alihkan prioritas pasukan membangun sistem filter air bersih darurat serta merotasi regu tidur bergantian.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 8, integritas: 6, kemampuan_taktis: 5, dukungan_politik: -3 },
          addFlag: 'pahlawan_evakuasi',
          outcomeText:
            'Wabah diare berhasil ditekan dalam 48 jam dan pasukan tetap bugar tanpa jatuh sakit massal.',
        },
        {
          kode: 'B',
          teks: 'Kerahkan pasukan yang kelelahan membersihkan jalan kota sepanjang malam demi menyambut rombongan pusat.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 5, loyalitas_pasukan: -8, kemampuan_taktis: -4, integritas: -5 },
          blocksPromotion: true,
          outcomeText:
            'Lima prajurit tumbang demam berdarah dan wabah tenda pengungsi memburuk.',
        },
        {
          kode: 'C',
          teks: 'Gandeng mahasiswa relawan & PMI menangani kebersihan tenda sementara tim Zeni fokus di instalasi air bersih.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, loyalitas_pasukan: 5, dukungan_politik: 3, integritas: 3 },
          outcomeText:
            'Pembagian peran dengan relawan sipil menyelamatkan pengungsi sekaligus menjaga kondisi pasukan.',
        },
        {
          kode: 'D',
          teks: 'Beli ratusan galon air minum dan obat anak memakai tabungan pribadi (-Rp 14 jt) agar distribusi tidak menunggu birokrasi.',
          risiko_perkiraan: 'Rendah',
          deltas: { loyalitas_pasukan: 7, integritas: 6, dukungan_politik: 1 },
          saldoDelta: -14_000_000,
          outcomeText:
            'Langkah cepat Anda menyelamatkan banyak nyawa balita di pengungsian.',
        },
      ],
    }),
  },

  y3_c2_korupsi_bansos: {
    1: v({
      track: 1,
      jabatan: (kec) => `Danki Logistik Bantuan — ${kec}`,
      lokasi_kerja: 'Aceh — Posko Penyaluran Wilayah',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Pemotongan Jatah Bantuan untuk Desa Penentang Kepala Daerah',
        lokasi: 'Gudang Penyaluran Bantuan Kecamatan',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_peta',
            label: 'Periksa Peta Desa Belum Terjangkau',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'peta_situasi',
            efek_teks: 'Dua desa korban banjir dicoret dari daftar penerima karena beda pilihan politik di pilkada.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nSaat mengawal distribusi bansos bencana, staf kabupaten diam-diam mencoret dua desa terdampak terparah karena kepala desanya berseberangan politik dengan pejabat daerah. Anda dijanjikan rekomendasi bintang karier provinsi jika menuruti daftar revisi itu.`,
      choices: [
        {
          kode: 'A',
          teks: 'Sertakan kembali kedua desa berdasar data kerusakan BNPB dan pimpin langsung konvoi pengantaran ke sana.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 8, loyalitas_pasukan: 6, kemampuan_taktis: 3, dukungan_politik: -5 },
          outcomeText:
            'Warga desa menangis haru menerima bantuan haknya, meski staf kabupaten melobi menggeser posisi Anda.',
        },
        {
          kode: 'B',
          teks: 'Ikuti daftar revisi staf kabupaten demi mengunci dukungan politik penguasa daerah.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 7, integritas: -11, loyalitas_pasukan: -7 },
          isNepotisme: true,
          blocksPromotion: true,
          outcomeText:
            'Ketimpangan bantuan mencuat ke media nasional dan menodai netralitas satuan.',
        },
        {
          kode: 'C',
          teks: 'Gunakan cadangan logistik TNI dan donasi masyarakat untuk menyuplai dua desa tersebut secara terpisah.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 5, loyalitas_pasukan: 5, integritas: 4, dukungan_politik: 1 },
          outcomeText:
            'Tidak ada warga kelaparan tanpa memicu perang terbuka dengan birokrasi kabupaten.',
        },
        {
          kode: 'D',
          teks: 'Undang wartawan daerah dan tokoh agama mengawal serah terima agar pemda tidak berani mencoret daftar lagi.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 6, kemampuan_taktis: 4, dukungan_politik: -2, loyalitas_pasukan: 4 },
          outcomeText:
            'Pengawasan publik memaksa daftar asli dipulihkan sepenuhnya.',
        },
      ],
    }),
    2: v({
      track: 2,
      jabatan: (kec) => `Danki Logistik Bencana — ${kec}`,
      lokasi_kerja: 'Aceh — Gudang Bahan Bakar Darurat',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Tawaran Jual Murah Solar Genset Pengungsian ke Pengusaha Sawit',
        lokasi: 'Depo BBM Posko Darurat',
        mood: 'darurat_merah',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Cek Meteran Tangki Cadangan',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Pengusaha lokal menawarkan Rp 290 juta untuk menyedot 40% solar genset bantuan darurat.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nStok solar darurat untuk generator rumah sakit lapangan menumpuk sementara di gudang terbuka. Seorang pengusaha kebun menawarkan membeli 40% pasokan dengan harga gelap Rp 290 juta untuk Anda, beralasan pasokan baru bisa dipesan lagi minggu depan.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tolak tawaran suap dan pasangi kunci gembok ganda serta daftar pakai jam per jam seluruh generator RS.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 8, loyalitas_pasukan: 6, kemampuan_taktis: 4, dukungan_politik: -4 },
          outcomeText:
            'Operasi medis darurat tetap menyala penuh sepanjang masa pemulihan bencana.',
        },
        {
          kode: 'B',
          teks: 'Jual sebagian kuota solar (+Rp 290 jt) karena meyakini pengiriman pengganti pusat akan datang tepat waktu.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 5, integritas: -13, loyalitas_pasukan: -7 },
          saldoDelta: 290_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText:
            'Badai menunda kapal tangki pengganti; genset RS lapangan padam empat jam dan memicu penyelidikan keras.',
        },
        {
          kode: 'C',
          teks: 'Serahkan pengelolaan seluruh stok solar ke Dinas ESDM dan BNPB dengan pengawalan jaga bergantian.',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 5, kemampuan_taktis: 3, dukungan_politik: 1 },
          outcomeText:
            'Pemisahan wewenang memutus godaan penyimpangan secara tertib.',
        },
        {
          kode: 'D',
          teks: 'Pinjamkan hanya sisa tangki berlebih ke ambulans relawan sipil dengan catatan resmi untuk mempercepat evakuasi.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 5, kemampuan_taktis: 5, integritas: 2 },
          outcomeText:
            'Mobilisasi medis desa ikut bergerak cepat secara sah.',
        },
      ],
    }),
    3: v({
      track: 3,
      jabatan: (kec) => `Danki Logistik Bencana — ${kec}`,
      lokasi_kerja: 'Aceh — Posko Donasi Nasional',
      scene: {
        preset: 'ISTANA_PRESIDEN',
        judul: 'Dana Donasi Swasta: Pencucian Nama Pengembang vs Kemandirian Posko',
        lokasi: 'Ruang Rapat Posko Terpadu',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_meja',
            label: 'Periksa Asal Donasi Korporasi',
            aksi_visual: 'toggle_class',
            target_svg_id: 'meja_kabinet',
            efek_teks: 'Perusahaan yang sedang tersangkut kasus pembalakan menawarkan bantuan Rp 250 juta untuk kompi.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nSebuah perusahaan kayu yang tengah disidik atas dugaan perambahan hutan penyebab banjir bandang justru menawarkan hibah tunai Rp 250 juta langsung ke tangan Anda agar kompi menjaga citra mereka dan memuji kontribusi perusahaan di depan wartawan.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tolak uang tunai dan sampaikan ke tim penyidik bahwa aktivitas perambahan hulu harus diusut sebagai pemicu banjir.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 8, loyalitas_pasukan: 6, kemampuan_taktis: 3, dukungan_politik: -6 },
          outcomeText:
            'Publik mengagumi keberanian Anda membongkar akar bencana, meski pelobi perusahaan marah besar.',
        },
        {
          kode: 'B',
          teks: 'Terima sumbangan tunai Rp 250 juta dan puji kepedulian perusahaan tersebut dalam wawancara media lokal.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 6, integritas: -12, loyalitas_pasukan: -7 },
          saldoDelta: 250_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText:
            'Warga korban banjir marah melihat TNI memuji perusahaan penebang bukit di belakang desa mereka.',
        },
        {
          kode: 'C',
          teks: 'Arahkan bantuan langsung melalui rekening resmi pemerintah daerah tanpa keterlibatan maupun pernyataan media dari TNI.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 5, integritas: 3, dukungan_politik: 2 },
          outcomeText:
            'Satuan tetap menjaga netralitas penuh dari pencitraan korporasi bermasalah.',
        },
        {
          kode: 'D',
          teks: 'Terima hanya bantuan alat berat fisik ekskavator untuk mengeruk sungai selama 14 hari tanpa foto seremonial.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, loyalitas_pasukan: 4, integritas: 1, dukungan_politik: 1 },
          outcomeText:
            'Sungai cepat normal kembali tanpa Anda menggadaikan suara hukum atau menerima uang tunai.',
        },
      ],
    }),
    4: v({
      track: 4,
      jabatan: (kec) => `Danki Logistik Bencana — ${kec}`,
      lokasi_kerja: 'Aceh — Gudang Sandang & Obat Pengungsi',
      scene: {
        preset: 'BENCANA_ALAM',
        judul: 'Penggelapan Selimut & Susu Bayi di Pos Penampungan',
        lokasi: 'Pos Penampungan Utama Aceh',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_posko',
            label: 'Cek Stok Susu & Obat Anak',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'posko_evakuasi',
            efek_teks: 'Stok susu bayi dan selimut tebal ditemukan ditimbun di rumah oknum relawan mitra.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nSeorang anggota patroli Anda melaporkan penemuan ratusan dus susu bayi dan selimut tebal ditimbun di gudang keluarga oknum panitia lokal untuk dijual setelah status darurat berakhir. Panitia tersebut berkerabat dekat dengan atasan daerah Anda.`,
      choices: [
        {
          kode: 'A',
          teks: 'Segel gudang penimbun seketika bersama polisi dan bagikan seluruh dus susu bayi malam itu juga ke tenda ibu menyusui.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 8, loyalitas_pasukan: 8, kemampuan_taktis: 4, dukungan_politik: -4 },
          outcomeText:
            'Bayi-bayi pengungsi tertolong segera dan prajurit berbangga atas ketegasan moral Anda.',
        },
        {
          kode: 'B',
          teks: 'Laporkan diam-diam ke kerabat atasan tersebut agar ditangani kekeluargaan tanpa penyegelan.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 5, integritas: -10, loyalitas_pasukan: -7 },
          isNepotisme: true,
          blocksPromotion: true,
          outcomeText:
            'Barang bukti keburu dipindahkan malam itu dan menyulut kemarahan para ibu di pengungsian.',
        },
        {
          kode: 'C',
          teks: 'Terapkan sistem kartu pengungsi dan audit stok harian terbuka agar penimbunan susulan mustahil terjadi.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, integritas: 4, loyalitas_pasukan: 3, dukungan_politik: 1 },
          outcomeText:
            'Tata kelola gudang membaik cepat dengan dukungan seluruh tim medis dan relawan.',
        },
        {
          kode: 'D',
          teks: 'Paksa panitia menyerahkan seluruh barang kembali dalam 2 jam dengan ancaman pengambilalihan penuh posko oleh TNI.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 5, loyalitas_pasukan: 6, integritas: 5, dukungan_politik: -1 },
          outcomeText:
            'Susu dan selimut kembali tepat waktu tanpa drama berkepanjangan.',
        },
      ],
    }),
  },

  y3_c3_percepatan_kapten: {
    1: v({
      track: 1,
      jabatan: (kec) => `Perwira Teritorial Berprestasi / Calon Kapten (${kec})`,
      lokasi_kerja: 'Aceh — Forum Koordinasi Pimpinan Daerah',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Persimpangan Kapten (Track Teritorial): Pilihan Jalur Pengabdian Wilayah',
        lokasi: 'Pendopo & Markas Komando Korem, Aceh',
        mood: 'cerah_resmi',
        hotspots: [
          {
            id: 'hs_peta',
            label: 'Tinjau Peta 4 Arah Karier Kapten',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'peta_situasi',
            efek_teks: 'Tersedia jalur Ajudan Gubernur (-1 thn), Ajudan Bupati, Prestasi Militer (-1 thn), atau Reguler.',
          },
        ],
      },
      buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nKeberhasilan penanganan wilayah bencana membuat nama ${actualRank} dikenal luas di kalangan pimpinan daerah maupun komando militer. Kini Anda berdiri di persimpangan naik pangkat **Kapten** dengan empat jalur karier berbeda:\n• **Ajudan Gubernur** (percepatan -1 tahun, mendampingi kebijakan tingkat provinsi).\n• **Ajudan Bupati** (mengawal dinamika kabupaten strategis & anggaran daerah).\n• **Jalur Prestasi Militer** (percepatan -1 tahun di Satuan Tempur Elit).\n• **Jalur Reguler Komando** (meniti batalyon teritorial secara bertahap).`,
      choices: [
        {
          kode: 'A',
          teks: 'Pilih percepatan sebagai Ajudan Gubernur di ibu kota provinsi untuk menjembatani kebijakan sipil-militer.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 7, kemampuan_taktis: 3, loyalitas_pasukan: -2 },
          acceleratesPromotion: true,
          percepatanTahun: 1,
          jalurLabel: 'Jalur Ajudan Gubernur (Percepatan Provinsi)',
          addFlag: 'branch_ajudan_gubernur',
          outcomeText:
            'Gubernur dan Pangdam menyetujui penunjukan Anda! Pangkat Kapten turun lebih cepat 1 tahun.',
        },
        {
          kode: 'B',
          teks: 'Ambil jalur Ajudan Bupati di kabupaten penghasil sumber daya strategis.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 6, kemampuan_taktis: 2, integritas: 1, loyalitas_pasukan: -2 },
          jalurLabel: 'Jalur Ajudan Bupati (Pendopo Daerah)',
          addFlag: 'branch_ajudan_bupati',
          outcomeText:
            'Anda resmi dilantik menjadi Kapten dan ditugaskan mengawal koordinasi Forkopimda kabupaten.',
        },
        {
          kode: 'C',
          teks: 'Ikuti seleksi tempur menuju Jalur Prestasi Militer (Satuan Elit Kostrad).',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 7, integritas: 4, loyalitas_pasukan: 4, dukungan_politik: -2 },
          acceleratesPromotion: true,
          percepatanTahun: 1,
          jalurLabel: 'Jalur Prestasi Militer (Satuan Elit)',
          addFlag: 'branch_militer_prestasi',
          outcomeText:
            'Anda lulus uji tempur puncak dan memperoleh percepatan promosi Kapten menuju satuan pemukul elit!',
        },
        {
          kode: 'D',
          teks: 'Tetap berada di Jalur Reguler Komando Teritorial bersama prajurit dan masyarakat desa.',
          risiko_perkiraan: 'Rendah',
          deltas: { loyalitas_pasukan: 6, integritas: 5, kemampuan_taktis: 3, dukungan_politik: -2 },
          jalurLabel: 'Jalur Reguler Komando Lapangan',
          addFlag: 'branch_reguler',
          outcomeText:
            'Anda melangkah jujur di jalur reguler membangun akar teritorial dan kesetiaan prajurit.',
        },
      ],
    }),
    2: v({
      track: 2,
      jabatan: (kec) => `Perwira Pengawas Logistik / Calon Kapten (${kec})`,
      lokasi_kerja: 'Markas Komando Korem, Aceh',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Persimpangan Kapten (Track Integritas): Menentukan Arah Karier Bersih atau Birokrasi',
        lokasi: 'Ruang Rapat Korem',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Periksa Surat Penempatan Kapten',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Empat penempatan strategis menanti di tingkat Kapten.',
          },
        ],
      },
      buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nKetelitian Anda mengawal anggaran darurat menarik perhatian Dewan Personel. Menjelang pelantikan **Kapten**, Anda ditawarkan empat pintu pengabdian:\n• **Ajudan Bupati** — mengawal akuntabilitas dana daerah di Pendopo.\n• **Jalur Prestasi Militer** — mengawal kesiapan logistik-tempur Satuan Elit (percepatan -1 tahun).\n• **Ajudan Gubernur** — mengawal tata kelola proyek strategis provinsi (percepatan -1 tahun).\n• **Jalur Reguler Komando** — membina satuan lapangan dari bawah.`,
      choices: [
        {
          kode: 'A',
          teks: 'Masuk Jalur Ajudan Bupati untuk mendalami tata kelola pemerintahan dan proyek daerah.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 6, integritas: 1, kemampuan_taktis: 2, loyalitas_pasukan: -2 },
          jalurLabel: 'Jalur Ajudan Bupati (Pendopo Daerah)',
          addFlag: 'branch_ajudan_bupati',
          outcomeText:
            'SK Kapten sekaligus penugasan Ajudan Bupati resmi Anda terima minggu ini.',
        },
        {
          kode: 'B',
          teks: 'Tembus Jalur Prestasi Militer Satuan Elit dengan percepatan karier 1 tahun.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 7, integritas: 5, loyalitas_pasukan: 4, dukungan_politik: -3 },
          acceleratesPromotion: true,
          percepatanTahun: 1,
          jalurLabel: 'Jalur Prestasi Militer (Satuan Elit)',
          addFlag: 'branch_militer_prestasi',
          outcomeText:
            'Rekam jejak bersih mengantar Anda ke Satuan Elit Kostrad dengan percepatan promosi Kapten!',
        },
        {
          kode: 'C',
          teks: 'Tetap di Jalur Reguler memimpin kompi pengabdian operasional tanpa mencari akses kepala daerah.',
          risiko_perkiraan: 'Rendah',
          deltas: { loyalitas_pasukan: 6, integritas: 6, kemampuan_taktis: 3, dukungan_politik: -2 },
          jalurLabel: 'Jalur Reguler Komando Lapangan',
          addFlag: 'branch_reguler',
          outcomeText:
            'Anda memilih pengabdian murni di batalyon tempur menjaga kemurnian komando.',
        },
        {
          kode: 'D',
          teks: 'Ambil penugasan Ajudan Gubernur (percepatan -1 tahun) untuk mengawal proyek strategis provinsi.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 7, kemampuan_taktis: 3, loyalitas_pasukan: -3 },
          acceleratesPromotion: true,
          percepatanTahun: 1,
          jalurLabel: 'Jalur Ajudan Gubernur (Percepatan Provinsi)',
          addFlag: 'branch_ajudan_gubernur',
          outcomeText:
            'Anda naik Kapten lebih cepat dan masuk ke pusat koordinasi provinsi!',
        },
      ],
    }),
    3: v({
      track: 3,
      jabatan: (kec) => `Perwira Staf Penghubung / Calon Kapten (${kec})`,
      lokasi_kerja: 'Markas Komando Korem & Gedung Provinsi',
      scene: {
        preset: 'ISTANA_PRESIDEN',
        judul: 'Persimpangan Kapten (Track Elite): Tarikan Kepala Daerah vs Komando Tempur',
        lokasi: 'Ruang Protokoler Provinsi',
        mood: 'cerah_resmi',
        hotspots: [
          {
            id: 'hs_draf',
            label: 'Tinjau Empat Rekomendasi Penempatan',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'draf_kebijakan',
            efek_teks: 'Dua kepala daerah melirik Anda sebagai ajudan, sementara satuan elit membuka seleksi.',
          },
        ],
      },
      buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenjelang promosi **Kapten**, kemampuan komunikasi Anda sebagai ${actualRank} membuat elite daerah melirik. Di saat bersamaan, seleksi Satuan Elit terbuka. Pilih langkah karier Anda:\n• **Ajudan Gubernur** (percepatan -1 tahun, jaringan politik tingkat provinsi).\n• **Jalur Reguler Lapangan** (jauh dari intrik politik daerah).\n• **Ajudan Bupati** (akses langsung kebijakan kabupaten).\n• **Jalur Prestasi Militer** (percepatan -1 tahun lewat komando tempur).`,
      choices: [
        {
          kode: 'A',
          teks: 'Terima penugasan percepatan Ajudan Gubernur di Gedung Negara Provinsi.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 8, kemampuan_taktis: 3, loyalitas_pasukan: -3 },
          acceleratesPromotion: true,
          percepatanTahun: 1,
          jalurLabel: 'Jalur Ajudan Gubernur (Percepatan Provinsi)',
          addFlag: 'branch_ajudan_gubernur',
          outcomeText:
            'Jaringan elite provinsi menyambut kedatangan Anda sebagai Kapten Ajudan Gubernur dengan percepatan karier!',
        },
        {
          kode: 'B',
          teks: 'Pilih Jalur Reguler tempur untuk menjauhkan karier dari ketergantungan pada politisi daerah.',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 6, loyalitas_pasukan: 6, kemampuan_taktis: 3, dukungan_politik: -3 },
          jalurLabel: 'Jalur Reguler Komando Lapangan',
          addFlag: 'branch_reguler',
          outcomeText:
            'Anda kembali ke satuan reguler guna membuktikan kelayakan tanpa sandaran elite daerah.',
        },
        {
          kode: 'C',
          teks: 'Terima tugas sebagai Ajudan Bupati untuk membangun basis jaringan dari level kabupaten.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 6, kemampuan_taktis: 2, loyalitas_pasukan: -2 },
          jalurLabel: 'Jalur Ajudan Bupati (Pendopo Daerah)',
          addFlag: 'branch_ajudan_bupati',
          outcomeText:
            'Anda dilantik sebagai Kapten dan masuk ke dinamika Pendopo Kabupaten.',
        },
        {
          kode: 'D',
          teks: 'Masuk Jalur Prestasi Militer Satuan Elit melalui tes kemampuan tempur terbuka (-1 tahun).',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 8, integritas: 4, loyalitas_pasukan: 4, dukungan_politik: -2 },
          acceleratesPromotion: true,
          percepatanTahun: 1,
          jalurLabel: 'Jalur Prestasi Militer (Satuan Elit)',
          addFlag: 'branch_militer_prestasi',
          outcomeText:
            'Prestasi lapangan mengungguli tawaran lobi; Anda resmi memasuki Satuan Elit dengan percepatan pangkat!',
        },
      ],
    }),
    4: v({
      track: 4,
      jabatan: (kec) => `Perwira Pembinaan Prajurit / Calon Kapten (${kec})`,
      lokasi_kerja: 'Markas Komando Korem, Aceh',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Persimpangan Kapten (Track Pengabdian): Misi Pembaruan vs Kesempatan Percepatan',
        lokasi: 'Markas Komando Wilayah',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_peta',
            label: 'Evaluasi Peta Pengabdian Kapten',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'peta_situasi',
            efek_teks: 'Keluarga dan prajurit menanti pilihan jalur pengabdian Anda berikutnya.',
          },
        ],
      },
      buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nSebagai ${actualRank} yang dikenal dekat dengan prajurit, kini tiba saatnya melangkah ke pangkat **Kapten**. Pilihan Anda hari ini menentukan lingkungan tugas bertahun-tahun ke depan:\n• **Jalur Reguler** — bertahan membina kompi prajurit langsung.\n• **Jalur Prestasi Militer** (-1 tahun) — menempa profesionalisme tempur di Satuan Elit.\n• **Ajudan Bupati** — mengabdi di birokrasi kabupaten.\n• **Ajudan Gubernur** (-1 tahun) — membantu tata kelola provinsi.`,
      choices: [
        {
          kode: 'A',
          teks: 'Pilih Jalur Reguler membina langsung prajurit di kesatuan operasional tanpa terburu-buru.',
          risiko_perkiraan: 'Rendah',
          deltas: { loyalitas_pasukan: 7, integritas: 5, kemampuan_taktis: 3, dukungan_politik: -2 },
          jalurLabel: 'Jalur Reguler Komando Lapangan',
          addFlag: 'branch_reguler',
          outcomeText:
            'Rekan dan prajurit kompi menyambut hangat keputusan Anda tetap membina dari bawah.',
        },
        {
          kode: 'B',
          teks: 'Ikuti seleksi keras menuju Jalur Prestasi Militer Satuan Elit (percepatan -1 tahun).',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 7, loyalitas_pasukan: 5, integritas: 4, dukungan_politik: -2 },
          acceleratesPromotion: true,
          percepatanTahun: 1,
          jalurLabel: 'Jalur Prestasi Militer (Satuan Elit)',
          addFlag: 'branch_militer_prestasi',
          outcomeText:
            'Lolos ujian elit dengan gemilang! Anda memperoleh percepatan pangkat ke Kapten.',
        },
        {
          kode: 'C',
          teks: 'Ambil penugasan sebagai Ajudan Bupati untuk membawa suara kesejahteraan prajurit ke forum pemda.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 6, integritas: 1, kemampuan_taktis: 2, loyalitas_pasukan: -2 },
          jalurLabel: 'Jalur Ajudan Bupati (Pendopo Daerah)',
          addFlag: 'branch_ajudan_bupati',
          outcomeText:
            'Anda memulai babak baru Kapten di Pendopo Kabupaten.',
        },
        {
          kode: 'D',
          teks: 'Masuk Jalur Ajudan Gubernur (percepatan -1 tahun) untuk membuka jaringan reformasi wilayah provinsi.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 7, kemampuan_taktis: 3, integritas: 1, loyalitas_pasukan: -3 },
          acceleratesPromotion: true,
          percepatanTahun: 1,
          jalurLabel: 'Jalur Ajudan Gubernur (Percepatan Provinsi)',
          addFlag: 'branch_ajudan_gubernur',
          outcomeText:
            'Promosi cepat ke Kapten membawa Anda ke lingkaran pimpinan provinsi!',
        },
      ],
    }),
  },

  // =========================================================================
  // TAHUN 2031 (y3b — USIA 27 — DILEMA BATIN) — 3 STAGES x 4 EXTRA TRACKS = 12 CASES
  // =========================================================================
  y3b_c1_nikah_keluarga: {
    1: v({
      track: 1,
      jabatan: (kec) => `Perwira Staf Teritorial / Danki ${kec}`,
      lokasi_kerja: 'Bandung / Kabupaten Penugasan',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Mahar Pernikahan vs Tawaran Sponsor Pengusaha Tambang Daerah',
        lokasi: 'Rumah Keluarga & Balai Desa',
        mood: 'cerah_resmi',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Tinjau Anggaran Pesta Keluarga',
            aksi_visual: 'toggle_class',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Biaya adat nikah membengkak Rp 50 juta; pengusaha daerah mengirim amplop sumbangan.',
          },
        ],
      },
      buildSituation: ({ actualRank, saldoTabungan, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMempersiapkan pernikahan di usia ${actualRank} dengan saldo ${formatRupiah(saldoTabungan)}, keluarga pasangan meminta acara adat bernilai minimal Rp 50 juta. Tiba-tiba seorang pengusaha galian di wilayah binaan Anda mengirim amplop ucapan "sumbangan pernikahan" senilai Rp 110 juta sambil meminta kemudahan izin lewat jalan desa.`,
      choices: [
        {
          kode: 'A',
          teks: 'Kembalikan amplop pengusaha hari itu juga dan pakai seluruh tabungan pribadi (-Rp 50 jt) untuk acara sederhana.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, loyalitas_pasukan: 5, dukungan_politik: -3 },
          saldoDelta: -50_000_000,
          addFlag: 'nikah_sederhana_bersih',
          outcomeText:
            'Kemandirian Anda membuat warga dan rekan salut, meski tabungan pribadi menyusut drastis.',
        },
        {
          kode: 'B',
          teks: 'Terima sumbangan pengusaha (+Rp 110 jt) sebagai kado perkawinan biasa tanpa surat perjanjian tertulis.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 5, integritas: -10, loyalitas_pasukan: -5 },
          saldoDelta: 110_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          addFlag: 'korupsi_nikah',
          outcomeText:
            'Pesta megah digelar, namun sebulan kemudian pengusaha menagih izin truk galian yang merusak jalan desa.',
        },
        {
          kode: 'C',
          teks: 'Gunakan pinjaman resmi koperasi prajurit (-Rp 28 jt tunai) dan pangkas daftar tamu besar.',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 4, kemampuan_taktis: 2, dukungan_politik: -1 },
          saldoDelta: -28_000_000,
          outcomeText:
            'Pernikahan berjalan tertib dengan keuangan terkendali.',
        },
        {
          kode: 'D',
          teks: 'Gelar resepsi terpadu bersama nikah massal prajurit di aula kompi (-Rp 18 jt) agar suasana meriah namun hemat.',
          risiko_perkiraan: 'Rendah',
          deltas: { loyalitas_pasukan: 7, integritas: 5, dukungan_politik: 1 },
          saldoDelta: -18_000_000,
          outcomeText:
            'Keakraban acara nikah bersama prajurit dan warga menjadi kenangan hangat seluruh satuan.',
        },
      ],
    }),
    2: v({
      track: 2,
      jabatan: (kec) => `Perwira Pengadaan / Danki ${kec}`,
      lokasi_kerja: 'Jakarta / Bandung — Kesatrian',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Biaya Resepsi & Godaan Bonus Rekanan Katering Satuan',
        lokasi: 'Kantor Koperasi & Katering Satuan',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Cek Faktur Katering Resepsi',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Vendor katering satuan menawari diskon 90% resepsi dengan imbalan perpanjangan kontrak dapur.',
          },
        ],
      },
      buildSituation: ({ actualRank, saldoTabungan, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenjelang akad nikah sebagai ${actualRank} (saldo ${formatRupiah(saldoTabungan)}), vendor katering yang memasok dapur kompi menawari membayari hampir seluruh katering resepsi Anda (hemat Rp 40 juta plus tunai Rp 80 juta) asalkan Anda meloloskan perpanjangan kontrak tahun depan tanpa tender ulang.`,
      choices: [
        {
          kode: 'A',
          teks: 'Terima diskon khusus dan amplop Rp 80 juta demi meringankan beban keluarga besar.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 4, integritas: -11, loyalitas_pasukan: -5 },
          saldoDelta: 80_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          addFlag: 'korupsi_nikah',
          outcomeText:
            'Resepsi mewah berjalan mulus, namun tim pemeriksa menemukan penunjukan langsung kontrak katering.',
        },
        {
          kode: 'B',
          teks: 'Tolak tawaran vendor, sewa jasa katering luar secara profesional, dan tutup biaya dari tabungan (-Rp 45 jt).',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 7, loyalitas_pasukan: 4, dukungan_politik: -2 },
          saldoDelta: -45_000_000,
          addFlag: 'nikah_sederhana_bersih',
          outcomeText:
            'Kemandirian finansial menjaga posisi Anda tetap bersih di hadapan rekanan mana pun.',
        },
        {
          kode: 'C',
          teks: 'Gelar syukuran sederhana di rumah orang tua pasangan (-Rp 22 jt) tanpa melibatkan vendor dinas sama sekali.',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 5, loyalitas_pasukan: 3, kemampuan_taktis: 2 },
          saldoDelta: -22_000_000,
          outcomeText:
            'Kesederhanaan acara berjalan sakral tanpa menguras habis tabungan.',
        },
        {
          kode: 'D',
          teks: 'Gunakan koperasi resmi keluarga besar pasangan dengan akad kredit ringan (-Rp 30 jt tunai).',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 3, integritas: 3, dukungan_politik: 1 },
          saldoDelta: -30_000_000,
          outcomeText:
            'Acara berjalan terhormat bebas konflik kepentingan proyek militer.',
        },
      ],
    }),
    3: v({
      track: 3,
      jabatan: (kec) => `Perwira Staf / Danki ${kec}`,
      lokasi_kerja: 'Jakarta / Bandung',
      scene: {
        preset: 'ISTANA_PRESIDEN',
        judul: 'Pernikahan & Tekanan Mertua Pengusaha untuk Mengundang Pejabat Kunci',
        lokasi: 'Gedung Pertemuan Perwira',
        mood: 'cerah_resmi',
        hotspots: [
          {
            id: 'hs_meja',
            label: 'Tinjau Daftar Tamu VIP Resepsi',
            aksi_visual: 'toggle_class',
            target_svg_id: 'meja_kabinet',
            efek_teks: 'Keluarga calon mertua mendesak resepsi mewah dibiayai mitra bisnis untuk pamer relasi.',
          },
        ],
      },
      buildSituation: ({ actualRank, saldoTabungan, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nJelang pernikahan di pangkat ${actualRank} (saldo ${formatRupiah(saldoTabungan)}), calon mertua yang berlatar belakang pebisnis mendesak menggelar resepsi hotel bintang lima dengan biaya ditanggung patungan rekanan bisnisnya—sekaligus menitip undangan VIP bagi pejabat lelang Kemhan untuk proyek bisnis mereka.`,
      choices: [
        {
          kode: 'A',
          teks: 'Izinkan acara mewah ditanggung rekanan bisnis mertua demi memperluas relasi ke lingkaran pejabat.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 7, integritas: -9, loyalitas_pasukan: -5 },
          isNepotisme: true,
          blocksPromotion: true,
          addFlag: 'korupsi_nikah',
          outcomeText:
            'Pesta glamor menjadi bahan gunjingan inspektorat karena hadirnya pelobi proyek pertahanan.',
        },
        {
          kode: 'B',
          teks: 'Berani berbicara jujur kepada mertua menolak dana mitra bisnis; biayai acara layak sesuai kemampuan sendiri (-Rp 45 jt).',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, loyalitas_pasukan: 4, kemampuan_taktis: 2, dukungan_politik: -3 },
          saldoDelta: -45_000_000,
          addFlag: 'nikah_sederhana_bersih',
          outcomeText:
            'Meski sempat menegang dengan keluarga besar pasangan, integritas seragam Anda tetap tegak.',
        },
        {
          kode: 'C',
          teks: 'Pisahkan total antara acara akad keluarga inti (-Rp 25 jt) dan jamuan tamu undangan resmi di gedung dinas tanpa embel-embel bisnis.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 5, integritas: 4, dukungan_politik: 2 },
          saldoDelta: -25_000_000,
          outcomeText:
            'Kompromi sehat menjaga martabat kedua keluarga tanpa pelobi proyek.',
        },
        {
          kode: 'D',
          teks: 'Gunakan gedung pertemuan satuan dengan iuran keluarga murni (-Rp 35 jt) dan tolak seluruh karangan bunga rekanan vendor.',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 6, loyalitas_pasukan: 5, dukungan_politik: -1 },
          saldoDelta: -35_000_000,
          outcomeText:
            'Acara berjalan khidmat dan dihormati para senior TNI yang hadir.',
        },
      ],
    }),
    4: v({
      track: 4,
      jabatan: (kec) => `Perwira Pembina / Danki ${kec}`,
      lokasi_kerja: 'Bandung — Kompleks Rumah Keluarga',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Pernikahan Sederhana vs Kebutuhan Biaya Mutasi & Perlengkapan Rumah',
        lokasi: 'Asrama Perwira Bandung',
        mood: 'cerah_resmi',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Susun Anggaran Rumah Tangga Baru',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Pilihan pesta hemat menyisakan tabungan untuk pendidikan dan keluarga.',
          },
        ],
      },
      buildSituation: ({ actualRank, saldoTabungan, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenyambut pernikahan di pangkat ${actualRank} dengan saldo ${formatRupiah(saldoTabungan)}, Anda dan pasangan dihadapkan pada tuntutan keluarga menggelar pesta besar di gedung sementara kondisi satuan menuntut kesiapan mutasi sewaktu-waktu. Oknum calo aset satuan menawari pinjaman lunak berbunga tak jelas dari kas gelap koperasi.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tolak pinjaman kas gelap; sepakati pesta sederhana di rumah ibadah dan aula satuan (-Rp 32 jt).',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 7, loyalitas_pasukan: 5, dukungan_politik: -1 },
          saldoDelta: -32_000_000,
          addFlag: 'nikah_sederhana_bersih',
          outcomeText:
            'Pasangan mendukung penuh keteguhan hati Anda menjaga rumah tangga dari uang abu-abu.',
        },
        {
          kode: 'B',
          teks: 'Ambil pinjaman lunak kas gelap koperasi (+Rp 90 jt) agar pesta tampil mewah dan keluarga bungkam.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 4, integritas: -10, loyalitas_pasukan: -5 },
          saldoDelta: 90_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          addFlag: 'korupsi_nikah',
          outcomeText:
            'Bunga pinjaman terselubung kelak mengikat Anda dalam kompromi laporan koperasi.',
        },
        {
          kode: 'C',
          teks: 'Ajukan kredit resmi perwira di bank pemerintah (-Rp 20 jt tunai) dengan tenor terencana bersama pasangan.',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 4, kemampuan_taktis: 3, dukungan_politik: 1 },
          saldoDelta: -20_000_000,
          outcomeText:
            'Keuangan rumah tangga awal tertata rapi tanpa celah pelanggaran dinas.',
        },
        {
          kode: 'D',
          teks: 'Undang hanya keluarga dekat dan regu peleton Anda (-Rp 15 jt) dengan jamuan nasi kotak lapangan yang hangat.',
          risiko_perkiraan: 'Rendah',
          deltas: { loyalitas_pasukan: 8, integritas: 5, kemampuan_taktis: 2, dukungan_politik: -2 },
          saldoDelta: -15_000_000,
          outcomeText:
            'Kebersamaan bersama pasukan dan keluarga membuat pesta sederhana terasa sangat berkesan.',
        },
      ],
    }),
  },

  y3b_c2_keluarga_sakit: {
    1: v({
      track: 1,
      jabatan: (kec) => `Perwira Staf / Danki ${kec}`,
      lokasi_kerja: 'Rumah Sakit Daerah & Kesatrian',
      scene: {
        preset: 'BENCANA_ALAM',
        judul: 'Ayah Masuk ICU Daerah & Tawaran Bantuan Pengusaha Kayu Lokal',
        lokasi: 'RSUD Provinsi & Ruang Tunggu ICU',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_posko',
            label: 'Cek Rujukan Alat Medis ICU',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'posko_evakuasi',
            efek_teks: 'Biaya selisih tindakan medis sebesar Rp 80 juta harus dilunasi malam ini.',
          },
        ],
      },
      buildSituation: ({ saldoTabungan, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nDi ruang tunggu ICU daerah (saldo Anda ${formatRupiah(saldoTabungan)}), dokter meminta pelunasan Rp 80 juta untuk tindakan darurat orang tua yang tidak ditanggung penuh asuransi. Seorang pemilik usaha penggergajian kayu ilegal yang pernah Anda awasi datang membawa uang tunai Rp 130 juta sebagai "tanda simpati".`,
      choices: [
        {
          kode: 'A',
          teks: 'Tolak uang pengusaha kayu, jual motor dan kuras tabungan (-Rp 80 jt) demi membiayai operasi secara bersih.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 8, loyalitas_pasukan: 5, dukungan_politik: -3 },
          saldoDelta: -80_000_000,
          addFlag: 'pengorbanan_keluarga_bersih',
          outcomeText:
            'Orang tua terselamatkan dengan uang halal; rekan sejawat bersimpati atas pengorbanan berat Anda.',
        },
        {
          kode: 'B',
          teks: 'Terima amplop Rp 130 juta dari pengusaha kayu demi menyelamatkan nyawa orang tua tanpa memikirkan risiko nanti.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 3, integritas: -12, loyalitas_pasukan: -6 },
          saldoDelta: 130_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          addFlag: 'korupsi_medis_keluarga',
          outcomeText:
            'Biaya lunas seketika, tetapi seminggu kemudian pengusaha itu lolos razia berbekal nama pos Anda.',
        },
        {
          kode: 'C',
          teks: 'Urus pinjaman darurat koperasi kesatuan & patungan keluarga besar (-Rp 48 jt tunai).',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 5, loyalitas_pasukan: 4, dukungan_politik: -1 },
          saldoDelta: -48_000_000,
          outcomeText:
            'Bantuan kesatuan meringankan beban biaya tepat waktu tanpa utang budi kepada pelaku usaha ilegal.',
        },
        {
          kode: 'D',
          teks: 'Ajukan rujukan resmi ke RS Pusat Angkatan Darat (RSPAD) melalui jalur dinas medis (-Rp 30 jt biaya akomodasi).',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 4, integritas: 4, dukungan_politik: 2, loyalitas_pasukan: 2 },
          saldoDelta: -30_000_000,
          outcomeText:
            'Fasilitas rujukan militer memangkas beban biaya besar secara sah dan bermartabat.',
        },
      ],
    }),
    2: v({
      track: 2,
      jabatan: (kec) => `Perwira Pengadaan / Danki ${kec}`,
      lokasi_kerja: 'Rumah Sakit Rujukan Nasional',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Biaya Obat Impor Orang Tua & Komisi Alat Kesehatan Rekanan',
        lokasi: 'Lobi Rumah Sakit Pusat',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Teliti Tagihan Farmasi Khusus',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Tagihan obat non-formularium mencapai Rp 90 juta untuk 3 siklus terapi.',
          },
        ],
      },
      buildSituation: ({ saldoTabungan, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nTerapi lanjutan orang tua Anda membutuhkan obat khusus non-asuransi senilai Rp 90 juta (saldo Anda ${formatRupiah(saldoTabungan)}). Di saat genting itu, pemasok perlengkapan medis batalyon menawari menanggung seluruh tagihan farmasi plus uang tunai Rp 140 juta bila kontrak pengadaan P3K batalyon diloloskan tanpa verifikasi.`,
      choices: [
        {
          kode: 'A',
          teks: 'Terima penawaran pemasok (+Rp 140 jt) demi memastikan stok obat orang tua tidak pernah terputus.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 4, integritas: -12, loyalitas_pasukan: -6 },
          saldoDelta: 140_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          addFlag: 'korupsi_medis_keluarga',
          outcomeText:
            'Pemeriksaan mendadak menemukan kotak P3K latihan batalyon berisi obat kedaluwarsa.',
        },
        {
          kode: 'B',
          teks: 'Tolak tegas pemasok dan ambil gadai aset keluarga (-Rp 90 jt) agar terapi tetap jalan dengan bersih.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 8, loyalitas_pasukan: 5, dukungan_politik: -3 },
          saldoDelta: -90_000_000,
          addFlag: 'pengorbanan_keluarga_bersih',
          outcomeText:
            'Kejujuran Anda menjaga kualitas perlengkapan medis seluruh pasukan batalyon.',
        },
        {
          kode: 'C',
          teks: 'Ajukan skema bantuan yayasan kesehatan prajurit & cicilan resmi bank pegawai (-Rp 52 jt tunai).',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 5, kemampuan_taktis: 3, loyalitas_pasukan: 3 },
          saldoDelta: -52_000_000,
          outcomeText:
            'Pengelolaan pembiayaan sah menolong orang tua tanpa menggadaikan integritas.',
        },
        {
          kode: 'D',
          teks: 'Konsultasikan penggantian ke obat generik setara dengan dokter militer (-Rp 38 jt) sambil tetap memverifikasi ketat pemasok.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 5, integritas: 5, loyalitas_pasukan: 2 },
          saldoDelta: -38_000_000,
          outcomeText:
            'Solusi medis yang tepat memangkas biaya lebih dari separuh tanpa menurunkan efektivitas terapi.',
        },
      ],
    }),
    3: v({
      track: 3,
      jabatan: (kec) => `Perwira Staf / Danki ${kec}`,
      lokasi_kerja: 'Rumah Sakit Pusat Jakarta',
      scene: {
        preset: 'ISTANA_PRESIDEN',
        judul: 'Biaya Perawatan Kritis & Tawaran Jaminan Dana dari Pelobi Proyek',
        lokasi: 'Paviliun Perawatan RS Pusat',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_meja',
            label: 'Tinjau Jaminan Biaya Rawat Inap',
            aksi_visual: 'toggle_class',
            target_svg_id: 'meja_kabinet',
            efek_teks: 'Pelobi pejabat siap menalangi Rp 120 juta asalkan Anda masuk gerbong mereka.',
          },
        ],
      },
      buildSituation: ({ saldoTabungan, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenunggui orang tua di paviliun perawatan (saldo Anda ${formatRupiah(saldoTabungan)}), biaya deposit operasi membengkak ke Rp 85 juta. Seorang makelar politik kenalan senior datang membawakan kartu jaminan pembayaran penuh bernilai Rp 120 juta tanpa bunga, "asal kelak Anda tidak mempersulit urusan kelompok kami."`,
      choices: [
        {
          kode: 'A',
          teks: 'Terima kartu jaminan pelobi (+Rp 120 jt beban terbayar) dan simpan utang budi politik untuk masa depan.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 7, integritas: -11, loyalitas_pasukan: -5 },
          saldoDelta: 120_000_000,
          isNepotisme: true,
          blocksPromotion: true,
          addFlag: 'korupsi_medis_keluarga',
          outcomeText:
            'Orang tua mendapat kamar terbaik, namun kelompok pelobi mulai menuntut balas jasa pada lelang berikutnya.',
        },
        {
          kode: 'B',
          teks: 'Kembalikan kartu jaminan dan pindahkan ke kelas perawatan sesuai hak dinas plus tabungan pribadi (-Rp 75 jt).',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 8, loyalitas_pasukan: 5, dukungan_politik: -4 },
          saldoDelta: -75_000_000,
          addFlag: 'pengorbanan_keluarga_bersih',
          outcomeText:
            'Anda tetap bebas dari jerat utang politik dan merawat orang tua dengan penuh kehormatan.',
        },
        {
          kode: 'C',
          teks: 'Galang dana sukarela antar-rekan seangkatan tanpa paksaan dan tutup sisanya via tabungan (-Rp 45 jt).',
          risiko_perkiraan: 'Rendah',
          deltas: { loyalitas_pasukan: 6, integritas: 5, dukungan_politik: 1 },
          saldoDelta: -45_000_000,
          outcomeText:
            'Solidaritas murni letting membantu operasi berjalan tepat waktu tanpa kepentingan tersembunyi.',
        },
        {
          kode: 'D',
          teks: 'Minta surat jaminan resmi dari kepala satuan sebagai fasilitas dinas militer (-Rp 35 jt biaya pribadi).',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 3, integritas: 3, kemampuan_taktis: 3 },
          saldoDelta: -35_000_000,
          outcomeText:
            'Jaminan resmi komando mengikat biaya secara transparan tanpa melibatkan makelar luar.',
        },
      ],
    }),
    4: v({
      track: 4,
      jabatan: (kec) => `Perwira Staf / Danki ${kec}`,
      lokasi_kerja: 'RS Pusat & Asrama Kesatuan',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Ibu Kritis di Kampung vs Latihan Besar Kompi yang Tidak Bisa Ditinggal',
        lokasi: 'Ruang Tugas Kompi & Telepon Darurat',
        mood: 'darurat_merah',
        hotspots: [
          {
            id: 'hs_lampu',
            label: 'Cek Jadwal Latihan & Tiket Darurat',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'lampu_komando',
            efek_teks: 'Ibu butuh operasi besok pagi; Danki menawarkan izin penuh asalkan Anda menyetujui pemotongan honor prajurit.',
          },
        ],
      },
      buildSituation: ({ saldoTabungan, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenjelang jadwal latihan kesiapsiagaan batalyon, kabar duka nyaris datang: ibu Anda masuk ruang operasi darurat dengan biaya selisih Rp 70 juta (saldo Anda ${formatRupiah(saldoTabungan)}). Seorang perantara koperasi menawari menalangi uang muka RS plus izin cepat asalkan Anda membiarkan pemotongan uang saku latihan prajurit.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tolak sentuh hak prajurit; ajukan cuti darurat resmi 48 jam, serahkan komando sementara ke perwira tertua, dan bayar RS dari tabungan (-Rp 70 jt).',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 8, loyalitas_pasukan: 7, kemampuan_taktis: 3, dukungan_politik: -2 },
          saldoDelta: -70_000_000,
          addFlag: 'pengorbanan_keluarga_bersih',
          outcomeText:
            'Operasi ibu berhasil dan Anda kembali ke medan latihan tepat waktu disambut hormat seluruh prajurit.',
        },
        {
          kode: 'B',
          teks: 'Setujui pemotongan uang saku prajurit demi mendapatkan dana talangan cepat (+Rp 100 jt).',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 3, integritas: -13, loyalitas_pasukan: -9 },
          saldoDelta: 100_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          addFlag: 'korupsi_medis_keluarga',
          outcomeText:
            'Kabar pemotongan uang saku memicu gelombang protes senyap di barak hingga masuk telinga Danyon.',
        },
        {
          kode: 'C',
          teks: 'Utus saudara kandung mengawal operasi sambil mengirim tabungan (-Rp 55 jt) dan tetap memimpin kompi di latihan kesiapsiagaan.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 7, loyalitas_pasukan: 5, integritas: 4, dukungan_politik: 2 },
          saldoDelta: -55_000_000,
          outcomeText:
            'Tugas negara tuntas dengan nilai puncak sementara operasi ibu berjalan lancar.',
        },
        {
          kode: 'D',
          teks: 'Gunakan fasilitas ambulans udara/darat jaringan rumah sakit militer lewat izin resmi Danki (-Rp 25 jt biaya obat).',
          risiko_perkiraan: 'Rendah',
          deltas: { loyalitas_pasukan: 4, integritas: 4, dukungan_politik: 2 },
          saldoDelta: -25_000_000,
          outcomeText:
            'Prosedur resmi satuan membantu penanganan cepat tanpa pelanggaran anggaran.',
        },
      ],
    }),
  },

  y3b_c3_rumah_proyek: {
    1: v({
      track: 1,
      jabatan: (kec) => `Perwira Staf / Danki ${kec}`,
      lokasi_kerja: 'Pinggiran Kota / Area Perumahan Prajurit',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Tawaran Kavling Murah Pengembang yang Bersengketa dengan Warga Desa',
        lokasi: 'Kantor Pengembang & Balai Desa',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_peta',
            label: 'Cek Status Sertifikat Tanah Kavling',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'peta_situasi',
            efek_teks: 'Pengembang menawarkan satu kavling rumah setengah harga jika Anda meredam protes warga.',
          },
        ],
      },
      buildSituation: ({ saldoTabungan, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nDengan saldo ${formatRupiah(saldoTabungan)}, Anda mencari rumah keluarga yang layak. Seorang pengembang perumahan menawarkan satu unit rumah siap huni dengan potongan diskon Rp 180 juta—syaratnya Anda memediasi warga sekitar agar mencabut gugatan penyerobotan selokan desa.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tolak kavling bersyarat dan belilah rumah sederhana di kompleks KPR prajurit dengan cicilan jujur (-Rp 35 jt DP).',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 7, loyalitas_pasukan: 5, dukungan_politik: -2 },
          saldoDelta: -35_000_000,
          outcomeText:
            'Keluarga menempati rumah sederhana yang tenteram tanpa dibayang-bayangi keluhan warga.',
        },
        {
          kode: 'B',
          teks: 'Terima diskon khusus Rp 180 juta (+nilai bersih Rp 180 jt) dan tekan kepala desa agar menghentikan gugatan.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 5, integritas: -11, loyalitas_pasukan: -6 },
          saldoDelta: 180_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          addFlag: 'korupsi_rumah_perwira',
          outcomeText:
            'Pengembang melanggar kesepakatan drainase dan warga mengepung rumah Anda karena merasa ditipu.',
        },
        {
          kode: 'C',
          teks: 'Dukung pasangan merintis toko bahan pokok/UMKM resmi bagi warga sekitar (+Rp 32 jt pendapatan legal) untuk mencicil rumah sendiri.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 5, loyalitas_pasukan: 3, dukungan_politik: 2, kemampuan_taktis: -1 },
          saldoDelta: 32_000_000,
          addFlag: 'usaha_halal_keluarga',
          outcomeText:
            'Usaha keluarga tumbuh di tengah warga secara legal tanpa menyentuh proyek pengembang bermasalah.',
        },
        {
          kode: 'D',
          teks: 'Tetap tinggal di rumah dinas sementara sambil mengawal penyidikan adil sengketa selokan desa oleh BPN.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 6, loyalitas_pasukan: 6, kemampuan_taktis: 3, dukungan_politik: -2 },
          saldoDelta: -12_000_000,
          outcomeText:
            'Integritas Anda memaksa pengembang memperbaiki saluran air desa.',
        },
      ],
    }),
    2: v({
      track: 2,
      jabatan: (kec) => `Perwira Pengadaan / Danki ${kec}`,
      lokasi_kerja: 'Asrama Perwira & Kantor Logistik',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Sisa Material Renovasi Asrama vs Pembangunan Rumah Pribadi',
        lokasi: 'Kompleks Gudang Zeni Satuan',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Audit Sisa Semen & Baja Ringan Proyek',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Mandor proyek renovasi asrama menawarkan mengirimkan sisa material bernilai ratusan juta ke lahan pribadi Anda.',
          },
        ],
      },
      buildSituation: ({ saldoTabungan, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nSaat mengawasi renovasi barak satuan (saldo ${formatRupiah(saldoTabungan)}), mandor kontraktor menyatakan ada "kelebihan kuota semen, keramik, dan baja ringan" bernilai Rp 160 juta yang biasa dikirim ke rumah pribadi perwira pengawas. Anda sendiri sedang berupaya membangun rumah sederhana keluarga.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tolak pengiriman ke lahan pribadi; instruksikan seluruh kelebihan material dipakai membangun pos jaga dan mushola barak.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 8, loyalitas_pasukan: 7, kemampuan_taktis: 2, dukungan_politik: -3 },
          saldoDelta: -15_000_000,
          outcomeText:
            'Mushola barak berdiri megah dan prajurit kian menaruh hormat pada kesederhanaan hidup Anda.',
        },
        {
          kode: 'B',
          teks: 'Izinkan material sisa dikirim ke lahan pribadi (+Rp 160 jt penghematan) agar rumah keluarga cepat berdiri.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 3, integritas: -12, loyalitas_pasukan: -7 },
          saldoDelta: 160_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          addFlag: 'korupsi_rumah_perwira',
          outcomeText:
            'Truk dinas mengantar material tertangkap kamera anggota dan langsung dilaporkan ke Provos.',
        },
        {
          kode: 'C',
          teks: 'Ajukan fasilitas KPR dinas Tabplin/Asabri (-Rp 28 jt biaya administrasi) dan pisahkan rekening usaha keluarga (+Rp 24 jt).',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 5, kemampuan_taktis: 3, dukungan_politik: 1 },
          saldoDelta: -4_000_000,
          addFlag: 'usaha_halal_keluarga',
          outcomeText:
            'Keluarga mendapat hunian resmi secara tertib tanpa menyentuh material proyek.',
        },
        {
          kode: 'D',
          teks: 'Catat resmi kelebihan material tersebut di buku inventaris gudang satuan dan serahkan pengelolaannya ke Pasi Logistik.',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 6, kemampuan_taktis: 4, loyalitas_pasukan: 3 },
          outcomeText:
            'Pencatatan bersih membuat posisi Anda aman dari segala audit masa mendatang.',
        },
      ],
    }),
    3: v({
      track: 3,
      jabatan: (kec) => `Perwira Staf / Danki ${kec}`,
      lokasi_kerja: 'Jakarta / Bandung — Area Rumah Dinas',
      scene: {
        preset: 'ISTANA_PRESIDEN',
        judul: 'Tawaran Rumah Dinas Elite Jalur Senior vs Antre Hak Reguler',
        lokasi: 'Kompleks Perumahan Perwira Menengah',
        mood: 'cerah_resmi',
        hotspots: [
          {
            id: 'hs_draf',
            label: 'Periksa Daftar Antre Rumah Dinas',
            aksi_visual: 'toggle_class',
            target_svg_id: 'draf_kebijakan',
            efek_teks: 'Seorang perwira senior menawarkan memotong antrean 30 perwira untuk rumah dinas tipe besar.',
          },
        ],
      },
      buildSituation: ({ saldoTabungan, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nDengan saldo ${formatRupiah(saldoTabungan)}, Anda antre rumah dinas keluarga. Seorang senior staf perumahan menawari melompati 30 perwira senior lain untuk menempati rumah tipe besar di kawasan elite—dengan syarat Anda ikut mendukung bisnis penyewaan ruko milik istrinya (+Rp 190 jt fee perantara).`,
      choices: [
        {
          kode: 'A',
          teks: 'Tolak melompati antrean dan terima rumah dinas tipe standar sesuai giliran resmi (-Rp 14 jt biaya pindahan).',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 7, loyalitas_pasukan: 5, dukungan_politik: -2 },
          saldoDelta: -14_000_000,
          outcomeText:
            'Rekan seangkatan menghormati sikap antre Anda tanpa sikut kanan-kiri.',
        },
        {
          kode: 'B',
          teks: 'Ambil rumah tipe elite dan bantu pasarkan bisnis senior tersebut (+Rp 190 jt).',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 7, integritas: -11, loyalitas_pasukan: -6 },
          saldoDelta: 190_000_000,
          isKorupsi: true,
          isNepotisme: true,
          blocksPromotion: true,
          addFlag: 'korupsi_rumah_perwira',
          outcomeText:
            'Keluhan 30 perwira yang dilangkahi antreannya memicu peninjauan ulang Irjen.',
        },
        {
          kode: 'C',
          teks: 'Sewa rumah kontrakan sederhana di luar kompleks (-Rp 25 jt/tahun) dan biarkan pasangan mengembangkan usaha jahit legal (+Rp 30 jt).',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 5, kemampuan_taktis: 2, dukungan_politik: 1 },
          saldoDelta: 5_000_000,
          addFlag: 'usaha_halal_keluarga',
          outcomeText:
            'Keluarga mandiri sepenuhnya secara ekonomi tanpa gesekan daftar antrean asrama.',
        },
        {
          kode: 'D',
          teks: 'Ambil KPR bank resmi di pinggiran kota (-Rp 30 jt uang muka) demi kepastian aset milik sendiri.',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 5, loyalitas_pasukan: 3, kemampuan_taktis: 2 },
          saldoDelta: -30_000_000,
          outcomeText:
            'Cicilan KPR panjang menjaga kemandirian keluarga di masa depan.',
        },
      ],
    }),
    4: v({
      track: 4,
      jabatan: (kec) => `Perwira Pembina / Danki ${kec}`,
      lokasi_kerja: 'Bandung — Asrama & Rumah Tangga',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Dilema Bisnis Pasangan di Dalam Asrama vs Aturan Koperasi',
        lokasi: 'Kompleks Asrama Prajurit',
        mood: 'cerah_resmi',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Tinjau Aturan Usaha Keluarga Prajurit',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks: 'Peluang usaha warung kebutuhan asrama bentrok dengan jatah koperasi batalyon.',
          },
        ],
      },
      buildSituation: ({ saldoTabungan, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenjelang tahun penugasan berikutnya (saldo ${formatRupiah(saldoTabungan)}), keluarga Anda butuh tambahan penghasilan halal untuk mencicil rumah. Pengurus koperasi menawari izin monopoli pemasokan air galon dan laundry seluruh barak asrama (+Rp 175 jt) bila Anda menekan koperasi resmi prajurit.`,
      choices: [
        {
          kode: 'A',
          teks: 'Buka usaha boga/katering pasangan murni untuk pasar umum di luar kompleks militer (+Rp 40 jt bersih).',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 6, kemampuan_taktis: 3, loyalitas_pasukan: 4 },
          saldoDelta: 40_000_000,
          addFlag: 'usaha_halal_keluarga',
          outcomeText:
            'Usaha di luar asrama tumbuh subur tanpa menyaingi koperasi prajurit maupun menyalahgunakan pangkat.',
        },
        {
          kode: 'B',
          teks: 'Ambil monopoli pemasokan seluruh barak asrama (+Rp 175 jt) demi melunasi rumah dalam setahun.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 4, integritas: -11, loyalitas_pasukan: -7 },
          saldoDelta: 175_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          addFlag: 'korupsi_rumah_perwira',
          outcomeText:
            'Harga barang di asrama melambung tinggi dan prajurit mengecam keras bisnis monopoli komandan.',
        },
        {
          kode: 'C',
          teks: 'Hidup sangat bersahaja di rumah dinas sederhana sambil menabung ketat (-Rp 16 jt perbaikan rumah).',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 7, loyalitas_pasukan: 6, dukungan_politik: -2 },
          saldoDelta: -16_000_000,
          outcomeText:
            'Gaya hidup sederhana membuat Anda dicintai sebagai panutan perwira muda.',
        },
        {
          kode: 'D',
          teks: 'Daftarkan usaha keluarga menjadi pemasok terbuka di koperasi melalui seleksi kualitas normal (+Rp 25 jt) tanpa intervensi.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 3, dukungan_politik: 2, loyalitas_pasukan: 2 },
          saldoDelta: 25_000_000,
          outcomeText:
            'Pemasukan tambahan berjalan jujur sesuai mekanisme koperasi biasa.',
        },
      ],
    }),
  },
};
