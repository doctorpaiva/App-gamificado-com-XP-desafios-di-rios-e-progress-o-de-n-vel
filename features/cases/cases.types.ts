export type ClinicalCase = {
  id: string;
  title: string;
  system: 'cardio' | 'resp' | 'neuro' | 'digestivo';
  difficulty: 'easy' | 'medium' | 'hard';
  solved: boolean;
};
