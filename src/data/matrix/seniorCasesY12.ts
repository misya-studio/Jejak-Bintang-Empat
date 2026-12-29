import { formatRupiah } from '../finance';
import type { MatrixVariantSpec, StageExtraVariants } from './types';

function v(spec: MatrixVariantSpec): MatrixVariantSpec {
  return spec;
}

export const SENIOR_Y12_MATRIX_VARIANTS: Record<string, StageExtraVariants> = {
  // =========================================================================
  // TAHUN 2056 (y12 — USIA 55 — JENDERAL KASAD VS KSAL & KSAU)
  // =========================================================================
  y12_c1_kasad_modernisasi: {
    1: v({
      track: 1,
      jabatan: () => 'Kepala Staf Angkatan Darat (KASAD)',
      lokasi_kerja: 'Mabesad & Mabes TNI Cilangkap, Jakarta',
      scene: {
        preset: 'ISTANA_PRESIDEN',
        judul: 'Gelar Pasukan Kepulauan: Benturan Doktrin KASAD vs KSAL & KSAU',
        lokasi: 'Mabes TNI Cilangkap, Jakarta',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_nusantara',
            label: 'Tinjau Peta Gelar Pulau Terluar Tri-Matra',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'titik_nusantara',
            efek_teks:
              'KSAL & KSAU menuntut pengurangan pos teritorial darat demi menggeser anggaran ke kapal selam dan skuadron udara.',
          },
        ],
      },
      buildSituation: ({ actualRank, usia, lokasiKerja, promosiTerhambat, lastOutcomeParagraph }) => {
        const earlyNote = usia <= 52 ? ' lewat jalur percepatan di usia awal 50-an' : '';
        const rankLine = promosiTerhambat
          ? `Pada usia ${usia} tahun, Anda masih tertahan di pangkat ${actualRank} dalam lingkar pimpinan ${lokasiKerja}.`
          : `Pada usia ${usia} tahun${earlyNote}, Anda berdiri sebagai empat bintang **KASAD** di ${lokasiKerja}.`;
        return `${lastOutcomeParagraph}\n\n${rankLine}\n\nDalam sidang strategis Tri-Matra, **Laksamana TNI Hendra Prayitno (KSAL)** menuntut penutupan puluhan komando distrik darat guna mendanai kapal selam, sementara **Marsekal TNI Fadli Gunawan (KSAU)** melobi Komisi I bahwa pertahanan pulau terluar cukup dikawal radar udara tanpa batalyon darat besar.`;
      },
      choices: [
        {
          kode: 'A',
          teks: 'Ajukan doktrin Komando Terpadu Pulau Terluar: baterai rudal pantai & pasukan gerak cepat AD melindungi pangkalan kapal selam AL serta radar AU.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, dukungan_politik: 5, integritas: 3, loyalitas_pasukan: -1 },
          relasiDeltas: { atasan: 6, sejawat: 4, bawahan: 2 },
          outcomeText:
            'Gagasan saling melindungi antar-matra meredam serangan KSAL dan KSAU, walau beberapa jenderal AD menilai pos darat ikut dirampingkan.',
        },
        {
          kode: 'B',
          teks: 'Rampingkan markas protokoler kota dan alihkan penuh penghematannya untuk melengkapi ranpur serta pos prajurit perbatasan.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 6, loyalitas_pasukan: 6, kemampuan_taktis: 5, dukungan_politik: -3 },
          relasiDeltas: { atasan: 5, sejawat: -2, bawahan: 7 },
          outcomeText:
            'Prajurit perbatasan segera menerima perlengkapan baru sementara kritik KSAU terbantahkan.',
        },
        {
          kode: 'C',
          teks: 'Galang blok politik Senayan untuk memblokir anggaran fregat KSAL dan pesawat KSAU sebagai balasan politik.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 7, integritas: -10, kemampuan_taktis: -4, loyalitas_pasukan: -5 },
          relasiDeltas: { atasan: -3, sejawat: -8, bawahan: -3 },
          blocksPromotion: true,
          addFlag: 'skandal_pengadaan_kasad',
          outcomeText:
            'Perang blokade anggaran melumpuhkan rapat Cilangkap dan memicu teguran langsung Presiden.',
        },
        {
          kode: 'D',
          teks: 'Lelang terbuka lahan garnisun kota non-produktif bersama Kemenkeu untuk membiayai modernisasi alutsista darat tanpa meminta pagu AL-AU.',
          risiko_perkiraan: 'Tinggi',
          deltas: { kemampuan_taktis: 5, integritas: 5, loyalitas_pasukan: 4, dukungan_politik: -4 },
          relasiDeltas: { atasan: 4, sejawat: -1, bawahan: 5 },
          outcomeText:
            'Mandiri membiayai modernisasi darat mengangkat wibawa Anda di Istana meski memicu kritik kelompok penghuni fasilitas lama.',
        },
      ],
    }),
    2: v({
      track: 2,
      jabatan: () => 'Kepala Staf Angkatan Darat (KASAD)',
      lokasi_kerja: 'Mabesad & Kemhan RI, Jakarta Pusat',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Audit Belanja Tri-Matra: Tudingan Boros dari KSAL & KSAU',
        lokasi: 'Mabes TNI Cilangkap & Kemhan',
        mood: 'darurat_merah',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Audit Struktur Belanja Rutin vs Alutsista',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks:
              'KSAU & KSAL mempublikasikan perbandingan porsi belanja pegawai AD yang tinggi untuk menekan pagu modernisasi darat.',
          },
        ],
      },
      buildSituation: ({ actualRank, usia, saldoTabungan, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenjabat sebagai **${actualRank} (KASAD)** pada usia ${usia} tahun (saldo ${formatRupiah(saldoTabungan)}), Anda diserang data anggaran terbuka: **KSAL Hendra** dan **KSAU Fadli** menuding belanja birokrasi garnisun darat mengisap anggaran alutsista nasional dan menuntut pemotongan pagu darat hingga 35%.`,
      choices: [
        {
          kode: 'A',
          teks: 'Buka audit penuh efisiensi belanja Mabesad, pangkas perjalanan dinas pejabat tinggi AD, dan alihkan dananya ke pengadaan munisi bersih.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, loyalitas_pasukan: 5, kemampuan_taktis: 5, dukungan_politik: -3 },
          relasiDeltas: { atasan: 6, sejawat: -1, bawahan: 7 },
          outcomeText:
            'Audit mandiri membuktikan keseriusan reformasi AD sehingga tuntutan pemangkasan pagu oleh KSAL dan KSAU gugur.',
        },
        {
          kode: 'B',
          teks: 'Usulkan sistem pengadaan terpadu Tri-Matra satu pintu untuk radar pantai, pertahanan udara jarak pendek, dan logistik amfibi.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, dukungan_politik: 5, integritas: 3, loyalitas_pasukan: -1 },
          relasiDeltas: { atasan: 6, sejawat: 5, bawahan: 1 },
          outcomeText:
            'Belanja gabungan menghemat ratusan miliar dan merangkul KSAL serta KSAU ke meja kerja sama.',
        },
        {
          kode: 'C',
          teks: 'Kirimkan bukti temuan ketidakefisienan proyek galangan KSAL & KSAU ke pelobi Senayan untuk menggagalkan anggaran mereka.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 7, integritas: -10, kemampuan_taktis: -4, loyalitas_pasukan: -5 },
          relasiDeltas: { atasan: -3, sejawat: -8, bawahan: -3 },
          blocksPromotion: true,
          addFlag: 'skandal_pengadaan_kasad',
          outcomeText:
            'Aksi saling buka borok anggaran antar-Kepala Staf mempermalukan TNI di depan Presiden dan parlemen.',
        },
        {
          kode: 'D',
          teks: 'Optimalkan aset lahan idle TNI AD lewat kerja sama resmi Kemenkeu agar tambahan PNBP mendanai modernisasi tempur darat.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 5, integritas: 5, loyalitas_pasukan: 4, dukungan_politik: -4 },
          relasiDeltas: { atasan: 4, sejawat: -1, bawahan: 5 },
          outcomeText:
            'Sumber pendanaan resmi dari optimalisasi aset membiayai ranpur modern tanpa bergantung pada revisi APBN AL-AU.',
        },
      ],
    }),
    3: v({
      track: 3,
      jabatan: () => 'Kepala Staf Angkatan Darat (KASAD)',
      lokasi_kerja: 'Mabes TNI Cilangkap & Senayan, Jakarta',
      scene: {
        preset: 'ISTANA_PRESIDEN',
        judul: 'Aliansi KSAL-KSAU di Komisi I: Mengepung Pagu Angkatan Darat',
        lokasi: 'Kompleks Senayan & Cilangkap',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_meja',
            label: 'Cek Peta Suara Kaukus Pertahanan DPR',
            aksi_visual: 'toggle_class',
            target_svg_id: 'meja_kabinet',
            efek_teks:
              'Laksamana Hendra (KSAL) dan Marsekal Fadli (KSAU) menyodorkan nota bersama memotong jatah AD di Komisi I.',
          },
        ],
      },
      buildSituation: ({ actualRank, usia, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nPada usia ${usia} tahun sebagai **${actualRank} (KASAD)**, Anda menghadapi manuver terkoordinasi: **KSAL Hendra** dan **KSAU Fadli** tampil kompak dalam rapat Komisi I DPR mendesak pergeseran besar-besaran anggaran pertahanan ke matra laut dan udara, sembari meremehkan kesiapan tempur darat di depan wakil rakyat.`,
      choices: [
        {
          kode: 'A',
          teks: 'Presentasikan doktrin Perisai Tri-Matra Terpadu yang menggabungkan sistem rudal darat dengan kendali kapal AL & pesawat AU di hadapan Komisi I.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, dukungan_politik: 5, integritas: 3, loyalitas_pasukan: -1 },
          relasiDeltas: { atasan: 6, sejawat: 4, bawahan: 2 },
          outcomeText:
            'Presentasi strategis membalikkan suasana Senayan dan memaksa KSAL serta KSAU menerima kolaborasi setara.',
        },
        {
          kode: 'B',
          teks: 'Rangkul pimpinan fraksi penyokong industri darat untuk membekukan pengesahan proyek kapal selam KSAL & jet tempur KSAU.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 7, integritas: -10, kemampuan_taktis: -4, loyalitas_pasukan: -5 },
          relasiDeltas: { atasan: -3, sejawat: -8, bawahan: -3 },
          blocksPromotion: true,
          addFlag: 'skandal_pengadaan_kasad',
          outcomeText:
            'Blokade anggaran di DPR membuat hubungan tiga kepala staf membeku dan Panglima TNI menegur keras manuver politik Anda.',
        },
        {
          kode: 'C',
          teks: 'Pangkas birokrasi markas kota AD secara transparan guna membuktikan AD mampu berhemat demi modernisasi alutsista prajurit.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 6, loyalitas_pasukan: 6, kemampuan_taktis: 5, dukungan_politik: -3 },
          relasiDeltas: { atasan: 5, sejawat: -2, bawahan: 7 },
          outcomeText:
            'Fakta efisiensi AD mematahkan argumen boros di DPR dan memperkuat dukungan prajurit bawah kepada Anda.',
        },
        {
          kode: 'D',
          teks: 'Ajukan penghapusan aset lahan tidur markas lewat Kemenkeu untuk membiayai pengadaan ranpur tanpa berebut kuota APBN.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 5, integritas: 5, loyalitas_pasukan: 4, dukungan_politik: -4 },
          relasiDeltas: { atasan: 4, sejawat: -1, bawahan: 5 },
          outcomeText:
            'Langkah kemandirian fiskal membuat Anda terlepas dari pertikaian kuota sempit dengan KSAL dan KSAU.',
        },
      ],
    }),
    4: v({
      track: 4,
      jabatan: () => 'Kepala Staf Angkatan Darat (KASAD)',
      lokasi_kerja: 'Mabesad, Jakarta Pusat',
      scene: {
        preset: 'UPACARA_ISTANA',
        judul: 'Dilema KASAD: Tunjangan Prajurit Lapangan vs Pemotongan Pagu AL-AU',
        lokasi: 'Mabesad, Jakarta Pusat',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_barisan',
            label: 'Cek Kesejahteraan Satuan Tempur Darat',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'barisan_perwira',
            efek_teks:
              'Rencana KSAL dan KSAU memotong pagu AD mengancam anggaran tunjangan operasi serta peremajaan perlengkapan prajurit.',
          },
        ],
      },
      buildSituation: ({ actualRank, usia, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenjabat **${actualRank} (KASAD)** di usia ${usia} tahun, usulan **KSAL Hendra** dan **KSAU Fadli** untuk memangkas anggaran AD terancam memukul langsung jatah latihan menembak, rompi anti-peluru, serta tunjangan prajurit perbatasan.`,
      choices: [
        {
          kode: 'A',
          teks: 'Lindungi hak prajurit perbatasan dengan memangkas fasilitas mewah perwira tinggi markas kota untuk menutupi modernisasi alutsista darat.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 6, loyalitas_pasukan: 7, kemampuan_taktis: 4, dukungan_politik: -3 },
          relasiDeltas: { atasan: 5, sejawat: -2, bawahan: 8 },
          outcomeText:
            'Pengorbanan fasilitas elite markas demi rompi dan tunjangan prajurit membuat seluruh Angkatan Darat berdiri kokoh di belakang Anda.',
        },
        {
          kode: 'B',
          teks: 'Susun peta jalan pertahanan lintas matra sehingga satuan gerak cepat dan artileri pantai AD tetap menjadi tulang punggung anggaran terpadu.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, dukungan_politik: 5, integritas: 3, loyalitas_pasukan: -1 },
          relasiDeltas: { atasan: 6, sejawat: 4, bawahan: 2 },
          outcomeText:
            'Keterlibatan AD dalam doktrin terpadu mengamankan kebutuhan dasar pasukan tanpa memecah Mabes TNI.',
        },
        {
          kode: 'C',
          teks: 'Gandeng kartel pemasok dan fraksi parlemen untuk menjegal balik proyek alutsista KSAL dan KSAU.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 7, integritas: -10, kemampuan_taktis: -4, loyalitas_pasukan: -5 },
          relasiDeltas: { atasan: -3, sejawat: -8, bawahan: -3 },
          blocksPromotion: true,
          addFlag: 'skandal_pengadaan_kasad',
          outcomeText:
            'Manuver menjegal dua matra lain berbuntut peringatan keras dari Presiden atas rusaknya soliditas TNI.',
        },
        {
          kode: 'D',
          teks: 'Lakukan optimalisasi legal aset idle garnisun kota bersama Kemenkeu untuk membiayai peremajaan alat tempur serta barak satuan.',
          risiko_perkiraan: 'Tinggi',
          deltas: { kemampuan_taktis: 5, integritas: 5, loyalitas_pasukan: 5, dukungan_politik: -4 },
          relasiDeltas: { atasan: 4, sejawat: -1, bawahan: 5 },
          outcomeText:
            'Barak dan perlengkapan tempur satuan terperbarui secara legal, meski penghuni fasilitas lama di kota memprotes.',
        },
      ],
    }),
  },

  y12_c2_kasad_sabotase_internal: {
    1: v({
      track: 1,
      jabatan: () => 'Kepala Staf Angkatan Darat (KASAD)',
      lokasi_kerja: 'Mabesad & Kodam Seluruh Indonesia',
      scene: {
        preset: 'DAERAH_KONFLIK',
        judul: 'Kebocoran Data Kesiapan Satuan: Manuver Faksi Jelang Wakil Panglima',
        lokasi: 'Pusat Kendali Mabesad, Jakarta',
        mood: 'darurat_merah',
        hotspots: [
          {
            id: 'hs_titik',
            label: 'Verifikasi Kesiapan Fisik Batalyon',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'titik_taktis',
            efek_teks:
              'Dokumen rahasia kesiapan kendaraan tempur wilayah perbatasan bocor ke media dan kubu rival matra.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenjelang seleksi **Wakil Panglima TNI**, faksi internal AD yang tergeser dari proyek logistik membocorkan data rahasia kesiapan tempur batalyon perbatasan ke pers dan kubu **KSAL/KSAU**. Seorang pengusaha pertahanan menyodorkan "dana operasi opini" Rp 4,5 miliar untuk memukul balik reputasi armada laut serta udara.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tolak Rp 4,5 miliar, proses hukum pembocor rahasia negara, dan inspeksi langsung gudang alutsista wilayah secara transparan.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, kemampuan_taktis: 5, loyalitas_pasukan: 5, dukungan_politik: -4 },
          relasiDeltas: { atasan: 6, sejawat: 2, bawahan: 6 },
          outcomeText:
            'Inspeksi tegas memulihkan wibawa Mabesad dan menertibkan kesiapan gudang wilayah tanpa uang kotor.',
        },
        {
          kode: 'B',
          teks: 'Konsolidasikan seluruh Pangkotama AD secara senyap untuk menambal kekurangan kesiapan lapangan tanpa membuka kegaduhan di pers.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 6, kemampuan_taktis: 4, dukungan_politik: 3, integritas: -1 },
          relasiDeltas: { atasan: 5, sejawat: 5, bawahan: 4 },
          outcomeText:
            'Kesiapan batalyon pulih senyap dalam hitungan minggu, walau media tetap menanyakan siapa pembocor dokumennya.',
        },
        {
          kode: 'C',
          teks: 'Terima Rp 4,5 miliar dana pengusaha guna menggerakkan media menyerang kelemahan kapal KSAL dan jet KSAU.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 8, integritas: -14, loyalitas_pasukan: -6 },
          relasiDeltas: { atasan: -3, sejawat: -8, bawahan: -6 },
          saldoDelta: 4_500_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          addFlag: 'skandal_pengadaan_kasad',
          outcomeText:
            'Saldo bertambah Rp 4,5 miliar, tetapi aliran dana kampanye hitam segera terendus PPATK dan inspektorat.',
        },
        {
          kode: 'D',
          teks: 'Undang Komisi I DPR serta perwakilan KSAL dan KSAU mengecek langsung gudang ranpur AD untuk membuktikan kesiapan nyata.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 6, kemampuan_taktis: 4, dukungan_politik: 1, loyalitas_pasukan: -3 },
          relasiDeltas: { atasan: 5, sejawat: 5, bawahan: -1 },
          outcomeText:
            'Verifikasi terbuka membungkam isu miring rival matra, meski perwira garis depan merasa privasi pangkalan terganggu.',
        },
      ],
    }),
    2: v({
      track: 2,
      jabatan: () => 'Kepala Staf Angkatan Darat (KASAD)',
      lokasi_kerja: 'Mabesad, Jakarta Pusat',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Sabotase Dokumen Audit Logistik AD & Rayuan Dana Rp 4,5 Miliar',
        lokasi: 'Ruang Kerja KASAD, Jakarta Pusat',
        mood: 'darurat_merah',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Bandingkan Data Audit Gudang Asli vs Bocoran',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks:
              'Pengusaha rekanan yang disingkirkan menyokong pembocoran dan kelompok lain menawarkan Rp 4,5 M untuk membalas KSAL/KSAU.',
          },
        ],
      },
      buildSituation: ({ saldoTabungan, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nDengan saldo tercatat ${formatRupiah(saldoTabungan)}, Anda menghadapi sabotase dokumen audit suku cadang Mabesad yang dibocorkan faksi kontraktor lama ke kubu **KSAL dan KSAU**. Pengusaha pesaing menyodorkan dana taktis Rp 4,5 miliar untuk membeli media yang siap menghantam balik proyek kapal dan pesawat rival Anda.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tolak Rp 4,5 miliar, buka audit BPK atas gudang logistik secara terbuka, dan seret pembocor dokumen rahasia ke pengadilan militer.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, kemampuan_taktis: 5, loyalitas_pasukan: 5, dukungan_politik: -4 },
          relasiDeltas: { atasan: 6, sejawat: 2, bawahan: 6 },
          outcomeText:
            'Keterbukaan audit membersihkan nama Mabesad dan memastikan logistik satuan darat bebas permainan makelar.',
        },
        {
          kode: 'B',
          teks: 'Ajak tim auditor Komisi I bersama perwakilan KSAL dan KSAU memeriksa langsung kesesuaian fisik inventaris gudang AD.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 6, kemampuan_taktis: 4, dukungan_politik: 1, loyalitas_pasukan: -3 },
          relasiDeltas: { atasan: 5, sejawat: 5, bawahan: -1 },
          outcomeText:
            'Data fisik membantah manipulasi bocoran di hadapan parlemen dan dua kepala staf lainnya.',
        },
        {
          kode: 'C',
          teks: 'Terima dana Rp 4,5 miliar dan luncurkan serangan media membongkar dugaan mark-up alutsista KSAL serta KSAU.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 8, integritas: -14, loyalitas_pasukan: -6 },
          relasiDeltas: { atasan: -3, sejawat: -8, bawahan: -6 },
          saldoDelta: 4_500_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          addFlag: 'skandal_pengadaan_kasad',
          outcomeText:
            'Perang tudingan meledak di media, sementara bukti penerimaan Rp 4,5 miliar menghancurkan integritas Anda di meja evaluasi.',
        },
        {
          kode: 'D',
          teks: 'Rapatkan barisan Pangkotama dan inspektorat AD untuk membenahi tata kelola gudang dalam senyap tanpa polemik pers.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 6, kemampuan_taktis: 4, dukungan_politik: 3, integritas: -1 },
          relasiDeltas: { atasan: 5, sejawat: 5, bawahan: 4 },
          outcomeText:
            'Pembenahan senyap menstabilkan logistik satuan meski isu awal belum diklarifikasi penuh ke publik.',
        },
      ],
    }),
    3: v({
      track: 3,
      jabatan: () => 'Kepala Staf Angkatan Darat (KASAD)',
      lokasi_kerja: 'Istana Negara & Mabesad, Jakarta Pusat',
      scene: {
        preset: 'ISTANA_PRESIDEN',
        judul: 'Serangan Opini Jelang Wakil Panglima: Manuver Lingkaran KSAL/KSAU',
        lokasi: 'Mabesad & Senayan, Jakarta',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_meja',
            label: 'Petakan Sumber Serangan Opini Lintas Matra',
            aksi_visual: 'toggle_class',
            target_svg_id: 'meja_kabinet',
            efek_teks:
              'Lingkaran KSAL & KSAU memanfaatkan bocoran internal AD untuk menjegal pencalonan Anda sebagai Wakil Panglima.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nPertarungan menjelang kursi **Wakil Panglima TNI** memanas saat lingkaran **KSAL dan KSAU** memviralkan dokumen bocoran internal AD tentang kesiapan tempur untuk meyakinkan Istana agar mencoret kandidat dari Angkatan Darat. Di tengah tekanan itu, pelobi industri menawarkan Rp 4,5 miliar untuk kampanye balik media.`,
      choices: [
        {
          kode: 'A',
          teks: 'Undang langsung Komisi I DPR beserta utusan KSAL-KSAU meninjau kesiapan fisik pangkalan AD untuk mematahkan kampanye hitam.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 6, kemampuan_taktis: 4, dukungan_politik: 1, loyalitas_pasukan: -3 },
          relasiDeltas: { atasan: 5, sejawat: 5, bawahan: -1 },
          outcomeText:
            'Fakta di lapangan membungkam narasi miring di Istana dan Senayan tanpa menghamburkan uang kotor.',
        },
        {
          kode: 'B',
          teks: 'Lakukan konsolidasi senyap dengan seluruh Pangkotama AD agar soliditas komando tetap kokoh di depan Presiden.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 6, kemampuan_taktis: 4, dukungan_politik: 3, integritas: -1 },
          relasiDeltas: { atasan: 5, sejawat: 5, bawahan: 4 },
          outcomeText:
            'Soliditas AD terbukti terjaga tanpa kegaduhan publik meski rival terus bergerilya.',
        },
        {
          kode: 'C',
          teks: 'Ambil Rp 4,5 miliar dari pengusaha untuk membiayai perang media menyerang balik proyek kapal dan jet KSAL-KSAU.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 8, integritas: -14, loyalitas_pasukan: -6 },
          relasiDeltas: { atasan: -3, sejawat: -8, bawahan: -6 },
          saldoDelta: 4_500_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          addFlag: 'skandal_pengadaan_kasad',
          outcomeText:
            'Serangan balik media mengguncang KSAL dan KSAU sesaat sebelum aliran uang Rp 4,5 miliar terbongkar ke Istana.',
        },
        {
          kode: 'D',
          teks: 'Tolak Rp 4,5 miliar, proses hukum oknum pembocor rahasia negara, dan publikasikan ringkasan audit perbaikan resmi Mabesad.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, kemampuan_taktis: 5, loyalitas_pasukan: 5, dukungan_politik: -4 },
          relasiDeltas: { atasan: 6, sejawat: 2, bawahan: 6 },
          outcomeText:
            'Ketegasan hukum dan audit terbuka mengangkat wibawa Anda di atas permainan opini kotor.',
        },
      ],
    }),
    4: v({
      track: 4,
      jabatan: () => 'Kepala Staf Angkatan Darat (KASAD)',
      lokasi_kerja: 'Mabesad, Jakarta Pusat',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Sabotase Kesiapan Pasukan: Ujian Moral Prajurit Darat',
        lokasi: 'Mabesad & Markas Komando Utama AD',
        mood: 'darurat_merah',
        hotspots: [
          {
            id: 'hs_lampu',
            label: 'Cek Moral Komandan Satuan Tempur AD',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'lampu_komando',
            efek_teks:
              'Pemberitaan bahwa alutsista AD rapuh melukai harga diri ribuan prajurit lapangan yang berjaga di garis depan.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nKebocoran dokumen terpotong oleh faksi kecewa ke kubu **KSAL/KSAU** membuat pasukan darat merasa direndahkan di mata publik seolah satuan AD tidak layak dipercaya. Seorang pengusaha menawari Rp 4,5 miliar untuk membiayai perang media balasan.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tolak uang suap, tindak pembocor rahasia negara, dan pimpin audit perbaikan terbuka demi memulihkan kehormatan prajurit AD.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, kemampuan_taktis: 5, loyalitas_pasukan: 6, dukungan_politik: -4 },
          relasiDeltas: { atasan: 6, sejawat: 2, bawahan: 7 },
          outcomeText:
            'Harga diri prajurit pulih melihat KASAD-nya berdiri bersih menegakkan fakta serta memperbaiki perlengkapan nyata.',
        },
        {
          kode: 'B',
          teks: 'Gerakkan seluruh Pangkotama dalam konsolidasi senyap menertibkan kesiapan alutsista tanpa membuat prajurit terseret perang media.',
          risiko_perkiraan: 'Sedang',
          deltas: { loyalitas_pasukan: 6, kemampuan_taktis: 4, dukungan_politik: 3, integritas: -1 },
          relasiDeltas: { atasan: 5, sejawat: 5, bawahan: 4 },
          outcomeText:
            'Prajurit kembali fokus berlatih sambil memulihkan kesiapan tempur secara nyata.',
        },
        {
          kode: 'C',
          teks: 'Terima Rp 4,5 miliar untuk kampanye media memojokkan AL dan AU demi membalas penghinaan terhadap korps darat.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 8, integritas: -14, loyalitas_pasukan: -7 },
          relasiDeltas: { atasan: -3, sejawat: -8, bawahan: -7 },
          saldoDelta: 4_500_000_000,
          isKorupsi: true,
          blocksPromotion: true,
          addFlag: 'skandal_pengadaan_kasad',
          outcomeText:
            'Prajurit justru merasa dipermalukan saat mengetahui komandannya menerima uang pengusaha demi perang buzzer.',
        },
        {
          kode: 'D',
          teks: 'Buka pintu pangkalan AD untuk verifikasi bersama Komisi I dan perwakilan AL-AU demi membuktikan kerja keras satuan di lapangan.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 6, kemampuan_taktis: 4, dukungan_politik: 1, loyalitas_pasukan: -3 },
          relasiDeltas: { atasan: 5, sejawat: 5, bawahan: -1 },
          outcomeText:
            'Kerja keras prajurit di pangkalan terbukti nyata meski beberapa komandan kesatuan merasa kurang nyaman.',
        },
      ],
    }),
  },

  y12_c3_kasad_seleksi_wakil: {
    1: v({
      track: 1,
      jabatan: () => 'Kepala Staf Angkatan Darat (KASAD)',
      lokasi_kerja: 'Istana Negara & Mabes TNI Cilangkap',
      scene: {
        preset: 'ISTANA_PRESIDEN',
        judul: 'Seleksi Wakil Panglima TNI: Klaim Giliran Blok Maritim vs Udara',
        lokasi: 'Mabes TNI Cilangkap & Istana Negara',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_nusantara',
            label: 'Tinjau Keseimbangan Komando Lintas Pulau',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'titik_nusantara',
            efek_teks:
              'KSAL & KSAU berdalih ancaman abad ini berada di laut-udara sehingga kursi Wakil Panglima wajib lepas dari tangan AD.',
          },
        ],
      },
      buildSituation: ({ usia, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenutup penugasan KASAD pada usia ${usia} tahun, Presiden membuka posisi **Wakil Panglima TNI** sebagai gerbang terakhir menuju Panglima TNI tunggal. **KSAL Hendra** dan **KSAU Fadli** bersekutu menekan Istana bahwa kendali maritim-udara menuntut Wakil Panglima dari luar Angkatan Darat.`,
      choices: [
        {
          kode: 'A',
          teks: 'Sajikan bukti nyata kesiapsiagaan operasi terpadu darat-laut-udara dan rekor penguasaan medan Nusantara sebagai keunggulan utama.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, integritas: 5, loyalitas_pasukan: 5, dukungan_politik: -1 },
          relasiDeltas: { atasan: 7, sejawat: 3, bawahan: 6 },
          outcomeText:
            'Rekor kesiapan terpadu dan penguasaan wilayah meyakinkan Presiden untuk mempercayakan kursi Wakil Panglima kepada Anda.',
        },
        {
          kode: 'B',
          teks: 'Lobi konstitusional ke Komisi I DPR dan Panglima petahana dengan menjamin porsi adil staf gabungan bagi perwira AL dan AU.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 5, kemampuan_taktis: 4, integritas: 2, loyalitas_pasukan: -2 },
          relasiDeltas: { atasan: 6, sejawat: 4, bawahan: 2 },
          outcomeText:
            'Formula pembagian pos gabungan melunakkan blokade maritim-udara walau perwira darat merasa kursi staf terbagi.',
        },
        {
          kode: 'C',
          teks: 'Ikat kesepakatan pembagian komisi pengadaan dengan pemimpin koalisi DPR untuk menekan Istana agar melantik Anda.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 8, integritas: -12, loyalitas_pasukan: -6 },
          relasiDeltas: { atasan: 2, sejawat: -7, bawahan: -6 },
          isNepotisme: true,
          blocksPromotion: true,
          addFlag: 'koalisi_jegal_matra',
          outcomeText:
            'Tekanan transaksional parlemen memicu kecurigaan Presiden terhadap netralitas Anda.',
        },
        {
          kode: 'D',
          teks: 'Kompromi strategis: relakan dua jabatan direktur operasi gabungan diisi perwira AL dan AU demi dukungan bulat rapat pimpinan.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 6, kemampuan_taktis: 3, integritas: 3, loyalitas_pasukan: -4 },
          relasiDeltas: { atasan: 5, sejawat: 6, bawahan: -3 },
          outcomeText:
            'Kompromi meredam resistensi KSAL dan KSAU walau sejumlah Pangdam menyayangkan hilangnya dua pos strategis AD.',
        },
      ],
    }),
    2: v({
      track: 2,
      jabatan: () => 'Kepala Staf Angkatan Darat (KASAD)',
      lokasi_kerja: 'Istana Negara & Mabes TNI Cilangkap',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Kursi Wakil Panglima TNI: Pakta Pembagian Proyek atau Rekor Bersih',
        lokasi: 'Mabes TNI Cilangkap',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Cek Rekam Jejak Audit Tiga Kepala Staf',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks:
              'Koalisi Senayan menyodorkan kesepakatan jatah pengadaan apabila Anda bersedia menekan Istana untuk kursi Wakil Panglima.',
          },
        ],
      },
      buildSituation: ({ usia, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nPada usia ${usia} tahun menutup jabatan KASAD, bursa **Wakil Panglima TNI** mengerucut antara Anda, **KSAL Hendra**, dan **KSAU Fadli**. Di luar gedung sidang, pelobi koalisi Senayan menawarkan dukungan suara mutlak dengan syarat jatah komisi alutsista lintas matra diamankan pasca-pelantikan.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tolak pakta pengadaan Senayan dan ajukan rekam jejak bersih serta kesiapan operasi terpadu langsung ke Dewan Pertimbangan.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, integritas: 6, loyalitas_pasukan: 5, dukungan_politik: -1 },
          relasiDeltas: { atasan: 7, sejawat: 3, bawahan: 6 },
          outcomeText:
            'Rekor audit bersih dan keunggulan operasional meyakinkan Presiden di atas manuver blok AL dan AU.',
        },
        {
          kode: 'B',
          teks: 'Teken kesepakatan diam-diam jatah proyek & penempatan jabatan dengan pemimpin koalisi DPR untuk memaksa SK Wakil Panglima.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 8, integritas: -12, loyalitas_pasukan: -6 },
          relasiDeltas: { atasan: 2, sejawat: -7, bawahan: -6 },
          isNepotisme: true,
          blocksPromotion: true,
          addFlag: 'koalisi_jegal_matra',
          outcomeText:
            'Pakta komisi Senayan memicu alarm pengawasan Istana dan menjatuhkan kredibilitas Anda.',
        },
        {
          kode: 'C',
          teks: 'Jamin alokasi staf operasi gabungan yang proporsional bagi AL dan AU melalui lobi konstitusional di Komisi I serta Panglima.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 5, kemampuan_taktis: 4, integritas: 2, loyalitas_pasukan: -2 },
          relasiDeltas: { atasan: 6, sejawat: 4, bawahan: 2 },
          outcomeText:
            'Kesepakatan proporsional menenangkan kecemasan dua matra lain di Senayan.',
        },
        {
          kode: 'D',
          teks: 'Lepaskan dua kursi direktur operasi gabungan kepada AL dan AU sebagai jaminan kesetaraan pengawasan anggaran terpadu.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 6, kemampuan_taktis: 3, integritas: 3, loyalitas_pasukan: -4 },
          relasiDeltas: { atasan: 5, sejawat: 6, bawahan: -3 },
          outcomeText:
            'Keterlibatan langsung AL dan AU di direktori gabungan meredakan kecurigaan finansial antar-matra.',
        },
      ],
    }),
    3: v({
      track: 3,
      jabatan: () => 'Kepala Staf Angkatan Darat (KASAD)',
      lokasi_kerja: 'Istana Negara & Senayan, Jakarta',
      scene: {
        preset: 'ISTANA_PRESIDEN',
        judul: 'Aliansi KSAL-KSAU di Istana: "Bukan Giliran Darat Lagi!"',
        lokasi: 'Istana Negara, Jakarta Pusat',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_meja',
            label: 'Analisis Manuver Blok Maritim-Udara',
            aksi_visual: 'toggle_class',
            target_svg_id: 'meja_kabinet',
            efek_teks:
              'Laksamana Hendra dan Marsekal Fadli menemui Istana bersama untuk mendesak kursi Wakil Panglima dijauhkan dari AD.',
          },
        ],
      },
      buildSituation: ({ usia, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenjelang penutupan masa bakti KASAD di usia ${usia} tahun, **Laksamana Hendra (KSAL)** dan **Marsekal Fadli (KSAU)** membentuk aliansi mendesak Istana dan ketua fraksi DPR agar kursi baru **Wakil Panglima TNI** diserahkan kepada matra laut atau udara demi pemerataan giliran.`,
      choices: [
        {
          kode: 'A',
          teks: 'Bangun lobi konstitusional ke Komisi I dan Panglima TNI dengan garansi pembagian struktur staf gabungan lintas matra yang adil.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 5, kemampuan_taktis: 4, integritas: 2, loyalitas_pasukan: -2 },
          relasiDeltas: { atasan: 6, sejawat: 4, bawahan: 2 },
          outcomeText:
            'Lobi konstitusional memecah kekompakan aliansi penolak tanpa melanggar batas integritas.',
        },
        {
          kode: 'B',
          teks: 'Serahkan dua kursi direktur operasi gabungan ke perwira AL dan AU sebagai kompromi resmi demi suara bulat Dewan Pimpinan.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 6, kemampuan_taktis: 3, integritas: 3, loyalitas_pasukan: -4 },
          relasiDeltas: { atasan: 5, sejawat: 6, bawahan: -3 },
          outcomeText:
            'KSAL dan KSAU melunak melihat jatah komando staf gabungan dibagi rata meski perwira AD agak kecewa.',
        },
        {
          kode: 'C',
          teks: 'Buktikan langsung di hadapan Presiden bahwa kesiapsiagaan operasi terpadu AD-AL-AU paling matang di bawah komando Anda.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, integritas: 5, loyalitas_pasukan: 5, dukungan_politik: -1 },
          relasiDeltas: { atasan: 7, sejawat: 3, bawahan: 6 },
          outcomeText:
            'Kinerja operasional tak terbantahkan membuat Presiden mengesampingkan argumen giliran semata.',
        },
        {
          kode: 'D',
          teks: 'Ikat perjanjian jatah komisi alutsista dengan ketua koalisi parlemen guna mematahkan tekanan KSAL dan KSAU di Istana.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 8, integritas: -12, loyalitas_pasukan: -6 },
          relasiDeltas: { atasan: 2, sejawat: -7, bawahan: -6 },
          isNepotisme: true,
          blocksPromotion: true,
          addFlag: 'koalisi_jegal_matra',
          outcomeText:
            'Tekanan transaksional parlemen memicu kecurigaan Istana terhadap motivasi pencalonan Anda.',
        },
      ],
    }),
    4: v({
      track: 4,
      jabatan: () => 'Kepala Staf Angkatan Darat (KASAD)',
      lokasi_kerja: 'Mabes TNI Cilangkap & Istana Negara',
      scene: {
        preset: 'UPACARA_ISTANA',
        judul: 'Kursi Wakil Panglima TNI: Aspirasi Prajurit vs Tekanan Dua Matra',
        lokasi: 'Mabes TNI Cilangkap',
        mood: 'cerah_resmi',
        hotspots: [
          {
            id: 'hs_barisan',
            label: 'Cek Harapan Prajurit Lintas Angkatan',
            aksi_visual: 'toggle_class',
            target_svg_id: 'barisan_perwira',
            efek_teks:
              'Prajurit membutuhkan Wakil Panglima yang menyatukan komando lapangan, bukan membagi-bagi jabatan demi kompromi.',
          },
        ],
      },
      buildSituation: ({ usia, lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nMenutup pengabdian sebagai KASAD di usia ${usia} tahun, suara para prajurit bawah dan perwira menengah menginginkan sosok **Wakil Panglima TNI** yang tegas mempersatukan tiga angkatan tanpa tunduk pada transaksi politik, sementara **KSAL Hendra** dan **KSAU Fadli** terus menekan Istana soal giliran matra.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tampilkan rekor kepemimpinan terpadu serta perlindungan kesejahteraan prajurit lintas matra tanpa tawar-menawar jabatan politik.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 6, integritas: 5, loyalitas_pasukan: 6, dukungan_politik: -1 },
          relasiDeltas: { atasan: 7, sejawat: 3, bawahan: 7 },
          outcomeText:
            'Dukungan tulus prajurit dan kesiapan strategis meyakinkan Presiden bahwa Anda figur pemersatu yang tepat.',
        },
        {
          kode: 'B',
          teks: 'Lakukan pendekatan diplomatis ke Komisi I DPR dan Panglima petahana dengan menjanjikan keseimbangan peran staf bagi AL-AU.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 5, kemampuan_taktis: 4, integritas: 2, loyalitas_pasukan: -2 },
          relasiDeltas: { atasan: 6, sejawat: 4, bawahan: 2 },
          outcomeText:
            'Pendekatan proporsional menjaga stabilitas organisasi menjelang pengangkatan Wakil Panglima.',
        },
        {
          kode: 'C',
          teks: 'Serahkan dua kursi direktur operasi gabungan kepada AL dan AU agar suara pimpinan matra bulat mendukung Anda.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 6, kemampuan_taktis: 3, integritas: 3, loyalitas_pasukan: -4 },
          relasiDeltas: { atasan: 5, sejawat: 6, bawahan: -3 },
          outcomeText:
            'Pimpinan matra melunak, walau sebagian perwira menengah AD kecewa pos strategis korps terpotong.',
        },
        {
          kode: 'D',
          teks: 'Sepakati barter jabatan dan jatah proyek pengadaan dengan koalisi Senayan untuk mengunci kursi Wakil Panglima.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 8, integritas: -12, loyalitas_pasukan: -7 },
          relasiDeltas: { atasan: 2, sejawat: -7, bawahan: -7 },
          isNepotisme: true,
          blocksPromotion: true,
          addFlag: 'koalisi_jegal_matra',
          outcomeText:
            'Kesepakatan kotor di Senayan segera meruntuhkan wibawa Anda di mata prajurit dan Istana.',
        },
      ],
    }),
  },
};
