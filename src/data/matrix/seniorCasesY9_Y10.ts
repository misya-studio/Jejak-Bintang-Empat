import { formatRupiah } from '../finance';
import type { MatrixVariantSpec, StageExtraVariants } from './types';

function v(spec: MatrixVariantSpec): MatrixVariantSpec {
  return spec;
}

export const SENIOR_Y9_Y10_MATRIX_VARIANTS: Record<string, StageExtraVariants> = {
  // =========================================================================
  // TAHUN 2050 (y9 — USIA 46 — BRIGJEN -> MAYJEN)
  // =========================================================================
  y9_c1_opsgab_siber: {
    1: v({
      track: 1,
      jabatan: () => 'Kasdam I / Wakil Komandan Pengamanan Selat Malaka',
      lokasi_kerja: 'Medan & Kepulauan Riau — Sektor Selat Malaka',
      scene: {
        preset: 'LAPANGAN_HUTAN',
        judul: 'Krisis Selat Malaka: Gangguan Sinyal Radar & Kapal Nelayan Asing',
        lokasi: 'Pos Pantau Pesisir Timur Sumatera',
        mood: 'darurat_merah',
        hotspots: [
          {
            id: 'hs_radar',
            label: 'Periksa Sektor Buta Radar Pantai',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'peta_radar',
            efek_teks:
              'Jamming elektronik membutakan radar pesisir bersamaan dengan masuknya puluhan kapal berbendera gelap.',
          },
        ],
      },
      buildSituation: ({ actualRank, lokasiKerja, flags, lastOutcomeParagraph }) => {
        const note = flags.includes('alutsista_mandiri')
          ? 'Beruntung sistem cadangan otonom yang Anda kawal di Kemhan masih menyala parsial di tengah serangan jamming.'
          : 'Separuh jaringan pemantau elektronik mengalami gangguan sinyal berat.';
        return `${lastOutcomeParagraph}\n\nMutasi menempatkan Anda sebagai ${actualRank} di ${lokasiKerja}. ${note} Di tengah gangguan radar akibat perang elektronik, belasan kapal penyelundup memanfaatkan nelayan lokal sebagai perisai di muara sungai pesisir.`;
      },
      choices: [
        {
          kode: 'A',
          teks: 'Aktifkan jaringan pos pengintai pesisir Babinsa bersama nelayan lokal dan sandi radio manual untuk mengepung penyusup.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 7, loyalitas_pasukan: 6, integritas: 4, dukungan_politik: -1 },
          outcomeText:
            'Jaring pengintai pesisir rakyat-TNI berhasil mengunci lokasi penyelundup tanpa menembak nelayan sipil.',
        },
        {
          kode: 'B',
          teks: 'Perintahkan blokade tembak peringatan keras di perairan gelap meski tanpa identifikasi kapal nelayan.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 3, kemampuan_taktis: -6, loyalitas_pasukan: -5, integritas: -4 },
          blocksPromotion: true,
          outcomeText:
            'Salah satu perahu nelayan lokal nyaris tertembak; protes keras organisasi nelayan memicu teguran dari Mabes TNI.',
        },
        {
          kode: 'C',
          teks: 'Koordinasikan kapal patroli AL serta drone taktis dengan memancarkan frekuensi pengecoh dari dua menara pantai.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 7, dukungan_politik: 4, loyalitas_pasukan: -1 },
          outcomeText:
            'Manuver gabungan mengecoh kapal penyusup, walau prajurit darat mengeluhkan kurangnya perlindungan logistik rawa.',
        },
        {
          kode: 'D',
          teks: 'Tutup laporan kebocoran radar dari pers dan tarik satuan pesisir mundur agar terlihat tidak ada insiden.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 4, integritas: -7, kemampuan_taktis: -5 },
          blocksPromotion: true,
          outcomeText:
            'Penyelundupan lolos leluasa semalaman dan intelijen pusat membongkar pemalsuan laporan sektor.',
        },
      ],
    }),
    2: v({
      track: 2,
      jabatan: () => 'Kasdam / Pengendali Logistik Latihan Operasi Gabungan',
      lokasi_kerja: 'Medan, Sumatera Utara — Makodam I',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Sabotase Latihan: Dugaan Firmware Cacat dari Vendor Terpilih',
        lokasi: 'Pusat Data Logistik Opsgab, Medan',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Periksa Sertifikat Perangkat Komunikasi',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks:
              'Perangkat radio digital latihan tiba-tiba mati serentak akibat backdoor pembaruan perangkat lunak.',
          },
        ],
      },
      buildSituation: ({ actualRank, lokasiKerja, flags, lastOutcomeParagraph }) => {
        const legacy = flags.includes('alutsista_mandiri')
          ? 'Ketelitian Anda dulu menyelamatkan radio lapis kedua, tetapi modul penghubung lintas matra tetap diretas.'
          : 'Perangkat radio pengadaan lama lumpuh total oleh backdoor perangkat lunak.';
        return `${lastOutcomeParagraph}\n\nMenjabat ${actualRank} di ${lokasiKerja}, latihan operasi gabungan terhenti mendadak karena sistem radio digital mengalami kelumpuhan firmware. ${legacy} Rekanan vendor membujuk Anda menandatangani berita acara kerusakan "faktor cuaca" agar mereka bebas dari klaim penalti miliaran.`;
      },
      choices: [
        {
          kode: 'A',
          teks: 'Bekukan berita acara vendor, alihkan latihan ke sandi analog darurat, dan serahkan log perangkat ke tim forensik siber TNI.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, kemampuan_taktis: 7, loyalitas_pasukan: 4, dukungan_politik: -3 },
          outcomeText:
            'Latihan tetap tuntas via sandi manual dan penyelidikan membuktikan cacat disengaja pada perangkat vendor.',
        },
        {
          kode: 'B',
          teks: 'Tandatangani berita acara "faktor cuaca" agar vendor lolos denda dan Anda menerima kompensasi dana staf (+Rp 900 jt).',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 6, integritas: -13, kemampuan_taktis: -5, loyalitas_pasukan: -5 },
          saldoDelta: 900_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText:
            'Uang Rp 900 juta masuk, tetapi radio kembali mati di operasi nyata bulan berikutnya dan Irjen menyita berita acara palsu.',
        },
        {
          kode: 'C',
          teks: 'Paksa vendor mengganti seluruh modul dalam 24 jam secara senyap tanpa membawa masalah ke ranah audit pusat.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 5, dukungan_politik: 3, integritas: -2 },
          outcomeText:
            'Alat pengganti tiba cepat sehingga jadwal latihan selamat, namun akar masalah keamanan rantai pasok tidak pernah diaudit.',
        },
        {
          kode: 'D',
          teks: 'Teruskan latihan sesuai jadwal dengan jaringan terbuka demi menjaga kesan siap tempur di depan tamu negara.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 4, kemampuan_taktis: -6, loyalitas_pasukan: -4 },
          blocksPromotion: true,
          outcomeText:
            'Frekuensi terbuka disadap pihak asing di tengah latihan sehingga Panglima Opsgab menegur keras pimpinan latihan.',
        },
      ],
    }),
    3: v({
      track: 3,
      jabatan: () => 'Kasdam / Wakil Komandan Satgas Gabungan Wilayah Barat',
      lokasi_kerja: 'Medan, Sumatera Utara — Makodam I',
      scene: {
        preset: 'DAERAH_KONFLIK',
        judul: 'Konflik Komando Latihan: Rebutan Kredit antara Tim Siber & Tempur',
        lokasi: 'Markas Komando Gabungan, Medan',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_titik',
            label: 'Sinkronkan Jalur Komando Opsgab',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'titik_taktis',
            efek_teks:
              'Kubu staf siber pusat dan panglima lapangan saling menyalahkan saat jaringan data komando terputus.',
          },
        ],
      },
      buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nSaat menjabat ${actualRank} di Medan, serangan siber mengguncang latihan gabungan. Di ruang komando, jenderal wakil panglima latihan dari faksi berbeda mencoba melempar kesalahan kebocoran data kepada satuan infanteri Anda di depan pejabat Mabes TNI yang hadir memantau.`,
      choices: [
        {
          kode: 'A',
          teks: 'Buktikan ketangguhan lapangan: matikan terminal rentan, alihkan ke sandi taktis manual, dan selesaikan sasaran tepat waktu.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 8, loyalitas_pasukan: 6, integritas: 4, dukungan_politik: -2 },
          outcomeText:
            'Keberhasilan pasukan di medan nyata membungkam manuver kambing hitam di ruang komando.',
        },
        {
          kode: 'B',
          teks: 'Sepakati laporan bersama yang menutup kegagalan siber agar faksi pusat tidak malu di hadapan Presiden.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 5, integritas: -7, kemampuan_taktis: -5 },
          blocksPromotion: true,
          outcomeText:
            'Laporan dipoles mulus sesaat, namun tim evaluator pusat membongkar ketidaksesuaian log operasi.',
        },
        {
          kode: 'C',
          teks: 'Bentuk sel gabungan perwira lapangan dan ahli siber secara setara untuk menambal celah sambil mengunci rekaman bukti objektif.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, dukungan_politik: 4, integritas: 2, loyalitas_pasukan: 1 },
          outcomeText:
            'Kerja sama lintas kubu memulihkan operasi dalam 2 jam dan posisi Anda aman di mata pimpinan pusat.',
        },
        {
          kode: 'D',
          teks: 'Gunakan sandi terbuka sementara demi menuntaskan skenario tepat waktu tanpa memperpanjang debat staf.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 4, kemampuan_taktis: -6, loyalitas_pasukan: -4 },
          blocksPromotion: true,
          outcomeText:
            'Sandi terbuka membuat pergerakan pasukan terbaca jelas oleh pengamat asing dan memicu catatan evaluasi negatif.',
        },
      ],
    }),
    4: v({
      track: 4,
      jabatan: () => 'Kasdam / Pengawas Keselamatan Latihan Operasi Gabungan',
      lokasi_kerja: 'Medan, Sumatera Utara — Daerah Latihan Terpadu',
      scene: {
        preset: 'DAERAH_KONFLIK',
        judul: 'Gangguan Sinyal Latihan: Risiko Salah Koordinat Tembakan Artileri',
        lokasi: 'Sektor Pendaratan Amfibi & Artileri, Sumatera Utara',
        mood: 'darurat_merah',
        hotspots: [
          {
            id: 'hs_suar',
            label: 'Cek Jarak Aman Regu Infanteri',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'suar_siaga',
            efek_teks:
              'Koordinat digital yang terganggu berisiko mengarahkan tembakan artileri mendekati peleton terdepan.',
          },
        ],
      },
      buildSituation: ({ actualRank, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nSebagai ${actualRank}, serangan siber mengacak koordinat digital tepat 10 menit sebelum tembakan artileri bantuan dilepaskan. Data palsu di layar nyaris menuntun peluru ke sektor peleton infanteri Anda sendiri, sementara komandan latihan mendesak jadwal penutupan tepat waktu.`,
      choices: [
        {
          kode: 'A',
          teks: 'Batalkan tembakan digital seketika, verifikasi peta kertas kompas manual, dan pimpin langsung penyesuaian garis depan.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 8, kemampuan_taktis: 7, integritas: 5, dukungan_politik: -2 },
          outcomeText:
            'Keputusan berani Anda menyelamatkan puluhan nyawa prajurit dari salah tembak dan melahirkan doktrin verifikasi ganda.',
        },
        {
          kode: 'B',
          teks: 'Paksa latihan lanjut dengan data cadangan yang belum terverifikasi agar tidak mengecewakan tamu VIP di tribun.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 4, loyalitas_pasukan: -8, kemampuan_taktis: -7, integritas: -4 },
          blocksPromotion: true,
          outcomeText:
            'Jatuhnya proyektil terlalu dekat dengan barisan prajurit memicu kepanikan dan penyelidikan keselamatan Mabes TNI.',
        },
        {
          kode: 'C',
          teks: 'Tunda fase artileri 4 jam sambil menguji ulang koordinat via kurir motor dan radio VHF.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 5, integritas: 4, loyalitas_pasukan: 4, dukungan_politik: 1 },
          outcomeText:
            'Keselamatan pasukan terjamin sepenuhnya walau jadwal acara seremonial sedikit molor.',
        },
        {
          kode: 'D',
          teks: 'Ganti fase tembakan hidup menjadi simulasi asap taktis agar risiko korban nol tanpa menghentikan manuver pasukan.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 4, loyalitas_pasukan: 5, integritas: 2, dukungan_politik: 2 },
          outcomeText:
            'Manuver tetap berjalan mulus dengan nol insiden keselamatan, meski prajurit artileri merasa uji tembaknya berkurang.',
        },
      ],
    }),
  },

  y9_c2_korupsi_konstruksi: {
    1: v({
      track: 1,
      jabatan: () => 'Kepala Staf Kodam (Kasdam) — Sektor Pangkalan Wilayah',
      lokasi_kerja: 'Medan, Sumatera Utara — Makodam I',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Proyek Pangkalan: Desakan Lahan Hutan Adat & Uang Konsesi',
        lokasi: 'Makodam Wilayah Barat, Medan',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_peta',
            label: 'Cek Peta Batas Lahan Pangkalan',
            aksi_visual: 'toggle_class',
            target_svg_id: 'peta_situasi',
            efek_teks:
              'Pengembang menawarkan kompensasi Rp 3,8 miliar bila proyek pangkalan digeser ke zona hutan penyangga yang rawan longsor.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nKonsorsium kontraktor besar bersama pengusaha perkebunan menawarkan "saham senyap" Rp 3,8 miliar jika Anda memindahkan titik pangkalan ke lahan tebing milik kongsi mereka yang rawan longsor, sekaligus menurunkan mutu pondasi beton agar anggaran sisa bisa dibagi.`,
      choices: [
        {
          kode: 'A',
          teks: 'Kunci lokasi pangkalan di tanah negara yang stabil secara taktis dan wajibkan audit konstruksi independen.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, kemampuan_taktis: 6, loyalitas_pasukan: 3, dukungan_politik: -4 },
          outcomeText:
            'Pangkalan berdiri di titik pertahanan ideal tanpa sengketa warga, walau pelobi proyek kehilangan keuntungan.',
        },
        {
          kode: 'B',
          teks: 'Terima saham senyap Rp 3,8 miliar dan geser lokasi serta spesifikasi beton sesuai kemauan konsorsium.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 8, integritas: -14, loyalitas_pasukan: -6 },
          saldoDelta: 3_800_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          addFlag: 'korupsi_pangkalan_medan',
          outcomeText:
            'Saham Rp 3,8 miliar tercatat atas nama kerabat, namun tebing pangkalan retak saat hujan lebat pertama.',
        },
        {
          kode: 'C',
          teks: 'Libatkan Badan Pertanahan dan tokoh adat memetakan ulang lahan bebas sengketa tanpa menyentuh uang pengusaha.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 5, loyalitas_pasukan: 4, dukungan_politik: 2 },
          outcomeText:
            'Sertifikasi lahan negara selesai cepat dengan dukungan tokoh masyarakat sekitar.',
        },
        {
          kode: 'D',
          teks: 'Biarkan konsorsium mengerjakan jalan akses di luar pangkalan sebagai proyek CSR berbatas ketat tanpa menyentuh beton markas.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 4, kemampuan_taktis: 2, integritas: -4 },
          outcomeText:
            'Jalan akses selesai cepat, tetapi publik tetap mempertanyakan kedekatan kontraktor dengan lingkaran Kodam.',
        },
      ],
    }),
    2: v({
      track: 2,
      jabatan: () => 'Kasdam — Ketua Tim Evaluasi Infrastruktur Kodam',
      lokasi_kerja: 'Medan, Sumatera Utara — Zona Proyek Makodam',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Audit RAB Pangkalan: Penggelembungan Harga Kabel Fiber & Baja',
        lokasi: 'Ruang Pengadaan Makodam I',
        mood: 'darurat_merah',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Periksa Daftar Harga Baja & Fiber',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks:
              'Selisih harga baja struktur dan kabel fiber optik mencapai Rp 45 miliar dengan imbalan 10% untuk panitia.',
          },
        ],
      },
      buildSituation: ({ saldoTabungan, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nDengan tabungan tercatat ${formatRupiah(saldoTabungan)}, berkas pembayaran termin proyek fiber optik dan hanggar Kodam masuk meja Anda. Auditor internal membisikkan adanya mark-up Rp 45 miliar, sementara pemilik konsorsium menyodorkan dividen rahasia Rp 4,5 miliar agar Anda langsung membubuhkan tanda tangan pencairan.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tahan pencairan termin, panggil BPKP mengaudit ulang harga satuan, dan masukkan konsorsium penyuap ke daftar hitam.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 8, kemampuan_taktis: 5, dukungan_politik: -5 },
          outcomeText:
            'Anggaran negara puluhan miliar terselamatkan, meski jaringan pelobi konsorsium menyerang nama Anda di Jakarta.',
        },
        {
          kode: 'B',
          teks: 'Cairkan termin penuh dan terima dividen rahasia Rp 4,5 miliar via rekening perusahaan keluarga.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 8, integritas: -14, loyalitas_pasukan: -6 },
          saldoDelta: 4_500_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          addFlag: 'korupsi_pangkalan_medan',
          outcomeText:
            'Dana Rp 4,5 miliar menambah pundi kekayaan Anda drastis, tetapi aliran uangnya langsung terpantau radar PPATK.',
        },
        {
          kode: 'C',
          teks: 'Paksa kontraktor menurunkan tagihan ke harga pasar resmi melalui addendum kontrak tanpa membongkar suap ke luar.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 5, integritas: 4, dukungan_politik: 1 },
          outcomeText:
            'Kelebihan bayar berhasil ditekan tanpa penghentian proyek, meski makelar sempat kecewa berat.',
        },
        {
          kode: 'D',
          teks: 'Setujui pembayaran termin sebagian (60%) demi mengejar operasional markas sambil menunda verifikasi sisa tagihan.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 4, integritas: -4, kemampuan_taktis: 1 },
          outcomeText:
            'Gedung segera dipakai sebelum rapat pimpinan, namun sisa tagihan bermasalah menjadi bom waktu audit tahun depan.',
        },
      ],
    }),
    3: v({
      track: 3,
      jabatan: () => 'Kasdam — Wakil Ketua Dewan Proyek Wilayah',
      lokasi_kerja: 'Medan & Jakarta — Jaringan Elit Proyek Kodam',
      scene: {
        preset: 'ISTANA_PRESIDEN',
        judul: 'Kartel Proyek Pangkalan: Ancaman Penjegalan Bintang Dua',
        lokasi: 'Makodam I & Lobi Elite Pusat',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_meja',
            label: 'Cek Rekomendasi Patron Pusat',
            aksi_visual: 'toggle_class',
            target_svg_id: 'meja_kabinet',
            efek_teks:
              'Sejumlah tokoh parlemen ternyata duduk sebagai komisaris di balik konsorsium konstruksi pangkalan.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nAnda mendapati konsorsium konstruksi pangkalan ternyata dibekingi oleh dua anggota Komisi Pertahanan yang menentukan persetujuan Mayor Jenderal. Utusan mereka menawarkan hibah saham Rp 4,2 miliar sekaligus jaminan mulusnya bintang dua—atau ancaman penjegalan berkas bila Anda menolak.`,
      choices: [
        {
          kode: 'A',
          teks: 'Ajak konsorsium tetap ikut tender terbuka murni bersama BUMN Karya tanpa saham rahasia atau keistimewaan apa pun.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 6, kemampuan_taktis: 5, dukungan_politik: -1 },
          outcomeText:
            'Keterbukaan kompetisi menekan harga secara alami dan BUMN Karya memenangkan proyek dengan standar kuat.',
        },
        {
          kode: 'B',
          teks: 'Ambil hibah saham Rp 4,2 miliar dan kunci kontrak agar dukungan elit menuju Mayor Jenderal tidak goyah.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 9, integritas: -14, loyalitas_pasukan: -6 },
          saldoDelta: 4_200_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          addFlag: 'korupsi_pangkalan_medan',
          outcomeText:
            'Dukungan politisi dan Rp 4,2 miliar Anda kantongi, tetapi kebocoran kualitas bangunan memicu penyelidikan Irjen.',
        },
        {
          kode: 'C',
          teks: 'Tolak tegas hibah saham, dokumentasikan ancaman penjegalan pangkat, dan serahkan pengelolaan lelang ke Mabes TNI.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 8, loyalitas_pasukan: 4, kemampuan_taktis: 3, dukungan_politik: -5 },
          outcomeText:
            'Catatan ancaman yang Anda dokumentasikan membuat para beking politik menahan diri agar tidak terbongkar.',
        },
        {
          kode: 'D',
          teks: 'Serahkan porsi pekerjaan berat ke satuan Zeni Tempur (Zipur) TNI AD untuk menutup ruang permainan konsorsium swasta.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 6, integritas: 5, kemampuan_taktis: 4, dukungan_politik: -3 },
          outcomeText:
            'Prajurit Zeni membangun pangkalan lebih hemat dan kokoh, walau kartel kontraktor murka.',
        },
      ],
    }),
    4: v({
      track: 4,
      jabatan: () => 'Kasdam — Pengawas Fasilitas Kesejahteraan Pangkalan',
      lokasi_kerja: 'Medan, Sumatera Utara — Kompleks Barak Baru',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Kualitas Barak Prajurit vs Komisi Saham Beton Kelas Dua',
        lokasi: 'Proyek Barak & Pangkalan Kodam I',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_lampu',
            label: 'Cek Sampel Beton Barak & Gudang Senjata',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'lampu_komando',
            efek_teks:
              'Menurunkan mutu beton berarti membahayakan keselamatan ratusan keluarga prajurit di zona rawan gempa.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nProyek tidak hanya mencakup kantor markas, tetapi juga rumah susun prajurit dan gudang munisi di zona rawan gempa Sumatera. Kontraktor menyodorkan "kompensasi kemitraan" Rp 4 miliar agar Anda membiarkan pengurangan besi tulangan bangunan.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tolak pengurangan besi segram pun; perintahkan uji kuat tekan laboratorium independen bersama prajurit Zeni.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, loyalitas_pasukan: 7, kemampuan_taktis: 4, dukungan_politik: -4 },
          outcomeText:
            'Barak dan gudang munisi dibangun tahan gempa, membuat keluarga prajurit merasa dilindungi komandannya.',
        },
        {
          kode: 'B',
          teks: 'Terima kompensasi Rp 4 miliar dan izinkan pemangkasan besi di bangunan barak asalkan kantor markas utama tetap kokoh.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 7, integritas: -14, loyalitas_pasukan: -9 },
          saldoDelta: 4_000_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          addFlag: 'korupsi_pangkalan_medan',
          outcomeText:
            'Uang Rp 4 miliar masuk, tetapi atap satu blok barak roboh saat badai hingga melukai prajurit dan memicu kemarahan satuan.',
        },
        {
          kode: 'C',
          teks: 'Prioritaskan besi standar penuh untuk gudang munisi dan barak prajurit, lalu pangkas ornamen mewah gedung seremonial.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 5, integritas: 6, kemampuan_taktis: 4, dukungan_politik: -1 },
          outcomeText:
            'Keselamatan prajurit dan munisi terlindungi penuh sementara biaya gedung seremonial ditekan efisien.',
        },
        {
          kode: 'D',
          teks: 'Ajak istri-istri prajurit (Persit) serta inspektorat bersama-sama meninjau serah terima bangunan agar kontraktor tak berani curang.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 6, integritas: 5, dukungan_politik: -2 },
          outcomeText:
            'Pengawasan sosial-internal memaksa kontraktor menuntaskan spesifikasi tanpa berani bermain mutu.',
        },
      ],
    }),
  },

  y9_c3_nepotisme_kolonel: {
    1: v({
      track: 1,
      jabatan: () => 'Ketua Dewan Mutasi Wilayah / Calon Pangdam',
      lokasi_kerja: 'Medan & Wilayah Korem Perbatasan',
      scene: {
        preset: 'LAPANGAN_HUTAN',
        judul: 'Kursi Danrem Perbatasan: Kolonel Tempur vs Keponakan Elite',
        lokasi: 'Makodam Wilayah Barat, Medan',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_peta',
            label: 'Tinjau Peta Kerawanan Korem Tipe A',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'patroli_lapangan',
            efek_teks:
              'Korem ini berbatasan langsung dengan jalur penyelundupan dan menuntut komandan berpengalaman tempur.',
          },
        ],
      },
      buildSituation: ({ flags, lastOutcomeParagraph }) => {
        const debtNote = flags.includes('nepotisme_brigjen')
          ? 'Patron lama Anda menagih janji agar keponakannya diangkat menjadi Danrem perbatasan tipe A!'
          : 'Kelompok elite pusat meminta keponakan jenderal senior ditempatkan menjadi Danrem perbatasan tipe A.';
        return `${lastOutcomeParagraph}\n\nMenutup tahun menuju pengusulan **Mayor Jenderal**, Anda mengetuai rapat mutasi Danrem sektor perbatasan yang rawan penyelundupan lintas negara. ${debtNote} Padahal di daftar kandidat terdapat Kolonel infanteri berpengalaman tempur yang paling menguasai medan.`;
      },
      choices: [
        {
          kode: 'A',
          teks: 'Tetapkan Kolonel tempur berpengalaman sebagai Danrem perbatasan dan tolak tekanan titipan faksi.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 7, kemampuan_taktis: 5, loyalitas_pasukan: 6, dukungan_politik: -6 },
          outcomeText:
            'Keamanan perbatasan berada di tangan komandan tangguh, walau patron murka dan menjegal sementara rekomendasi Mayjen Anda.',
        },
        {
          kode: 'B',
          teks: 'Tempatkan kandidat titipan sebagai Danrem agar dukungan Bintang Dua Anda diamankan faksi.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 8, integritas: -9, loyalitas_pasukan: -7, kemampuan_taktis: -2 },
          isNepotisme: true,
          addFlag: 'nepotisme_danrem',
          outcomeText:
            'Faksi elite puas, namun penyelundupan di Korem melonjak akibat kurangnya pengalaman komandan baru.',
        },
        {
          kode: 'C',
          teks: 'Pilih Kolonel tempur sebagai Danrem, sementara kandidat titipan ditempatkan sebagai Perwira Staf teritorial di Makodam.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 5, dukungan_politik: 4, integritas: 1, loyalitas_pasukan: -1 },
          outcomeText:
            'Wilayah rawan aman di tangan ahli dan faksi pusat tidak sepenuhnya kehilangan muka.',
        },
        {
          kode: 'D',
          teks: 'Tarik keputusan mutasi Korem tipe A ke sidang panel Mabesad agar penilaian dilakukan terbuka lintas Kodam.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 4, kemampuan_taktis: 3, dukungan_politik: -2 },
          outcomeText:
            'Anda terhindar dari konflik pribadi dengan patron, walau sebagian atasan menganggap Anda kurang tegas mengambil keputusan wilayah.',
        },
      ],
    }),
    2: v({
      track: 2,
      jabatan: () => 'Ketua Dewan Mutasi & Pengawas Tata Kelola Korem',
      lokasi_kerja: 'Medan, Sumatera Utara — Makodam I',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Dugaan Suap Promosi Jabatan Danrem & Titipan Elite',
        lokasi: 'Ruang Rapat Mutasi Makodam, Medan',
        mood: 'darurat_merah',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Audit Rekam Jejak & Aset Kandidat',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks:
              'Perantara kandidat titipan menyodorkan bingkisan uang Rp 750 juta agar penilaian rapor kepemimpinan dipoles.',
          },
        ],
      },
      buildSituation: ({ flags, lastOutcomeParagraph }) => {
        const extra = flags.includes('nepotisme_brigjen')
          ? 'Ditambah lagi, patron politik lama menekan Anda agar meloloskan kerabatnya tanpa seleksi.'
          : '';
        return `${lastOutcomeParagraph}\n\nDalam seleksi Danrem strategis menuju tahun promosi Mayor Jenderal, Anda tidak hanya menerima titipan nama dari elite, tetapi seorang perantara kandidat juga diam-diam mengirim bingkisan Rp 750 juta untuk "memperindah skor evaluasi". ${extra}`;
      },
      choices: [
        {
          kode: 'A',
          teks: 'Tolak uang, laporkan upaya penyuapan jabatan, dan lantik Kolonel berprestasi murni sesuai ranking.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 8, loyalitas_pasukan: 6, kemampuan_taktis: 4, dukungan_politik: -6 },
          outcomeText:
            'Pasukan memuji ketegasan Anda membersihkan jual-beli jabatan, meski jaringan elit memblokade sementara di Jakarta.',
        },
        {
          kode: 'B',
          teks: 'Terima bingkisan Rp 750 juta dan loloskan kandidat titipan untuk mengamankan jaringan menuju Mayjen.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 8, integritas: -13, loyalitas_pasukan: -7 },
          saldoDelta: 750_000_000,
          isKorupsi: true,
          isNepotisme: true,
          blocksPromotion: true,
          addFlag: 'nepotisme_danrem',
          outcomeText:
            'Uang Rp 750 juta dan jabatan titipan berjalan sejenak sebelum penyidik Irjen mencium transaksi mutasi jabatan.',
        },
        {
          kode: 'C',
          teks: 'Kembalikan uang tanpa geger dan gelar uji kelayakan kasus tertulis yang diawasi staf personel guna menyingkirkan kandidat lemah.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 5, kemampuan_taktis: 5, dukungan_politik: 1 },
          outcomeText:
            'Ujian tertulis secara elegan menggugurkan kandidat titipan tanpa menciptakan skandal terbuka.',
        },
        {
          kode: 'D',
          teks: 'Tolak uangnya mentah-mentah, namun tetap geser kandidat titipan ke Korem tipe B yang risikonya lebih kecil.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 5, integritas: -3, loyalitas_pasukan: -2 },
          isNepotisme: true,
          outcomeText:
            'Anda tidak menerima suap uang, tetapi kompromi penempatan di Korem B tetap tercatat sebagai jejak nepotisme.',
        },
      ],
    }),
    3: v({
      track: 3,
      jabatan: () => 'Ketua Dewan Mutasi / Wakil Pangdam',
      lokasi_kerja: 'Medan & Jakarta — Dewan Mutasi Pusat-Daerah',
      scene: {
        preset: 'ISTANA_PRESIDEN',
        judul: 'Tukar Tambah Jabatan: Kursi Danrem vs SK Mayor Jenderal Anda',
        lokasi: 'Makodam & Jalur Komunikasi Jakarta',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_meja',
            label: 'Cek Daftar Promosi Mayjen',
            aksi_visual: 'toggle_class',
            target_svg_id: 'meja_kabinet',
            efek_teks:
              'Pimpinan faksi di Jakarta menautkan persetujuan SK Pangdam Anda dengan pengangkatan keponakannya.',
          },
        ],
      },
      buildSituation: ({ flags, lastOutcomeParagraph }) => {
        const prefix = flags.includes('nepotisme_brigjen')
          ? 'Patron politik yang dulu mengangkat Anda ke Brigjen kini menagih utang budi dengan ancaman membatalkan bintang dua Anda.'
          : 'Dua faksi jenderal senior di Jakarta menekan keputusan Dewan Mutasi Kodam untuk menempatkan kerabat mereka di Korem tipe A.';
        return `${lastOutcomeParagraph}\n\nMenutup penugasan di Medan menjelang promosi Bintang Dua, ${prefix} Anda berada di posisi terhimpit antara tuntutan faksi elite dan integritas kaderisasi perwira.`;
      },
      choices: [
        {
          kode: 'A',
          teks: 'Berikan Korem tipe A kepada Kolonel unggulan dan tawarkan jabatan Asisten Perencanaan kepada kandidat titipan.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 4, kemampuan_taktis: 4, integritas: 1, loyalitas_pasukan: -1 },
          outcomeText:
            'Kompromi staf menjaga jalur bintang dua tetap terbuka sambil menyelamatkan kendali operasi Korem.',
        },
        {
          kode: 'B',
          teks: 'Tanda tangani pengangkatan kandidat titipan menjadi Danrem demi memastikan kursi Mayor Jenderal aman di tangan Anda.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 8, integritas: -9, loyalitas_pasukan: -7 },
          isNepotisme: true,
          addFlag: 'nepotisme_danrem',
          outcomeText:
            'SK Bintang Dua Anda meluncur cepat, tetapi tiga Kolonel berprestasi mengajukan mutasi keluar karena kecewa.',
        },
        {
          kode: 'C',
          teks: 'Tetapkan Kolonel berprestasi dan kirim laporan tertulis tentang intervensi faksi kepada Panglima TNI.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 7, loyalitas_pasukan: 6, dukungan_politik: -6 },
          outcomeText:
            'Ketegasan Anda membuat faksi senior geram, namun Panglima TNI memuji keberanian Anda menjaga kaderisasi.',
        },
        {
          kode: 'D',
          teks: 'Bentuk tim asesmen 7 jenderal senior di Kodam dan putuskan lewat pemungutan suara tertutup agar tanggung jawab kolektif.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 3, integritas: 3, dukungan_politik: 1 },
          outcomeText:
            'Voting kolektif memenangkan kandidat meritokrasi dengan selisih tipis dan meredam amarah pribadi terhadap Anda.',
        },
      ],
    }),
    4: v({
      track: 4,
      jabatan: () => 'Ketua Dewan Mutasi / Pembina Korps Perwira Wilayah',
      lokasi_kerja: 'Medan, Sumatera Utara — Aula Perwira Makodam',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Krisis Moral Korps Perwira: Kolonel Berprestasi Diancam Tersingkir',
        lokasi: 'Aula Pertemuan Perwira Makodam I',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_peta',
            label: 'Cek Daftar Jasa Para Kolonel',
            aksi_visual: 'toggle_class',
            target_svg_id: 'peta_situasi',
            efek_teks:
              'Para Kolonel lapangan mengancam mengajukan pensiun dini bila kursi Danrem kembali jatuh ke jalur titipan.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenjelang promosi ke **Mayor Jenderal**, puluhan komandan batalyon dan perwira menengah di Kodam menyuarakan kegelisahan: Kolonel senior yang pernah terluka dalam tugas terancam disalip keponakan pejabat pusat pada penempatan Danrem tipe A.`,
      choices: [
        {
          kode: 'A',
          teks: 'Berdiri membela Kolonel senior berprestasi dan anugerahkan kursi Danrem berdasar rekam pengabdian tempur murni.',
          risiko_perkiraan: 'Tinggi',
          deltas: { loyalitas_pasukan: 8, integritas: 7, dukungan_politik: -6 },
          outcomeText:
            'Moral seluruh jajaran perwira menengah dan bintara melonjak tinggi meski patron pusat mengecam keras keputusan Anda.',
        },
        {
          kode: 'B',
          teks: 'Tetap angkat kandidat titipan untuk mengamankan jalan Bintang Dua lalu bujuk Kolonel senior dengan penghargaan kehormatan.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 8, integritas: -9, loyalitas_pasukan: -8 },
          isNepotisme: true,
          addFlag: 'nepotisme_danrem',
          outcomeText:
            'Penghargaan seremonial gagal menutupi kekecewaan mendalam di korps perwira menengah.',
        },
        {
          kode: 'C',
          teks: 'Rotasi seluruh komando Korem berdasar sistem uji kompetensi bersama yang disaksikan langsung wakil komandan batalyon.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 5, loyalitas_pasukan: 5, kemampuan_taktis: 4, dukungan_politik: -1 },
          outcomeText:
            'Uji kompetensi terbuka memenangkan Kolonel tempur secara tak terbantahkan.',
        },
        {
          kode: 'D',
          teks: 'Lantik Kolonel senior di Korem tipe A dan rekomendasikan kandidat titipan mengikuti kursus penyegaran staf terlebih dahulu.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 4, integritas: 3, dukungan_politik: 2, loyalitas_pasukan: 2 },
          outcomeText:
            'Solusi pembinaan bertahap menjaga wibawa organisasi tanpa memutus hubungan dengan elite pusat.',
        },
      ],
    }),
  },

  // =========================================================================
  // TAHUN 2053 (y10 — USIA 49 — MAYJEN -> LETJEN)
  // =========================================================================
  y10_c1_megathrust: {
    1: v({
      track: 1,
      jabatan: () => 'Panglima Komando Daerah Militer (Pangdam) XIV',
      lokasi_kerja: 'Makassar & Pesisir Selatan — Sektor Bencana Wilayah',
      scene: {
        preset: 'BENCANA_ALAM',
        judul: 'Siaga Megathrust: Rebutan Jalur Logistik Pelabuhan & Desa Terisolir',
        lokasi: 'Pesisir Selatan & Kepulauan Terdampak',
        mood: 'darurat_merah',
        hotspots: [
          {
            id: 'hs_posko',
            label: 'Petakan Sektor Desa Terisolir',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'posko_evakuasi',
            efek_teks:
              'Empat pulau terpencil kehabisan bahan bakar genset rumah sakit sementara pelabuhan dikuasai spekulan.',
          },
        ],
      },
      buildSituation: ({ actualRank, lokasiKerja, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nSebagai Pangdam berpangkat ${actualRank} di ${lokasiKerja}, gelombang gempa megathrust dan tsunami memutus jalan pesisir. Pengusaha lokal menimbun BBM di gudang swasta, sementara desa-desa pulau terpencil berteriak meminta bantuan obat dan pangan segera.`,
      choices: [
        {
          kode: 'A',
          teks: 'Sita stok BBM timbunan lewat surat darurat militer daerah dan bagikan gratis ke RS serta desa terisolir.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, loyalitas_pasukan: 7, kemampuan_taktis: 6, dukungan_politik: -4 },
          outcomeText:
            'Nyawa ratusan pasien terselamatkan dan warga mengelu-elukan prajurit, walau kartel logistik melancarkan tekanan politik.',
        },
        {
          kode: 'B',
          teks: 'Kerahkan batalyon Zeni membangun pelabuhan ponton darurat untuk menurunkan pasokan bantuan pusat langsung ke pesisir.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 7, loyalitas_pasukan: 5, dukungan_politik: 2, integritas: -1 },
          outcomeText:
            'Pelabuhan darurat melancarkan distribusi cepat, walau penimbun BBM sempat luput dari penindakan hukum.',
        },
        {
          kode: 'C',
          teks: 'Prioritaskan pengamanan kawasan pelabuhan komersial dan gudang konglomerat mitra agar arus ekspor cepat pulih.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 7, loyalitas_pasukan: -7, integritas: -7, kemampuan_taktis: -2 },
          blocksPromotion: true,
          outcomeText:
            'Desa terisolir terlambat ditolong dan gelombang kritik nasional memicu teguran keras dari Presiden.',
        },
        {
          kode: 'D',
          teks: 'Gunakan dana pribadi Rp 140 juta menyewa kapal cepat nelayan guna mengantar obat serta genset ke empat pulau terluar.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 6, integritas: 4, dukungan_politik: 3, kemampuan_taktis: 2 },
          saldoDelta: -140_000_000,
          outcomeText:
            'Pengorbanan pribadi Rp 140 juta membawa tim medis tiba sebelum malam pertama berakhir.',
        },
      ],
    }),
    2: v({
      track: 2,
      jabatan: () => 'Pangdam / Komandan Tanggap Darurat Bencana Wilayah',
      lokasi_kerja: 'Makassar — Gudang Logistik Nasional Darurat',
      scene: {
        preset: 'BENCANA_ALAM',
        judul: 'Dana Tanggap Darurat: Dugaan Penggelembungan Sewa Kapal & Tenda',
        lokasi: 'Posko Logistik Pelabuhan Utama',
        mood: 'darurat_merah',
        hotspots: [
          {
            id: 'hs_gelombang',
            label: 'Audit Manifes Kapal Bantuan',
            aksi_visual: 'toggle_class',
            target_svg_id: 'gelombang_air',
            efek_teks:
              'Rekanan logistik meminta penunjukan langsung kapal kargo bernilai puluhan miliar tanpa pemeriksaan manifest.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenjabat Pangdam saat tanggap darurat megathrust, seorang distributor logistik besar menawarkan kontrak penunjukan langsung kapal dan pangan senilai Rp 80 miliar dengan janji "dana komando" Rp 2,8 miliar bagi Anda—asal rincian muatan tidak diaudit ketat.`,
      choices: [
        {
          kode: 'A',
          teks: 'Gunakan sistem pengadaan darurat transparan berbasis harga acuan BPKP dan periksa fisik tiap tonase beras di dermaga.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 8, kemampuan_taktis: 6, loyalitas_pasukan: 5, dukungan_politik: -3 },
          outcomeText:
            'Tidak satu pun jatah pengungsi bocor dan tim BPKP mencatat tata kelola darurat Kodam Anda sebagai yang terbersih.',
        },
        {
          kode: 'B',
          teks: 'Setujui kontrak tanpa audit rinci dan ambil dana komando Rp 2,8 miliar di tengah kekacauan bencana.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 6, integritas: -15, loyalitas_pasukan: -8 },
          saldoDelta: 2_800_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText:
            'Korupsi dana bencana terbongkar oleh relawan dan PPATK—noda moral berat menjelang seleksi Bintang Tiga.',
        },
        {
          kode: 'C',
          teks: 'Kerahkan kapal angkut militer KRI bantuan Koarmada bersama truk Batalyon Bekang untuk memutus ketergantungan distributor swasta.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 7, loyalitas_pasukan: 6, integritas: 4, dukungan_politik: -2 },
          outcomeText:
            'Sinergi angkut darat-laut militer menekan biaya pengadaan lebih dari separuh pagu darurat.',
        },
        {
          kode: 'D',
          teks: 'Izinkan distributor swasta mengirim bantuan mendesak di hari pertama dengan syarat audit penuh pasca-darurat.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 4, kemampuan_taktis: 3, integritas: -2 },
          outcomeText:
            'Pengiriman cepat tiba di posko, walau pemeriksaan pasca-darurat masih menyisakan selisih tagihan yang harus dikejar.',
        },
      ],
    }),
    3: v({
      track: 3,
      jabatan: () => 'Pangdam XIV / Panglima Satgas Terpadu Bencana',
      lokasi_kerja: 'Makassar — Posko Gabungan BNPB & Pemda',
      scene: {
        preset: 'BENCANA_ALAM',
        judul: 'Konflik Kewenangan Posko Bencana: Pangdam vs Gubernur & Menteri',
        lokasi: 'Posko Utama Tanggap Darurat',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_tim',
            label: 'Cek Jalur Koordinasi Posko Terpadu',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'tim_evakuasi',
            efek_teks:
              'Gubernur dan utusan kementerian memperebutkan panggung pencitraan di posko kota sementara pedalaman terbengkalai.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nPenanganan gempa megathrust terhambat ego sektoral: Gubernur menahan distribusi gudang pemda demi seremoni pembagian bersama tokoh partainya, sementara menteri teknis meminta Anda mengawal kunjungan pejabat di kota alih-alih fokus ke wilayah hancur.`,
      choices: [
        {
          kode: 'A',
          teks: 'Ambil alih kendali distribusi logistik lewat posko terpadu darurat dan kirim bantuan ke pedalaman tanpa menunggu seremoni.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, loyalitas_pasukan: 7, kemampuan_taktis: 6, dukungan_politik: -4 },
          outcomeText:
            'Pedalaman terselamatkan tepat waktu; warga memuji TNI meski politisi lokal berang kehilangan panggung.',
        },
        {
          kode: 'B',
          teks: 'Susun pembagian rute: prajurit menembus daerah terisolir, sedangkan seremoni simbolis di kota tetap diberi pengawalan.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, dukungan_politik: 4, loyalitas_pasukan: 2, integritas: -1 },
          outcomeText:
            'Logistik tetap mengalir deras ke pedalaman sambil meredam ketegangan politik dengan kepala daerah.',
        },
        {
          kode: 'C',
          teks: 'Ikuti kemauan Gubernur dan menteri mengawal penuh posko kota serta acara media di sekitar pelabuhan utama.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 7, loyalitas_pasukan: -7, integritas: -7, kemampuan_taktis: -3 },
          blocksPromotion: true,
          outcomeText:
            'Liputan media di kota tampak megah, tetapi kabar kelaparan di dua kecamatan terisolir meledak menjadi skandal.',
        },
        {
          kode: 'D',
          teks: 'Alokasikan dana taktis pribadi Rp 110 juta untuk jembatan udara helikopter sipil guna membuka akses dua kecamatan kritis.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 6, kemampuan_taktis: 4, integritas: 4, dukungan_politik: 1 },
          saldoDelta: -110_000_000,
          outcomeText:
            'Dua kecamatan kritis tertolong lebih cepat tanpa menunggu birokrasi posko kota cair.',
        },
      ],
    }),
    4: v({
      track: 4,
      jabatan: () => 'Pangdam XIV — Pelindung Korban & Keluarga Prajurit',
      lokasi_kerja: 'Makassar & Pesisir Selatan — Sektor Asrama & Pengungsian',
      scene: {
        preset: 'BENCANA_ALAM',
        judul: 'Dilema Evakuasi: Asrama Prajurit Terendam vs Pengungsian Umum',
        lokasi: 'Pesisir Selatan — Kompleks Yonif & Kamp Warga',
        mood: 'darurat_merah',
        hotspots: [
          {
            id: 'hs_posko',
            label: 'Cek Kapasitas Helikopter & Perahu Karet',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'posko_evakuasi',
            efek_teks:
              'Banjir susulan pasca-gempa mengepung kompleks asrama batalyon sekaligus tiga desa nelayan di muara.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nAir pasang susulan akibat retakan tanggul mengepung asrama batalyon sekaligus tiga kampung nelayan. Kapasitas perahu karet serta helikopter terbatas: para prajurit cemas memikirkan keluarga mereka di asrama, sementara ribuan warga sipil terjebak di atap rumah.`,
      choices: [
        {
          kode: 'A',
          teks: 'Terapkan triase darurat murni berbasis kerentanan (bayi, lansia, pasien kritis sipil & militer) dipimpin langsung dari perahu terdepan.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, loyalitas_pasukan: 7, kemampuan_taktis: 6, dukungan_politik: -1 },
          outcomeText:
            'Keadilan di medan krisis menyatukan hati prajurit dan rakyat sehingga seluruh pengungsi selamat.',
        },
        {
          kode: 'B',
          teks: 'Utamakan evakuasi kompleks asrama terlebih dahulu sebelum bergerak menuju kampung nelayan di luar tembok.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: -4, integritas: -6, loyalitas_pasukan: -5, kemampuan_taktis: -2 },
          blocksPromotion: true,
          outcomeText:
            'Video keterlambatan evakuasi kampung nelayan viral dan memicu kecaman luas terhadap kepemimpinan Anda.',
        },
        {
          kode: 'C',
          teks: 'Bagi dua regu: Zeni menyelamatkan kampung nelayan, sedangkan kompi markas membantu asrama beserta warga sekitar secara paralel.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, loyalitas_pasukan: 5, dukungan_politik: 3 },
          outcomeText:
            'Pembagian sektor paralel menjaga ketenangan batin prajurit di lapangan dan menuntaskan evakuasi serentak.',
        },
        {
          kode: 'D',
          teks: 'Gelontorkan Rp 120 juta dana darurat pribadi untuk menyewa perahu fiber nelayan tetangga dan dapur umum bersama.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 6, integritas: 4, dukungan_politik: 4 },
          saldoDelta: -120_000_000,
          outcomeText:
            'Tambahan belasan perahu fiber menutup kekurangan armada dalam sekejap.',
        },
      ],
    }),
  },

  y10_c2_psn_politis: {
    1: v({
      track: 1,
      jabatan: () => 'Pangdam XIV — Pengamanan Proyek Strategis Nasional',
      lokasi_kerja: 'Zona Proyek Strategis Nasional, Wilayah Kodam',
      scene: {
        preset: 'DAERAH_KONFLIK',
        judul: 'Konflik Lahan PSN: Ancaman Blokade Jalan & Tekanan Menteri',
        lokasi: 'Lokasi Proyek Strategis Wilayah',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_barikade',
            label: 'Pantau Ketegangan Pos Penyekatan',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'barikade_tempur',
            efek_teks:
              'Ratusan warga adat menduduki akses masuk proyek sambil membawa sertifikat sejarah tanah leluhur.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nSeorang menteri koordinator mendesak Anda sebagai Pangdam menurunkan pasukan tempur untuk membuka paksa blokade akses proyek strategis nasional dalam 48 jam, padahal sengketa pembebasan lahan adat masih diproses di pengadilan.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tolak pengerahan pasukan tempur untuk menggusur warga dan wajibkan pengembang menuntaskan musyawarah ganti rugi.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 7, loyalitas_pasukan: 6, kemampuan_taktis: 2, dukungan_politik: -6 },
          outcomeText:
            'Kedamaian wilayah terpelihara tanpa bentrokan, meski menteri tersebut melancarkan protes keras ke Istana.',
        },
        {
          kode: 'B',
          teks: 'Buka forum mediasi netral di Makodam antara tetua adat, BPN, dan investor tanpa membawa senjata ke titik blokade.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 5, dukungan_politik: 4, integritas: 2, loyalitas_pasukan: -1 },
          outcomeText:
            'Kesepakatan kompensasi adil tercapai dalam sepuluh hari tanpa satu pun letusan senjata.',
        },
        {
          kode: 'C',
          teks: 'Turunkan pasukan menekan warga menyingkir dari lokasi agar target peresmian pemerintah pusat tercapai tepat waktu.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 8, loyalitas_pasukan: -8, integritas: -9, kemampuan_taktis: -2 },
          blocksPromotion: true,
          outcomeText:
            'Bentrokan terbuka melukai puluhan warga dan rekaman video kekerasan menyeret karier Anda ke sorotan Komnas HAM.',
        },
        {
          kode: 'D',
          teks: 'Tempatkan prajurit Zeni tanpa senjata membangun jalan alternatif dan air bersih bagi desa terdampak sembari menunda ekskavasi.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 5, integritas: 5, kemampuan_taktis: 3, dukungan_politik: -3 },
          outcomeText:
            'Pendekatan kemanusiaan meruntuhkan kecurigaan warga, walau investor mengeluhkan keterlambatan jadwal konstruksi.',
        },
      ],
    }),
    2: v({
      track: 2,
      jabatan: () => 'Pangdam XIV — Pengawas Keamanan Wilayah & Aset',
      lokasi_kerja: 'Zona Proyek Strategis & Makodam XIV',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Dana Pengamanan Proyek PSN: Fee Konsultan Rp 3 Miliar dari Investor',
        lokasi: 'Makodam XIV, Makassar',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Periksa Draf Nota Kesepahaman Pengamanan',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks:
              'Investor menyisipkan dana "konsultasi pengamanan lahan" Rp 3 miliar bagi komando wilayah.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nKonsorsium investor proyek strategis mendatangi Makodam membawa draf kerja sama pengamanan bernilai Rp 3 miliar di luar kas negara, sambil meminta pasukan Kodam mengawal langsung pematokan sepihak lahan warga yang belum dibayar.`,
      choices: [
        {
          kode: 'A',
          teks: 'Kembalikan draf dana ilegal dan nyatakan TNI hanya mengawal bila seluruh ganti rugi lahan warga sudah disahkan pengadilan.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 8, loyalitas_pasukan: 6, dukungan_politik: -5, kemampuan_taktis: 2 },
          outcomeText:
            'Integritas Kodam tegak lurus di atas aturan, walau investor dan beking menterinya kecewa berat.',
        },
        {
          kode: 'B',
          teks: 'Terima dana konsultasi pengamanan Rp 3 miliar lewat yayasan mitra dan kerahkan satuan mengawal pematokan.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 8, integritas: -14, loyalitas_pasukan: -8 },
          saldoDelta: 3_000_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText:
            'Dana Rp 3 miliar mengalir masuk, namun bentrokan pematokan lahan dan bukti kuitansi suap segera mengancam posisi Anda.',
        },
        {
          kode: 'C',
          teks: 'Tolak uangnya dan alihkan seluruh pengamanan proyek menjadi operasi terpadu resmi dengan Polri di bawah pengawasan Ombudsman.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 5, kemampuan_taktis: 5, dukungan_politik: 1 },
          outcomeText:
            'Prosedur pengamanan terpadu Polri-TNI mencegah konflik kepentingan sekaligus menjaga ketertiban umum.',
        },
        {
          kode: 'D',
          teks: 'Izinkan tim pengawas proyek memakai pos jaga terluar tanpa menerima uang pribadi serta minta investor berdialog langsung.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 4, kemampuan_taktis: 3, integritas: -2 },
          outcomeText:
            'Posisi Anda aman secara finansial, tetapi warga tetap mengkritik kedekatan pos proyek dengan markas militer.',
        },
      ],
    }),
    3: v({
      track: 3,
      jabatan: () => 'Pangdam XIV — Poros Tarik-Menarik Pusat & Daerah',
      lokasi_kerja: 'Makassar & Jakarta — Poros Proyek Strategis',
      scene: {
        preset: 'ISTANA_PRESIDEN',
        judul: 'Ultimatum Menteri Koordinator: Bintang Tiga atau Kepentingan Warga',
        lokasi: 'Makodam XIV & Jalur Telekonferensi Istana',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_draf',
            label: 'Tinjau Memo Evaluasi Menuju Bintang Tiga',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'draf_kebijakan',
            efek_teks:
              'Kubu menteri mengisyaratkan rekomendasi Wakasad/Pangkostrad sangat tergantung pada kelancaran PSN pekan ini.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nDalam telekonferensi tajam bersama Jakarta, dua kubu elite saling berhadapan: Menteri Koordinator mengancam tidak akan merekomendasikan nama Anda menuju Bintang Tiga jika alat berat tidak masuk lokasi sengketa pekan ini, sementara fraksi DPR daerah justru menuntut proyek dibatalkan total.`,
      choices: [
        {
          kode: 'A',
          teks: 'Sampaikan laporan intelijen objektif ke Presiden langsung: pemaksaan tanpa ganti rugi memicu gejolak sosial berisiko tinggi.',
          risiko_perkiraan: 'Tinggi',
          deltas: { integritas: 7, kemampuan_taktis: 5, loyalitas_pasukan: 5, dukungan_politik: -5 },
          outcomeText:
            'Presiden memahami kalkulasi keamanan jangka panjang dan memerintahkan menteri memperbaiki skema pembebasan lahan.',
        },
        {
          kode: 'B',
          teks: 'Tunjukkan ketegasan prosedural dengan menjaga jarak kedua kubu dan menjadi mediator teknis jadwal ganti rugi bertahap.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 4, kemampuan_taktis: 5, integritas: 2, loyalitas_pasukan: -1 },
          outcomeText:
            'Jadwal ganti rugi bertahap menenangkan menteri sekaligus menyelamatkan posisi Anda di mata DPR daerah.',
        },
        {
          kode: 'C',
          teks: 'Tunduk pada ultimatum menteri dan kerahkan batalyon pengamanan penuh menyingkirkan warga demi mengamankan tiket Bintang Tiga.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 8, loyalitas_pasukan: -8, integritas: -9, kemampuan_taktis: -2 },
          blocksPromotion: true,
          outcomeText:
            'Alat berat masuk di atas tangis warga dan prajurit; catatan pelanggaran lapangan membuat Dewan Kepangkatan justru menunda promosi Anda.',
        },
        {
          kode: 'D',
          teks: 'Dukung usulan fraksi daerah membekukan proyek sementara sampai hasil kajian lingkungan & adat terbit.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 5, loyalitas_pasukan: 4, dukungan_politik: -3, kemampuan_taktis: 2 },
          outcomeText:
            'Warga daerah tenang sementara, namun menteri koordinator menandai Anda sebagai Pangdam yang menghambat investasi.',
        },
      ],
    }),
    4: v({
      track: 4,
      jabatan: () => 'Pangdam XIV — Pembina Satuan & Hubungan Sipil-Militer',
      lokasi_kerja: 'Zona Proyek Strategis Wilayah',
      scene: {
        preset: 'DAERAH_KONFLIK',
        judul: 'Dilema Prajurit: Keluarga Para Babinsa Terdampak Penggusuran PSN',
        lokasi: 'Desa Penyangga Proyek Strategis',
        mood: 'darurat_merah',
        hotspots: [
          {
            id: 'hs_titik',
            label: 'Cek Daftar Keluarga Terdampak',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'titik_taktis',
            efek_teks:
              'Puluhan keluarga prajurit dan veteran tinggal di desa adat yang lahannya hendak dieksekusi proyek.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nLaporan dari Komandan Korem mengungkap fakta sensitif: kampung adat yang didesak digusur ternyata dihuni pula oleh keluarga para prajurit Babinsa dan purnawirawan Kodam. Jika Anda menurunkan pasukan bersenjata, prajurit harus berhadapan langsung dengan keluarga dan warga binaannya sendiri.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tarik seluruh pasukan tempur dari zona eksekusi; bentuk tim advokasi hukum Kodam mengawal hak ganti rugi warga dan purnawirawan.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 8, integritas: 7, kemampuan_taktis: 3, dukungan_politik: -5 },
          outcomeText:
            'Prajurit siap berjuang sepenuh hati di belakang komandan yang membela kehormatan keluarga dan rakyatnya.',
        },
        {
          kode: 'B',
          teks: 'Rotasi satuan dari luar daerah untuk menggantikan pasukan lokal agar eksekusi proyek menteri tetap terlaksana.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 7, loyalitas_pasukan: -9, integritas: -9, kemampuan_taktis: -2 },
          blocksPromotion: true,
          outcomeText:
            'Tindakan mendatangkan pasukan luar memicu perlawanan hebat warga dan meruntuhkan kepercayaan prajurit wilayah.',
        },
        {
          kode: 'C',
          teks: 'Negosiasikan program relokasi bermartabat dengan perumahan pengganti layak dan beasiswa anak sebelum alat berat bekerja.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 5, loyalitas_pasukan: 5, integritas: 3, dukungan_politik: 2 },
          outcomeText:
            'Paket relokasi bermartabat diterima mayoritas kepala keluarga sehingga ketegangan mereda drastis.',
        },
        {
          kode: 'D',
          teks: 'Izinkan proyek berjalan hanya di lahan negara kosong sembari memagar lindung zona permukiman warga dan veteran.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 5, loyalitas_pasukan: 4, kemampuan_taktis: 4, dukungan_politik: -2 },
          outcomeText:
            'Kompromi tata ruang menjaga permukiman tetap utuh sekaligus memberi jalan awal bagi konstruksi.',
        },
      ],
    }),
  },

  y10_c3_uji_kpk_irjen: {
    1: v({
      track: 1,
      jabatan: () => 'Kandidat Letnan Jenderal — Evaluasi LHKPN & Aset Wilayah',
      lokasi_kerja: 'Jakarta Pusat — Dewan Pemeriksa Terpadu',
      scene: {
        preset: 'ISTANA_PRESIDEN',
        judul: 'Sidang Bintang Tiga: Pemeriksaan LHKPN & Aset Daerah Mantan Pangdam',
        lokasi: 'Gedung Dewan Pertimbangan & KPK, Jakarta',
        mood: 'darurat_merah',
        hotspots: [
          {
            id: 'hs_nusantara',
            label: 'Periksa Daftar Aset & Hibah Wilayah',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'titik_nusantara',
            efek_teks:
              'Seluruh hibah pemda, aset lahan latihan, dan mutasi jabatan selama Anda menjabat di daerah ditelaah tajam.',
          },
        ],
      },
      buildSituation: ({ korupsiCount, nepotismeCount, lastOutcomeParagraph }) => {
        const alert =
          korupsiCount >= 2 || nepotismeCount >= 2
            ? `TIM GABUNGAN MENEMUKAN ${korupsiCount} catatan penyimpangan serta ${nepotismeCount} jejak nepotisme jabatan sepanjang karier daerah Anda!`
            : 'Panel pemeriksa membedah tuntas seluruh hibah daerah, LHKPN, dan keputusan strategis Anda sejak Letda hingga Pangdam.';
        return `${lastOutcomeParagraph}\n\nMenjelang promosi ke **Letnan Jenderal (Bintang Tiga)**, Anda menjalani uji silang integritas bersama KPK, PPATK, dan Irjen TNI. ${alert} Sejumlah laporan anonim mengenai sengketa lahan teritorial masa lalu turut dibuka di meja sidang.`;
      },
      choices: [
        {
          kode: 'A',
          teks: 'Serahkan seluruh arsip asli hibah pemda, audit aset Kodam, dan rekam LHKPN lengkap tanpa satu pun dokumen disembunyikan.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, kemampuan_taktis: 4, loyalitas_pasukan: 4, dukungan_politik: -3 },
          outcomeText:
            'Keterbukaan penuh atas catatan daerah meyakinkan panel pemeriksa tentang integritas kepemimpinan Anda.',
        },
        {
          kode: 'B',
          teks: 'Fokus memaparkan prestasi pengamanan wilayah dan pembangunan satuan guna menyeimbangkan catatan administratif masa lalu.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 4, kemampuan_taktis: 4, integritas: 2, loyalitas_pasukan: -1 },
          outcomeText:
            'Panel menilai secara seimbang antara rekam prestasi teritorial Anda dan catatan teknis yang ada.',
        },
        {
          kode: 'C',
          teks: 'Minta kolega kepala daerah dan patron parlemen menekan pemeriksa agar menutup berkas hibah daerah.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 4, integritas: -12, loyalitas_pasukan: -5 },
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText:
            'Intervensi politik terhadap tim KPK dan Irjen justru memicu penolakan bulat terhadap promosi Letjen Anda.',
        },
        {
          kode: 'D',
          teks: 'Selesaikan temuan administrasi staf daerah secara senyap via pengembalian kas negara sebelum sidang pleno ditutup.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 5, dukungan_politik: 2, integritas: -3 },
          outcomeText:
            'Kas negara kembali, namun KPK tetap mencatat pola pengelolaan staf yang kurang transparan.',
        },
      ],
    }),
    2: v({
      track: 2,
      jabatan: () => 'Kandidat Letnan Jenderal — Pemeriksaan Forensik Keuangan PPATK',
      lokasi_kerja: 'Jakarta Pusat — Kantor PPATK & KPK',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Sidang Bintang Tiga: Telusur Transaksi Rekening & Perusahaan Kerabat',
        lokasi: 'Ruang Audit Forensik Keuangan Negara',
        mood: 'darurat_merah',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Periksa Aliran Rekening & Saldo Tabungan',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks:
              'Tim forensik mencocokkan saldo tabungan dan kepemilikan usaha keluarga dengan gaji resmi sepanjang 27 tahun dinas.',
          },
        ],
      },
      buildSituation: ({ saldoTabungan, korupsiCount, lastOutcomeParagraph }) => {
        const balanceNote = `Saldo tabungan Anda yang terdeteksi sistem mencapai ${formatRupiah(saldoTabungan)} dengan ${korupsiCount} catatan indikasi suap/tender sepanjang karier.`;
        return `${lastOutcomeParagraph}\n\nDi meja pemeriksaan PPATK dan KPK menuju **Letnan Jenderal**, ${balanceNote} Penyidik meminta pertanggungjawaban sah atas setiap rupiah aset pribadi maupun transaksi proyek yang pernah Anda tandatangani.`;
      },
      choices: [
        {
          kode: 'A',
          teks: 'Buka akses penuh seluruh rekening pribadi dan keluarga beserta bukti sah gaji/usaha sipil untuk diverifikasi forensik.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 8, kemampuan_taktis: 4, loyalitas_pasukan: 3, dukungan_politik: -4 },
          outcomeText:
            'Kejujuran memaparkan asal-usul harta membuat tim forensik menaruh hormat tinggi pada keterbukaan Anda.',
        },
        {
          kode: 'B',
          teks: 'Tawarkan kerja sama teknis pemutihan pajak dan penyesuaian administratif dokumen tanpa membuka rekening keluarga.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 4, dukungan_politik: 3, integritas: -4 },
          outcomeText:
            'Beberapa celah pajak tertutup secara prosedural, namun penyidik menandai sikap defensif atas rekening kerabat.',
        },
        {
          kode: 'C',
          teks: 'Coba menyuap perantara tim pemeriksa lewat dana jaringan untuk menghapus catatan transaksi bermasalah.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 3, integritas: -14, loyalitas_pasukan: -6 },
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText:
            'Upaya menghapus rekam jejak transaksi tertangkap tangan oleh tim pengawas internal dan menghancurkan peluang Bintang Tiga.',
        },
        {
          kode: 'D',
          teks: 'Fokus memaparkan sistem penghematan belanja satuan serta reformasi lelang elektronik yang pernah Anda bangun.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 5, dukungan_politik: 3, integritas: 2 },
          outcomeText:
            'Capaian penghematan anggaran di satuan menjadi pembelaan kuat dalam sidang pleno Dewan.',
        },
      ],
    }),
    3: v({
      track: 3,
      jabatan: () => 'Kandidat Letnan Jenderal — Saringan Dewan Pertimbangan Tinggi',
      lokasi_kerja: 'Jakarta Pusat — Dewan Pertimbangan & Komisi I',
      scene: {
        preset: 'ISTANA_PRESIDEN',
        judul: 'Sidang Bintang Tiga: Serangan Dossier Rival & Sidang KPK',
        lokasi: 'Ruang Rapat Dewan Pertimbangan Tinggi TNI',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_meja',
            label: 'Bandingkan Berkas Antar-Kandidat Bintang Tiga',
            aksi_visual: 'toggle_class',
            target_svg_id: 'meja_kabinet',
            efek_teks:
              'Lawan internal menyerahkan dossier hubungan Anda dengan patron politik ke meja KPK tepat sebelum sidang.',
          },
        ],
      },
      buildSituation: ({ korupsiCount, nepotismeCount, lastOutcomeParagraph }) => {
        const dossier =
          nepotismeCount >= 1 || korupsiCount >= 1
            ? `Rival seangkatan mengirim bundel laporan berisi ${nepotismeCount} indikasi nepotisme dan ${korupsiCount} perkara dana ke meja tim seleksi.`
            : 'Rival seangkatan tetap mencoba menjatuhkan Anda lewat tudingan kedekatan politik yang dibesar-besarkan.';
        return `${lastOutcomeParagraph}\n\nPertarungan menuju **Letnan Jenderal** semakin sengit. ${dossier} Anda dipanggil menghadap sidang gabungan Irjen, KPK, dan Dewan Pertimbangan Tinggi untuk membuktikan kelayakan menjadi Panglima Kostrad / Wakasad.`;
      },
      choices: [
        {
          kode: 'A',
          teks: 'Bantah tudingan dengan bukti dokumen otentik dan undang audit silang terbuka terhadap seluruh kandidat Bintang Tiga tanpa kecuali.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, kemampuan_taktis: 5, loyalitas_pasukan: 3, dukungan_politik: -4 },
          outcomeText:
            'Usulan audit setara bagi semua kandidat memaksa rival penyebar dossier kalang kabut.',
        },
        {
          kode: 'B',
          teks: 'Tunjukkan capaian soliditas komando serta dukungan tokoh strategis nasional sebagai penjamin stabilitas kepemimpinan Anda.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 5, kemampuan_taktis: 4, integritas: 1 },
          outcomeText:
            'Dewan melihat bobot kepemimpinan strategis Anda lebih kokoh dibanding manuver kasak-kusuk rival.',
        },
        {
          kode: 'C',
          teks: 'Gunakan lobi ketua fraksi untuk membatasi kewenangan pemeriksa Irjen-KPK dalam sidang tertutup.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 4, integritas: -12, loyalitas_pasukan: -5 },
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText:
            'Upaya membatasi kewenangan pemeriksa meledak di pers dan membuat Istana menahan SK Letjen Anda.',
        },
        {
          kode: 'D',
          teks: 'Ambil sikap tenang dengan menyerahkan bukti administratif korektif secara tertutup kepada ketua tim pemeriksa.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 4, integritas: -2, dukungan_politik: 3 },
          outcomeText:
            'Polemik tidak merembet ke media, namun pengamat menilai klarifikasi Anda terlalu tertutup.',
        },
      ],
    }),
    4: v({
      track: 4,
      jabatan: () => 'Kandidat Letnan Jenderal — Uji Etika Prajurit & Keteladanan',
      lokasi_kerja: 'Jakarta Pusat — Gedung Inspektorat & Mabes TNI',
      scene: {
        preset: 'UPACARA_ISTANA',
        judul: 'Sidang Bintang Tiga: Kesaksian Bawahan & Uji Sumpah Prajurit',
        lokasi: 'Mabes TNI & Pusat Integritas, Jakarta',
        mood: 'cerah_resmi',
        hotspots: [
          {
            id: 'hs_barisan',
            label: 'Cek Kesaksian Rekan & Bawahan',
            aksi_visual: 'toggle_class',
            target_svg_id: 'barisan_perwira',
            efek_teks:
              'Selain LHKPN, tim Irjen kini mewawancarai acak bintara dan perwira yang pernah Anda pimpin.',
          },
        ],
      },
      buildSituation: ({ korupsiCount, nepotismeCount, lastOutcomeParagraph }) => {
        const recordNote =
          korupsiCount + nepotismeCount > 0
            ? 'Beberapa saksi di bawah bersiap mengungkap perlakuan tidak adil atau penyimpangan anggaran di masa lalu.'
            : 'Para bintara dan perwira lapangan dipanggil memberi kesaksian nyata tentang cara Anda memperlakukan satuan.';
        return `${lastOutcomeParagraph}\n\nSidang uji kelayakan **Letnan Jenderal** menerapkan metode baru: wawancara acak terhadap mantan bawahan dan rekan sejawat dari batalyon hingga Kodam, berbarengan dengan audit LHKPN KPK. ${recordNote}`;
      },
      choices: [
        {
          kode: 'A',
          teks: 'Persilakan tim Irjen memanggil siapa saja prajurit tanpa penyaringan dan berkomitmen menindaklanjuti setiap keluhan secara terbuka.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, loyalitas_pasukan: 6, kemampuan_taktis: 4, dukungan_politik: -3 },
          outcomeText:
            'Kesaksian prajurit tentang kepedulian dan ketegasan bersih Anda menjadi poin tertinggi menuju Bintang Tiga.',
        },
        {
          kode: 'B',
          teks: 'Siapkan daftar saksi yang dikurasi staf personel serta soroti prestasi program kesejahteraan prajurit.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 4, kemampuan_taktis: 4, integritas: 1, loyalitas_pasukan: -1 },
          outcomeText:
            'Paparan capaian kesejahteraan meyakinkan Dewan meski tim mencatat kesaksian terkesan diarahkan.',
        },
        {
          kode: 'C',
          teks: 'Intimidasi halus perwira staf lama dan minta beking tinggi menghentikan wawancara acak bawahan.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 3, integritas: -12, loyalitas_pasukan: -8 },
          isKorupsi: true,
          blocksPromotion: true,
          outcomeText:
            'Tekanan terhadap saksi terbongkar dan Dewan Pertimbangan Tinggi langsung mencoret nama Anda.',
        },
        {
          kode: 'D',
          teks: 'Akui terbuka kekeliruan kepemimpinan masa awal dinas, sampaikan langkah perbaikan sistemik, dan buka penuh berkas LHKPN.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 6, loyalitas_pasukan: 5, kemampuan_taktis: 3, dukungan_politik: -2 },
          outcomeText:
            'Kematangan moral dan ketulusan Anda justru memperbesar rasa hormat panel senior.',
        },
      ],
    }),
  },
};
