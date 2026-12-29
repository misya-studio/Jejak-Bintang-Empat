import type { StageExtraVariants } from './types';
import { SENIOR_Y8_MATRIX_VARIANTS } from './seniorCasesY8';
import { SENIOR_Y9_Y10_MATRIX_VARIANTS } from './seniorCasesY9_Y10';
import { SENIOR_Y11_MATRIX_VARIANTS } from './seniorCasesY11';
import { SENIOR_Y12_MATRIX_VARIANTS } from './seniorCasesY12';
import { SENIOR_Y13_MATRIX_VARIANTS } from './seniorCasesY13';

export const SENIOR_STAGE_MATRIX_VARIANTS: Record<string, StageExtraVariants> = {
  ...SENIOR_Y8_MATRIX_VARIANTS,
  ...SENIOR_Y9_Y10_MATRIX_VARIANTS,
  ...SENIOR_Y11_MATRIX_VARIANTS,
  ...SENIOR_Y12_MATRIX_VARIANTS,
  ...SENIOR_Y13_MATRIX_VARIANTS,
};
