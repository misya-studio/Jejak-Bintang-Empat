import type {
  DukunganPolitikSummary,
  MatraTNI,
  PoliticalSupporterItem,
  RelasiKomando,
  StatistikPemain,
} from '../types/game';
import { getMatraRivals, MATRA_META, normalizeMatra } from './matraProfile';
import { buildSlotSupporterRoster } from './supporterRoster';

function clamp(v: number): number {
  return Math.max(0, Math.min(100, Math.round(v)));
}

const CORPORATE_FLAGS = [
  'korupsi_bbm_awal',
  'terima_upeti_pamtas',
  'beking_tambang',
  'korupsi_nikah',
  'korupsi_medis_keluarga',
  'korupsi_rumah_perwira',
  'korupsi_heli_papua',
  'beking_nikel',
  'korupsi_industri_sby',
  'korupsi_pendidikan_anak',
  'korupsi_amplop_rs',
  'tender_keluarga_korem',
  'alutsista_rentan',
  'korupsi_pangkalan_medan',
  'korupsi_satelit_mabes',
  'skandal_pengadaan_kasad',
  'koalisi_jegal_matra',
];

const PARLIAMENT_ELITE_FLAGS = [
  'relasi_nepotisme_awal',
  'nepotisme_kapten',
  'gerbong_fiktif_seskoad',
  'nepotisme_pasiops',
  'langgar_netralitas',
  'nepotisme_brigjen',
  'nepotisme_danrem',
  'korupsi_satelit_mabes',
  'koalisi_jegal_matra',
];

const PUBLIC_GOOD_FLAGS = [
  'pahlawan_evakuasi',
  'benteng_netralitas',
  'binter_teladan',
  'pengorbanan_keluarga_bersih',
  'tolak_amplop_rs',
  'tutup_tambang_ilegal',
  'tegas_penyelundup',
  'alutsista_mandiri',
  'meritokrasi_murni',
];

const PUBLIC_HOSTILE_FLAGS = [
  'korupsi_bansos_aceh',
  'beking_nikel',
  'korupsi_industri_sby',
  'langgar_netralitas',
  'beking_tambang',
  'korupsi_satelit_mabes',
  'korupsi_pangkalan_medan',
  'skandal_pengadaan_kasad',
  'koalisi_jegal_matra',
];

export function computePoliticalNetwork(params: {
  stats: StatistikPemain;
  relasi: RelasiKomando;
  flags: string[];
  korupsiCount: number;
  nepotismeCount: number;
  rankIndex: number;
  matra?: MatraTNI;
}): DukunganPolitikSummary {
  const { stats, relasi, flags, korupsiCount, nepotismeCount, rankIndex } = params;
  const activeMatra = normalizeMatra(params.matra);
  const matraMeta = MATRA_META[activeMatra];
  const matraRivals = getMatraRivals(activeMatra);

  const corpHits = CORPORATE_FLAGS.filter((f) => flags.includes(f)).length;
  const corpResisted = ['tutup_tambang_ilegal', 'tegas_penyelundup', 'alutsista_mandiri'].filter(
    (f) => flags.includes(f),
  ).length;
  const parlHits = PARLIAMENT_ELITE_FLAGS.filter((f) => flags.includes(f)).length;
  const pubGoodHits = PUBLIC_GOOD_FLAGS.filter((f) => flags.includes(f)).length;
  const pubBadHits = PUBLIC_HOSTILE_FLAGS.filter((f) => flags.includes(f)).length;

  // 1. Pengusaha & Konsorsium
  const pengusahaScore = clamp(
    36 +
      Math.round((stats.dukungan_politik - 45) * 0.55) +
      corpHits * 13 -
      corpResisted * 8,
  );
  const pengusahaStatus =
    pengusahaScore >= 75
      ? 'Penyokong Utama (Oligarki)'
      : pengusahaScore >= 58
        ? 'Sekutu Bisnis Aktif'
        : pengusahaScore >= 38
          ? 'Netral / Transaksional'
          : 'Menjaga Jarak';
  const pengusahaSumber =
    corpHits > 0
      ? `${corpHits} kesepakatan proyek/pengamanan bisnis mengikat konglomerat & kontraktor di pihak Anda.`
      : corpResisted > 0
        ? 'Penindakan tambang ilegal dan penolakan suap proyek membuat pengusahawan menghindari Anda.'
        : 'Relasi terbatas pada hubungan kelembagaan formal.';

  // 2. Elit Politik & Parlemen
  const elitScore = clamp(
    Math.round(stats.dukungan_politik * 0.72 + relasi.atasan * 0.25) +
      parlHits * 7 +
      (nepotismeCount > 0 ? Math.min(12, nepotismeCount * 4) : 0),
  );
  const elitStatus =
    elitScore >= 75
      ? 'Pengusung Kuat di Senayan & Istana'
      : elitScore >= 58
        ? 'Mendukung'
        : elitScore >= 40
          ? 'Dinamis / Menghitung Peluang'
          : 'Kurang Simpati';
  const elitSumber =
    parlHits > 0 || nepotismeCount > 0
      ? `Jaringan patronase (${nepotismeCount} afiliasi gerbong & lobi parlemen) mengamankan suara koalisi.`
      : stats.dukungan_politik >= 65
        ? 'Diplomasi strategis lintas fraksi dan kementerian memperkuat posisi politis Anda.'
        : 'Dukungan fraksi politik masih bergantung pada sikap kompromi Anda.';

  // 3. Atasan & Senior Pembina Karier
  const atasanScore = clamp(relasi.atasan);
  const atasanStatus =
    atasanScore >= 75
      ? 'Pelindung Utama Karier'
      : atasanScore >= 55
        ? 'Mendukung Promosi'
        : atasanScore >= 35
          ? 'Netral'
          : 'Menahan Rekomendasi';
  const atasanSumber =
    rankIndex >= 9
      ? activeMatra === 'Polri'
        ? 'Lingkaran Dewan Pertimbangan Tinggi & Wanjakti Mabes Polri.'
        : 'Lingkaran Dewan Pertimbangan Tinggi TNI & pimpinan Mabes TNI.'
      : rankIndex >= 6
        ? activeMatra === 'Polri'
          ? 'Kapolda, Karo Ops, dan Dewan Kepangkatan Pamen Polri.'
          : activeMatra === 'TNI AL'
            ? 'Pangkoarmada, Asisten Operasi, dan Dewan Kepangkatan Pamen.'
            : activeMatra === 'TNI AU'
              ? 'Pangkoopsud, Asisten Operasi, dan Dewan Kepangkatan Pamen.'
              : 'Pangdam, Asisten Operasi, dan Dewan Kepangkatan Pamen.'
        : activeMatra === 'Polri'
          ? 'Kapolsek, Kapolres, dan pengasuh pembina karier Polri.'
          : activeMatra === 'TNI AL'
            ? 'Komandan KRI, Danlanal, dan pengasuh pembina karier.'
            : activeMatra === 'TNI AU'
              ? 'Komandan Skadron, Danlanud, dan pengasuh pembina karier.'
              : 'Komandan Batalyon, Danrem, dan pengasuh pembina karier.';

  // 4. Teman Sejawat (Letting Akmil / Alumni Seskoad)
  const sejawatScore = clamp(relasi.sejawat);
  const sejawatStatus =
    sejawatScore >= 72
      ? 'Gerbong Solid'
      : sejawatScore >= 52
        ? 'Kooperatif'
        : sejawatScore >= 35
          ? 'Persaingan Dingin'
          : 'Saling Menjegal';
  const sejawatSumber =
    flags.includes('fast_track_kapten') || flags.includes('fast_track_brigjen')
      ? 'Alumni letting dan jaringan staf khusus yang bersaing merebut kursi pimpinan.'
      : 'Rekan satu angkatan (letting) dan sesama alumni pendidikan komando.';

  // 5. Masyarakat Sipil & Publik
  const masyarakatScore = clamp(
    56 +
      Math.round((stats.integritas - 52) * 0.55) +
      pubGoodHits * 5 -
      pubBadHits * 11 -
      korupsiCount * 7 -
      nepotismeCount * 3,
  );
  const statusMasyarakat =
    masyarakatScore >= 75
      ? 'Dipercaya & Dicintai Rakyat'
      : masyarakatScore >= 52
        ? 'Cukup Dihormati Publik'
        : masyarakatScore >= 32
          ? 'Dicurigai & Dikritik Publik'
          : 'Dimusuhi Masyarakat (Cap Oligarki)';
  const masyarakatSumber =
    masyarakatScore < 35
      ? `Rekam jejak ${korupsiCount} kasus penyimpangan/penggusuran & pengabaian rakyat memicu kecaman luas masyarakat sipil.`
      : pubGoodHits > 0
        ? 'Aksi evakuasi bencana, netralitas pemilu, dan penolakan suap menjaga kehormatan Anda di mata rakyat.'
        : 'Penilaian publik masih berada pada level netral sesuai citra teritorial satuan.';

  // 6. Bawahan & Prajurit Lapangan
  const bawahanScore = clamp(
    Math.round(relasi.bawahan * 0.65 + stats.loyalitas_pasukan * 0.35) -
      korupsiCount * 6 -
      nepotismeCount * 6 -
      (flags.includes('beking_tambang') || flags.includes('korupsi_pangkalan_medan') ? 6 : 0),
  );
  const bawahanStatus =
    bawahanScore >= 75
      ? 'Setia Mati di Lapangan'
      : bawahanScore >= 52
        ? 'Patuh Prosedural'
        : bawahanScore >= 35
          ? 'Kecewa & Tertekan'
          : 'Musuh Prajurit Bawah';
  const bawahanSumber =
    bawahanScore < 38
      ? `Pemotongan hak, ${korupsiCount} catatan korupsi & ${nepotismeCount} praktik nepotisme jabatan memicu kemarahan prajurit bawah terhadap kepemimpinan Anda.`
      : 'Kepedulian terhadap kesejahteraan, amunisi latihan, dan keadilan promosi menjaga kesetiaan anak buah.';

  const powerAvg = Math.round(
    (pengusahaScore * 0.28 +
      elitScore * 0.34 +
      atasanScore * 0.24 +
      sejawatScore * 0.14),
  );

  const statusJalurJenderal =
    stats.integritas >= 78 && korupsiCount === 0
      ? 'Jalur Integritas & Profesionalisme Terbuka'
      : powerAvg >= 78 && stats.dukungan_politik >= 82 && atasanScore >= 70 && korupsiCount < 2
        ? 'Jalur Dukungan Politik & Patronase Elit Aktif (Berisiko Tinggi)'
        : 'Perlu Menguasai Merit, Integritas, & Dukungan Politik Secara Seimbang';

  const makeSlotRoster = (
    slotId:
      | 'elit_parlemen'
      | 'atasan'
      | 'pengusaha'
      | 'sejawat'
      | 'masyarakat'
      | 'bawahan',
    baseScore: number,
  ) =>
    buildSlotSupporterRoster({
      slotId,
      baseScore,
      stats,
      relasi,
      flags,
      korupsiCount,
      nepotismeCount,
      rankIndex,
      matra: activeMatra,
    });

  const elitRoster = makeSlotRoster('elit_parlemen', elitScore);
  const atasanRoster = makeSlotRoster('atasan', atasanScore);
  const pengusahaRoster = makeSlotRoster('pengusaha', pengusahaScore);
  const sejawatRoster = makeSlotRoster('sejawat', sejawatScore);
  const masyarakatRoster = makeSlotRoster('masyarakat', masyarakatScore);
  const bawahanRoster = makeSlotRoster('bawahan', bawahanScore);

  const pendukung: PoliticalSupporterItem[] = [
    {
      id: 'elit_parlemen',
      kategori: 'Elit Politik',
      nama: 'Politisi DPR, Menteri, Gubernur & Bupati',
      peran:
        activeMatra === 'Polri'
          ? 'Persetujuan Komisi III DPR, Dukungan Kabinet & Kepala Daerah'
          : 'Persetujuan Komisi I DPR, Dukungan Kabinet & Kepala Daerah',
      skor: elitScore,
      status: elitStatus,
      sumber: elitSumber,
      tokoh: elitRoster.tokoh,
      totalPotensiTokoh: elitRoster.totalPotensi,
    },
    {
      id: 'atasan',
      kategori: 'Atasan',
      nama: `Atasan ${matraMeta.panglimaBintangEmpat} Aktif & Purnawirawan Senior`,
      peran:
        activeMatra === 'Polri'
          ? 'Rekomendasi Wanjakti Mabes Polri, Kompolnas & Istana'
          : 'Rekomendasi Wanjakti, Sesepuh Purnawirawan & Istana',
      skor: atasanScore,
      status: atasanStatus,
      sumber: atasanSumber,
      tokoh: atasanRoster.tokoh,
      totalPotensiTokoh: atasanRoster.totalPotensi,
    },
    {
      id: 'pengusaha',
      kategori: 'Pengusaha',
      nama: 'Konsorsium Pengusaha, Taipan & Rekanan Proyek',
      peran: 'Pendanaan Informal, Jaringan Proyek & Lobi Pengadaan',
      skor: pengusahaScore,
      status: pengusahaStatus,
      sumber: pengusahaSumber,
      tokoh: pengusahaRoster.tokoh,
      totalPotensiTokoh: pengusahaRoster.totalPotensi,
    },
    {
      id: 'sejawat',
      kategori: 'Teman Sejawat',
      nama: `Rekan Letting ${matraMeta.akademiSingkat}, Sesama Ajudan & Alumni ${matraMeta.sesko.split(' ')[0]}`,
      peran: `Dukungan Gerbong Kolegial & Peta Persaingan ${matraRivals.summaryLabel}`,
      skor: sejawatScore,
      status: sejawatStatus,
      sumber: sejawatSumber,
      tokoh: sejawatRoster.tokoh,
      totalPotensiTokoh: sejawatRoster.totalPotensi,
    },
    {
      id: 'masyarakat',
      kategori: 'Masyarakat',
      nama: 'Masyarakat Sipil, Tokoh Adat, Ulama, Pers & Pengamat',
      peran: 'Legitimasi Moral Rakyat & Tekanan Opini Nasional',
      skor: masyarakatScore,
      status: statusMasyarakat,
      sumber: masyarakatSumber,
      tokoh: masyarakatRoster.tokoh,
      totalPotensiTokoh: masyarakatRoster.totalPotensi,
    },
    {
      id: 'bawahan',
      kategori: 'Bawahan',
      nama:
        activeMatra === 'Polri'
          ? 'Anggota Lapangan, Kapolsek & Bintara Polri'
          : 'Prajurit Lapangan, Komandan Satuan & Bintara',
      peran:
        activeMatra === 'Polri'
          ? 'Soliditas Korps Bhayangkara & Loyalitas Kesatuan Bawah'
          : 'Kepatuhan Tempur & Loyalitas Kesatuan Bawah',
      skor: bawahanScore,
      status: bawahanStatus,
      sumber: bawahanSumber,
      tokoh: bawahanRoster.tokoh,
      totalPotensiTokoh: bawahanRoster.totalPotensi,
    },
  ];

  return {
    skor_kekuatan_politik: powerAvg,
    kepercayaan_masyarakat: masyarakatScore,
    status_masyarakat: statusMasyarakat,
    status_jalur_jenderal: statusJalurJenderal,
    pendukung,
  };
}

export function getPoliticalOverrideRequirements(rankIndex = 0): {
  minPol: number;
  minPower: number;
  minAtasan: number;
  minInt: number;
  minTak: number;
  maxKorupsi: number;
  maxNepotisme: number;
} {
  if (rankIndex >= 9) {
    return {
      minPol: 82,
      minPower: 78,
      minAtasan: 70,
      minInt: 55,
      minTak: 60,
      maxKorupsi: 1,
      maxNepotisme: 2,
    };
  }
  return {
    minPol: 78,
    minPower: 74,
    minAtasan: 65,
    minInt: 45,
    minTak: 50,
    maxKorupsi: 1,
    maxNepotisme: 2,
  };
}

export function canUsePoliticalOverride(params: {
  stats: StatistikPemain;
  relasi: RelasiKomando;
  network: DukunganPolitikSummary;
  korupsiCount?: number;
  nepotismeCount?: number;
  rankIndex?: number;
}): boolean {
  const {
    stats,
    relasi,
    network,
    korupsiCount = 0,
    nepotismeCount = 0,
    rankIndex = 0,
  } = params;
  const req = getPoliticalOverrideRequirements(rankIndex);
  if (korupsiCount > req.maxKorupsi || nepotismeCount > req.maxNepotisme) {
    return false;
  }
  if (stats.integritas < req.minInt || stats.kemampuan_taktis < req.minTak) {
    return false;
  }
  return (
    stats.dukungan_politik >= req.minPol &&
    network.skor_kekuatan_politik >= req.minPower &&
    relasi.atasan >= req.minAtasan
  );
}
