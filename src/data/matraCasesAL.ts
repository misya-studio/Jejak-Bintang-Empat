import { AL_EARLY_CASES, type MatraStageOverride } from './matraCasesALEarly';
import { AL_SENIOR_CASES } from './matraCasesALSenior';
import {
  MATRIX_TRACK_META,
  type MatrixChoiceSpec,
  type MatrixTrack,
} from './matrix/types';

export const AL_STAGE_CASES: Record<string, MatraStageOverride> = {
  ...AL_EARLY_CASES,
  ...AL_SENIOR_CASES,
};

const CHOICE_CODES: readonly ['A', 'B', 'C', 'D'] = ['A', 'B', 'C', 'D'];

const BALANCED_PERMS: ReadonlyArray<readonly [number, number, number, number]> = [
  [0, 1, 2, 3],
  [3, 0, 1, 2],
  [2, 3, 0, 1],
  [1, 2, 3, 0],
  [1, 0, 3, 2],
  [2, 1, 0, 3],
  [3, 2, 1, 0],
  [0, 3, 2, 1],
  [2, 0, 3, 1],
  [1, 3, 0, 2],
  [3, 1, 2, 0],
  [0, 2, 1, 3],
];

function hashStageTrack(stageId: string, track: MatrixTrack): number {
  let h = track * 37 + 17;
  for (let i = 0; i < stageId.length; i += 1) {
    h = (h * 33 + stageId.charCodeAt(i)) >>> 0;
  }
  return h;
}

export function rebalanceMatraChoices(
  stageId: string,
  track: MatrixTrack,
  choices: readonly MatrixChoiceSpec[],
): MatrixChoiceSpec[] {
  if (track === 0 || choices.length !== 4) return [...choices];
  const perm = BALANCED_PERMS[hashStageTrack(stageId, track) % BALANCED_PERMS.length];
  return perm.map((srcIdx, destIdx) => ({
    ...choices[srcIdx],
    kode: CHOICE_CODES[destIdx],
  }));
}

const AL_TRACK_ANGLES: Record<1 | 2 | 3 | 4, string> = {
  1: 'Di saat bersamaan, komunitas nelayan pesisir, syahbandar, dan pemerintah daerah kepulauan memantau dampak kebijakan maritim Anda terhadap stabilitas wilayah laut.',
  2: 'Tim auditor Irjenal dan pengawas pengadaan BBM–suku cadang KRI juga menyoroti celah kebocoran anggaran serta akuntabilitas rantai pasok armada.',
  3: 'Faksi kaukus maritim di Senayan, purnawirawan sesepuh AL, serta rival lintas matra memantau tajam langkah Anda sebagai kalkulasi bursa pimpinan TNI AL.',
  4: 'Para bintara senior, awak kamar mesin, dan perwira muda KRI menimbang apakah keputusan ini sungguh menjaga kesejahteraan pelaut serta kehormatan Jalesveva Jayamahe.',
};

export function getNavalStageOverride(
  stageId: string,
  track: MatrixTrack = 0,
): MatraStageOverride | null {
  const base = AL_STAGE_CASES[stageId];
  if (!base) return null;
  if (track === 0) return base;

  const meta = MATRIX_TRACK_META[track];
  return {
    ...base,
    scene: {
      ...base.scene,
      judul: `${base.scene.judul} · ${meta.shortLabel}`,
    },
    buildSituation: (ctx) =>
      `${base.buildSituation(ctx)}\n\n[${meta.label} — Matra Laut] ${AL_TRACK_ANGLES[track]}`,
    choices: rebalanceMatraChoices(stageId, track, base.choices),
  };
}
