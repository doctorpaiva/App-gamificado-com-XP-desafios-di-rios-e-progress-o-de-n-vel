export type CaseOption = {
  id: string;
  text: string;
  isCorrect: boolean;
  feedback: string;
};

export type ClinicalCase = {
  id: string;
  title: string;
  description: string;
  specialty: string;
  xp: number;
  options: CaseOption[];
};
