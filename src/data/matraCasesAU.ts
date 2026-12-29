import { rebalanceMatraChoices } from './matraCasesAL';
import type { MatraStageOverride } from './matraCasesALEarly';
import { AU_EARLY_CASES } from './matraCasesAUEarly';
import { AU_SENIOR_CASES } from './matraCasesAUSenior';
import { MATRIX_TRACK_META, type MatrixTrack } from './matrix/types';

export const AU_STAGE_CASES: Record<string, MatraStageOverride> = {
  ...AU_EARLY_CASES,
  ...AU_SENIOR_CASES,
};

const AU_TRACK_ANGLES: Record<1 | 2 | 3 | 4, string> = {
  1: 'Di sisi lain, pemerintah daerah, otoritas bandara sipil, dan warga penyangga Lanud ikut mengamati dampak kebijakan Anda terhadap keselamatan ruang udara wilayah.',
  2: 'Tim pemeriksa Irjenau dan auditor logistik avtur–suku cadang pesawat ikut memantau celah pemborosan serta akuntabilitas kontrak dirgantara.',
  3: 'Kaukus pertahanan udara di Senayan, purnawirawan sesepuh Swa Bhuwana Paksa, dan rival lintas matra mengamati tajam langkah Anda dalam bursa pimpinan TNI AU.',
  4: 'Para penerbang muda, teknisi hanggar, dan prajurit Kopasgat menimbang apakah putusan ini melindungi keselamatan terbang serta kehormatan korps udara.',
};

export function getAirForceStageOverride(
  stageId: string,
  track: MatrixTrack = 0,
): MatraStageOverride | null {
  const base = AU_STAGE_CASES[stageId];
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
      `${base.buildSituation(ctx)}\n\n[${meta.label} — Matra Udara] ${AU_TRACK_ANGLES[track]}`,
    choices: rebalanceMatraChoices(stageId, track, base.choices),
  };
}
