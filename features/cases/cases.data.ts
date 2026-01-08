import { ClinicalCase } from './cases.types';

export const clinicalCases: ClinicalCase[] = [
  {
    id: '1',
    title: 'Dor torácica súbita',
    system: 'cardio',
    difficulty: 'easy',
    solved: false,
  },
  {
    id: '2',
    title: 'Dispneia progressiva',
    system: 'resp',
    difficulty: 'medium',
    solved: true,
  },
];
