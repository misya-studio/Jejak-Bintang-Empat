import { RANK_LADDER } from '../types/game';

export const RANK_SALARY_MAP: Record<string, number> = {
  Capratar: 2_200_000,
  Sertar: 2_400_000,
  Sermatutar: 2_600_000,
  'Bhayangkara Taruna': 2_200_000,
  'Brigadir Dua Taruna': 2_400_000,
  'Brigadir Taruna Utama': 2_600_000,
  'Letnan Dua': 6_800_000,
  'Inspektur Polisi Dua': 6_800_000,
  'Letnan Satu': 7_900_000,
  'Inspektur Polisi Satu': 7_900_000,
  Kapten: 9_400_000,
  'Ajun Komisaris Polisi': 9_400_000,
  Mayor: 12_200_000,
  'Komisaris Polisi': 12_200_000,
  'Letnan Kolonel': 15_800_000,
  'Ajun Komisaris Besar Polisi': 15_800_000,
  Kolonel: 21_500_000,
  'Komisaris Besar Polisi': 21_500_000,
  'Brigadir Jenderal': 31_000_000,
  'Brigadir Jenderal Polisi': 31_000_000,
  'Laksamana Pertama': 31_000_000,
  'Marsekal Pertama': 31_000_000,
  'Mayor Jenderal': 39_500_000,
  'Inspektur Jenderal Polisi': 39_500_000,
  'Laksamana Muda': 39_500_000,
  'Marsekal Muda': 39_500_000,
  'Letnan Jenderal': 48_000_000,
  'Komisaris Jenderal Polisi': 48_000_000,
  'Laksamana Madya': 48_000_000,
  'Marsekal Madya': 48_000_000,
  Jenderal: 62_000_000,
  'Jenderal Polisi': 62_000_000,
  Laksamana: 62_000_000,
  Marsekal: 62_000_000,
};

export function getMonthlySalaryForRank(
  rankNameOrIndex: string | number,
  jabatan?: string,
): number {
  const rank =
    typeof rankNameOrIndex === 'number'
      ? (RANK_LADDER[rankNameOrIndex]?.pangkat ?? 'Letnan Dua')
      : rankNameOrIndex;

  if (
    (rank === 'Jenderal' ||
      rank === 'Laksamana' ||
      rank === 'Marsekal' ||
      rank === 'Jenderal Polisi') &&
    jabatan
  ) {
    const job = jabatan.toLowerCase();
    if (
      (job.includes('panglima tni') || job.includes('kapolri')) &&
      !job.includes('wakil') &&
      !job.includes('wakapolri') &&
      !job.includes('calon') &&
      !job.includes('kandidat')
    ) {
      return 78_000_000;
    }
    if (job.includes('wakil panglima') || job.includes('wakapolri')) {
      return 69_500_000;
    }
    return 62_000_000;
  }

  return RANK_SALARY_MAP[rank] ?? 6_800_000;
}

export function formatRupiah(amount: number, withSign = false): string {
  const abs = Math.abs(Math.round(amount));
  const formatted = new Intl.NumberFormat('id-ID').format(abs);
  if (amount < 0) {
    return `-Rp ${formatted}`;
  }
  if (withSign && amount > 0) {
    return `+Rp ${formatted}`;
  }
  return `Rp ${formatted}`;
}

export function computeTurnSalarySavings(params: {
  rankIndex: number;
  yearsElapsed: number;
  jabatan?: string;
}): number {
  const salary = getMonthlySalaryForRank(params.rankIndex, params.jabatan);
  // Effective career months represented by this stage step (minimum 4 months per case)
  const months = params.yearsElapsed > 0 ? Math.max(8, params.yearsElapsed * 6) : 4;
  // Realistic net monthly savings rate after household, family & living expenses
  const savingsRate =
    params.rankIndex < 3
      ? 0.32
      : params.rankIndex <= 5
        ? 0.22
        : params.rankIndex <= 8
          ? 0.25
          : 0.28;
  return Math.round((salary * savingsRate * months) / 100_000) * 100_000;
}

export function getSavingsStatus(
  saldo: number,
  korupsiCount: number,
): {
  label: string;
  textColor: string;
} {
  if (saldo < 0) {
    return {
      label: 'Defisit / Cicilan Koperasi',
      textColor: 'text-[#f29b9b]',
    };
  }
  if (saldo < 25_000_000) {
    return {
      label: 'Ketat / Pas-pasan',
      textColor: 'text-[#f2bc7d]',
    };
  }
  if (saldo >= 2_500_000_000 && korupsiCount >= 2) {
    return {
      label: 'Melimpah (Rawan Audit LHKPN)',
      textColor: 'text-[#f2bc7d]',
    };
  }
  if (saldo >= 600_000_000) {
    return {
      label: 'Mapan',
      textColor: 'text-[#7be0ab]',
    };
  }
  return {
    label: 'Stabil',
    textColor: 'text-[#d9c07c]',
  };
}
