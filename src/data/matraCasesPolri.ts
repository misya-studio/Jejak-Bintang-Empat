import { POLRI_EARLY_CASES } from './matraCasesPolriEarly';
import { POLRI_SENIOR_CASES } from './matraCasesPolriSenior';
import type { MatraStageOverride } from './matraCasesALEarly';
import {
  MATRIX_TRACK_META,
  type MatrixChoiceSpec,
  type MatrixTrack,
} from './matrix/types';

export const POLRI_STAGE_CASES: Record<string, MatraStageOverride> = {
  ...POLRI_EARLY_CASES,
  ...POLRI_SENIOR_CASES,
};

const CHOICE_CODES: readonly ['A', 'B', 'C', 'D'] = ['A', 'B', 'C', 'D'];

const POLICE_PERMS: ReadonlyArray<readonly [number, number, number, number]> = [
  [1, 2, 3, 0],
  [2, 3, 0, 1],
  [3, 0, 1, 2],
  [1, 0, 3, 2],
  [2, 1, 0, 3],
  [3, 2, 1, 0],
  [0, 3, 2, 1],
  [2, 0, 3, 1],
  [1, 3, 0, 2],
  [3, 1, 2, 0],
  [0, 2, 1, 3],
  [0, 1, 2, 3],
];

function hashPoliceStageTrack(stageId: string, track: MatrixTrack): number {
  let h = (track + 1) * 53 + 29;
  for (let i = 0; i < stageId.length; i += 1) {
    h = (h * 31 + stageId.charCodeAt(i)) >>> 0;
  }
  return h;
}

function rebalancePoliceChoices(
  stageId: string,
  track: MatrixTrack,
  choices: readonly MatrixChoiceSpec[],
): MatrixChoiceSpec[] {
  if (choices.length !== 4) return [...choices];
  const perm = POLICE_PERMS[hashPoliceStageTrack(stageId, track) % POLICE_PERMS.length];
  return perm.map((srcIdx, destIdx) => ({
    ...choices[srcIdx],
    kode: CHOICE_CODES[destIdx],
  }));
}

const POLRI_TRACK_ANGLES: Record<1 | 2 | 3 | 4, string> = {
  1: 'Pada saat bersamaan, warga setempat, tokoh adat, dan komunitas sipil mengawasi langsung apakah tindakan kepolisian Anda benar-benar mengayomi masyarakat atau memicu gesekan.',
  2: 'Tim auditor Itwasum, BPKP, dan Propam juga menyoroti ketertiban administrasi anggaran penyidikan serta celah pungutan di lapangan.',
  3: 'Fraksi Komisi III DPR, Kompolnas, dan purnawirawan senior Trunojoyo memantau tajam posisi Anda sebagai bahan kalkulasi suksesi pimpinan Polri mendatang.',
  4: 'Para bintara lapangan, penyidik muda, dan anggota Brimob menimbang apakah keputusan Anda melindungi marwah Tribrata serta kesejahteraan pasukan.',
};

export function getPoliceStageOverride(
  stageId: string,
  track: MatrixTrack = 0,
): MatraStageOverride | null {
  const base = POLRI_STAGE_CASES[stageId];
  if (!base) return null;
  const balancedChoices = rebalancePoliceChoices(stageId, track, base.choices);
  if (track === 0) {
    return {
      ...base,
      choices: balancedChoices,
    };
  }

  const meta = MATRIX_TRACK_META[track];
  return {
    ...base,
    scene: {
      ...base.scene,
      judul: `${base.scene.judul} · ${meta.shortLabel}`,
    },
    buildSituation: (ctx) =>
      `${base.buildSituation(ctx)}\n\n[${meta.label} — Korps Bhayangkara] ${POLRI_TRACK_ANGLES[track]}`,
    choices: balancedChoices,
  };
}
