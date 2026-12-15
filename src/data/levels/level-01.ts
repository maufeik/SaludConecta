import type { LevelModule } from '../../types/escape';

export const level01: LevelModule = {
  id: 'level-01',
  number: 1,
  center: 'Xarxa SaludConecta',
  title: 'Tallar els rumors',
  subtitle: 'Descobreix la paraula clau en 6 intents (5 lletres, sense accents).',
  rewardWord: 'CANAL',
  learningTakeaway:
    'Els grups informals de WhatsApp generen versions contradictòries entre centres. Tota incidència o canvi operatiu s’ha de comunicar sempre pel canal oficial de SaludConecta.',
  mechanic: {
    type: 'wordle',
    solution: 'CANAL',
    maxAttempts: 6,
    clue: 'Per evitar rumors entre els 4 centres, cal fer servir sempre el _____ oficial.',
    hint: 'Comença per C i té dues A.',
  },
};