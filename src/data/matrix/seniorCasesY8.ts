import { formatRupiah } from '../finance';
import type { MatrixVariantSpec, StageExtraVariants } from './types';

function v(spec: MatrixVariantSpec): MatrixVariantSpec {
  return spec;
}

export const SENIOR_Y8_MATRIX_VARIANTS: Record<string, StageExtraVariants> = {
  y8_c1_alutsista: {
    1: v({
      track: 1,
      jabatan: (kec) => `Kolonel Teritorial & Staf Operasi Wilayah (${kec})`,
      lokasi_kerja: 'Jakarta & Wilayah Penyangga Ibu Kota',
      scene: {
        preset: 'ISTANA_PRESIDEN',
        judul: 'Persimpangan Kolonel: Protokoler Istana, Brigade Daerah, atau Alutsista',
        lokasi: 'Kompleks Istana & Kemhan, Jakarta Pusat',
        mood: 'cerah_resmi',
        hotspots: [
          {
            id: 'hs_nusantara',
            label: 'Tinjau Peta Jalur Penugasan Kolonel',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'titik_nusantara',
            efek_teks:
              'Empat gerbang penugasan Kolonel menentukan kecepatan Anda menuju Perwira Tinggi.',
          },
        ],
      },
      buildSituation: ({ actualRank, usia, flags, lastOutcomeParagraph }) => {
        const prefix =
          flags.includes('branch_ajudan_gubernur') || flags.includes('branch_ajudan_bupati')
            ? 'Rekam jejak Anda mendampingi kepala daerah membuat Istana memperhitungkan kepiawaian tata kelola teritorial Anda.'
            : 'Pengalaman lapangan Anda di berbagai daerah kini diuji di meja seleksi Mabes TNI.';
        return `${lastOutcomeParagraph}\n\nPada usia ${usia} tahun sebagai ${actualRank}, ${prefix} Saat dinamika wilayah perbatasan dan pulau terluar memanas, Anda diminta menentukan jalur penugasan Kolonel berikutnya: memimpin Brigade Tempur/Teritorial Prestasi, mengikuti seleksi Ajudan Presiden RI, mengawal evaluasi radar & drone Kemhan, atau masuk gerbong konsorsium regional.`;
      },
      choices: [
        {
          kode: 'A',
          teks: 'Pimpin Brigade Tempur & Teritorial Wilayah Strategis (Jalur Percepatan Prestasi Militer).',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 7, loyalitas_pasukan: 6, integritas: 4 },
          relasiDeltas: { atasan: 5, sejawat: 4, bawahan: 7 },
          percepatanTahun: 1,
          jalurLabel: 'Jalur Percepatan Prestasi Militer',
          addFlag: 'branch_prestasi_pamen',
          outcomeText:
            'Dewan Kepangkatan mempercayakan komando Brigade Strategis kepada Anda—jalur percepatan tempur menuju Perwira Tinggi terbuka.',
        },
        {
          kode: 'B',
          teks: 'Masuk seleksi Ajudan Presiden RI di Istana Merdeka untuk memperkuat sinergi pusat-daerah (Jalur Percepatan Istana).',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 6, kemampuan_taktis: 5, integritas: 4 },
          relasiDeltas: { atasan: 7, sejawat: 2, bawahan: 2 },
          percepatanTahun: 1,
          jalurLabel: 'Jalur Percepatan Istana (Ajudan Presiden)',
          addFlag: 'branch_ajudan_presiden',
          outcomeText:
            'Anda lolos seleksi ketat Istana Merdeka menjadi Ajudan Presiden RI, mempercepat lintasan menuju Bintang Satu!',
        },
        {
          kode: 'C',
          teks: 'Masuk Tim Konsorsium Daerah & Mitra Parlemen (+Rp 1,5 M) untuk mengunci dukungan elite nasional.',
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
            'Dana Rp 1,5 miliar dan sokongan lobi konsorsium mengalir ke jalur cepat Anda, namun rumor transaksi merusak wibawa di satuan.',
        },
        {
          kode: 'D',
          teks: 'Bertugas di Direktorat Evaluasi Alutsista Kemhan (Jalur Reguler Strategis) dan tolak sistem pemantau rentan.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 6, kemampuan_taktis: 6, dukungan_politik: -2 },
          jalurLabel: 'Jalur Reguler Kemhan & Strategis',
          addFlag: 'alutsista_mandiri',
          outcomeText:
            'Anda menegakkan standar kedaulatan radar wilayah di Kemhan meski berjalan lewat jalur reguler.',
        },
      ],
    }),
    2: v({
      track: 2,
      jabatan: (kec) => `Kolonel Evaluasi Pengadaan & Standar Tempur (${kec})`,
      lokasi_kerja: 'Jakarta Pusat — Kemhan & Inspektorat Pengadaan',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Persimpangan Kolonel: Meja Tender Triliunan & Pilihan Gerbang Pati',
        lokasi: 'Gedung Pengadaan Strategis Kemhan, Jakarta',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Audit Dokumen Spesifikasi Radar',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks:
              'Empat jalur Kolonel menguji sikap Anda antara integritas pengadaan, prestasi tempur, atau uang lobi.',
          },
        ],
      },
      buildSituation: ({ actualRank, usia, saldoTabungan, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nSebagai ${actualRank} berusia ${usia} tahun dengan saldo ${formatRupiah(saldoTabungan)}, Anda memimpin tim verifikasi awal program modernisasi sensor pertahanan. Di tengah tarik-menarik lobi vendor, Mabes TNI menawarkan empat opsi penugasan Kolonel yang menentukan arah karier Anda menuju Bintang Satu.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tolak fee vendor; tetap di Direktorat Alutsista Kemhan (Jalur Reguler) dan kunci spesifikasi anti-penyadapan.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, kemampuan_taktis: 5, dukungan_politik: -2 },
          jalurLabel: 'Jalur Reguler Kemhan & Strategis',
          addFlag: 'alutsista_mandiri',
          outcomeText:
            'Spesifikasi bersih disahkan tanpa celah penyadapan, walau para makelar senjata memusuhi Anda.',
        },
        {
          kode: 'B',
          teks: 'Terima paket konsorsium vendor & dukungan patronase (+Rp 1,5 M) demi percepatan SK Perwira Tinggi.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 9, integritas: -11, loyalitas_pasukan: -5 },
          relasiDeltas: { atasan: 4, sejawat: -6, bawahan: -6 },
          saldoDelta: 1_500_000_000,
          isKorupsi: true,
          isNepotisme: true,
          percepatanTahun: 1,
          jalurLabel: 'Jalur Patronase Politik & Oligarki',
          addFlag: 'branch_patronase',
          outcomeText:
            'Fee Rp 1,5 miliar masuk rekening pribadi dan gerbong patronase langsung mengawal kenaikan pangkat cepat Anda.',
        },
        {
          kode: 'C',
          teks: 'Ajukan diri menjadi Ajudan Presiden RI di Istana Merdeka (Jalur Percepatan Istana) dengan rekam audit bersih.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 6, integritas: 5, kemampuan_taktis: 4 },
          relasiDeltas: { atasan: 7, sejawat: 2, bawahan: 2 },
          percepatanTahun: 1,
          jalurLabel: 'Jalur Percepatan Istana (Ajudan Presiden)',
          addFlag: 'branch_ajudan_presiden',
          outcomeText:
            'Catatan bersih dari audit Kemhan membuat Anda dipilih langsung sebagai Ajudan Presiden RI.',
        },
        {
          kode: 'D',
          teks: 'Tinggalkan meja pengadaan dan ambil komando Brigade Tempur Prestasi (Jalur Percepatan Militer).',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 7, loyalitas_pasukan: 6, integritas: 4 },
          relasiDeltas: { atasan: 5, sejawat: 4, bawahan: 7 },
          percepatanTahun: 1,
          jalurLabel: 'Jalur Percepatan Prestasi Militer',
          addFlag: 'branch_prestasi_pamen',
          outcomeText:
            'Anda memimpin brigade tempur garis depan dengan jalur percepatan prestasi yang disegani prajurit.',
        },
      ],
    }),
    3: v({
      track: 3,
      jabatan: (kec) => `Kolonel Staf Khusus & Lobi Strategis (${kec})`,
      lokasi_kerja: 'Jakarta Pusat — Istana, Senayan & Mabes TNI',
      scene: {
        preset: 'ISTANA_PRESIDEN',
        judul: 'Persimpangan Kolonel: Tarik-Menarik Faksi Istana vs Parlemen',
        lokasi: 'Ruang Rapat Terbatas, Jakarta Pusat',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_meja',
            label: 'Petakan Kekuatan Faksi Pusat',
            aksi_visual: 'toggle_class',
            target_svg_id: 'meja_kabinet',
            efek_teks:
              'Kubu Istana, kubu komando tempur, kubu Kemhan, dan koalisi parlemen memperebutkan kader Kolonel terbaik.',
          },
        ],
      },
      buildSituation: ({ actualRank, usia, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nDi usia ${usia} tahun sebagai ${actualRank}, nama Anda masuk daftar pantau empat kekuatan di Ibu Kota menjelang rotasi Perwira Tinggi: Lingkaran Istana mencari Ajudan Presiden yang tanggap; Mabesad menyiapkan Komandan Brigade Prestasi; Kemhan butuh perwira tegas untuk Tim Alutsista; sementara konsorsium Senayan merayu Anda masuk gerbong patronase berdana besar.`,
      choices: [
        {
          kode: 'A',
          teks: 'Masuk Lingkaran Istana sebagai Ajudan Presiden RI (Jalur Percepatan Istana).',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 7, kemampuan_taktis: 5, integritas: 3 },
          relasiDeltas: { atasan: 7, sejawat: 2, bawahan: 2 },
          percepatanTahun: 1,
          jalurLabel: 'Jalur Percepatan Istana (Ajudan Presiden)',
          addFlag: 'branch_ajudan_presiden',
          outcomeText:
            'Penunjukan sebagai Ajudan Presiden menempatkan Anda tepat di jantung pengambilan keputusan strategis nasional.',
        },
        {
          kode: 'B',
          teks: 'Masuk Gerbong Konsorsium & Fraksi Senayan (+Rp 1,5 M) demi percepatan bintang satu lewat backing parlemen.',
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
            'Anda mengantongi Rp 1,5 miliar dan dukungan kuat faksi parlemen, meski perwira murni mulai menjaga jarak.',
        },
        {
          kode: 'C',
          teks: 'Pilih komando murni di Brigade Tempur Prestasi (Jalur Percepatan Operasi) jauh dari intrik lobi Jakarta.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 7, loyalitas_pasukan: 6, integritas: 4, dukungan_politik: -1 },
          relasiDeltas: { atasan: 5, sejawat: 4, bawahan: 7 },
          percepatanTahun: 1,
          jalurLabel: 'Jalur Percepatan Prestasi Militer',
          addFlag: 'branch_prestasi_pamen',
          outcomeText:
            'Menjauhi intrik ibu kota dan memimpin langsung Brigade Elit justru membuat reputasi tempur Anda melambung.',
        },
        {
          kode: 'D',
          teks: 'Tetap di Tim Evaluasi Alutsista Kemhan (Jalur Reguler) dan kawal uji kelayakan radar tanpa kompromi vendor.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 6, kemampuan_taktis: 6, dukungan_politik: -2 },
          jalurLabel: 'Jalur Reguler Kemhan & Strategis',
          addFlag: 'alutsista_mandiri',
          outcomeText:
            'Keberanian Anda menolak intervensi faksi vendor Kemhan dicatat sebagai benteng profesionalisme.',
        },
      ],
    }),
    4: v({
      track: 4,
      jabatan: (kec) => `Kolonel Pembinaan Doktrin & Kesejahteraan (${kec})`,
      lokasi_kerja: 'Jakarta — Mabes TNI & Pusat Pendidikan Perwira',
      scene: {
        preset: 'UPACARA_ISTANA',
        judul: 'Persimpangan Kolonel: Reformasi Komando, Istana, atau Patronase',
        lokasi: 'Mabes TNI & Lingkungan Istana, Jakarta',
        mood: 'cerah_resmi',
        hotspots: [
          {
            id: 'hs_barisan',
            label: 'Tinjau Barisan Kandidat Kolonel',
            aksi_visual: 'toggle_class',
            target_svg_id: 'barisan_perwira',
            efek_teks:
              'Keputusan jalur di pangkat Kolonel menentukan nasib kesejahteraan pasukan dan peluang Jenderal muda.',
          },
        ],
      },
      buildSituation: ({ actualRank, usia, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nDi usia ${usia} tahun sebagai ${actualRank}, gelombang reformasi doktrin dan kesejahteraan prajurit memuncak bersamaan dengan pengisian pos kunci menuju Perwira Tinggi. Empat jalur menanti keputusan tegas Anda sebelum sidang Dewan Kepangkatan.`,
      choices: [
        {
          kode: 'A',
          teks: 'Kawal Evaluasi Alutsista Kemhan (Jalur Reguler) agar anggaran benar-benar melindungi keselamatan prajurit di lapangan.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 6, loyalitas_pasukan: 4, kemampuan_taktis: 5, dukungan_politik: -2 },
          jalurLabel: 'Jalur Reguler Kemhan & Strategis',
          addFlag: 'alutsista_mandiri',
          outcomeText:
            'Pengadaan radar & perlengkapan tempur dikawal ketat demi keselamatan satuan di garis depan.',
        },
        {
          kode: 'B',
          teks: 'Ambil komando Brigade Tempur Prestasi (Jalur Percepatan Militer) dan terapkan reformasi pembinaan prajurit langsung.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 7, loyalitas_pasukan: 7, integritas: 4 },
          relasiDeltas: { atasan: 5, sejawat: 4, bawahan: 7 },
          percepatanTahun: 1,
          jalurLabel: 'Jalur Percepatan Prestasi Militer',
          addFlag: 'branch_prestasi_pamen',
          outcomeText:
            'Brigade Anda menjadi percontohan doktrin dan kesejahteraan prajurit hingga melesatkan karier Anda.',
        },
        {
          kode: 'C',
          teks: 'Ikuti seleksi Ajudan Presiden RI (Jalur Percepatan Istana) untuk menyuarakan modernisasi organisasi langsung ke Kepala Negara.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 6, kemampuan_taktis: 5, integritas: 4 },
          relasiDeltas: { atasan: 7, sejawat: 2, bawahan: 2 },
          percepatanTahun: 1,
          jalurLabel: 'Jalur Percepatan Istana (Ajudan Presiden)',
          addFlag: 'branch_ajudan_presiden',
          outcomeText:
            'Masuk ring satu Istana membuka kanal langsung bagi gagasan modernisasi pertahanan dan percepatan karier Anda.',
        },
        {
          kode: 'D',
          teks: 'Bergabung dengan Jaringan Patronase Konsorsium (+Rp 1,5 M) dengan dalih dana cepat pembinaan politik.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 9, integritas: -10, loyalitas_pasukan: -6 },
          relasiDeltas: { atasan: 4, sejawat: -6, bawahan: -6 },
          saldoDelta: 1_500_000_000,
          isKorupsi: true,
          isNepotisme: true,
          percepatanTahun: 1,
          jalurLabel: 'Jalur Patronase Politik & Oligarki',
          addFlag: 'branch_patronase',
          outcomeText:
            'Uang konsorsium Rp 1,5 miliar memperlancar jalur patronase, tetapi mencoreng catatan reformasi Anda.',
        },
      ],
    }),
  },

  y8_c2_parlemen: {
    1: v({
      track: 1,
      jabatan: (kec) => `Kolonel Penghubung Teritorial & Anggaran Wilayah (${kec})`,
      lokasi_kerja: 'Jakarta Pusat — Kemhan & Daerah Penyangga',
      scene: {
        preset: 'ISTANA_PRESIDEN',
        judul: 'Rapat Parlemen: Desakan Pembangunan Kodam Baru di Daerah Elit',
        lokasi: 'Gedung DPR RI & Kemhan, Jakarta',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_nusantara',
            label: 'Cek Peta Kerawanan Pulau Terluar',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'titik_nusantara',
            efek_teks:
              'Anggota dewan menukar persetujuan dana pos perbatasan dengan pembangunan markas di wilayah aman dapilnya.',
          },
        ],
      },
      buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nSebagai ${actualRank} penghubung kebijakan, pimpinan komisi pertahanan mengancam memblokir anggaran pos pengamanan perbatasan laut-darat kecuali proyek pembangunan markas utama dialihkan ke kabupaten asal mereka yang relatif aman.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tegaskan prioritas pos perbatasan rawan berdasar peta intelijen ancaman meski pembahasan anggaran ditunda.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 7, kemampuan_taktis: 5, dukungan_politik: -5 },
          outcomeText:
            'Pos perbatasan tetap menjadi prioritas pertahanan, walau elite parlemen melampiaskan kekesalan dengan menunda ketok palu.',
        },
        {
          kode: 'B',
          teks: 'Arahkan dukungan parlemen ke program bakti karya & jalan tani teritorial di dapil tanpa menggeser markas tempur.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 5, kemampuan_taktis: 4, integritas: 2, loyalitas_pasukan: -1 },
          outcomeText:
            'Kompromi teritorial menjaga konstituen dewan tetap tenang sementara pos perbatasan tetap cair.',
        },
        {
          kode: 'C',
          teks: 'Geser proyek markas ke dapil mitra fraksi dengan imbalan komisi proyek (+Rp 1,7 M) dan karpet merah Pati.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 9, integritas: -11, loyalitas_pasukan: -5, kemampuan_taktis: -3 },
          saldoDelta: 1_700_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText:
            'Dana Rp 1,7 miliar dan restu fraksi didapat, namun prajurit perbatasan harus menunggu barak layak bertahun-tahun.',
        },
        {
          kode: 'D',
          teks: 'Gandeng Gubernur perbatasan dan kepala Bappenas mempresentasikan urgensi ancaman langsung di rapat terbuka Komisi I.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 5, kemampuan_taktis: 5, dukungan_politik: -1 },
          outcomeText:
            'Tekanan data terbuka membuat oknum dewan malu memaksakan pemindahan lokasi markas.',
        },
      ],
    }),
    2: v({
      track: 2,
      jabatan: (kec) => `Perwira Pengawas Program Pengadaan Strategis (${kec})`,
      lokasi_kerja: 'Jakarta Pusat — Kemhan & BPKP',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Rapat Tertutup Senayan: Titipan Spesifikasi Amunisi & Suku Cadang',
        lokasi: 'Kompleks Kemhan & Senayan, Jakarta',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Periksa Lampiran Spesifikasi Vendor',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks:
              'Pasal pengadaan suku cadang diam-diam mengunci spesifikasi ke satu importir milik kolega parlemen.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenjelang penandatanganan daftar isian anggaran, Anda memergoki sisipan klausul teknis dalam lampiran DPR yang memaksa TNI hanya membeli suku cadang dari satu importir milik kolega pimpinan fraksi dengan harga 35% di atas pasar.`,
      choices: [
        {
          kode: 'A',
          teks: 'Loloskan klausul monopoli importir dan terima bagian fee konsultan Rp 1,85 miliar demi mulusnya pengesahan DIPA.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 8, integritas: -12, kemampuan_taktis: -4, loyalitas_pasukan: -5 },
          saldoDelta: 1_850_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText:
            'Fee Rp 1,85 miliar cair, tetapi audit BPK kemudian menyorot kemahalan harga suku cadang satuan.',
        },
        {
          kode: 'B',
          teks: 'Coret penguncian merek dan buka spesifikasi generik berstandar NATO agar pabrikan dalam negeri bisa bersaing.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, kemampuan_taktis: 6, dukungan_politik: -5 },
          outcomeText:
            'Industri pertahanan nasional bernapas lega, walau pimpinan fraksi pemilik importir menandai nama Anda.',
        },
        {
          kode: 'C',
          teks: 'Ubah klausul menjadi lelang dua tahap berdasar jaminan layanan purna jual tanpa menutup vendor lain.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 4, kemampuan_taktis: 5, dukungan_politik: 2, loyalitas_pasukan: -1 },
          outcomeText:
            'Harga tetap terkendali tanpa pembatalan anggaran, meski lobi importir mencoba menyusup pada tahap verifikasi.',
        },
        {
          kode: 'D',
          teks: 'Kirim memo rahasia ke Irjen Kemhan dan Ketua BPK agar klausul monopoli dibatalkan di tingkat kementerian.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 6, kemampuan_taktis: 4, loyalitas_pasukan: 3, dukungan_politik: -4 },
          outcomeText:
            'Klausul monopoli dicabut secara administratif, membuat para pelobi Senayan kehilangan celah.',
        },
      ],
    }),
    3: v({
      track: 3,
      jabatan: (kec) => `Perwira Penghubung Legislasi & Anggaran (${kec})`,
      lokasi_kerja: 'Jakarta Pusat — Gedung Parlemen Senayan',
      scene: {
        preset: 'ISTANA_PRESIDEN',
        judul: 'Sandera Rapat Kerja: Paket Dukungan Fraksi vs Promosi Pati',
        lokasi: 'Komisi I DPR RI, Senayan',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_meja',
            label: 'Pantau Kaukus Pimpinan Fraksi',
            aksi_visual: 'toggle_class',
            target_svg_id: 'meja_kabinet',
            efek_teks:
              'Pimpinan kaukus menjanjikan karpet merah persetujuan Pati asal Anda meloloskan daftar rekanan mereka.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nDalam rapat kerja tertutup di Senayan, dua faksi besar parlemen sedang bertikai soal arah belanja pertahanan. Keduanya diam-diam menawari Anda dukungan politik menuju Brigadir Jenderal asalkan Anda menyetujui daftar rekanan logistik pilihan masing-masing fraksi.`,
      choices: [
        {
          kode: 'A',
          teks: 'Bangun kompromi lintas fraksi berdasar target Minimum Essential Force tanpa mengikatkan diri pada rekanan mana pun.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 5, kemampuan_taktis: 5, integritas: 3, loyalitas_pasukan: -1 },
          outcomeText:
            'Pagu anggaran disepakati secara bermartabat, meski lobi swasta menganggap Anda terlalu kaku.',
        },
        {
          kode: 'B',
          teks: 'Tanda tangani kuota rekanan fraksi mayoritas (+Rp 1,6 M) agar nama Anda disokong penuh dalam bursa Pati.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 9, integritas: -11, loyalitas_pasukan: -6 },
          saldoDelta: 1_600_000_000,
          isKorupsi: true,
          isNepotisme: true,
          blocksPromotion: true,
          outcomeText:
            'Komisi Rp 1,6 miliar masuk ke kantong pribadi dan fraksi mayoritas bersorak, namun tim pemantau Mabes mencatat rekam transaksi itu.',
        },
        {
          kode: 'C',
          teks: 'Tolak barter jabatan-rekanan di ruang rapat dan serahkan penyusunan vendor sepenuhnya pada sistem e-katalog pertahanan.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, loyalitas_pasukan: 5, dukungan_politik: -5, kemampuan_taktis: 3 },
          outcomeText:
            'Sikap bersih Anda dipuji media dan pengamat militer, meski kedua fraksi besar menahan dukungan politiknya.',
        },
        {
          kode: 'D',
          teks: 'Arahkan porsi belanja untuk proyek riset BUMN Pertahanan dalam negeri guna memutus ketergantungan pada calo fraksi.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, integritas: 5, dukungan_politik: -1 },
          outcomeText:
            'Industri strategis nasional mendapat suntikan pesanan resmi dan calo fraksi tersingkir.',
        },
      ],
    }),
    4: v({
      track: 4,
      jabatan: (kec) => `Kolonel Perencanaan Kesejahteraan & Doktrin (${kec})`,
      lokasi_kerja: 'Jakarta Pusat — Kemhan & Komisi Pertahanan',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Revisi Anggaran: Rumah Dinas Prajurit vs Proyek Mercusuar Gedung',
        lokasi: 'Ruang Anggaran Kemhan, Jakarta Pusat',
        mood: 'cerah_resmi',
        hotspots: [
          {
            id: 'hs_lampu',
            label: 'Cek Pagu Anggaran Kesejahteraan',
            aksi_visual: 'toggle_class',
            target_svg_id: 'lampu_komando',
            efek_teks:
              'Dana rehabilitasi rumah dinas bintara-tamtama terancam dipangkas untuk membangun gedung konvensi elit.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nSaat membahas realokasi anggaran akhir tahun bersama parlemen, sejumlah anggota dewan mengusulkan pemotongan dana renovasi rumah dinas prajurit dan klinik batalyon untuk dialihkan ke proyek gedung konferensi serbaguna beranggaran besar di Jakarta.`,
      choices: [
        {
          kode: 'A',
          teks: 'Pertahankan penuh anggaran rumah dinas prajurit dan klinik batalyon meski lobi proyek gedung elit marah.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 7, integritas: 6, kemampuan_taktis: 3, dukungan_politik: -4 },
          outcomeText:
            'Ribuan keluarga prajurit mendapat atap layak, sementara pelobi proyek mercusuar mencabut simpati politiknya.',
        },
        {
          kode: 'B',
          teks: 'Setujui pemotongan dana perumahan prajurit demi proyek gedung konvensi dan terima gratifikasi konsultan (+Rp 1,4 M).',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 8, integritas: -12, loyalitas_pasukan: -8 },
          saldoDelta: 1_400_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText:
            'Gratifikasi Rp 1,4 miliar cair, namun kemarahan istri-istri prajurit atas batalnya perbaikan asrama menyebar cepat.',
        },
        {
          kode: 'C',
          teks: 'Ajukan skema kompromi efisiensi pos seremonial kementerian agar rumah dinas tetap jalan dan gedung pusat cukup direnovasi ringan.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 5, loyalitas_pasukan: 4, integritas: 3, dukungan_politik: 2 },
          outcomeText:
            'Renovasi asrama tetap aman dengan anggaran efisien tanpa menimbulkan benturan keras di Senayan.',
        },
        {
          kode: 'D',
          teks: 'Undang perwakilan keluarga prajurit dan media dalam paparan fakta lapangan asrama rusak di hadapan komisi.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 6, loyalitas_pasukan: 6, dukungan_politik: -2 },
          outcomeText:
            'Opini publik langsung berpihak kepada kesejahteraan prajurit sehingga usulan gedung elit batal total.',
        },
      ],
    }),
  },

  y8_c3_percepatan_brigjen: {
    1: v({
      track: 1,
      jabatan: () => 'Kandidat Perwira Tinggi / Komandan Sektor Teritorial Strategis',
      lokasi_kerja: 'Jakarta Pusat — Dewan Kepangkatan Mabes TNI',
      scene: {
        preset: 'ISTANA_PRESIDEN',
        judul: 'Ujian Bintang Satu: Kertas Kerja Teritorial Nusantara atau Paket Patron',
        lokasi: 'Mabes TNI & Lemhannas RI, Jakarta',
        mood: 'cerah_resmi',
        hotspots: [
          {
            id: 'hs_nusantara',
            label: 'Simulasi Pertahanan Pulau Terluar',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'titik_nusantara',
            efek_teks:
              'Konsep pertahanan pulau terluar dan logistik sipil-militer berpotensi melesatkan nama Anda ke pangkat Brigjen.',
          },
        ],
      },
      buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenjelang penutupan tahun di Jakarta, hanya 15% Kolonel yang lolos menjadi **Brigadir Jenderal**. Sebagai ${actualRank}, Anda punya empat jalan: mengajukan naskah strategis ketahanan pulau terluar untuk jalur percepatan prestasi, meniti antrean reguler, menerima paket titipan faksi wilayah, atau memimpin tim penertiban aset perbatasan.`,
      choices: [
        {
          kode: 'A',
          teks: 'Ajukan naskah Doktrin Logistik Pulau Terluar & Teritorial Terpadu dalam sidang terbuka Dewan Kepangkatan.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 7, integritas: 5, loyalitas_pasukan: 4, dukungan_politik: 2 },
          acceleratesPromotion: true,
          percepatanTahun: 1,
          jalurLabel: 'Jalur Percepatan Doktrin Strategis',
          addFlag: 'fast_track_brigjen',
          outcomeText:
            'Konsep pertahanan kepulauan Anda disahkan sebagai acuan nasional—SK Bintang Satu diprioritaskan lebih cepat!',
        },
        {
          kode: 'B',
          teks: 'Ikuti antrean penilaian reguler Lemhannas tanpa melobi atau mengajukan jalur akselerasi.',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 5, loyalitas_pasukan: 4, dukungan_politik: -1 },
          outcomeText:
            'Anda tetap tegak di jalur prosedur normal, walau sejumlah rekan berpatron politik menyalip di daftar promosi.',
        },
        {
          kode: 'C',
          teks: 'Terima paket promosi koalisi patron daerah-pusat dengan janji meloloskan kerabat pejabat ke pos strategis.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 9, integritas: -11, loyalitas_pasukan: -5 },
          isNepotisme: true,
          acceleratesPromotion: true,
          jalurLabel: 'Jalur Nepotisme Pati',
          addFlag: 'nepotisme_brigjen',
          outcomeText:
            'Gerbong patron mendorong Anda meraih Brigadir Jenderal lebih dini, tetapi utang budi jabatan menanti tagihan.',
        },
        {
          kode: 'D',
          teks: 'Ajukan diri memimpin tim penertiban tambang ilegal di wilayah perbatasan meski menabrak beking lokal.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 6, kemampuan_taktis: 5, loyalitas_pasukan: 3, dukungan_politik: -4 },
          outcomeText:
            'Operasi penertiban menuai pujian publik, meski jaringan pelindung tambang menggerogoti dukungan politik Anda.',
        },
      ],
    }),
    2: v({
      track: 2,
      jabatan: () => 'Kandidat Perwira Tinggi / Tim Reformasi Pengadaan & LHKPN',
      lokasi_kerja: 'Jakarta Pusat — Kemhan & Inspektorat Jenderal',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Ujian Bintang Satu: Verifikasi Harta & Reformasi Sistem Tender',
        lokasi: 'Ruang Dewan Pertimbangan Karier, Jakarta',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Cek Laporan Harta & Riwayat Tender',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks:
              'Sistem audit pengadaan digital dapat menjadi tiket percepatan prestasi atau sumber perlawanan kartel.',
          },
        ],
      },
      buildSituation: ({ saldoTabungan, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nDi meja seleksi **Brigadir Jenderal** dengan saldo tercatat ${formatRupiah(saldoTabungan)}, tim penilai menguji rekam bersih serta terobosan tata kelola Anda. Anda bisa memperjuangkan sistem e-audit pengadaan real-time untuk jalur percepatan, berjalan biasa di jalur reguler, atau menukar persetujuan proyek dengan paket promosi patron.`,
      choices: [
        {
          kode: 'A',
          teks: 'Patuhi mekanisme evaluasi standar dan serahkan laporan aset apa adanya sesuai prosedur reguler.',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 5, loyalitas_pasukan: 4, dukungan_politik: -1 },
          outcomeText:
            'Berkas LHKPN Anda lolos bersih tanpa masalah administratif di Dewan Kepangkatan.',
        },
        {
          kode: 'B',
          teks: 'Presentasikan arsitektur E-Audit Logistik Anti-Mark-Up di depan Panglima TNI sebagai terobosan nasional.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 7, integritas: 6, dukungan_politik: 1, loyalitas_pasukan: 3 },
          acceleratesPromotion: true,
          percepatanTahun: 1,
          jalurLabel: 'Jalur Percepatan Doktrin Strategis',
          addFlag: 'fast_track_brigjen',
          outcomeText:
            'Terobosan sistem pengadaan transparan mengesankan Panglima TNI dan membuka pintu percepatan ke Brigjen!',
        },
        {
          kode: 'C',
          teks: 'Ambil jalan pintas menerima rekomendasi patron senior dengan komitmen menjaga rekanan lama tetap di daftar pemenang.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 9, integritas: -11, loyalitas_pasukan: -5 },
          isNepotisme: true,
          acceleratesPromotion: true,
          jalurLabel: 'Jalur Nepotisme Pati',
          addFlag: 'nepotisme_brigjen',
          outcomeText:
            'Rekomendasi patron langsung meloloskan pangkat Bintang Satu Anda dengan beban komitmen terhadap rekanan lama.',
        },
        {
          kode: 'D',
          teks: 'Laporkan upaya suap makelar seleksi pangkat ke Irjen TNI meski menyeret nama kolega seangkatan.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 7, loyalitas_pasukan: 3, kemampuan_taktis: 4, dukungan_politik: -5 },
          outcomeText:
            'Ketegasan Anda membersihkan bursa seleksi Pati membuat gerbong makelar ketakutan dan menjegal Anda secara senyap.',
        },
      ],
    }),
    3: v({
      track: 3,
      jabatan: () => 'Kandidat Perwira Tinggi / Direktur Kajian Geopolitik',
      lokasi_kerja: 'Jakarta Pusat — Dewan Kepangkatan Tinggi TNI',
      scene: {
        preset: 'ISTANA_PRESIDEN',
        judul: 'Ujian Bintang Satu: Lobi Antar-Angkatan & Paket Promosi Elite',
        lokasi: 'Ruang Dewan Kepangkatan Mabes TNI',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_draf',
            label: 'Tinjau Kuota Kursi Brigadir Jenderal',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'draf_kebijakan',
            efek_teks:
              'Persaingan kursi bintang satu sangat ketat antara jalur prestasi murni dan gerbong patron politik.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nPertarungan kursi **Brigadir Jenderal** memanas di balik pintu Dewan Kepangkatan. Faksi senior menawarkan slot percepatan jika Anda bersedia menjadi perpanjangan tangan mereka, sementara panel akademis Lemhannas membuka jalur akselerasi bagi penyusun strategi penangkalan hibrida terbaik.`,
      choices: [
        {
          kode: 'A',
          teks: 'Masuk paket promosi elite faksi senior dengan kesepakatan menampung perwira titipan setelah menjabat.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 9, integritas: -11, loyalitas_pasukan: -5 },
          isNepotisme: true,
          acceleratesPromotion: true,
          jalurLabel: 'Jalur Nepotisme Pati',
          addFlag: 'nepotisme_brigjen',
          outcomeText:
            'Faksi senior meloloskan SK Brigjen Anda secepat kilat, namun perjanjian titipan jabatan segera menagih bayaran.',
        },
        {
          kode: 'B',
          teks: 'Pertahankan netralitas dari faksi dan ikuti ujian kepangkatan reguler berdasar daftar senioritas.',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 5, loyalitas_pasukan: 4, dukungan_politik: -1 },
          outcomeText:
            'Anda tidak berutang budi pada faksi mana pun, menjaga independensi komando untuk masa depan.',
        },
        {
          kode: 'C',
          teks: 'Ajukan naskah Strategi Penangkalan Perang Hibrida Tri-Matra di depan panel juri independen Mabes TNI.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 7, integritas: 5, dukungan_politik: 2, loyalitas_pasukan: 3 },
          acceleratesPromotion: true,
          percepatanTahun: 1,
          jalurLabel: 'Jalur Percepatan Doktrin Strategis',
          addFlag: 'fast_track_brigjen',
          outcomeText:
            'Naskah strategi perang hibrida Anda menang mutlak dan memicu percepatan pangkat ke Brigadir Jenderal!',
        },
        {
          kode: 'D',
          teks: 'Tolak pertemuan lobi malam faksi dan usulkan sistem skor terbuka penilaian kenaikan pangkat Pati.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 7, loyalitas_pasukan: 5, kemampuan_taktis: 3, dukungan_politik: -5 },
          outcomeText:
            'Gagasan meritokrasi terbuka Anda mengguncang kebiasaan lama sehingga faksi senior memandang Anda sebagai ancaman.',
        },
      ],
    }),
    4: v({
      track: 4,
      jabatan: () => 'Kandidat Perwira Tinggi / Direktur Pembinaan Prajurit & Doktrin',
      lokasi_kerja: 'Jakarta — Lemhannas & Mabesad',
      scene: {
        preset: 'UPACARA_ISTANA',
        judul: 'Ujian Bintang Satu: Reformasi Pendidikan Perwira atau Gerbong Patron',
        lokasi: 'Aula Utama Lemhannas RI, Jakarta',
        mood: 'cerah_resmi',
        hotspots: [
          {
            id: 'hs_bintang',
            label: 'Cek Daftar Lulusan Terbaik Lemhannas',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'bintang_pangkat',
            efek_teks:
              'Predikat lulusan terbaik membuka jalur percepatan Pati tanpa bergantung pada jaringan patronase.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nDi penghujung pendidikan strategis menuju **Brigadir Jenderal**, Anda melihat kesenjangan kesejahteraan dan beban psikologis prajurit tempur kian meningkat. Panel seleksi meminta makalah puncak sekaligus menilai apakah Anda tergiur paket percepatan faksi politik atau menempuh jalur prestasi reformasi.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tulis dan pertahankan naskah Doktrin Kesejahteraan & Kesiapan Tempur Berkelanjutan sebagai syarat akselerasi Pati.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, loyalitas_pasukan: 6, integritas: 5, dukungan_politik: 1 },
          acceleratesPromotion: true,
          percepatanTahun: 1,
          jalurLabel: 'Jalur Percepatan Doktrin Strategis',
          addFlag: 'fast_track_brigjen',
          outcomeText:
            'Karya strategis yang memadukan kekuatan tempur dan kesejahteraan prajurit meloloskan percepatan Bintang Satu Anda!',
        },
        {
          kode: 'B',
          teks: 'Terima dukungan paket promosi faksi yang berjanji meloloskan Anda segera dengan imbalan penempatan kerabat.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 9, integritas: -11, loyalitas_pasukan: -6 },
          isNepotisme: true,
          acceleratesPromotion: true,
          jalurLabel: 'Jalur Nepotisme Pati',
          addFlag: 'nepotisme_brigjen',
          outcomeText:
            'Anda segera menyandang bintang satu lewat paket faksi, tetapi kehilangan otoritas moral atas isu meritokrasi.',
        },
        {
          kode: 'C',
          teks: 'Jalani penugasan reguler di staf pembinaan personel tanpa meminta hak istimewa percepatan.',
          risiko_perkiraan: 'Rendah',
          deltas: { integritas: 5, loyalitas_pasukan: 5, dukungan_politik: -1 },
          outcomeText:
            'Kematangan Anda membina personel di jalur reguler diakui perlahan namun kokoh.',
        },
        {
          kode: 'D',
          teks: 'Bentuk jaringan solidaritas lintas letting untuk membiayai beasiswa anak prajurit gugur (-Rp 85 jt) sambil tetap di jalur normal.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 7, integritas: 6, kemampuan_taktis: 2, dukungan_politik: -2 },
          saldoDelta: -85_000_000,
          outcomeText:
            'Dana pribadi Rp 85 juta menumbuhkan harapan bagi puluhan anak prajurit gugur dan meneguhkan reputasi kemanusiaan Anda.',
        },
      ],
    }),
  },
};
