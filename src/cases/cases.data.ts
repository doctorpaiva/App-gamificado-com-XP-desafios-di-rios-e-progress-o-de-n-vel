import { ClinicalCase } from './cases.types';

export const clinicalCases: ClinicalCase[] = [
  {
    id: 'case-1',
    title: 'Dor torácica súbita',
    specialty: 'Clínica Médica',
    xp: 50,
    description:
      'Homem de 58 anos, hipertenso, chega à emergência com dor torácica súbita irradiando para o braço esquerdo.',
    options: [
      {
        id: 'a',
        text: 'Solicitar ECG imediatamente',
        isCorrect: true,
        feedback: 'Correto. ECG é prioridade em dor torácica.',
      },
      {
        id: 'b',
        text: 'Prescrever analgésico e observar',
        isCorrect: false,
        feedback: 'Incorreto. Pode atrasar diagnóstico de IAM.',
      },
      {
        id: 'c',
        text: 'Alta hospitalar',
        isCorrect: false,
        feedback: 'Gravíssimo. Dor torácica é emergência.',
      },
    ],
  },
];
