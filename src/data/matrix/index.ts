import { EARLY_STAGE_MATRIX_VARIANTS } from './earlyCases';
import { MID_STAGE_MATRIX_VARIANTS } from './midCases';
import { SENIOR_STAGE_MATRIX_VARIANTS } from './seniorCases';
import type {
  MatrixChoiceSpec,
  MatrixTrack,
  MatrixVariantSpec,
  StageExtraVariants,
} from './types';

export * from './types';

export const STAGE_MATRIX_REGISTRY: Record<string, StageExtraVariants> = {
  ...EARLY_STAGE_MATRIX_VARIANTS,
  ...MID_STAGE_MATRIX_VARIANTS,
  ...SENIOR_STAGE_MATRIX_VARIANTS,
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
  let h = track * 31;
  for (let i = 0; i < stageId.length; i += 1) {
    h = (h * 33 + stageId.charCodeAt(i)) >>> 0;
  }
  return h;
}

function rebalanceVariantChoices(
  stageId: string,
  track: MatrixTrack,
  choices: readonly MatrixChoiceSpec[],
): MatrixChoiceSpec[] {
  if (choices.length !== 4) return [...choices];
  // Sort canonical order first by internal signature so traps are distributed evenly across A/B/C/D
  const perm = BALANCED_PERMS[hashStageTrack(stageId, track) % BALANCED_PERMS.length];
  return perm.map((srcIdx, destIdx) => ({
    ...choices[srcIdx],
    kode: CHOICE_CODES[destIdx],
  }));
}

export function getStageExtraVariant(
  stageId: string,
  track: MatrixTrack,
): MatrixVariantSpec | null {
  if (track === 0) return null;
  const entry = STAGE_MATRIX_REGISTRY[stageId];
  if (!entry) return null;
  const raw = entry[track];
  if (!raw) return null;
  return {
    ...raw,
    choices: rebalanceVariantChoices(stageId, track, raw.choices),
  };
}

export function getMatrixCoverageSummary(): {
  stageIds: string[];
  totalExtraVariants: number;
} {
  const stageIds = Object.keys(STAGE_MATRIX_REGISTRY);
  let totalExtraVariants = 0;
  for (const id of stageIds) {
    const entry = STAGE_MATRIX_REGISTRY[id];
    if (entry[1]) totalExtraVariants += 1;
    if (entry[2]) totalExtraVariants += 1;
    if (entry[3]) totalExtraVariants += 1;
    if (entry[4]) totalExtraVariants += 1;
  }
  return { stageIds, totalExtraVariants };
}
