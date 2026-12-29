import { formatRupiah } from '../finance';
import type { MatrixVariantSpec, StageExtraVariants } from './types';

function v(spec: MatrixVariantSpec): MatrixVariantSpec {
  return spec;
}

export const SENIOR_Y11_MATRIX_VARIANTS: Record<string, StageExtraVariants> = {
  // =========================================================================
  // TAHUN 2055 (y11 — USIA 53 — LETJEN WAKASAD / PANGKOSTRAD)
  // =========================================================================
  y11_c1_mabes_transisi: {
    1: v({
      track: 1,
      jabatan: () => 'Wakil Kepala Staf AD (Wakasad) / Pangkostrad — Sektor Teritorial Nasional',
      lokasi_kerja: 'Mabesad & Komando Kewilayahan, Jakarta Pusat',
      scene: {
        preset: 'ISTANA_PRESIDEN',
        judul: 'Transisi Mabesad: Polarisasi Pangdam Se-Indonesia Menjelang Suksesi KASAD',
        lokasi: 'Mabesad, Jakarta Pusat',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_nusantara',
            label: 'Pantau Soliditas Para Pangdam Nusantara',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'titik_nusantara',
            efek_teks:
              'Dua kubu petinggi Mabesad mulai menarik dukungan Pangdam dari Barat hingga Timur menjelang pergantian KASAD.',
          },
        ],
      },
      buildSituation: ({ actualRank, usia, lokasiKerja, promosiTerhambat, lastOutcomeParagraph }) => {
        const sisa = Math.max(1, 58 - usia);
        const status = promosiTerhambat
          ? `Pada usia ${usia} tahun (tersisa ${sisa} tahun), Anda masih tertahan di pangkat ${actualRank} dalam lingkar staf pimpinan di ${lokasiKerja}.`
          : `Sebagai ${actualRank} di ${lokasiKerja} pada usia ${usia} tahun, Anda memegang kunci kendali komando wilayah menjelang suksesi KASAD.`;
        return `${lastOutcomeParagraph}\n\n${status}\n\nDua faksi jenderal bintang tiga menarik dukungan para Pangdam di seluruh kepulauan dengan mengedarkan petisi dukungan terselubung. Kubu dominan menjanjikan posisi KASAD atau jabatan puncak jika Anda ikut membubuhkan paraf kesetiaan faksi.`;
      },
      choices: [
        {
          kode: 'A',
          teks: 'Perintahkan para Pangdam tetap netral dari petisi faksi dan pusatkan konsolidasi di kesiapan operasi perbatasan serta pangan.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, loyalitas_pasukan: 6, kemampuan_taktis: 3, dukungan_politik: -4 },
          outcomeText:
            'Jajaran komando wilayah menjaga marwah netralitas komando di tengah badai politik Jakarta.',
        },
        {
          kode: 'B',
          teks: 'Gelar rapat koordinasi profesional Pangdam Se-Indonesia untuk merumuskan program kerja netral yang diserahkan ke Presiden.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 5, kemampuan_taktis: 4, integritas: 2, loyalitas_pasukan: -2 },
          outcomeText:
            'Kertas kerja netral meredam tarikan politik, walau beberapa komandan tempur menilai pendekatan ini terlalu diplomatis.',
        },
        {
          kode: 'C',
          teks: 'Tandatangani petisi rahasia faksi terkuat dan kerahkan Pangdam sejawat menyokong kubu tersebut demi mengamankan kursi KASAD.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 8, integritas: -10, loyalitas_pasukan: -6 },
          blocksPromotion: true,
          outcomeText:
            'Manuver mobilisasi Pangdam ke politik praktis tercium Istana dan mencoreng kelayakan Anda menjadi KASAD.',
        },
        {
          kode: 'D',
          teks: 'Libatkan sesepuh purnawirawan Pangdam berintegritas sebagai penengah untuk menghentikan perang petisi di internal AD.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 5, kemampuan_taktis: 4, loyalitas_pasukan: 3, dukungan_politik: -2 },
          outcomeText:
            'Wibawa para sesepuh purnawirawan membuat kedua kubu menahan diri hingga keputusan Presiden turun.',
        },
      ],
    }),
    2: v({
      track: 2,
      jabatan: () => 'Wakasad / Pangkostrad — Pengawas Aset & Anggaran Transisi',
      lokasi_kerja: 'Mabesad & Kostrad, Jakarta Pusat',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Transisi KASAD: Dana Taktis Petisi & Pembekuan Pos Operasional',
        lokasi: 'Markas Besar TNI Angkatan Darat, Jakarta',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Periksa Aliran Dana Dukungan Suksesi',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks:
              'Kubu faksi menawarkan dana taktis pencitraan Rp 2,5 miliar sebagai imbalan penggalangan dukungan internal.',
          },
        ],
      },
      buildSituation: ({ saldoTabungan, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenjelang penunjukan **KASAD** dengan saldo pribadi ${formatRupiah(saldoTabungan)}, faksi internal Mabesad menyodorkan tidak hanya petisi kesetiaan politik, tetapi juga dukungan "dana taktis konsolidasi" Rp 2,5 miliar dari yayasan mitra guna membiayai lobi menuju bintang empat.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tolak tegas dana taktis dan petisi faksi; audit seluruh pos pengeluaran konsolidasi Mabesad agar tidak disalahgunakan untuk suksesi.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 8, loyalitas_pasukan: 5, kemampuan_taktis: 4, dukungan_politik: -5 },
          outcomeText:
            'Ketegasan Anda menutup kebocoran anggaran dinas untuk kepentingan faksi suksesi.',
        },
        {
          kode: 'B',
          teks: 'Terima dana konsolidasi Rp 2,5 miliar dan ikut meneken petisi kubu terkuat demi mengunci kursi Bintang Empat.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 9, integritas: -13, loyalitas_pasukan: -6 },
          saldoDelta: 2_500_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText:
            'Dana Rp 2,5 miliar memicu kecurigaan PPATK serta Istana sehingga nama Anda langsung dicoret dari nominasi KASAD.',
        },
        {
          kode: 'C',
          teks: 'Kembalikan proposal dana dan ajukan pakta integritas tertulis bagi semua kandidat Letjen AD di hadapan Dewan Pertimbangan.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 6, kemampuan_taktis: 5, dukungan_politik: -1 },
          outcomeText:
            'Pakta integritas memaksa persaingan kembali ke jalur rekam jejak profesional.',
        },
        {
          kode: 'D',
          teks: 'Tolak uangnya namun jembatani dialog teknis antar-asisten perencanaan agar program modernisasi tidak macet saat transisi.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 4, kemampuan_taktis: 4, integritas: 1, loyalitas_pasukan: -1 },
          outcomeText:
            'Stabilitas program berjalan mulus tanpa Anda terseret transaksi dana ilegal.',
        },
      ],
    }),
    3: v({
      track: 3,
      jabatan: () => 'Wakasad / Pangkostrad — Arena Perebutan Kursi KASAD',
      lokasi_kerja: 'Istana Negara & Mabesad, Jakarta Pusat',
      scene: {
        preset: 'ISTANA_PRESIDEN',
        judul: 'Bursa KASAD Memanas: Petisi Senayan & Kubu Perwira Tinggi',
        lokasi: 'Mabesad & Kompleks Istana, Jakarta',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_meja',
            label: 'Cek Peta Dukungan Elit Istana & Parlemen',
            aksi_visual: 'toggle_class',
            target_svg_id: 'meja_kabinet',
            efek_teks:
              'Dua faksi jenderal berupaya menarik Komisi I DPR agar menekan pilihan Presiden atas kandidat KASAD.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nPertarungan suksesi KASAD meluber keluar pagar Mabesad: dua faksi jenderal bintang tiga saling menggalang dukungan tokoh partai di Senayan dan mengedarkan petisi dukungan terselubung agar Presiden terpengaruh sebelum menerbitkan Keppres Bintang Empat.`,
      choices: [
        {
          kode: 'A',
          teks: 'Hadir sebagai penyeimbang profesional di rapat pimpinan agar ketegangan dua faksi tidak melumpuhkan komando harian AD.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 5, kemampuan_taktis: 4, integritas: 2, loyalitas_pasukan: -2 },
          outcomeText:
            'Roda staf tetap berputar stabil walau prajurit tempur menilai Anda terlalu berhati-hati menjaga keseimbangan faksi.',
        },
        {
          kode: 'B',
          teks: 'Nyatakan terbuka di depan Dewan Pertimbangan: prajurit TNI AD tegak lurus pada Panglima dan Presiden, bukan petisi fraksi.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, loyalitas_pasukan: 6, dukungan_politik: -4, kemampuan_taktis: 3 },
          outcomeText:
            'Sikap negarawan Anda menenangkan Istana meski para pelobi politik mulai menjaga jarak.',
        },
        {
          kode: 'C',
          teks: 'Gabung ke petisi faksi yang didukung mayoritas koalisi parlemen agar pintu menuju KASAD terbuka mulus.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 8, integritas: -11, loyalitas_pasukan: -6 },
          blocksPromotion: true,
          outcomeText:
            'Presiden justru kecewa melihat perwira tinggi AD bermain politik praktis menjelang suksesi.',
        },
        {
          kode: 'D',
          teks: 'Usulkan forum Dewan Kehormatan Purna-Jenderal untuk mengevaluasi seluruh kandidat secara tertutup bebas intervensi partai.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 5, kemampuan_taktis: 5, dukungan_politik: -2, loyalitas_pasukan: 2 },
          outcomeText:
            'Mekanisme saringan sesepuh netral memulihkan kehormatan proses suksesi Angkatan Darat.',
        },
      ],
    }),
    4: v({
      track: 4,
      jabatan: () => 'Wakasad / Pangkostrad — Penjaga Moral Korps Baret Hijau',
      lokasi_kerja: 'Markas Kostrad & Mabesad, Jakarta',
      scene: {
        preset: 'UPACARA_ISTANA',
        judul: 'Krisis Kepercayaan Prajurit Kostrad akibat Perpecahan Elit Mabes',
        lokasi: 'Makostrad, Gambir, Jakarta Pusat',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_barisan',
            label: 'Cek Kesiapan & Moral Pasukan Kostrad',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'barisan_perwira',
            efek_teks:
              'Isu perpecahan elit dan tarikan politik di Jakarta mulai merembes ke komandan batalyon dan prajurit Kostrad.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nRumor pertikaian dua kubu jenderal di Mabesad dan peredaran petisi dukungan politik mulai merusak fokus komandan satuan Kostrad. Sejumlah perwira menengah bertanya langsung kepada Anda apakah mereka harus memihak salah satu gerbong suksesi KASAD.`,
      choices: [
        {
          kode: 'A',
          teks: 'Kumpulkan seluruh komandan satuan Kostrad, tegaskan larangan keras politik faksi, dan luncurkan inspeksi kesiapan tempur mendadak.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 8, integritas: 6, kemampuan_taktis: 4, dukungan_politik: -4 },
          outcomeText:
            'Kostrad kembali solid sebagai pasukan pemukul netral yang disegani Istana dan rakyat.',
        },
        {
          kode: 'B',
          teks: 'Instruksikan perwira menengah merapat ke faksi dominan secara senyap demi memastikan masa depan gerbong Kostrad aman.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 8, loyalitas_pasukan: -8, integritas: -10 },
          blocksPromotion: true,
          outcomeText:
            'Instruksi memihak kubu justru membocorkan politisasi satuan dan memicu teguran keras Dewan Pertimbangan.',
        },
        {
          kode: 'C',
          teks: 'Gelontorkan program peningkatan latihan dan fasilitas kesehatan keluarga prajurit Kostrad sambil mengunci komunikasi netral ke Mabesad.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 6, kemampuan_taktis: 4, integritas: 4, dukungan_politik: -1 },
          outcomeText:
            'Fokus kesejahteraan dan kesiapan tempur menjauhkan satuan dari gosip intrik ibu kota.',
        },
        {
          kode: 'D',
          teks: 'Berperan sebagai juru damai kedua kubu jenderal agar transisi suksesi berlangsung mulus tanpa melibatkan perwira lapangan.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 4, kemampuan_taktis: 4, integritas: 2, loyalitas_pasukan: -1 },
          outcomeText:
            'Perwira lapangan dijauhkan dari pusaran konflik dan elit Mabes tetap berkomunikasi tenang.',
        },
      ],
    }),
  },

  y11_c2_korupsi_triliunan: {
    1: v({
      track: 1,
      jabatan: () => 'Wakasad / Pangkostrad — Modernisasi Batalyon Perbatasan',
      lokasi_kerja: 'Kemhan & Mabesad, Jakarta Pusat',
      scene: {
        preset: 'DAERAH_KONFLIK',
        judul: 'Kontrak Ranpur & Satelit Triliunan: Kompromi Spesifikasi Lapis Baja',
        lokasi: 'Kemhan & Lapangan Uji Ranpur',
        mood: 'darurat_merah',
        hotspots: [
          {
            id: 'hs_barikade',
            label: 'Periksa Lapis Baja & Ketahanan Ranpur',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'barikade_tempur',
            efek_teks:
              'Penggelembungan kontrak Rp 2,4 T mengancam ketebalan lapis baja ranpur bagi satuan perbatasan.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nKontrak modernisasi ranpur Kostrad dan satelit komando perbatasan bernilai triliunan menunggu persetujuan akhir Anda. Kartel koalisi meminta mark-up Rp 2,4 triliun plus penurunan kelas lapis baja ranpur—sebagai tukarnya mereka menjamin suara bulat Senayan mendukung Anda sebagai KASAD.`,
      choices: [
        {
          kode: 'A',
          teks: 'Coret mark-up Rp 2,4 triliun, pertahankan spesifikasi lapis baja tertinggi, dan minta pendampingan langsung KPK & BPK.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 8, kemampuan_taktis: 6, loyalitas_pasukan: 4, dukungan_politik: -6 },
          outcomeText:
            'Ranpur tangguh melindungi prajurit di garis depan, walau koalisi makelar politik menyerang pencalonan Anda.',
        },
        {
          kode: 'B',
          teks: 'Terapkan skema pembelian langsung antar-pemerintah (G-to-G) agar makelar gugur meski pengiriman ranpur sedikit mundur.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, integritas: 5, loyalitas_pasukan: 3, dukungan_politik: -2 },
          outcomeText:
            'Skema G-to-G menyelamatkan kualitas ranpur dan anggaran negara tanpa gejolak politik ekstrem.',
        },
        {
          kode: 'C',
          teks: 'Loloskan mark-up dan penurunan kelas ranpur demi dukungan koalisi Senayan serta komisi Rp 8,5 miliar.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 9, integritas: -15, loyalitas_pasukan: -7 },
          saldoDelta: 8_500_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          addFlag: 'korupsi_satelit_mabes',
          outcomeText:
            'Uang Rp 8,5 miliar mengalir masuk, namun ranpur tipis dan harga menggelembung segera terendus jaksa militer.',
        },
        {
          kode: 'D',
          teks: 'Pecah pengadaan dengan menunda satelit dan membeli ranpur dasar dalam jumlah bertahap sesuai pagu bersih.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 3, integritas: 3, dukungan_politik: 2, loyalitas_pasukan: -3 },
          outcomeText:
            'Mark-up raksasa gagal terwujud, walau kebutuhan satelit tempur satuan harus menunggu tahun berikutnya.',
        },
      ],
    }),
    2: v({
      track: 2,
      jabatan: () => 'Wakasad — Pengarah Audit Pengadaan Alutsista Strategis',
      lokasi_kerja: 'Kemhan & Mabesad, Jakarta Pusat',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Audit Kontrak Satelit & Tank: Temuan Harga Selisih Rp 2,4 Triliun',
        lokasi: 'Ruang Rapat Pengadaan Kemhan',
        mood: 'darurat_merah',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Bandingkan Faktur Pabrikan vs Kontrak Konsorsium',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks:
              'Selisih harga pabrikan asli dan dokumen konsorsium mencapai Rp 2,4 T—uji integritas terakhir sebelum Bintang Empat.',
          },
        ],
      },
      buildSituation: ({ saldoTabungan, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nDengan saldo tabungan tercatat ${formatRupiah(saldoTabungan)}, dokumen pembanding harga asli pabrikan mengungkap mark-up Rp 2,4 triliun pada kontrak tank dan satelit. Pelobi koalisi berbisik menawarkan dana komisi Rp 8,5 miliar plus karpet merah suara DPR menuju KASAD jika Anda menutup mata atas selisih harga itu.`,
      choices: [
        {
          kode: 'A',
          teks: 'Lampirkan faktur harga asli pabrikan, coret seluruh selisih Rp 2,4 triliun, dan undang tim audit KPK-BPK hari itu juga.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 9, kemampuan_taktis: 5, loyalitas_pasukan: 3, dukungan_politik: -6 },
          outcomeText:
            'Negara selamat dari kebocoran Rp 2,4 triliun. Meski kartel murka, Presiden mencatat integritas baja Anda.',
        },
        {
          kode: 'B',
          teks: 'Setujui kontrak penuh dan terima komisi sindikat Rp 8,5 miliar melalui perusahaan cangkang untuk bekal politik.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 9, integritas: -15, loyalitas_pasukan: -6 },
          saldoDelta: 8_500_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          addFlag: 'korupsi_satelit_mabes',
          outcomeText:
            'Rekening cangkang Anda bertambah Rp 8,5 miliar, tetapi selisih faktur Rp 2,4 triliun meledak di meja KPK.',
        },
        {
          kode: 'C',
          teks: 'Negosiasi ulang langsung dengan pabrikan asing lewat skema G-to-G guna membuang peran konsorsium perantara.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, integritas: 5, dukungan_politik: -1, loyalitas_pasukan: 2 },
          outcomeText:
            'Perantara kehilangan pijakan secara administratif dan harga turun mendekati nilai wajar.',
        },
        {
          kode: 'D',
          teks: 'Tunda komponen satelit ke tahun anggaran berikutnya sambil mengunci harga wajar untuk komponen ranpur terlebih dahulu.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 3, integritas: 3, dukungan_politik: 2, loyalitas_pasukan: -3 },
          outcomeText:
            'Proyek mahal satelit dibekukan tanpa membentur fraksi parlemen secara frontal.',
        },
      ],
    }),
    3: v({
      track: 3,
      jabatan: () => 'Wakasad / Pangkostrad — Negosiasi Koalisi Anggaran Senayan',
      lokasi_kerja: 'Kemhan & Kompleks Parlemen Senayan',
      scene: {
        preset: 'ISTANA_PRESIDEN',
        judul: 'Barter Politik Triliunan: Suara Bulat KASAD vs Mark-Up Alutsista',
        lokasi: 'Kompleks Kemhan & Senayan, Jakarta',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_meja',
            label: 'Pantau Pertemuan Ketua Fraksi & Kartel',
            aksi_visual: 'toggle_class',
            target_svg_id: 'meja_kabinet',
            efek_teks:
              'Ketua fraksi koalisi berjanji meloloskan uji kelayakan KASAD asal kontrak tank dan satelit tidak dipotong.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nPelobi utama koalisi kekuasaan menemui Anda secara pribadi: mereka menjamin rekomendasi bulat Senayan untuk mengangkat Anda menjadi **KASAD**, dengan syarat Anda menandatangani kontrak modernisasi tank-satelit bermark-up Rp 2,4 triliun beserta paket komisi Rp 8,5 miliar.`,
      choices: [
        {
          kode: 'A',
          teks: 'Alihkan kontrak ke skema G-to-G yang dikawal diplomatik Presiden sehingga koalisi perantara gugur di luar meja.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, integritas: 5, dukungan_politik: -1, loyalitas_pasukan: 2 },
          outcomeText:
            'Presiden menyetujui skema G-to-G yang bersih sementara para calo Senayan terpinggirkan.',
        },
        {
          kode: 'B',
          teks: 'Tolak barter jabatan KASAD dengan korupsi Rp 2,4 triliun dan serahkan hasil telaah harga ke KPK serta BPK.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 8, kemampuan_taktis: 5, loyalitas_pasukan: 3, dukungan_politik: -6 },
          outcomeText:
            'Anda melepas iming-iming suara koalisi demi membela uang negara, mengangkat pamor moral Anda di Istana.',
        },
        {
          kode: 'C',
          teks: 'Terima kesepakatan koalisi Senayan (+Rp 8,5 M) demi mengamankan dukungan bulat menuju Bintang Empat.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 9, integritas: -15, loyalitas_pasukan: -6 },
          saldoDelta: 8_500_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          addFlag: 'korupsi_satelit_mabes',
          outcomeText:
            'Dukungan koalisi diraih sesaat, namun jejak transaksi Rp 8,5 miliar menjadi bom waktu penjegalan di tingkat Presiden.',
        },
        {
          kode: 'D',
          teks: 'Potong paket kontrak menjadi tahap kecil yang realistis tanpa satelit mahal demi menghindari perselisihan langsung.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 3, integritas: 3, dukungan_politik: 2, loyalitas_pasukan: -3 },
          outcomeText:
            'Rente makelar menyusut tajam, meski satuan Kostrad harus sabar menunggu kelengkapan sistem satelit.',
        },
      ],
    }),
    4: v({
      track: 4,
      jabatan: () => 'Pangkostrad / Wakasad — Pemeliharaan Kesiapan & Hak Prajurit',
      lokasi_kerja: 'Makostrad & Mabesad, Jakarta Pusat',
      scene: {
        preset: 'ISTANA_PRESIDEN',
        judul: 'Biaya Perawatan Ranpur vs Mark-Up Proyek Mercusuar Satelit',
        lokasi: 'Makostrad & Kemhan, Jakarta',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_draf',
            label: 'Cek Anggaran Perawatan & Pelatihan Batalyon',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'draf_kebijakan',
            efek_teks:
              'Penggelembungan kontrak Rp 2,4 T menggerus biaya pemeliharaan senjata serta tunjangan latihan prajurit Kostrad.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nPara komandan batalyon Kostrad melaporkan bahwa penggelembungan Rp 2,4 triliun pada kontrak tank dan satelit akan menyedot habis anggaran perawatan harian ranpur lama serta latihan tembak prajurit selama lima tahun ke depan.`,
      choices: [
        {
          kode: 'A',
          teks: 'Coret mark-up Rp 2,4 triliun bersama KPK-BPK dan alihkan penghematannya untuk biaya pemeliharaan serta latihan satuan.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 8, loyalitas_pasukan: 6, kemampuan_taktis: 4, dukungan_politik: -6 },
          outcomeText:
            'Anggaran pemeliharaan satuan terselamatkan penuh dan prajurit bersorak melihat komandannya melawan kartel.',
        },
        {
          kode: 'B',
          teks: 'Gunakan skema G-to-G yang mencakup paket pelatihan dan suku cadang pabrikan jangka panjang tanpa biaya makelar.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, integritas: 5, loyalitas_pasukan: 4, dukungan_politik: -2 },
          outcomeText:
            'Keselamatan operasional dan pelatihan prajurit terjamin dengan kontrak pemeliharaan langsung.',
        },
        {
          kode: 'C',
          teks: 'Loloskan mark-up koalisi dan terima Rp 8,5 miliar sembari menjanjikan kompensasi fasilitas batalyon di tahun depan.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 9, integritas: -15, loyalitas_pasukan: -8 },
          saldoDelta: 8_500_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          addFlag: 'korupsi_satelit_mabes',
          outcomeText:
            'Uang Rp 8,5 miliar Anda kantongi, tetapi moral satuan merosot saat mengetahui dana latihan mereka tersedot kontrak kotor.',
        },
        {
          kode: 'D',
          teks: 'Tunda komponen satelit mahal agar anggaran perawatan ranpur lapangan serta tunjangan latihan prajurit tetap aman.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 4, integritas: 4, dukungan_politik: 1, kemampuan_taktis: 1 },
          outcomeText:
            'Satuan tetap siap tempur dengan anggaran perawatan terjaga walau pembaruan satelit tertunda.',
        },
      ],
    }),
  },

  y11_c3_kampanye_hitam: {
    1: v({
      track: 1,
      jabatan: () => 'Wakasad / Pangkostrad — Kandidat Kepala Staf Angkatan Darat',
      lokasi_kerja: 'Mabesad & Pos Komando Wilayah',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Serangan Fitnah Operasi Masa Lalu: Ujian Kepercayaan Para Pangdam',
        lokasi: 'Mabesad, Jakarta Pusat',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_peta',
            label: 'Cek Log Operasi Wilayah yang Dipelintir',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'peta_situasi',
            efek_teks:
              'Rival bintang tiga memotong konteks peta operasi wilayah lama untuk menyudutkan kelayakan KASAD Anda.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenjelang penunjukan **KASAD**, rival terkuat Anda—Letjen Prabowo Nugroho (Kasum TNI)—menyebarkan potongan peta serta laporan operasi wilayah masa lalu yang dipelintir seolah Anda pernah mengorbankan sektor warga sipil.`,
      choices: [
        {
          kode: 'A',
          teks: 'Serahkan log lengkap operasi, kesaksian tokoh daerah, dan peta asli terverifikasi ke Dewan Pertimbangan Tinggi.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 6, kemampuan_taktis: 5, loyalitas_pasukan: 4, dukungan_politik: -2 },
          outcomeText:
            'Rekaman lengkap membuktikan keputusan lapangan Anda menyelamatkan warga, mematahkan fitnah rival di Istana.',
        },
        {
          kode: 'B',
          teks: 'Himpun para Pangdam dan komandan kesatuan menyatakan kesiapan solid menjaga stabilitas tanpa memperpanjang polemik dokumen.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 6, dukungan_politik: 4, integritas: 1, kemampuan_taktis: -1 },
          outcomeText:
            'Barisan komandan wilayah berdiri solid di belakang Anda, meski rumor potongan dokumen masih beredar di luar.',
        },
        {
          kode: 'C',
          teks: 'Balas membocorkan berkas kegagalan operasi dan skandal pribadi Letjen Kasum ke wartawan investigasi.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: -8, loyalitas_pasukan: -5, dukungan_politik: -4 },
          blocksPromotion: true,
          outcomeText:
            'Baku hantam bocoran dokumen di media membuat Presiden murka dan menunda pelantikan KASAD Anda.',
        },
        {
          kode: 'D',
          teks: 'Minta sidang Dewan Kehormatan Perwira memanggil pelaku pemalsuan potongan arsip rahasia negara.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 7, loyalitas_pasukan: 5, kemampuan_taktis: 3, dukungan_politik: -5 },
          outcomeText:
            'Dewan Kehormatan menjatuhkan sanksi kepada pembocor dokumen, walau tensi terbuka sempat membuat Istana berhati-hati.',
        },
      ],
    }),
    2: v({
      track: 2,
      jabatan: () => 'Wakasad / Pangkostrad — Uji Kelayakan Akhir KASAD',
      lokasi_kerja: 'Mabesad & Inspektorat Jenderal TNI',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Dossier Fitnah Keuangan & Dokumen Operasi: Manuver Kubu Letjen Kasum',
        lokasi: 'Mabesad, Jakarta Pusat',
        mood: 'darurat_merah',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Verifikasi Keaslian Lampiran Dokumen & Biaya Operasi',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks:
              'Potongan berkas keuangan operasi lama disebarkan untuk memicu isu penyelewengan dana komando.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nKubu Letjen Kasum mengedarkan salinan lampiran pengeluaran operasi darurat masa lalu tanpa halaman pertanggungjawaban aslinya untuk menuduh Anda menilap anggaran satuan tepat sebelum Presiden memilih KASAD.`,
      choices: [
        {
          kode: 'A',
          teks: 'Serahkan seluruh arsip kuitansi sah, berita acara BPK, dan audit lengkap ke Dewan Pertimbangan Tinggi secara transparan.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, kemampuan_taktis: 5, loyalitas_pasukan: 4, dukungan_politik: -2 },
          outcomeText:
            'Bukti akuntansi utuh mematahkan manipulasi dokumen dan memperkokoh reputasi integritas Anda.',
        },
        {
          kode: 'B',
          teks: 'Tuntut sidang Dewan Kehormatan Perwira serta tim forensik dokumen untuk mengusut penyebaran arsip negara terpotong.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 7, loyalitas_pasukan: 4, kemampuan_taktis: 4, dukungan_politik: -5 },
          outcomeText:
            'Uji forensik membuktikan manipulasi pemotongan arsip, meski elite pendukung Kasum membenci langkah keras Anda.',
        },
        {
          kode: 'C',
          teks: 'Sebarkan balik daftar rekanan bermasalah kubu Letjen Kasum lewat jaringan media agar tekanan publik berbalik.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: -9, loyalitas_pasukan: -5, dukungan_politik: -4 },
          blocksPromotion: true,
          outcomeText:
            'Perang kampanye hitam di media justru menjatuhkan marwah kedua kandidat Bintang Tiga di hadapan Presiden.',
        },
        {
          kode: 'D',
          teks: 'Galang dukungan para Pangdam dan staf keuangan untuk menunjukkan soliditas internal tanpa meladeni perang media.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 5, dukungan_politik: 4, integritas: 1 },
          outcomeText:
            'Stabilitas internal tetap terjaga menghadapi badai gosip menjelang pelantikan.',
        },
      ],
    }),
    3: v({
      track: 3,
      jabatan: () => 'Wakasad / Pangkostrad — Duel Final Bursa KASAD',
      lokasi_kerja: 'Istana Negara & Senayan, Jakarta',
      scene: {
        preset: 'ISTANA_PRESIDEN',
        judul: 'Serangan Terakhir Kubu Kasum di Komisi I DPR Menjelang Keppres KASAD',
        lokasi: 'Senayan & Mabesad, Jakarta',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_meja',
            label: 'Cek Memo Politik Kubu Kasum di Senayan',
            aksi_visual: 'toggle_class',
            target_svg_id: 'meja_kabinet',
            efek_teks:
              'Jaringan politisi pendukung Letjen Kasum membawa dokumen terpotong ke meja dengar pendapat DPR.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nPertarungan memuncak di Senayan dan Istana: pelobi politik penyokong Letjen Kasum mencoba menggagalkan nama Anda sebagai **KASAD** dengan membawa berkas operasi terpotong ke meja pimpinan fraksi serta membocorkannya ke kolumnis politik.`,
      choices: [
        {
          kode: 'A',
          teks: 'Kirimkan berkas asli utuh terverifikasi langsung ke meja Presiden dan Dewan Pertimbangan Tinggi tanpa berbalas fitnah.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 6, kemampuan_taktis: 5, loyalitas_pasukan: 4, dukungan_politik: -2 },
          outcomeText:
            'Dewan Pertimbangan dan Presiden melihat jelas manipulasi lawan serta ketenangan Anda menghadapi provokasi.',
        },
        {
          kode: 'B',
          teks: 'Tunjukkan dukungan solid seluruh Pangdam dan Komandan Korps AD kepada Presiden sebagai jaminan stabilitas komando.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 6, dukungan_politik: 4, integritas: 1 },
          outcomeText:
            'Soliditas komando menjadi pesan kuat bagi Istana untuk segera meresmikan suksesi.',
        },
        {
          kode: 'C',
          teks: 'Lepaskan serangan balasan dengan membocorkan aib pribadi Letjen Kasum dan relasi bisnis keluarganya ke media.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: -8, loyalitas_pasukan: -5, dukungan_politik: -5 },
          blocksPromotion: true,
          outcomeText:
            'Skandal saling bongkar aib antar-Letjen membuat Presiden menahan SK Bintang Empat Anda.',
        },
        {
          kode: 'D',
          teks: 'Ajukan sidang Dewan Kehormatan Perwira atas pembocoran dokumen rahasia untuk tujuan suksesi jabatan.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 7, loyalitas_pasukan: 5, kemampuan_taktis: 3, dukungan_politik: -5 },
          outcomeText:
            'Dewan Kehormatan membersihkan nama Anda, meski faksi pendukung Kasum di Senayan tetap bersikap dingin.',
        },
      ],
    }),
    4: v({
      track: 4,
      jabatan: () => 'Wakasad / Pangkostrad — Penjaga Kehormatan Korps Perwira',
      lokasi_kerja: 'Mabesad, Jakarta Pusat',
      scene: {
        preset: 'UPACARA_ISTANA',
        judul: 'Fitnah Operasi Lama: Membela Nama Baik Prajurit yang Pernah Gugur',
        lokasi: 'Mabesad, Jakarta Pusat',
        mood: 'darurat_merah',
        hotspots: [
          {
            id: 'hs_barisan',
            label: 'Dengar Suara Para Perwira Lapangan Lama',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'barisan_perwira',
            efek_teks:
              'Potongan dokumen yang disebar kubu Kasum turut menodai kehormatan peleton Anda yang pernah bertempur di operasi itu.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nPotongan dokumen yang dibocorkan Letjen Kasum bukan hanya menyerang Anda pribadi, tetapi juga seolah-olah menuduh prajurit batalyon yang pernah berjuang bersama Anda di masa lalu bertindak gegabah di medan tempur.`,
      choices: [
        {
          kode: 'A',
          teks: 'Buka dokumen lengkap asli di Dewan Pertimbangan Tinggi untuk membuktikan kehormatan pengorbanan seluruh prajurit di operasi itu.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 6, loyalitas_pasukan: 6, kemampuan_taktis: 4, dukungan_politik: -2 },
          outcomeText:
            'Kehormatan para prajurit dan nama baik Anda pulih tuntas di hadapan Dewan Pertimbangan Tinggi.',
        },
        {
          kode: 'B',
          teks: 'Tuntut sidang Dewan Kehormatan Perwira terhadap penyebar dokumen terpotong demi menegakkan etika sumpah perwira.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 7, loyalitas_pasukan: 6, kemampuan_taktis: 3, dukungan_politik: -5 },
          outcomeText:
            'Seluruh prajurit melihat komandannya berani membela kehormatan korps hingga sidang kehormatan.',
        },
        {
          kode: 'C',
          teks: 'Satukan barisan Pangdam dan perwira tinggi AD lewat konsolidasi kekeluargaan tanpa membalas bocoran dokumen.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 5, dukungan_politik: 4, integritas: 1 },
          outcomeText:
            'Ketenangan Anda meredam kegaduhan internal, walau beberapa perwira lama tetap berharap klarifikasi resmi.',
        },
        {
          kode: 'D',
          teks: 'Sebarkan dokumen tandingan berisi borok masa lalu Letjen Kasum lewat akun anonim media sosial.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: -9, loyalitas_pasukan: -6, dukungan_politik: -4 },
          blocksPromotion: true,
          outcomeText:
            'Perang opini kotor mencoreng citra korps perwira tinggi di mata Presiden dan rakyat.',
        },
      ],
    }),
  },
};
