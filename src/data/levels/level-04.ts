import type { LevelModule } from '../../types/escape';

export const level04: LevelModule = {
  id: 'level-04',
  number: 4,
  center: 'Xarxa Corporativa · Criteris',
  title: 'El Cadenat de Prioritats',
  subtitle: 'Dedueix el codi de 4 nodes (entre 6 possibles, sense repetir) en 7 intents.',
  storyTime: '07:35 h',
storySender: 'INCIDÈNCIA #04 · Cua de Peticions',
storyBrief:
  'Amb l’autorització activa, els centres, Sistemes i Direcció envien alertes alhora i col·lapsen el sistema. Obre el cadenat deduint l’ordre de prioritat exacte per desbloquejar la cua.',
  rewardWord: 'CRITERI',
  learningTakeaway:
    'Quan una incidència afecta diversos centres, improvisar prioritats genera colls d’ampolla. Unificar el criteri operatiu entre centres, Sistemes i Direcció assegura una resposta coordinada a tota la xarxa.',
  mechanic: {
    type: 'mastermind',
    tokens: [
      { id: 'HA', code: 'H-A', label: 'Hospital A', colorClass: 'bg-sky-600 text-white border-sky-700' },
      { id: 'HB', code: 'H-B', label: 'Hospital B', colorClass: 'bg-indigo-600 text-white border-indigo-700' },
      { id: 'CC', code: 'C-C', label: 'Centre C', colorClass: 'bg-amber-500 text-slate-950 border-amber-600' },
      { id: 'RD', code: 'R-D', label: 'Residència D', colorClass: 'bg-emerald-600 text-white border-emerald-700' },
      { id: 'SIS', code: 'SIS', label: 'Sistemes', colorClass: 'bg-violet-600 text-white border-violet-700' },
      { id: 'DIR', code: 'DIR', label: 'Direcció', colorClass: 'bg-rose-600 text-white border-rose-700' },
    ],
    solution: ['CC', 'SIS', 'HA', 'DIR'],
    maxAttempts: 7,
    clue: 'Desbloqueja el cadenat operatiu deduint quins 4 nodes intervenen en la resolució i en quin ordre exacte.',
    hint: 'El codi combina dos centres assistencials i dues àrees corporatives, i comença pel Centre C (C-C).',
  },
};