import { ClinicalCase } from '@/features/cases/cases.types';

export function calculateProgress(cases: ClinicalCase[]) {
  const solved = cases.filter(c => c.solved).length;

  return {
    solvedCases: solved,
    totalCases: cases.length,
    percentage: Math.round((solved / cases.length) * 100),
  };
}
