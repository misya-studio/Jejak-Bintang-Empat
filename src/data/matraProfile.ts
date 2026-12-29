import { RANK_LADDER, type MatraTNI } from '../types/game';

export interface MatraMeta {
  id: MatraTNI;
  namaLengkap: string;
  singkat: string;
  semboyan: string;
  akademi: string;
  akademiSingkat: string;
  lokasiAkademi: string;
  sesko: string;
  markasBesar: string;
  markasSingkat: string;
  kepalaStafSingkat: 'KASAD' | 'KASAL' | 'KSAU' | 'Wakapolri';
  kepalaStafLengkap: string;
  panglimaBintangEmpat: string;
  jabatanPuncak: string;
  komisiDpr: string;
  kecabanganList: string[];
  deskripsiSingkat: string;
  accentColor: string;
}

export const MATRA_META: Record<MatraTNI, MatraMeta> = {
  'TNI AD': {
    id: 'TNI AD',
    namaLengkap: 'TNI Angkatan Darat',
    singkat: 'AD',
    semboyan: 'Kartika Eka Paksi',
    akademi: 'Akademi Militer (Akmil)',
    akademiSingkat: 'Akmil',
    lokasiAkademi: 'Lembah Tidar, Magelang',
    sesko: 'Seskoad Bandung',
    markasBesar: 'Markas Besar TNI Angkatan Darat (Mabesad), Jakarta',
    markasSingkat: 'Mabesad',
    kepalaStafSingkat: 'KASAD',
    kepalaStafLengkap: 'Kepala Staf Angkatan Darat (KASAD)',
    panglimaBintangEmpat: 'Jenderal',
    jabatanPuncak: 'Panglima TNI',
    komisiDpr: 'Komisi I DPR RI',
    kecabanganList: [
      'Infanteri',
      'Kavaleri',
      'Artileri Medan',
      'Zeni',
      'Penerbad',
      'Perhubungan',
    ],
    deskripsiSingkat:
      'Komando teritorial darat, batalyon infanteri, perbatasan darat, hingga kursi KASAD dan Panglima TNI.',
    accentColor: '#3a7a4a',
  },
  'TNI AL': {
    id: 'TNI AL',
    namaLengkap: 'TNI Angkatan Laut',
    singkat: 'AL',
    semboyan: 'Jalesveva Jayamahe',
    akademi: 'Akademi Angkatan Laut (AAL)',
    akademiSingkat: 'AAL',
    lokasiAkademi: 'Bumimoro, Surabaya',
    sesko: 'Seskoal Cipulir',
    markasBesar: 'Markas Besar TNI Angkatan Laut (Mabesal), Jakarta',
    markasSingkat: 'Mabesal',
    kepalaStafSingkat: 'KASAL',
    kepalaStafLengkap: 'Kepala Staf Angkatan Laut (KASAL)',
    panglimaBintangEmpat: 'Laksamana',
    jabatanPuncak: 'Panglima TNI',
    komisiDpr: 'Komisi I DPR RI',
    kecabanganList: [
      'Korps Pelaut',
      'Korps Marinir',
      'Korps Teknik',
      'Korps Elektronika',
      'Korps Suplai',
      'Penerbangan AL',
    ],
    deskripsiSingkat:
      'Komando KRI, armada laut, pengamanan ZEE Natuna, pangkalan utama maritim, hingga kursi KASAL dan Panglima TNI.',
    accentColor: '#2563a6',
  },
  'TNI AU': {
    id: 'TNI AU',
    namaLengkap: 'TNI Angkatan Udara',
    singkat: 'AU',
    semboyan: 'Swa Bhuwana Paksa',
    akademi: 'Akademi Angkatan Udara (AAU)',
    akademiSingkat: 'AAU',
    lokasiAkademi: 'Adisutjipto, Yogyakarta',
    sesko: 'Seskoau Lembang',
    markasBesar: 'Markas Besar TNI Angkatan Udara (Mabesau), Jakarta',
    markasSingkat: 'Mabesau',
    kepalaStafSingkat: 'KSAU',
    kepalaStafLengkap: 'Kepala Staf Angkatan Udara (KSAU)',
    panglimaBintangEmpat: 'Marsekal',
    jabatanPuncak: 'Panglima TNI',
    komisiDpr: 'Komisi I DPR RI',
    kecabanganList: [
      'Korps Penerbang',
      'Korps Kopasgat',
      'Korps Teknik',
      'Korps Elektronika',
      'Korps Kal',
      'Korps Khusus',
    ],
    deskripsiSingkat:
      'Skadron tempur, radar pertahanan udara, Lanud strategis, komando operasi udara, hingga kursi KSAU dan Panglima TNI.',
    accentColor: '#3b82c4',
  },
  Polri: {
    id: 'Polri',
    namaLengkap: 'Kepolisian Negara Republik Indonesia',
    singkat: 'Polri',
    semboyan: 'Rastra Sewakottama',
    akademi: 'Akademi Kepolisian (Akpol)',
    akademiSingkat: 'Akpol',
    lokasiAkademi: 'Candi Baru, Semarang',
    sesko: 'PTIK & Sespimti Polri',
    markasBesar: 'Markas Besar Polri (Mabes Polri), Trunojoyo, Jakarta',
    markasSingkat: 'Mabes Polri',
    kepalaStafSingkat: 'Wakapolri',
    kepalaStafLengkap: 'Wakil Kepala Kepolisian Negara RI (Wakapolri)',
    panglimaBintangEmpat: 'Jenderal Polisi',
    jabatanPuncak: 'Kapolri',
    komisiDpr: 'Komisi III DPR RI',
    kecabanganList: [
      'Reserse Kriminal (Reskrim)',
      'Lalu Lintas (Lantas)',
      'Brimob',
      'Intelijen Keamanan (Intelkam)',
      'Sabhara',
      'Polairud',
    ],
    deskripsiSingkat:
      'Komando Polsek, Polres, Polda, Bareskrim, Korps Brimob, hingga kursi Wakapolri dan Kapolri RI.',
    accentColor: '#8c6d2f',
  },
};

export const MATRA_LIST: MatraTNI[] = ['TNI AD', 'TNI AL', 'TNI AU', 'Polri'];

const MATRA_RANK_NAMES: Record<MatraTNI, readonly string[]> = {
  'TNI AD': RANK_LADDER.map((r) => r.pangkat),
  'TNI AL': [
    'Capratar',
    'Sertar',
    'Sermatutar',
    'Letnan Dua',
    'Letnan Satu',
    'Kapten',
    'Mayor',
    'Letnan Kolonel',
    'Kolonel',
    'Laksamana Pertama',
    'Laksamana Muda',
    'Laksamana Madya',
    'Laksamana',
  ],
  'TNI AU': [
    'Capratar',
    'Sertar',
    'Sermatutar',
    'Letnan Dua',
    'Letnan Satu',
    'Kapten',
    'Mayor',
    'Letnan Kolonel',
    'Kolonel',
    'Marsekal Pertama',
    'Marsekal Muda',
    'Marsekal Madya',
    'Marsekal',
  ],
  Polri: [
    'Bhayangkara Taruna',
    'Brigadir Dua Taruna',
    'Brigadir Taruna Utama',
    'Inspektur Polisi Dua',
    'Inspektur Polisi Satu',
    'Ajun Komisaris Polisi',
    'Komisaris Polisi',
    'Ajun Komisaris Besar Polisi',
    'Komisaris Besar Polisi',
    'Brigadir Jenderal Polisi',
    'Inspektur Jenderal Polisi',
    'Komisaris Jenderal Polisi',
    'Jenderal Polisi',
  ],
};

const MATRA_RANK_SHORTS: Record<MatraTNI, readonly string[]> = {
  'TNI AD': RANK_LADDER.map((r) => r.singkat),
  'TNI AL': [
    'Capratar',
    'Sertar',
    'Sermatutar',
    'Letda',
    'Lettu',
    'Kapten',
    'Mayor',
    'Letkol',
    'Kolonel',
    'Laksma',
    'Laksda',
    'Laksdya',
    'Laksamana',
  ],
  'TNI AU': [
    'Capratar',
    'Sertar',
    'Sermatutar',
    'Letda',
    'Lettu',
    'Kapten',
    'Mayor',
    'Letkol',
    'Kolonel',
    'Marsma',
    'Marsda',
    'Marsdya',
    'Marsekal',
  ],
  Polri: [
    'Bhatar',
    'Brigtar',
    'Brigtar Utama',
    'Ipda',
    'Iptu',
    'AKP',
    'Kompol',
    'AKBP',
    'Kombes Pol',
    'Brigjen Pol',
    'Irjen Pol',
    'Komjen Pol',
    'Jenderal Pol',
  ],
};

export function normalizeMatra(matra?: MatraTNI | string): MatraTNI {
  if (matra === 'TNI AL' || matra === 'TNI AU' || matra === 'Polri') return matra;
  return 'TNI AD';
}

export function getMatraRankName(rankIndex: number, matra: MatraTNI = 'TNI AD'): string {
  const list = MATRA_RANK_NAMES[normalizeMatra(matra)];
  const clamped = Math.max(0, Math.min(list.length - 1, rankIndex));
  return list[clamped];
}

export function getMatraRankShort(rankIndex: number, matra: MatraTNI = 'TNI AD'): string {
  const list = MATRA_RANK_SHORTS[normalizeMatra(matra)];
  const clamped = Math.max(0, Math.min(list.length - 1, rankIndex));
  return list[clamped];
}

export function getMatraRankLadder(matra: MatraTNI = 'TNI AD') {
  const m = normalizeMatra(matra);
  return RANK_LADDER.map((r, idx) => ({
    ...r,
    pangkat: MATRA_RANK_NAMES[m][idx],
    singkat: MATRA_RANK_SHORTS[m][idx],
  }));
}

export function getMatraRivals(matra: MatraTNI = 'TNI AD'): {
  rival1: { nama: string; jabatan: string; singkat: string; pangkat: string };
  rival2: { nama: string; jabatan: string; singkat: string; pangkat: string };
  summaryLabel: string;
} {
  const m = normalizeMatra(matra);
  if (m === 'Polri') {
    return {
      rival1: {
        nama: 'Komjen Pol. Drs. Dharmawan Putra',
        jabatan: 'Inspektur Pengawasan Umum (Irwasum) Polri',
        singkat: 'Irwasum',
        pangkat: 'Komisaris Jenderal Polisi',
      },
      rival2: {
        nama: 'Komjen Pol. Haryo Prakoso, S.I.K.',
        jabatan: 'Kepala Badan Pemelihara Keamanan (Kabaharkam) Polri',
        singkat: 'Kabaharkam',
        pangkat: 'Komisaris Jenderal Polisi',
      },
      summaryLabel: 'Irwasum dan Kabaharkam',
    };
  }
  if (m === 'TNI AL') {
    return {
      rival1: {
        nama: 'Jenderal TNI Wirawan Santoso',
        jabatan: 'Kepala Staf Angkatan Darat (KASAD)',
        singkat: 'KASAD',
        pangkat: 'Jenderal',
      },
      rival2: {
        nama: 'Marsekal TNI Fadli Gunawan',
        jabatan: 'Kepala Staf Angkatan Udara (KSAU)',
        singkat: 'KSAU',
        pangkat: 'Marsekal',
      },
      summaryLabel: 'KASAD dan KSAU',
    };
  }
  if (m === 'TNI AU') {
    return {
      rival1: {
        nama: 'Jenderal TNI Wirawan Santoso',
        jabatan: 'Kepala Staf Angkatan Darat (KASAD)',
        singkat: 'KASAD',
        pangkat: 'Jenderal',
      },
      rival2: {
        nama: 'Laksamana TNI Hendra Prayitno',
        jabatan: 'Kepala Staf Angkatan Laut (KASAL)',
        singkat: 'KASAL',
        pangkat: 'Laksamana',
      },
      summaryLabel: 'KASAD dan KASAL',
    };
  }
  return {
    rival1: {
      nama: 'Laksamana TNI Hendra Prayitno',
      jabatan: 'Kepala Staf Angkatan Laut (KASAL)',
      singkat: 'KASAL',
      pangkat: 'Laksamana',
    },
    rival2: {
      nama: 'Marsekal TNI Fadli Gunawan',
      jabatan: 'Kepala Staf Angkatan Udara (KSAU)',
      singkat: 'KSAU',
      pangkat: 'Marsekal',
    },
    summaryLabel: 'KSAL dan KSAU',
  };
}
