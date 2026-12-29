import type {
  InteractiveHotspot,
  MoodLighting,
  RelasiKomando,
  ScenePreset,
  StatistikPemain,
} from '../../types/game';

export type MatrixTrack = 0 | 1 | 2 | 3 | 4;

export const ALL_MATRIX_TRACKS: readonly MatrixTrack[] = [0, 1, 2, 3, 4] as const;

export const MATRIX_TRACK_META: Record<
  MatrixTrack,
  { id: MatrixTrack; label: string; shortLabel: string; focus: string }
> = {
  0: {
    id: 0,
    label: 'Operasi & Komando Lapangan',
    shortLabel: 'Taktis',
    focus: 'Kesiapsiagaan tempur, krisis keamanan, dan kepemimpinan garis depan',
  },
  1: {
    id: 1,
    label: 'Teritorial & Dinamika Wilayah',
    shortLabel: 'Teritorial',
    focus: 'Sinergi masyarakat, pemerintah daerah, sengketa wilayah, dan tugas negara',
  },
  2: {
    id: 2,
    label: 'Logistik, Pengadaan & Integritas',
    shortLabel: 'Integritas',
    focus: 'Transparansi anggaran, lelang alutsista, pengawasan, dan ujian suap',
  },
  3: {
    id: 3,
    label: 'Intrik Elite, Faksi & Parlemen',
    shortLabel: 'Politik',
    focus: 'Rivalitas korps, faksi internal, jaringan parlemen, dan dinamika tri-matra',
  },
  4: {
    id: 4,
    label: 'Keluarga, Prajurit & Reformasi Doktrin',
    shortLabel: 'Reformasi',
    focus: 'Kesejahteraan pasukan, ujian keluarga perwira, dan pembenahan sistem',
  },
};

export interface MatrixChoiceSpec {
  kode: 'A' | 'B' | 'C' | 'D';
  teks: string;
  risiko_perkiraan: 'Tinggi' | 'Sedang' | 'Rendah';
  deltas: Partial<StatistikPemain>;
  relasiDeltas?: Partial<RelasiKomando>;
  saldoDelta?: number;
  addFlag?: string;
  blocksPromotion?: boolean;
  acceleratesPromotion?: boolean;
  percepatanTahun?: number;
  isKorupsi?: boolean;
  isNepotisme?: boolean;
  jalurLabel?: string;
  outcomeText: string;
}

export interface MatrixSituationContext {
  nama: string;
  kecabangan: string;
  actualRank: string;
  usia: number;
  lokasiKerja: string;
  promosiTerhambat: boolean;
  korupsiCount: number;
  nepotismeCount: number;
  saldoTabungan: number;
  gajiBulanan: number;
  flags: string[];
  lastOutcomeParagraph: string;
}

export interface MatrixVariantSpec {
  track: MatrixTrack;
  jabatan?: string | ((kecabangan: string) => string);
  lokasi_kerja?: string | ((flags: string[]) => string);
  pendidikan?: string;
  scene: {
    preset: ScenePreset;
    judul: string;
    lokasi: string;
    mood: MoodLighting;
    hotspots: InteractiveHotspot[];
  };
  buildSituation: (ctx: MatrixSituationContext) => string;
  choices: MatrixChoiceSpec[];
}

export type StageExtraVariants = Record<1 | 2 | 3 | 4, MatrixVariantSpec>;

type EraBand = 'AKMIL' | 'PAMA' | 'PAMEN' | 'PATI' | 'PUNCAK';

function getEraBand(stageId: string): EraBand {
  if (stageId.startsWith('akmil_')) return 'AKMIL';
  if (
    stageId.startsWith('y1_') ||
    stageId.startsWith('y2_') ||
    stageId.startsWith('y3_') ||
    stageId.startsWith('y3b_') ||
    stageId.startsWith('y4_')
  ) {
    return 'PAMA';
  }
  if (
    stageId.startsWith('y5_') ||
    stageId.startsWith('y6_') ||
    stageId.startsWith('y7_') ||
    stageId.startsWith('y7b_')
  ) {
    return 'PAMEN';
  }
  if (stageId.startsWith('y8_') || stageId.startsWith('y9_') || stageId.startsWith('y10_')) {
    return 'PATI';
  }
  return 'PUNCAK';
}

// Explicit 5x4 transition matrix per career era:
// For each (currentTrack 0..4), choices A/B/C/D have distinct primary destination tracks.
const ERA_TRANSITION_MATRIX: Record<EraBand, Record<MatrixTrack, readonly [MatrixTrack, MatrixTrack, MatrixTrack, MatrixTrack]>> = {
  AKMIL: {
    0: [1, 2, 4, 3],
    1: [0, 4, 3, 2],
    2: [4, 0, 1, 3],
    3: [2, 1, 0, 4],
    4: [3, 0, 2, 1],
  },
  PAMA: {
    0: [2, 1, 3, 4],
    1: [3, 0, 4, 2],
    2: [0, 4, 1, 3],
    3: [1, 2, 4, 0],
    4: [2, 3, 0, 1],
  },
  PAMEN: {
    0: [3, 2, 1, 4],
    1: [2, 4, 0, 3],
    2: [1, 3, 4, 0],
    3: [4, 0, 2, 1],
    4: [0, 1, 3, 2],
  },
  PATI: {
    0: [4, 3, 2, 1],
    1: [3, 2, 4, 0],
    2: [0, 1, 3, 4],
    3: [2, 4, 1, 0],
    4: [1, 0, 2, 3],
  },
  PUNCAK: {
    0: [1, 3, 4, 2],
    1: [4, 0, 2, 3],
    2: [3, 4, 0, 1],
    3: [0, 2, 1, 4],
    4: [2, 1, 3, 0],
  },
};

function scoreChoiceAffinityForTrack(choice: MatrixChoiceSpec, track: MatrixTrack): number {
  const d = choice.deltas;
  const rd = choice.relasiDeltas;
  const tak = d.kemampuan_taktis ?? 0;
  const loy = d.loyalitas_pasukan ?? 0;
  const int = d.integritas ?? 0;
  const pol = d.dukungan_politik ?? 0;
  const absSaldo = Math.abs(choice.saldoDelta ?? 0);

  switch (track) {
    case 0:
      return tak * 2.1 + loy * 1.1 + (choice.acceleratesPromotion ? 4 : 0);
    case 1:
      return loy * 1.4 + pol * 1.1 + (rd?.bawahan ?? 0) * 0.6 + (choice.addFlag?.includes('ajudan') ? 5 : 0);
    case 2:
      return (
        int * 1.8 +
        (choice.isKorupsi ? 7 : 0) +
        (absSaldo > 0 ? Math.min(8, absSaldo / 80_000_000) : 0)
      );
    case 3:
      return pol * 2.0 + (choice.isNepotisme ? 7 : 0) + (rd?.atasan ?? 0) * 0.7;
    case 4:
      return (
        int * 1.4 +
        loy * 1.2 +
        ((choice.saldoDelta ?? 0) < 0 ? 5 : 0) +
        (rd?.sejawat ?? 0) * 0.6
      );
  }
}

/**
 * Computes a deterministic 1-to-1 routing map for the 4 choices (A, B, C, D)
 * of the current stage to 4 distinct next MatrixTracks (0..4) for the next stage,
 * ensuring:
 * 1) Every different choice routes to a DIFFERENT next scenario track.
 * 2) Previously played `(nextStageId#track)` keys are avoided whenever unused tracks exist.
 * 3) Routing reflects both the explicit Era Decision Matrix and choice affinity.
 */
export function resolveDecisionMatrixMap(params: {
  currentStageId: string;
  nextStageId: string;
  stageIndex: number;
  currentTrack: MatrixTrack;
  choices: readonly MatrixChoiceSpec[];
  usedCaseKeys: readonly string[];
}): Record<'A' | 'B' | 'C' | 'D', MatrixTrack> {
  const { currentStageId, nextStageId, stageIndex, currentTrack, choices, usedCaseKeys } = params;
  const era = getEraBand(currentStageId);
  const baseTargets = ERA_TRANSITION_MATRIX[era][currentTrack];
  const usedSet = new Set(usedCaseKeys);

  // Sort tracks by whether unused for nextStageId
  const unusedTracks = ALL_MATRIX_TRACKS.filter((t) => !usedSet.has(`${nextStageId}#${t}`));
  const availablePool = unusedTracks.length >= 4 ? [...unusedTracks] : [...ALL_MATRIX_TRACKS];

  const assigned = new Set<MatrixTrack>();
  const result: Record<'A' | 'B' | 'C' | 'D', MatrixTrack> = {
    A: baseTargets[0],
    B: baseTargets[1],
    C: baseTargets[2],
    D: baseTargets[3],
  };

  const orderedCodes: Array<'A' | 'B' | 'C' | 'D'> = ['A', 'B', 'C', 'D'];
  orderedCodes.forEach((code, idx) => {
    const choice = choices.find((c) => c.kode === code) ?? choices[idx];
    const matrixTarget = baseTargets[(idx + stageIndex) % 4];

    // Rank available tracks not yet assigned for the other 3 choices
    const candidates = availablePool.filter((t) => !assigned.has(t));
    const poolToScore = candidates.length > 0 ? candidates : ALL_MATRIX_TRACKS.filter((t) => !assigned.has(t));

    let bestTrack = poolToScore[0];
    let bestScore = -Infinity;
    for (const t of poolToScore) {
      const affinity = choice ? scoreChoiceAffinityForTrack(choice, t) : 0;
      const matrixBonus = t === matrixTarget ? 6.5 : 0;
      const varietyBonus = t !== currentTrack ? 2.5 : 0;
      const unusedBonus = !usedSet.has(`${nextStageId}#${t}`) ? 20 : 0;
      const score = unusedBonus + matrixBonus + varietyBonus + affinity;
      if (score > bestScore) {
        bestScore = score;
        bestTrack = t;
      }
    }
    assigned.add(bestTrack);
    result[code] = bestTrack;
  });

  return result;
}

export function pickRandomInitialTrack(seed?: MatrixTrack): MatrixTrack {
  if (seed !== undefined && seed >= 0 && seed <= 4) {
    return seed;
  }
  return Math.floor(Math.random() * 5) as MatrixTrack;
}
