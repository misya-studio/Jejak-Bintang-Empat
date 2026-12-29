import type {
  EarnedAwardRecord,
  GameStatus,
  MatraTNI,
  RelasiKomando,
  StatistikPemain,
} from '../types/game';

export type HonorCategory =
  | 'Bintang Kehormatan'
  | 'Satyalancana'
  | 'Tanda Bakti'
  | 'Piagam';

export interface HonorEvalContext {
  jalurAwal: 'PRASPA_LETDA' | 'TARUNA_AKMIL';
  matra?: MatraTNI;
  rankIndex: number;
  usia: number;
  tahun_dinas: string;
  pangkat: string;
  jabatan?: string;
  stats: StatistikPemain;
  relasi: RelasiKomando;
  flags: string[];
  korupsiCount: number;
  nepotismeCount: number;
  promosiTerhambat: boolean;
  statusGame: GameStatus;
}

export interface HonorDefinition {
  id: string;
  nama: string;
  singkat: string;
  kategori: HonorCategory;
  syarat: string;
  deskripsi: string;
  pitaWarna: [string, string, string, string, string];
  bintangPita?: boolean;
  check: (ctx: HonorEvalContext) => boolean;
}

export const HONORS_CATALOG: HonorDefinition[] = [
  {
    id: 'piagam_lembah_tidar',
    nama: 'Piagam Taruna Teladan Lembah Tidar',
    singkat: 'Taruna Teladan',
    kategori: 'Piagam',
    syarat:
      'Lulus jalur Taruna Akmil menjadi Letnan Dua tanpa catatan nepotisme atau menolak lobi penempatan.',
    deskripsi:
      'Penghargaan Akademi Militer atas keteladanan watak, kedisiplinan barak, dan integritas penempatan pertama.',
    pitaWarna: ['#991b1b', '#facc15', '#14532d', '#facc15', '#991b1b'],
    bintangPita: false,
    check: (ctx) =>
      ctx.jalurAwal === 'TARUNA_AKMIL' &&
      ctx.rankIndex >= 3 &&
      ctx.nepotismeCount === 0 &&
      !ctx.flags.includes('relasi_nepotisme_awal') &&
      (ctx.flags.includes('tolak_lobi_akmil') ||
        ctx.flags.includes('akmil_jujur') ||
        !ctx.flags.includes('akmil_tutup')),
  },
  {
    id: 'satyalancana_wira_dharma',
    nama: 'Satyalancana Wira Dharma',
    singkat: 'Wira Dharma',
    kategori: 'Satyalancana',
    syarat:
      'Menjaga kedaulatan pos perbatasan (Pamtas) dengan menindak penyelundup/tambang ilegal tanpa menerima upeti.',
    deskripsi:
      'Dianugerahkan kepada prajurit yang berjasa menegakkan hukum dan pengamanan perbatasan darat NKRI.',
    pitaWarna: ['#1e3a8a', '#facc15', '#15803d', '#facc15', '#1e3a8a'],
    check: (ctx) =>
      (ctx.flags.includes('tegas_penyelundup') ||
        ctx.flags.includes('tutup_tambang_ilegal')) &&
      !ctx.flags.includes('terima_upeti_pamtas') &&
      !ctx.flags.includes('beking_tambang'),
  },
  {
    id: 'satyalancana_kebaktian_sosial',
    nama: 'Satyalancana Kebaktian Sosial',
    singkat: 'Kebaktian Sosial',
    kategori: 'Satyalancana',
    syarat:
      'Memimpin evakuasi kemanusiaan dan menyalurkan bantuan bencana secara bersih di Aceh atau wilayah terdampak.',
    deskripsi:
      'Tanda kehormatan atas pengabdian tulus dalam penanggulangan bencana alam dan penyelamatan warga sipil.',
    pitaWarna: ['#166534', '#f8fafc', '#eab308', '#f8fafc', '#166534'],
    check: (ctx) =>
      (ctx.flags.includes('pahlawan_evakuasi') ||
        (Number(ctx.tahun_dinas) >= 2049 && ctx.rankIndex >= 10 && ctx.stats.loyalitas_pasukan >= 70)) &&
      !ctx.flags.includes('korupsi_bansos_aceh'),
  },
  {
    id: 'satyalancana_dharma_nusa',
    nama: 'Satyalancana Dharma Nusa',
    singkat: 'Dharma Nusa',
    kategori: 'Satyalancana',
    syarat:
      'Berhasil menuntaskan operasi pembebasan sandera atau menjaga stabilitas tempur wilayah dengan TAK ≥ 65.',
    deskripsi:
      'Penghargaan operasi pemulihan keamanan dalam negeri dan keberanian taktis menjaga keutuhan wilayah.',
    pitaWarna: ['#b91c1c', '#f8fafc', '#1d4ed8', '#f8fafc', '#b91c1c'],
    check: (ctx) =>
      (ctx.flags.includes('pembebas_sandera') ||
        (ctx.rankIndex >= 7 && ctx.stats.kemampuan_taktis >= 65)) &&
      !ctx.flags.includes('korupsi_heli_papua'),
  },
  {
    id: 'satyalancana_kesetiaan_8',
    nama: 'Satyalancana Kesetiaan VIII Tahun',
    singkat: 'Kesetiaan VIII Thn',
    kategori: 'Satyalancana',
    syarat:
      'Mengabdi hingga usia ≥ 29 tahun (minimal 8 tahun dinas perwira) dengan Integritas ≥ 55 tanpa korupsi berulang.',
    deskripsi:
      'Tanda kesetiaan delapan tahun dinas militer aktif yang dilaksanakan dengan jujur dan berkelakuan baik.',
    pitaWarna: ['#1d4ed8', '#f8fafc', '#eab308', '#f8fafc', '#1d4ed8'],
    check: (ctx) =>
      ctx.usia >= 29 && ctx.stats.integritas >= 55 && ctx.korupsiCount === 0,
  },
  {
    id: 'tanda_bakti_binter',
    nama: 'Piagam Tanda Bakti Pembinaan Teritorial',
    singkat: 'Bakti Teritorial',
    kategori: 'Tanda Bakti',
    syarat:
      'Menegakkan pembinaan teritorial teladan atau menjaga netralitas TNI pada pilkada dan sengketa warga.',
    deskripsi:
      'Pengakuan komando atas kemanunggalan TNI dengan rakyat serta kenetralan institusi di daerah.',
    pitaWarna: ['#3f6212', '#facc15', '#78350f', '#facc15', '#3f6212'],
    check: (ctx) =>
      (ctx.flags.includes('binter_teladan') ||
        ctx.flags.includes('benteng_netralitas')) &&
      !ctx.flags.includes('langgar_netralitas'),
  },
  {
    id: 'piagam_satya_prajurit',
    nama: 'Tanda Bakti Kesetiaan Prajurit',
    singkat: 'Kesetiaan Pasukan',
    kategori: 'Tanda Bakti',
    syarat:
      'Mencapai Loyalitas Pasukan ≥ 80 dan Kesukaan Bawahan Langsung ≥ 75 secara bersamaan.',
    deskripsi:
      'Penghormatan atas kepemimpinan yang melindungi kesejahteraan dan nyawa prajurit di medan tugas.',
    pitaWarna: ['#14532d', '#fbbf24', '#dc2626', '#fbbf24', '#14532d'],
    check: (ctx) =>
      ctx.stats.loyalitas_pasukan >= 80 && ctx.relasi.bawahan >= 75,
  },
  {
    id: 'satyalancana_kesetiaan_16',
    nama: 'Satyalancana Kesetiaan XVI Tahun',
    singkat: 'Kesetiaan XVI Thn',
    kategori: 'Satyalancana',
    syarat:
      'Mengabdi hingga usia ≥ 38 tahun (minimal 16 tahun dinas) dengan Integritas ≥ 60 dan maksimal 1 catatan ringan.',
    deskripsi:
      'Penghargaan kesetiaan enam belas tahun dinas berkesinambungan sebagai Perwira Menengah TNI AD.',
    pitaWarna: ['#0f172a', '#e2e8f0', '#eab308', '#e2e8f0', '#0f172a'],
    check: (ctx) =>
      ctx.usia >= 38 && ctx.stats.integritas >= 60 && ctx.korupsiCount <= 1,
  },
  {
    id: 'satyalancana_wira_karya',
    nama: 'Satyalancana Wira Karya',
    singkat: 'Wira Karya',
    kategori: 'Satyalancana',
    syarat:
      'Menjaga kemandirian alutsista dan akuntabilitas pembangunan satuan tanpa praktik mark-up pengadaan.',
    deskripsi:
      'Dianugerahkan atas kontribusi nyata memperkuat modernisasi pertahanan dan tata kelola infrastruktur TNI.',
    pitaWarna: ['#0f766e', '#facc15', '#1e3a8a', '#facc15', '#0f766e'],
    check: (ctx) =>
      (ctx.flags.includes('alutsista_mandiri') || ctx.rankIndex >= 9) &&
      !ctx.flags.includes('alutsista_rentan') &&
      !ctx.flags.includes('korupsi_pangkalan_medan') &&
      ctx.stats.integritas >= 62,
  },
  {
    id: 'piagam_keteladanan_keluarga',
    nama: 'Piagam Keteladanan Keluarga & Hidup Bersahaja',
    singkat: 'Hidup Bersahaja',
    kategori: 'Piagam',
    syarat:
      'Melewati krisis biaya kesehatan atau pendidikan keluarga dengan tabungan sendiri/koperasi resmi tanpa menyentuh uang proyek.',
    deskripsi:
      'Penghargaan moral atas keteguhan keluarga prajurit menjaga kehormatan seragam di tengah himpitan kebutuhan hidup.',
    pitaWarna: ['#15803d', '#f8fafc', '#c8a24b', '#f8fafc', '#15803d'],
    bintangPita: false,
    check: (ctx) =>
      ctx.korupsiCount === 0 &&
      (ctx.flags.includes('pengorbanan_keluarga_bersih') ||
        ctx.flags.includes('tolak_amplop_rs')),
  },
  {
    id: 'piagam_integritas_sapta_marga',
    nama: 'Piagam Pengawal Sapta Marga & Anti-Korupsi',
    singkat: 'Anti-Korupsi',
    kategori: 'Piagam',
    syarat:
      'Mencapai pangkat Kolonel ke atas dengan 0 kasus korupsi, 0 nepotisme, dan Integritas ≥ 72.',
    deskripsi:
      'Piagam kehormatan Dewan Kehormatan Perwira atas keteguhan menolak suap dan jalur pintas sepanjang karier.',
    pitaWarna: ['#b45309', '#f8fafc', '#15803d', '#f8fafc', '#b45309'],
    bintangPita: true,
    check: (ctx) =>
      ctx.rankIndex >= 8 &&
      ctx.korupsiCount === 0 &&
      ctx.nepotismeCount === 0 &&
      ctx.stats.integritas >= 72,
  },
  {
    id: 'piagam_ajudan_negara',
    nama: 'Piagam Pengabdian Ajudan & Protokol Kenegaraan',
    singkat: 'Ajudan Negara',
    kategori: 'Piagam',
    syarat:
      'Menjalankan tugas Ajudan Bupati, Ajudan Gubernur, atau Ajudan Presiden RI dengan Integritas ≥ 64 tanpa catatan korupsi.',
    deskripsi:
      'Penghargaan protokoler atas netralitas dan keteguhan menjaga marwah TNI di lingkungan kepala daerah maupun Istana.',
    pitaWarna: ['#7c2d12', '#facc15', '#14532d', '#facc15', '#7c2d12'],
    bintangPita: false,
    check: (ctx) =>
      (ctx.flags.includes('branch_ajudan_presiden') ||
        ctx.flags.includes('branch_ajudan_gubernur') ||
        ctx.flags.includes('branch_ajudan_bupati')) &&
      ctx.stats.integritas >= 64 &&
      ctx.korupsiCount === 0,
  },
  {
    id: 'satyalancana_percepatan_prestasi',
    nama: 'Satyalancana Teladan Percepatan Karier',
    singkat: 'Percepatan Prestasi',
    kategori: 'Satyalancana',
    syarat:
      'Menembus Perwira Tinggi melalui jalur Prestasi Militer atau Ajudan Presiden dengan TAK ≥ 70 dan INT ≥ 66.',
    deskripsi:
      'Tanda kehormatan bagi perwira berprestasi luar biasa yang mampu memimpin jabatan strategis pada usia muda.',
    pitaWarna: ['#15803d', '#facc15', '#0f172a', '#facc15', '#15803d'],
    bintangPita: true,
    check: (ctx) =>
      (ctx.flags.includes('branch_militer_prestasi') ||
        ctx.flags.includes('branch_prestasi_pamen') ||
        ctx.flags.includes('branch_ajudan_presiden')) &&
      ctx.rankIndex >= 9 &&
      ctx.stats.kemampuan_taktis >= 70 &&
      ctx.stats.integritas >= 66,
  },
  {
    id: 'bintang_kartika_eka_paksi',
    nama: 'Bintang Kartika Eka Paksi Nararya',
    singkat: 'Kartika Eka Paksi',
    kategori: 'Bintang Kehormatan',
    syarat:
      'Mencapai Perwira Tinggi (Brigadir Jenderal ke atas) dengan rata-rata 4 pilar ≥ 72 dan Integritas ≥ 68.',
    deskripsi:
      'Bintang kehormatan TNI Angkatan Darat atas pengabdian luar biasa menjaga kehormatan matra darat.',
    pitaWarna: ['#14532d', '#dc2626', '#facc15', '#dc2626', '#14532d'],
    bintangPita: true,
    check: (ctx) => {
      const avg =
        (ctx.stats.integritas +
          ctx.stats.loyalitas_pasukan +
          ctx.stats.kemampuan_taktis +
          ctx.stats.dukungan_politik) /
        4;
      return ctx.rankIndex >= 9 && avg >= 72 && ctx.stats.integritas >= 68;
    },
  },
  {
    id: 'bintang_kartika_eka_paksi_utama',
    nama: 'Bintang Kartika Eka Paksi Utama',
    singkat: 'Kartika Utama',
    kategori: 'Bintang Kehormatan',
    syarat:
      'Mencapai pangkat Jenderal Bintang Empat (Kepala Staf Angkatan Darat / Wakil Panglima TNI) dengan Integritas ≥ 62.',
    deskripsi:
      'Kelas tertinggi bintang kehormatan matra darat bagi pimpinan puncak TNI Angkatan Darat.',
    pitaWarna: ['#14532d', '#facc15', '#dc2626', '#facc15', '#14532d'],
    bintangPita: true,
    check: (ctx) => ctx.rankIndex >= 12 && ctx.stats.integritas >= 62,
  },
  {
    id: 'bintang_yudha_dharma_utama',
    nama: 'Bintang Yudha Dharma Utama & Piagam Panglima TNI',
    singkat: 'Yudha Dharma Utama',
    kategori: 'Bintang Kehormatan',
    syarat:
      'Memenangkan seleksi puncak lintas matra (mengungguli KSAL & KSAU) dan dilantik sebagai Panglima TNI.',
    deskripsi:
      'Tanda kehormatan tertinggi negara yang disematkan Presiden RI pada upacara pelantikan Panglima TNI.',
    pitaWarna: ['#991b1b', '#facc15', '#1e3a8a', '#facc15', '#991b1b'],
    bintangPita: true,
    check: (ctx) =>
      ctx.statusGame === 'MENANG' ||
      Boolean(
        ctx.rankIndex >= 12 &&
          (ctx.jabatan?.toLowerCase().includes('panglima tni') ||
            ctx.jabatan?.toLowerCase().includes('kapolri')) &&
          !ctx.jabatan?.toLowerCase().includes('wakil') &&
          !ctx.jabatan?.toLowerCase().includes('wakapolri') &&
          !ctx.jabatan?.toLowerCase().includes('calon') &&
          !ctx.jabatan?.toLowerCase().includes('kandidat'),
      ),
  },
];

export function findHonorById(id: string): HonorDefinition | undefined {
  return HONORS_CATALOG.find((h) => h.id === id);
}

export function getHonorForMatra(
  def: HonorDefinition,
  matra: MatraTNI = 'TNI AD',
): HonorDefinition {
  if (matra === 'TNI AD') return def;

  if (matra === 'Polri') {
    switch (def.id) {
      case 'piagam_lembah_tidar':
        return {
          ...def,
          nama: 'Piagam Taruna Teladan Akademi Kepolisian (Akpol)',
          syarat:
            'Lulus jalur Taruna Akpol menjadi Ipda tanpa catatan nepotisme atau menolak lobi penempatan.',
          deskripsi:
            'Penghargaan Akademi Kepolisian Candi Baru Semarang atas keteladanan watak bhayangkara dan integritas penempatan pertama.',
        };
      case 'satyalancana_wira_dharma':
        return {
          ...def,
          nama: 'Satyalancana Bhakti Buana & Pengaman Perbatasan',
          singkat: 'Bhakti Buana',
          syarat:
            'Menjaga keamanan wilayah perbatasan dan menindak sindikat penyelundup/tambang ilegal tanpa menerima upeti.',
          deskripsi:
            'Dianugerahkan kepada anggota Polri yang berjasa menegakkan hukum dan pengamanan wilayah perbatasan NKRI.',
        };
      case 'tanda_bakti_binter':
        return {
          ...def,
          nama: 'Piagam Tanda Bakti Binmas & Pemolisian Masyarakat',
          singkat: 'Bakti Binmas',
          syarat:
            'Menegakkan pemolisian humanis teladan atau menjaga netralitas Polri pada pilkada dan sengketa warga.',
          deskripsi:
            'Pengakuan Mabes Polri atas kemitraan erat Polri bersama masyarakat serta kenetralan institusi di daerah.',
        };
      case 'piagam_satya_prajurit':
        return {
          ...def,
          nama: 'Tanda Bakti Kesetiaan Korps Bhayangkara',
          singkat: 'Kesetiaan Anggota',
          syarat:
            'Mencapai Loyalitas Anggota ≥ 80 dan Kesukaan Bawahan Langsung ≥ 75 secara bersamaan.',
          deskripsi:
            'Penghormatan atas kepemimpinan yang melindungi kesejahteraan dan keselamatan personel di lapangan.',
        };
      case 'satyalancana_kesetiaan_16':
        return {
          ...def,
          syarat:
            'Mengabdi hingga usia ≥ 38 tahun (minimal 16 tahun dinas) dengan Integritas ≥ 60 dan maksimal 1 catatan ringan.',
          deskripsi:
            'Penghargaan kesetiaan enam belas tahun dinas berkesinambungan sebagai Perwira Menengah Polri.',
        };
      case 'piagam_integritas_sapta_marga':
        return {
          ...def,
          nama: 'Piagam Pengawal Tribrata, Catur Prasetya & Anti-Korupsi',
          singkat: 'Pengawal Tribrata',
          syarat:
            'Mencapai pangkat Kombes Pol ke atas dengan 0 kasus korupsi, 0 nepotisme, dan Integritas ≥ 72.',
          deskripsi:
            'Piagam kehormatan Dewan Kode Etik Profesi Polri atas keteguhan menolak suap dan jalur pintas sepanjang karier.',
        };
      case 'bintang_kartika_eka_paksi':
        return {
          ...def,
          nama: 'Bintang Bhayangkara Nararya',
          singkat: 'Bhayangkara Nararya',
          syarat:
            'Mencapai Perwira Tinggi Polri (Brigjen Pol ke atas) dengan rata-rata 4 pilar ≥ 72 dan Integritas ≥ 68.',
          deskripsi:
            'Bintang kehormatan Polri atas jasa luar biasa memajukan penegakan hukum, kamtibmas, dan kehormatan korps Bhayangkara.',
          pitaWarna: ['#422006', '#facc15', '#991b1b', '#facc15', '#422006'],
        };
      case 'bintang_kartika_eka_paksi_utama':
        return {
          ...def,
          nama: 'Bintang Bhayangkara Pratama',
          singkat: 'Bhayangkara Pratama',
          syarat:
            'Mencapai pangkat Jenderal Polisi / Pimpinan Teras Trunojoyo (Kabareskrim / Wakapolri) dengan Integritas ≥ 62.',
          deskripsi:
            'Bintang kehormatan tinggi bagi perwira tinggi utama penjaga marwah dan reformasi Kepolisian Negara RI.',
          pitaWarna: ['#422006', '#dc2626', '#facc15', '#dc2626', '#422006'],
        };
      case 'bintang_yudha_dharma_utama':
        return {
          ...def,
          nama: 'Bintang Bhayangkara Utama & Piagam Kapolri RI',
          singkat: 'Bhayangkara Utama',
          syarat:
            'Memenangkan seleksi puncak Trunojoyo (mengungguli Irwasum & Kabaharkam) dan dilantik sebagai Kapolri.',
          deskripsi:
            'Tanda kehormatan tertinggi Polri yang disematkan Presiden RI pada upacara pelantikan Kepala Kepolisian Negara RI.',
          pitaWarna: ['#78350f', '#facc15', '#b91c1c', '#facc15', '#78350f'],
        };
      default:
        return def;
    }
  }

  if (def.id === 'piagam_lembah_tidar') {
    return matra === 'TNI AL'
      ? {
          ...def,
          nama: 'Piagam Taruna Teladan Akademi Angkatan Laut',
          syarat:
            'Lulus jalur Taruna AAL menjadi Letnan Dua tanpa catatan nepotisme atau menolak lobi penempatan.',
          deskripsi:
            'Penghargaan Akademi Angkatan Laut Bumimoro atas keteladanan watak pelaut dan integritas penempatan pertama.',
        }
      : {
          ...def,
          nama: 'Piagam Taruna Teladan Akademi Angkatan Udara',
          syarat:
            'Lulus jalur Taruna AAU menjadi Letnan Dua tanpa catatan nepotisme atau menolak lobi penempatan.',
          deskripsi:
            'Penghargaan Akademi Angkatan Udara Yogyakarta atas keteladanan watak dirgantara dan integritas penempatan pertama.',
        };
  }

  if (def.id === 'bintang_kartika_eka_paksi') {
    return matra === 'TNI AL'
      ? {
          ...def,
          nama: 'Bintang Jalasena Nararya',
          singkat: 'Jalasena Nararya',
          syarat:
            'Mencapai Perwira Tinggi (Laksamana Pertama ke atas) dengan rata-rata 4 pilar ≥ 72 dan Integritas ≥ 68.',
          deskripsi:
            'Bintang kehormatan TNI Angkatan Laut atas pengabdian luar biasa menjaga kehormatan matra laut.',
          pitaWarna: ['#1e3a8a', '#f8fafc', '#facc15', '#f8fafc', '#1e3a8a'],
        }
      : {
          ...def,
          nama: 'Bintang Swa Bhuwana Paksa Nararya',
          singkat: 'Swa Bhuwana Paksa',
          syarat:
            'Mencapai Perwira Tinggi (Marsekal Pertama ke atas) dengan rata-rata 4 pilar ≥ 72 dan Integritas ≥ 68.',
          deskripsi:
            'Bintang kehormatan TNI Angkatan Udara atas pengabdian luar biasa menjaga kedaulatan udara nasional.',
          pitaWarna: ['#0369a1', '#f8fafc', '#facc15', '#f8fafc', '#0369a1'],
        };
  }

  if (def.id === 'bintang_kartika_eka_paksi_utama') {
    return matra === 'TNI AL'
      ? {
          ...def,
          nama: 'Bintang Jalasena Utama',
          singkat: 'Jalasena Utama',
          syarat:
            'Mencapai pangkat Laksamana Bintang Empat (Kepala Staf Angkatan Laut / Wakil Panglima TNI) dengan Integritas ≥ 62.',
          deskripsi:
            'Kelas tertinggi bintang kehormatan matra laut bagi pimpinan puncak TNI Angkatan Laut.',
          pitaWarna: ['#1e3a8a', '#facc15', '#f8fafc', '#facc15', '#1e3a8a'],
        }
      : {
          ...def,
          nama: 'Bintang Swa Bhuwana Paksa Utama',
          singkat: 'Swa Bhuwana Utama',
          syarat:
            'Mencapai pangkat Marsekal Bintang Empat (Kepala Staf Angkatan Udara / Wakil Panglima TNI) dengan Integritas ≥ 62.',
          deskripsi:
            'Kelas tertinggi bintang kehormatan matra udara bagi pimpinan puncak TNI Angkatan Udara.',
          pitaWarna: ['#0369a1', '#facc15', '#f8fafc', '#facc15', '#0369a1'],
        };
  }

  if (def.id === 'bintang_yudha_dharma_utama') {
    const rivalsText = matra === 'TNI AL' ? 'KASAD & KSAU' : 'KASAD & KASAL';
    return {
      ...def,
      syarat: `Memenangkan seleksi puncak lintas matra (mengungguli ${rivalsText}) dan dilantik sebagai Panglima TNI.`,
    };
  }

  return def;
}

export function evaluateEarnedAwards(
  existing: EarnedAwardRecord[],
  ctx: HonorEvalContext,
): {
  allEarned: EarnedAwardRecord[];
  newlyEarned: HonorDefinition[];
} {
  const existingIds = new Set(existing.map((e) => e.id));
  const newlyEarned: HonorDefinition[] = [];
  const allEarned = [...existing];

  for (const honor of HONORS_CATALOG) {
    if (!existingIds.has(honor.id) && honor.check(ctx)) {
      allEarned.push({
        id: honor.id,
        tahun_dinas: ctx.tahun_dinas,
        pangkat: ctx.pangkat,
      });
      newlyEarned.push(honor);
    }
  }

  return { allEarned, newlyEarned };
}
