import type { MatrixVariantSpec, StageExtraVariants } from './types';

function v(spec: MatrixVariantSpec): MatrixVariantSpec {
  return spec;
}

export const SENIOR_Y13_MATRIX_VARIANTS: Record<string, StageExtraVariants> = {
  // =========================================================================
  // TAHUN 2057 (y13 — USIA 57 — WAKIL PANGLIMA TNI -> PANGLIMA TNI)
  // =========================================================================
  y13_c1_wakil_krisis_trimatra: {
    1: v({
      track: 1,
      jabatan: () => 'Wakil Panglima TNI',
      lokasi_kerja: 'Mabes TNI Cilangkap & Gugus Selat Strategis',
      scene: {
        preset: 'LAPANGAN_HUTAN',
        judul: 'Krisis Gugus Kepulauan Terluar: Ego Sektor KSAL & KSAU di Medan Krisis',
        lokasi: 'Pusat Kendali Krisis Perbatasan Nusantara',
        mood: 'darurat_merah',
        hotspots: [
          {
            id: 'hs_radar',
            label: 'Cek Integrasi Radar Pantai, Kapal & Skuadron',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'peta_radar',
            efek_teks:
              'Kapal dan pesawat pengintai asing memancing reaksi terpisah antara armada KSAL dan skuadron KSAU.',
          },
        ],
      },
      buildSituation: ({ actualRank, usia, lokasiKerja, promosiTerhambat, lastOutcomeParagraph }) => {
        const sisa = Math.max(1, 58 - usia);
        const posisi = promosiTerhambat
          ? `Pada usia ${usia} tahun (tersisa ${sisa} tahun), posisi Wakil Panglima Anda tertahan di pangkat ${actualRank}, namun Anda tetap dipanggil ke ruang krisis.`
          : `Sebagai **Wakil Panglima TNI** di ${lokasiKerja} pada usia ${usia} tahun, kendali koordinasi Tri-Matra ada di tangan Anda.`;
        return `${lastOutcomeParagraph}\n\n${posisi}\n\nKrisis memuncak di gugus pulau terluar: gugus kapal dan drone intai asing menembus garis batas. **Laksamana TNI Hendra Prayitno (KSAL)** mengklaim hak eksklusif komando laut dan menolak integrasi radar pantai AD, sedangkan **Marsekal TNI Fadli Gunawan (KSAU)** meminta izin tembakan intersepsi sepihak. Salah langkah berarti bahan serangan menjatuhkan Anda di depan Presiden.`;
      },
      choices: [
        {
          kode: 'A',
          teks: 'Wajibkan satu jaringan radar terpadu AD–AL–AU dan terapkan aturan pelibatan ketat langsung di bawah kendali Wakil Panglima.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 7, integritas: 5, loyalitas_pasukan: 5, dukungan_politik: -2 },
          relasiDeltas: { atasan: 6, sejawat: 2, bawahan: 6 },
          outcomeText:
            'Komando terpadu mengunci pergerakan asing tanpa korban tembak—KSAL dan KSAU terpaksa tunduk pada wibawa koordinasi Anda.',
        },
        {
          kode: 'B',
          teks: 'Buka sel koordinasi operasional langsung dengan panglima armada laut dan komandan skuadron udara sambil melapor berkala ke Presiden.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 5, kemampuan_taktis: 5, integritas: 2, loyalitas_pasukan: -1 },
          relasiDeltas: { atasan: 6, sejawat: 5, bawahan: 2 },
          outcomeText:
            'Satuan operasional di laut-udara-darat bergerak serempak, meski KSAL dan KSAU tersinggung jalurnya dipotong.',
        },
        {
          kode: 'C',
          teks: 'Izinkan intersepsi tembakan peringatan sepihak tanpa menyinkronkan radar laut-darat agar tampak paling tegas di mata nasionalis.',
          risiko_perkiraan: 'Tinggi',
          deltas: { kemampuan_taktis: -7, dukungan_politik: -8, integritas: -4 },
          relasiDeltas: { atasan: -7, sejawat: -6, bawahan: -4 },
          blocksPromotion: true,
          outcomeText:
            'Insiden nyaris salah tembak di tengah kegagalan sinkronisasi membuat KSAL dan KSAU langsung menyalahkan Anda di Istana.',
        },
        {
          kode: 'D',
          teks: 'Tarik baterai rudal pantai 20 mil sembari membuka hotline militer dan membayangi armada asing menggunakan drone pengintai.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 3, integritas: 4, kemampuan_taktis: 2, loyalitas_pasukan: -3 },
          relasiDeltas: { atasan: 4, sejawat: 3, bawahan: -2 },
          outcomeText:
            'Konflik senjata terhindarkan dan diplomat lega, walau garis keras parlemen menilai sikap Anda kurang menggertak.',
        },
      ],
    }),
    2: v({
      track: 2,
      jabatan: () => 'Wakil Panglima TNI',
      lokasi_kerja: 'Mabes TNI Cilangkap, Jakarta Timur',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Krisis Selat Strategis: Cacat Sinkronisasi Sandi & Logistik Tri-Matra',
        lokasi: 'Pusat Komando Operasi Gabungan Cilangkap',
        mood: 'darurat_merah',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Periksa Protokol Sandi & Logistik Amunisi Gabungan',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks:
              'Perbedaan sistem komunikasi antar-angkatan nyaris melumpuhkan respons terpadu di zona krisis.',
          },
        ],
      },
      buildSituation: ({ actualRank, usia, lokasiKerja, promosiTerhambat, lastOutcomeParagraph }) => {
        const prefix = promosiTerhambat
          ? `Bertahan di pangkat ${actualRank} pada usia ${usia} tahun,`
          : `Sebagai **Wakil Panglima TNI** pada usia ${usia} tahun di ${lokasiKerja},`;
        return `${lastOutcomeParagraph}\n\n${prefix} Anda memergoki lubang koordinasi berbahaya saat kapal asing masuk zona krisis: **KSAL Hendra** mengunci data radar fregatnya dari pos pantai AD agar pengadaan radar laut terpisah tetap disetujui, sedangkan **KSAU Fadli** meminta izin tembakan sepihak demi memamerkan keunggulan skuadron tempur.`;
      },
      choices: [
        {
          kode: 'A',
          teks: 'Pegang kendali komando penuh: wajibkan pembukaan satu protokol data radar darat-laut-udara di ruang situasi Wakil Panglima.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 7, integritas: 5, loyalitas_pasukan: 5, dukungan_politik: -2 },
          relasiDeltas: { atasan: 6, sejawat: 2, bawahan: 6 },
          outcomeText:
            'Penyatuan data radar menyelamatkan operasi dari salah sasaran serta menghentikan ego pengadaan terpisah.',
        },
        {
          kode: 'B',
          teks: 'Bentuk sel penghubung teknis langsung bersama komandan kapal & skuadron lapangan sembari memberi laporan objektif ke Presiden.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 5, kemampuan_taktis: 5, integritas: 2, loyalitas_pasukan: -1 },
          relasiDeltas: { atasan: 6, sejawat: 5, bawahan: 2 },
          outcomeText:
            'Koordinasi teknis berjalan mulus meski birokrasi dua kepala staf sempat merasa dilampaui.',
        },
        {
          kode: 'C',
          teks: 'Setujui intersepsi sepihak KSAU tanpa sinkronisasi radar darat-laut agar segera mencetak berita ketegasan.',
          risiko_perkiraan: 'Tinggi',
          deltas: { kemampuan_taktis: -7, dukungan_politik: -8, integritas: -4 },
          relasiDeltas: { atasan: -7, sejawat: -6, bawahan: -4 },
          blocksPromotion: true,
          outcomeText:
            'Ketiadaan sinkronisasi hampir berujung tragedi salah tembak—KSAL & KSAU langsung menuding kegagalan koordinasi Anda.',
        },
        {
          kode: 'D',
          teks: 'Lakukan de-eskalasi melalui hotline militer dan mundurkan baterai pantai 20 mil sementara tetap memantau lewat drone.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 3, integritas: 4, kemampuan_taktis: 2, loyalitas_pasukan: -3 },
          relasiDeltas: { atasan: 4, sejawat: 3, bawahan: -2 },
          outcomeText:
            'Situasi mereda terkendali tanpa letupan senjata meski kelompok keras DPR mengkritik langkah mundur tersebut.',
        },
      ],
    }),
    3: v({
      track: 3,
      jabatan: () => 'Wakil Panglima TNI',
      lokasi_kerja: 'Mabes TNI Cilangkap & Istana Negara',
      scene: {
        preset: 'DAERAH_KONFLIK',
        judul: 'Perang Pengaruh Ruang Operasi: Blok KSAL-KSAU Menjegal Wakil Panglima',
        lokasi: 'Ruang Krisis Mabes TNI Cilangkap',
        mood: 'darurat_merah',
        hotspots: [
          {
            id: 'hs_titik',
            label: 'Cek Peta Pergerakan & Laporan Istana',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'titik_taktis',
            efek_teks:
              'KSAL & KSAU diam-diam mengirim laporan paralel ke Istana bahwa Wakil Panglima gagal menyatukan komando.',
          },
        ],
      },
      buildSituation: ({ actualRank, usia, promosiTerhambat, lastOutcomeParagraph }) => {
        const pos = promosiTerhambat
          ? `Meski tertahan di pangkat ${actualRank},`
          : `Sebagai **Wakil Panglima TNI** berusia ${usia} tahun,`;
        return `${lastOutcomeParagraph}\n\n${pos} krisis Selat Natuna-Sulawesi berubah menjadi panggung politik tingkat tinggi. **KSAL Hendra** dan **KSAU Fadli** sengaja menahan sinkronisasi komando demi mengirim laporan ke Istana bahwa Jenderal berlatar AD tidak cakap memimpin operasi maritim-udara.`;
      },
      choices: [
        {
          kode: 'A',
          teks: 'Hubungkan langsung komandan armada laut, skuadron udara, dan rudal pantai dalam satu saluran koordinasi dengan laporan berkala ke Presiden.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 5, kemampuan_taktis: 5, integritas: 2, loyalitas_pasukan: -1 },
          relasiDeltas: { atasan: 6, sejawat: 5, bawahan: 2 },
          outcomeText:
            'Kinerja lapangan tiga angkatan membuktikan kekompakan nyata dan mematahkan laporan miring KSAL-KSAU ke Istana.',
        },
        {
          kode: 'B',
          teks: 'Ambil alih kendali komando gabungan penuh atas nama Wakil Panglima dan paksakan satu jaringan radar AD–AL–AU.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 7, integritas: 5, loyalitas_pasukan: 5, dukungan_politik: -2 },
          relasiDeltas: { atasan: 6, sejawat: 2, bawahan: 6 },
          outcomeText:
            'Ketegasan komando membubarkan manuver perlawanan dua kepala staf saat krisis berlangsung.',
        },
        {
          kode: 'C',
          teks: 'Setujui tembakan peringatan sepihak KSAU untuk memuaskan opini nasionalis meski radar laut-darat belum terpadu.',
          risiko_perkiraan: 'Tinggi',
          deltas: { kemampuan_taktis: -7, dukungan_politik: -8, integritas: -4 },
          relasiDeltas: { atasan: -7, sejawat: -6, bawahan: -4 },
          blocksPromotion: true,
          outcomeText:
            'Kekacauan koordinasi hampir mencelakakan kapal sendiri dan memberi amunisi sempurna bagi KSAL-KSAU menjatuhkan Anda.',
        },
        {
          kode: 'D',
          teks: 'Buka saluran hotline de-eskalasi militer dan geser baterai pantai 20 mil sementara drone membayangi gerak armada asing.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 3, integritas: 4, kemampuan_taktis: 2, loyalitas_pasukan: -3 },
          relasiDeltas: { atasan: 4, sejawat: 3, bawahan: -2 },
          outcomeText:
            'Krisis mereda tanpa insiden meski sebagian anggota parlemen mempertanyakan sikap lunak Anda.',
        },
      ],
    }),
    4: v({
      track: 4,
      jabatan: () => 'Wakil Panglima TNI',
      lokasi_kerja: 'Mabes TNI Cilangkap, Jakarta Timur',
      scene: {
        preset: 'DAERAH_KONFLIK',
        judul: 'Ancaman Salah Tembak di Selat Strategis: Keselamatan Awak Tiga Matra',
        lokasi: 'Pusat Operasi Gabungan Cilangkap',
        mood: 'darurat_merah',
        hotspots: [
          {
            id: 'hs_suar',
            label: 'Cek Posisi Awak Kapal, Pilot & Baterai Pantai',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'suar_siaga',
            efek_teks:
              'Tanpa satu komando radar, tembakan peringatan berpotensi mengenai kapal patroli maupun baterai sendiri.',
          },
        ],
      },
      buildSituation: ({ actualRank, usia, promosiTerhambat, lastOutcomeParagraph }) => {
        const pos = promosiTerhambat
          ? `Pada usia ${usia} tahun di pangkat ${actualRank},`
          : `Sebagai **Wakil Panglima TNI** berusia ${usia} tahun,`;
        return `${lastOutcomeParagraph}\n\n${pos} nyawa awak KRI, pilot tempur, dan prajurit rudal pantai berada di ujung tanduk akibat pertikaian komando **KSAL Hendra** dan **KSAU Fadli** yang menolak berbagi jaringan radar saat armada asing bermanuver provokatif.`;
      },
      choices: [
        {
          kode: 'A',
          teks: 'Utamakan keselamatan seluruh awak tiga matra: wajibkan satu jaringan radar terpadu dan terapkan aturan pelibatan terukur.',
          risiko_perkiraan: 'Sedang',
          deltas: { kemampuan_taktis: 7, integritas: 5, loyalitas_pasukan: 6, dukungan_politik: -2 },
          relasiDeltas: { atasan: 6, sejawat: 2, bawahan: 7 },
          outcomeText:
            'Tidak satu pun prajurit terancam salah tembak; pasukan lintas angkatan menaruh respek tinggi pada ketegasan Anda.',
        },
        {
          kode: 'B',
          teks: 'Satukan komando awak lapangan laut-udara-darat lewat sel koordinasi langsung sembari melapor terus ke Presiden.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 5, kemampuan_taktis: 5, integritas: 2, loyalitas_pasukan: -1 },
          relasiDeltas: { atasan: 6, sejawat: 5, bawahan: 2 },
          outcomeText:
            'Keselamatan awak terjaga berkat komunikasi langsung antar-komandan sektor, walau KSAL dan KSAU sempat merengut.',
        },
        {
          kode: 'C',
          teks: 'Turunkan ketegangan lewat hotline militer serta tarik mundur baterai pantai 20 mil sementara drone terus memantau.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 3, integritas: 4, kemampuan_taktis: 2, loyalitas_pasukan: -3 },
          relasiDeltas: { atasan: 4, sejawat: 3, bawahan: -2 },
          outcomeText:
            'Risiko benturan senjata berhasil dinolkan, meski kelompok garis keras menilai langkah itu kurang garang.',
        },
        {
          kode: 'D',
          teks: 'Restui tembakan peringatan agresif sepihak demi menunjukkan ketegasan sebelum sinkronisasi radar tuntas.',
          risiko_perkiraan: 'Tinggi',
          deltas: { kemampuan_taktis: -7, dukungan_politik: -8, integritas: -4 },
          relasiDeltas: { atasan: -7, sejawat: -6, bawahan: -5 },
          blocksPromotion: true,
          outcomeText:
            'Nyaris terjadinya insiden salah tembak terhadap prajurit sendiri memicu kemarahan di ruang kendali dan Istana.',
        },
      ],
    }),
  },

  y13_c2_wakil_perang_lobi_kasal_kasau: {
    1: v({
      track: 1,
      jabatan: () => 'Wakil Panglima TNI',
      lokasi_kerja: 'Kompleks Parlemen Senayan & Istana Negara',
      scene: {
        preset: 'ISTANA_PRESIDEN',
        judul: 'Bursa Panglima TNI: Lobi Kaukus Maritim & Dirgantara Melawan Darat',
        lokasi: 'Senayan & Istana Negara, Jakarta',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_nusantara',
            label: 'Cek Peta Kekuatan Kaukus Kepulauan',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'titik_nusantara',
            efek_teks:
              'Taipan pelabuhan menyokong KSAL sementara kartel dirgantara menyokong KSAU untuk menjegal Wakil Panglima AD.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nPertarungan memperebutkan kursi **Panglima TNI** memuncak. **Laksamana TNI Hendra (KSAL)** menggerakkan kaukus maritim dengan slogan Poros Maritim Nusantara, sementara **Marsekal TNI Fadli (KSAU)** menggalang jaringan industri dirgantara menolak dominasi Angkatan Darat. Di saat bersamaan, koalisi ketua fraksi Senayan menawarkan kontrak dana taktis Rp 6 miliar dan jaminan pengesahan DPR asal Anda menyetujui jatah proyek alutsista serta perwira titipan.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tolak kontrak Rp 6 miliar; tegaskan Panglima TNI harus dipilih berdasar rekam jejak komando terpadu Nusantara tanpa barter proyek.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 8, loyalitas_pasukan: 6, kemampuan_taktis: 4, dukungan_politik: -4 },
          relasiDeltas: { atasan: 6, sejawat: 2, bawahan: 7 },
          addFlag: 'meritokrasi_murni',
          outcomeText:
            'Ketegasan menolak transaksi Rp 6 miliar memikat simpati rakyat dan prajurit, walau ketua fraksi berbalik menjegal.',
        },
        {
          kode: 'B',
          teks: 'Rangkul perwira senior AL dan AU dengan pakta transparan pembagian anggaran modernisasi Nusantara di hadapan Komisi I.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 6, kemampuan_taktis: 5, integritas: 3, loyalitas_pasukan: -2 },
          relasiDeltas: { atasan: 6, sejawat: 6, bawahan: 2 },
          outcomeText:
            'Keterbukaan anggaran memecah blokade kaukus maritim-dirgantara di DPR, walau perwira darat merasa porsi AD mengecil.',
        },
        {
          kode: 'C',
          teks: 'Terima dana taktis Rp 6 miliar dan tandatangani pembagian jatah proyek untuk mengunci suara Senayan melawan KSAL dan KSAU.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 10, integritas: -14, loyalitas_pasukan: -8 },
          relasiDeltas: { atasan: 4, sejawat: -8, bawahan: -9 },
          saldoDelta: 6_000_000_000,
          isKorupsi: true,
          isNepotisme: true,
          blocksPromotion: true,
          addFlag: 'koalisi_jegal_matra',
          outcomeText:
            'Uang Rp 6 miliar dan suara koalisi terkunci, tetapi bau transaksi kotor memicu kemarahan prajurit bawah.',
        },
        {
          kode: 'D',
          teks: 'Ajukan pakta giliran terhormat di depan Presiden: komitmen menyiapkan suksesi Panglima dari AL atau AU setelah satu masa bakti.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 5, integritas: 4, kemampuan_taktis: 3, loyalitas_pasukan: -2 },
          relasiDeltas: { atasan: 6, sejawat: 5, bawahan: 1 },
          outcomeText:
            'Janji rotasi yang bermartabat melunakkan penolakan AL dan AU meski loyalis darat merasa Anda terlalu cepat mengalah.',
        },
      ],
    }),
    2: v({
      track: 2,
      jabatan: () => 'Wakil Panglima TNI',
      lokasi_kerja: 'Kompleks Parlemen Senayan & Istana Negara',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Dana Taktis Rp 6 Miliar & Barter Proyek Alutsista Menuju Panglima',
        lokasi: 'Jakarta Pusat — Ruang Pertemuan Koalisi & Cilangkap',
        mood: 'darurat_merah',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Periksa Draf Pembagian Jatah Kontrak Senayan',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks:
              'Konsorsium dan ketua fraksi menawarkan Rp 6 miliar serta pengesahan mulus dengan barter kontrak alutsista.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nDi tengah kepungan kampanye **KSAL Hendra** (disokong taipan pelabuhan) dan **KSAU Fadli** (disokong kartel dirgantara), delegasi ketua fraksi Senayan mendatangi Anda membawa draf kesepakatan resmi: dana taktis Rp 6 miliar dan pengesahan bulat Panglima TNI—asal pembagian kontrak alutsista pasca-pelantikan diteken malam ini.`,
      choices: [
        {
          kode: 'A',
          teks: 'Sobek draf barter Rp 6 miliar; nyatakan di depan Presiden bahwa pengadaan alutsista Panglima hanya mengikuti audit terbuka tanpa calo.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 8, loyalitas_pasukan: 6, kemampuan_taktis: 4, dukungan_politik: -4 },
          relasiDeltas: { atasan: 6, sejawat: 2, bawahan: 7 },
          addFlag: 'meritokrasi_murni',
          outcomeText:
            'Penolakan tegas terhadap uang kotor memperkuat wibawa moral Anda meski para ketua fraksi melancarkan serangan balik.',
        },
        {
          kode: 'B',
          teks: 'Buka pakta transparansi anggaran modernisasi lintas matra langsung di hadapan Komisi I DPR untuk merangkul kubu AL dan AU.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 6, kemampuan_taktis: 5, integritas: 3, loyalitas_pasukan: -2 },
          relasiDeltas: { atasan: 6, sejawat: 6, bawahan: 2 },
          outcomeText:
            'Transparansi lintas matra membubarkan aliansi penjegalan KSAL-KSAU tanpa mengorbankan anggaran negara.',
        },
        {
          kode: 'C',
          teks: 'Tanda tangani kesepakatan barter proyek dan terima dana taktis Rp 6 miliar demi mematahkan manuver KSAL serta KSAU.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 10, integritas: -14, loyalitas_pasukan: -8 },
          relasiDeltas: { atasan: 4, sejawat: -8, bawahan: -9 },
          saldoDelta: 6_000_000_000,
          isKorupsi: true,
          isNepotisme: true,
          blocksPromotion: true,
          addFlag: 'koalisi_jegal_matra',
          outcomeText:
            'Dana Rp 6 miliar menambah kekayaan drastis, namun kesepakatan kotor itu menghancurkan kepercayaan prajurit bawah.',
        },
        {
          kode: 'D',
          teks: 'Tawarkan komitmen tertulis rotasi Panglima TNI berikutnya kepada matra AL atau AU di depan Presiden tanpa barter proyek.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 5, integritas: 4, kemampuan_taktis: 3, loyalitas_pasukan: -2 },
          relasiDeltas: { atasan: 6, sejawat: 5, bawahan: 1 },
          outcomeText:
            'Komitmen rotasi yang adil meredakan ketegangan matra tanpa melibatkan dana gelap sepeser pun.',
        },
      ],
    }),
    3: v({
      track: 3,
      jabatan: () => 'Wakil Panglima TNI',
      lokasi_kerja: 'Kompleks Parlemen Senayan & Istana Negara',
      scene: {
        preset: 'ISTANA_PRESIDEN',
        judul: 'Koalisi Tiga Penjuru: Oligarki Senayan vs Blok Maritim-Dirgantara',
        lokasi: 'Senayan, Jakarta Pusat',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_meja',
            label: 'Hitung Peta Suara Fraksi Komisi I',
            aksi_visual: 'toggle_class',
            target_svg_id: 'meja_kabinet',
            efek_teks:
              'Persaingan Panglima TNI kini menjadi adu kekuatan koalisi politik antar-matra di DPR.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nLobi memuncak ke level koalisi partai: **KSAL Hendra** mengunci dukungan kaukus maritim, **KSAU Fadli** mengandalkan lobi dirgantara, dan pimpinan fraksi Senayan menawarkan paket suara mayoritas disertai Rp 6 miliar kepada Anda bila mau meneken pembagian kontrak proyek serta pos strategis.`,
      choices: [
        {
          kode: 'A',
          teks: 'Pecah kepungan KSAL-KSAU dengan pakta profesional pembagian pagu modernisasi yang transparan di rapat Komisi I DPR.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 6, kemampuan_taktis: 5, integritas: 3, loyalitas_pasukan: -2 },
          relasiDeltas: { atasan: 6, sejawat: 6, bawahan: 2 },
          outcomeText:
            'Suara moderat di Komisi I berbalik mendukung formula transparan Anda meski prajurit AD merasa jatah darat terkompromi.',
        },
        {
          kode: 'B',
          teks: 'Kunci suara fraksi mayoritas dengan menerima paket Rp 6 miliar dan janji proyek konsorsium untuk menjegal rival AL-AU.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 10, integritas: -14, loyalitas_pasukan: -8 },
          relasiDeltas: { atasan: 4, sejawat: -8, bawahan: -9 },
          saldoDelta: 6_000_000_000,
          isKorupsi: true,
          isNepotisme: true,
          blocksPromotion: true,
          addFlag: 'koalisi_jegal_matra',
          outcomeText:
            'Suara Senayan dan Rp 6 miliar terkunci di belakang Anda, tetapi reaksi keras prajurit mengancam legitimasi komando.',
        },
        {
          kode: 'C',
          teks: 'Ajukan pakta giliran terhormat kepada Presiden untuk merotasi Panglima berikutnya ke matra AL atau AU pasca-reformasi.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 5, integritas: 4, kemampuan_taktis: 3, loyalitas_pasukan: -2 },
          relasiDeltas: { atasan: 6, sejawat: 5, bawahan: 1 },
          outcomeText:
            'Solusi negarawan meredakan persaingan matra di Istana walau loyalis darat sempat kecewa.',
        },
        {
          kode: 'D',
          teks: 'Tolak uang Rp 6 miliar dan tegaskan kepada Presiden bahwa Panglima TNI harus berdiri di atas rekam jejak murni bebas transaksi.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 8, loyalitas_pasukan: 6, kemampuan_taktis: 4, dukungan_politik: -4 },
          relasiDeltas: { atasan: 6, sejawat: 2, bawahan: 7 },
          addFlag: 'meritokrasi_murni',
          outcomeText:
            'Keberanian menolak kartel Senayan mengundang simpati publik dan pasukan walau pelobi berbalik melawan Anda.',
        },
      ],
    }),
    4: v({
      track: 4,
      jabatan: () => 'Wakil Panglima TNI',
      lokasi_kerja: 'Mabes TNI Cilangkap & Senayan',
      scene: {
        preset: 'UPACARA_ISTANA',
        judul: 'Martabat Korps Prajurit di Tengah Perang Lobi Bursa Panglima',
        lokasi: 'Mabes TNI Cilangkap & Senayan',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_barisan',
            label: 'Dengar Suara Prajurit Tiga Matra',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'barisan_perwira',
            efek_teks:
              'Prajurit di seluruh angkatan kecewa melihat kursi Panglima TNI diperdagangkan oleh lobi pengusaha dan fraksi.',
          },
        ],
      },
      buildSituation: ({ lastOutcomeParagraph }) =>
        `${lastOutcomeParagraph}\n\nKabar perang lobi antara kaukus maritim penyokong **KSAL**, kartel dirgantara penyokong **KSAU**, serta tawaran dana taktis Rp 6 miliar dari koalisi Senayan kepada Anda sampai ke telinga para prajurit lapangan. Mereka menanti sikap bermartabat seorang calon Panglima.`,
      choices: [
        {
          kode: 'A',
          teks: 'Tolak Rp 6 miliar secara terbuka dan tegaskan di depan Presiden bahwa Panglima TNI mengabdi pada prajurit serta negara, bukan makelar proyek.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 8, loyalitas_pasukan: 7, kemampuan_taktis: 4, dukungan_politik: -4 },
          relasiDeltas: { atasan: 6, sejawat: 2, bawahan: 8 },
          addFlag: 'meritokrasi_murni',
          outcomeText:
            'Prajurit AD, AL, dan AU bersorak bangga atas integritas Anda meski fraksi penguasa Senayan langsung berbalik arah.',
        },
        {
          kode: 'B',
          teks: 'Rangkul perwira operasional tiga matra lewat komitmen pembagian anggaran modernisasi alutsista dan kesejahteraan yang transparan di Komisi I.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 6, kemampuan_taktis: 5, integritas: 3, loyalitas_pasukan: -2 },
          relasiDeltas: { atasan: 6, sejawat: 6, bawahan: 2 },
          outcomeText:
            'Rencana transparan meredam kegelisahan prajurit dan memecah blokade kaukus matra di DPR.',
        },
        {
          kode: 'C',
          teks: 'Usulkan pakta giliran terhormat kepada Presiden agar periode berikutnya memberi kesempatan bagi perwira bersih AL atau AU.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 5, integritas: 4, kemampuan_taktis: 3, loyalitas_pasukan: -2 },
          relasiDeltas: { atasan: 6, sejawat: 5, bawahan: 1 },
          outcomeText:
            'Persaudaraan tiga matra kembali tenang di bawah janji rotasi terhormat.',
        },
        {
          kode: 'D',
          teks: 'Ambil dana Rp 6 miliar dan janjikan kursi serta proyek strategis untuk mematahkan blokade KSAL-KSAU di Senayan.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 10, integritas: -14, loyalitas_pasukan: -9 },
          relasiDeltas: { atasan: 4, sejawat: -8, bawahan: -9 },
          saldoDelta: 6_000_000_000,
          isKorupsi: true,
          isNepotisme: true,
          blocksPromotion: true,
          addFlag: 'koalisi_jegal_matra',
          outcomeText:
            'Penerimaan uang Rp 6 miliar memicu kekecewaan mendalam di seluruh kesatuan lapangan.',
        },
      ],
    }),
  },

  y13_c3_sidang_panglima_tni: {
    1: v({
      track: 1,
      jabatan: () => 'Wakil Panglima TNI / Kandidat Panglima TNI',
      lokasi_kerja: 'Istana Negara, Jakarta Pusat',
      scene: {
        preset: 'ISTANA_PRESIDEN',
        judul: 'Sidang Penentuan Panglima TNI: Visi Pertahanan Kepulauan Nusantara',
        lokasi: 'Ruang Garuda, Istana Negara',
        mood: 'cerah_resmi',
        hotspots: [
          {
            id: 'hs_nusantara',
            label: 'Paparkan Gelar Pertahanan Pulau Terluar Terpadu',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'titik_nusantara',
            efek_teks:
              'Presiden menimbang kesiapan pertahanan seluruh wilayah Nusantara antara Anda, KSAL, dan KSAU.',
          },
        ],
      },
      buildSituation: ({ actualRank, usia, promosiTerhambat, korupsiCount, nepotismeCount, lastOutcomeParagraph }) => {
        const rankSummary =
          actualRank === 'Jenderal'
            ? promosiTerhambat
              ? `Pada usia ${usia} tahun, meski berpangkat Jenderal, jabatan Wakil Panglima Anda sempat terhambat dinamika rivalitas.`
              : `Sebagai Jenderal Bintang Empat berusia ${usia} tahun (eks KASAD & Wakil Panglima), Anda duduk sejajar dengan Laksamana KSAL dan Marsekal KSAU di sidang penentuan terakhir.`
            : `Pada usia ${usia} tahun menuju batas pensiun 58, pangkat Anda masih tertahan di ${actualRank}.`;
        const recordSummary =
          korupsiCount > 0 || nepotismeCount > 0 || promosiTerhambat
            ? 'Dewan menelaah ketat catatan hambatan, riwayat keuangan, dan perseteruan Anda dengan KSAL serta KSAU.'
            : 'Dewan mencatat rekam jejak Anda bersih tanpa noda korupsi maupun nepotisme sepanjang pengabdian.';
        return `${lastOutcomeParagraph}\n\n${rankSummary}\n\n${recordSummary} Di hadapan Presiden RI—menyaksikan tatapan dingin KSAL dan KSAU—Anda memaparkan visi penutup pertahanan kepulauan Nusantara sebelum Keppres Panglima TNI ditetapkan.`;
      },
      choices: [
        {
          kode: 'A',
          teks: 'Paparkan doktrin Perisai Tri-Matra Nusantara: penyatuan pertahanan pulau terluar darat-laut-udara yang bersih tanpa kompromi politik.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 6, loyalitas_pasukan: 6, kemampuan_taktis: 5, dukungan_politik: -2 },
          relasiDeltas: { atasan: 7, sejawat: 3, bawahan: 6 },
          outcomeText:
            'Visi pertahanan kepulauan terpadu menjawab tuntas keraguan KSAL dan KSAU secara bermartabat.',
        },
        {
          kode: 'B',
          teks: 'Tekankan jaminan stabilitas komando kepulauan, diplomasi maritim-udara, dan sinergi penuh bersama Parlemen.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 6, kemampuan_taktis: 4, integritas: 2, loyalitas_pasukan: -1 },
          relasiDeltas: { atasan: 7, sejawat: 4, bawahan: 2 },
          outcomeText:
            'Paparan diplomatis meyakinkan Istana serta Senayan atas kesiapan Anda menjaga stabilitas nasional.',
        },
        {
          kode: 'C',
          teks: 'Aktifkan kesepakatan tertutup oligarki-parlemen dengan jaminan proyek Rp 3,5 miliar agar Presiden menyingkirkan KSAL dan KSAU.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 8, integritas: -14, loyalitas_pasukan: -7 },
          relasiDeltas: { atasan: 2, sejawat: -8, bawahan: -8 },
          saldoDelta: 3_500_000_000,
          isKorupsi: true,
          isNepotisme: true,
          blocksPromotion: true,
          addFlag: 'koalisi_jegal_matra',
          outcomeText:
            'Tekanan uang Rp 3,5 miliar mengguncang sidang penentuan—menjadi ujian akhir apakah beking politik mampu mengalahkan noda moral.',
        },
        {
          kode: 'D',
          teks: 'Usulkan Dewan Pertahanan Presiden bersama KSAL dan KSAU dengan hak verifikasi silang atas gelar operasi serta anggaran tiap matra.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 4, kemampuan_taktis: 4, integritas: 4, loyalitas_pasukan: -3 },
          relasiDeltas: { atasan: 6, sejawat: 6, bawahan: -1 },
          outcomeText:
            'Skema pengawasan kolektif meredakan kecemasan KSAL dan KSAU walau kewenangan tunggal Panglima agak terbagi.',
        },
      ],
    }),
    2: v({
      track: 2,
      jabatan: () => 'Wakil Panglima TNI / Kandidat Panglima TNI',
      lokasi_kerja: 'Istana Negara, Jakarta Pusat',
      scene: {
        preset: 'RUANG_ATASAN',
        judul: 'Sidang Penentuan Panglima TNI: Audit Terakhir & Pakta Transparansi',
        lokasi: 'Ruang Garuda, Istana Negara',
        mood: 'wibawa_komando',
        hotspots: [
          {
            id: 'hs_berkas',
            label: 'Tinjau Berkas Bersih & Peta Pengadaan Tri-Matra',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'berkas_intel',
            efek_teks:
              'Presiden membandingkan kebersihan LHKPN dan rencana efisiensi alutsista tiga kandidat puncak.',
          },
        ],
      },
      buildSituation: ({ actualRank, usia, promosiTerhambat, korupsiCount, nepotismeCount, lastOutcomeParagraph }) => {
        const rankSummary =
          actualRank === 'Jenderal'
            ? promosiTerhambat
              ? `Pada usia ${usia} tahun sebagai Jenderal yang sempat terhambat, ini kesempatan final menandingi KSAL dan KSAU.`
              : `Sebagai Jenderal Bintang Empat berusia ${usia} tahun, Anda berhadapan langsung dengan KSAL dan KSAU di hadapan Presiden.`
            : `Pada usia ${usia} tahun, pangkat Anda masih tertahan di ${actualRank} saat menghadiri sidang final.`;
        const recordSummary =
          korupsiCount > 0 || nepotismeCount > 0 || promosiTerhambat
            ? 'Tim verifikasi Keppres menyoroti riwayat proyek bermasalah, hambatan dinas, dan gesekan antar-matra.'
            : 'Laporan audit menyatakan rekam jejak keuangan dan pengadaan Anda bersih hingga tahap puncak.';
        return `${lastOutcomeParagraph}\n\n${rankSummary}\n\n${recordSummary} Di hadapan Presiden RI, KSAL, dan KSAU, sikap akhir Anda atas tata kelola anggaran modernisasi menjadi penentu Keppres Panglima TNI.`;
      },
      choices: [
        {
          kode: 'A',
          teks: 'Ajukan komitmen audit terbuka alutsista tiga matra, penghentian calo proyek, dan penguatan kesejahteraan seluruh prajurit.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 7, loyalitas_pasukan: 6, kemampuan_taktis: 5, dukungan_politik: -2 },
          relasiDeltas: { atasan: 7, sejawat: 3, bawahan: 6 },
          outcomeText:
            'Komitmen transparansi total memancarkan wibawa bersih di hadapan Presiden serta kedua rival angkatan.',
        },
        {
          kode: 'B',
          teks: 'Bentuk Dewan Verifikasi Silang bersama KSAL dan KSAU guna menjamin keadilan anggaran modernisasi lintas angkatan.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 4, kemampuan_taktis: 4, integritas: 4, loyalitas_pasukan: -3 },
          relasiDeltas: { atasan: 6, sejawat: 6, bawahan: -1 },
          outcomeText:
            'Jaminan verifikasi silang membuat KSAL dan KSAU menerima komando Anda dengan lebih tenang.',
        },
        {
          kode: 'C',
          teks: 'Teken kesepakatan proyek tertutup koalisi oligarki (+Rp 3,5 M) untuk menekan Presiden agar menyingkirkan kandidat AL-AU.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 8, integritas: -14, loyalitas_pasukan: -7 },
          relasiDeltas: { atasan: 2, sejawat: -8, bawahan: -8 },
          saldoDelta: 3_500_000_000,
          isKorupsi: true,
          isNepotisme: true,
          blocksPromotion: true,
          addFlag: 'koalisi_jegal_matra',
          outcomeText:
            'Kesepakatan Rp 3,5 miliar menekan jalannya sidang, memicu pertaruhan ekstrem antara patronase politik dan etika militer.',
        },
        {
          kode: 'D',
          teks: 'Tekankan kesinambungan program strategis pertahanan, diplomasi regional, dan harmonisasi kerja bersama Komisi I DPR.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 6, kemampuan_taktis: 4, integritas: 2, loyalitas_pasukan: -1 },
          relasiDeltas: { atasan: 7, sejawat: 4, bawahan: 2 },
          outcomeText:
            'Sikap konstruktif meyakinkan Presiden dan parlemen mengenai kelancaran agenda pertahanan negara.',
        },
      ],
    }),
    3: v({
      track: 3,
      jabatan: () => 'Wakil Panglima TNI / Kandidat Panglima TNI',
      lokasi_kerja: 'Istana Negara, Jakarta Pusat',
      scene: {
        preset: 'ISTANA_PRESIDEN',
        judul: 'Sidang Penentuan Panglima TNI: Manuver Terakhir Tiga Matra di Istana',
        lokasi: 'Ruang Garuda, Istana Negara',
        mood: 'tegang_malam',
        hotspots: [
          {
            id: 'hs_meja',
            label: 'Cek Peta Sikap Akhir Presiden, KSAL & KSAU',
            aksi_visual: 'toggle_class',
            target_svg_id: 'meja_kabinet',
            efek_teks:
              'Presiden mengambil keputusan final antara konsolidasi profesional, pembagian kekuasaan matra, atau tekanan koalisi DPR.',
          },
        ],
      },
      buildSituation: ({ actualRank, usia, promosiTerhambat, korupsiCount, nepotismeCount, lastOutcomeParagraph }) => {
        const rankSummary =
          actualRank === 'Jenderal'
            ? promosiTerhambat
              ? `Pada usia ${usia} tahun, meski bintang empat di pundak, posisi Anda sempat terguncang manuver faksi.`
              : `Sebagai Jenderal Bintang Empat (usia ${usia} tahun), Anda duduk di meja penentuan final bersebelahan dengan Laksamana KSAL dan Marsekal KSAU.`
            : `Pada usia ${usia} tahun, pangkat Anda masih tertahan di ${actualRank} saat Keppres Panglima TNI segera diputuskan.`;
        const recordSummary =
          korupsiCount > 0 || nepotismeCount > 0 || promosiTerhambat
            ? 'Istana dan DPR menimbang rekam jejak politik, catatan audit, serta tensi Anda dengan KSAL dan KSAU.'
            : 'Rekam jejak bebas skandal memberi Anda posisi tawar terhormat di tengah persaingan politik tiga angkatan.';
        return `${lastOutcomeParagraph}\n\n${rankSummary}\n\n${recordSummary} Sebelum Presiden menandatangani Keppres Pengangkatan Panglima TNI, Anda menyampaikan pernyataan penutup di hadapan dua rival angkatan.`;
      },
      choices: [
        {
          kode: 'A',
          teks: 'Garansi stabilitas komando lintas angkatan, diplomasi pertahanan maritim-udara, dan kerja sama erat bersama Parlemen.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 6, kemampuan_taktis: 4, integritas: 2, loyalitas_pasukan: -1 },
          relasiDeltas: { atasan: 7, sejawat: 4, bawahan: 2 },
          outcomeText:
            'Keseimbangan pesan politik dan keamanan Anda langsung menangkap perhatian Presiden.',
        },
        {
          kode: 'B',
          teks: 'Gerakkan kesepakatan tertutup koalisi oligarki-Senayan (+Rp 3,5 M) untuk menekan Istana agar meminggirkan KSAL dan KSAU.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 8, integritas: -14, loyalitas_pasukan: -7 },
          relasiDeltas: { atasan: 2, sejawat: -8, bawahan: -8 },
          saldoDelta: 3_500_000_000,
          isKorupsi: true,
          isNepotisme: true,
          blocksPromotion: true,
          addFlag: 'koalisi_jegal_matra',
          outcomeText:
            'Tekanan koalisi Rp 3,5 miliar mengguncang meja sidang tepat sebelum pena Keppres disentuh Presiden.',
        },
        {
          kode: 'C',
          teks: 'Paparkan doktrin Tri-Matra Terpadu Nusantara yang bersih tanpa transaksi politik serta perlindungan prajurit tiga angkatan.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 6, loyalitas_pasukan: 6, kemampuan_taktis: 5, dukungan_politik: -2 },
          relasiDeltas: { atasan: 7, sejawat: 3, bawahan: 6 },
          outcomeText:
            'Pernyataan bersih berwibawa membungkam kasak-kusuk transaksi politik di ruang sidang.',
        },
        {
          kode: 'D',
          teks: 'Usulkan tata kelola kolektif Dewan Pertahanan bersama KSAL dan KSAU untuk verifikasi silang prioritas modernisasi.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 4, kemampuan_taktis: 4, integritas: 4, loyalitas_pasukan: -3 },
          relasiDeltas: { atasan: 6, sejawat: 6, bawahan: -1 },
          outcomeText:
            'Struktur kolaboratif meredam ketakutan KSAL dan KSAU atas dominasi tunggal matra darat.',
        },
      ],
    }),
    4: v({
      track: 4,
      jabatan: () => 'Wakil Panglima TNI / Kandidat Panglima TNI',
      lokasi_kerja: 'Istana Negara, Jakarta Pusat',
      scene: {
        preset: 'UPACARA_ISTANA',
        judul: 'Sidang Penentuan Panglima TNI: Sumpah Prajurit di Gerbang Keppres',
        lokasi: 'Ruang Garuda, Istana Negara',
        mood: 'cerah_resmi',
        hotspots: [
          {
            id: 'hs_bintang',
            label: 'Tinjau Tongkat Komando Panglima TNI',
            aksi_visual: 'pulse_highlight',
            target_svg_id: 'bintang_pangkat',
            efek_teks:
              'Apakah Anda mengakhiri karier sebagai Panglima TNI yang dicintai prajurit atau terjebak kompromi elit?',
          },
        ],
      },
      buildSituation: ({ actualRank, usia, promosiTerhambat, korupsiCount, nepotismeCount, lastOutcomeParagraph }) => {
        const rankSummary =
          actualRank === 'Jenderal'
            ? promosiTerhambat
              ? `Pada usia ${usia} tahun, meski Jenderal, langkah menuju puncak sempat tersendat dinamika rivalitas.`
              : `Sebagai Jenderal Bintang Empat berusia ${usia} tahun, Anda menatap tongkat komando Panglima TNI berhadapan langsung dengan KSAL dan KSAU.`
            : `Pada usia ${usia} tahun, pangkat Anda masih tertahan di ${actualRank} saat sidang akhir berlangsung.`;
        const recordSummary =
          korupsiCount > 0 || nepotismeCount > 0 || promosiTerhambat
            ? 'Dewan menguji apakah Anda masih layak dipercaya prajurit maupun pimpinan negara di tengah riwayat hambatan.'
            : 'Seluruh prajurit dan publik menanti keteladanan bersih Anda menutup perjalanan pengabdian hingga puncak tertinggi.';
        return `${lastOutcomeParagraph}\n\n${rankSummary}\n\n${recordSummary} Di hadapan Presiden RI, Laksamana KSAL, dan Marsekal KSAU, Anda mengucapkan pidato pertanggungjawaban moral terakhir.`;
      },
      choices: [
        {
          kode: 'A',
          teks: 'Persembahkan doktrin Tri-Matra Nusantara yang memuliakan hak prajurit lapangan, audit alutsista bersih, dan kesetiaan pada rakyat.',
          risiko_perkiraan: 'Sedang',
          deltas: { integritas: 6, loyalitas_pasukan: 7, kemampuan_taktis: 5, dukungan_politik: -2 },
          relasiDeltas: { atasan: 7, sejawat: 3, bawahan: 7 },
          outcomeText:
            'Ketulusan membela prajurit dan profesionalisme Tri-Matra menggema kuat di ruang sidang Istana.',
        },
        {
          kode: 'B',
          teks: 'Buka ruang verifikasi silang bersama KSAL dan KSAU dalam Dewan Pertahanan agar tidak ada matra merasa ditinggalkan.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 4, kemampuan_taktis: 4, integritas: 4, loyalitas_pasukan: -3 },
          relasiDeltas: { atasan: 6, sejawat: 6, bawahan: -1 },
          outcomeText:
            'Semangat persaudaraan lintas matra meringankan resistensi kedua kepala staf rival.',
        },
        {
          kode: 'C',
          teks: 'Pastikan jaminan stabilitas komando lintas angkatan, diplomasi pertahanan regional, dan sinergi penuh dengan Parlemen.',
          risiko_perkiraan: 'Sedang',
          deltas: { dukungan_politik: 6, kemampuan_taktis: 4, integritas: 2, loyalitas_pasukan: -1 },
          relasiDeltas: { atasan: 7, sejawat: 4, bawahan: 2 },
          outcomeText:
            'Komitmen stabilitas kenegaraan meyakinkan Presiden serta pimpinan parlemen.',
        },
        {
          kode: 'D',
          teks: 'Paksa pengesahan lewat kesepakatan oligarki-Senayan (+Rp 3,5 M) demi menyalip KSAL dan KSAU di menit penghabisan.',
          risiko_perkiraan: 'Tinggi',
          deltas: { dukungan_politik: 8, integritas: -14, loyalitas_pasukan: -8 },
          relasiDeltas: { atasan: 2, sejawat: -8, bawahan: -8 },
          saldoDelta: 3_500_000_000,
          isKorupsi: true,
          isNepotisme: true,
          blocksPromotion: true,
          addFlag: 'koalisi_jegal_matra',
          outcomeText:
            'Langkah nekat Rp 3,5 miliar di menit akhir mempertaruhkan seluruh kehormatan pengabdian panjang Anda.',
        },
      ],
    }),
  },
};
