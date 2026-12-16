import type { LevelModule } from '../../types/escape';

export const level03: LevelModule = {
  id: 'level-03',
  number: 3,
  center: 'Centre C · SaludGest 3.0',
  title: 'Monitor de Xarxa',
  subtitle: 'Endevina la paraula clau abans que la senyal del servidor caigui a zero.',
  storyTime: '07:25 h',
storySender: 'INCIDÈNCIA #03 · Consola SaludGest 3.0',
storyBrief:
  'Els 4 centres tornen a tenir connexió física, però SaludGest 3.0 bloqueja el pegat de recuperació per falta de vistiplau. Identifica l’acció formal necessària abans que caigui la senyal.',
  rewardWord: 'VALIDA',
  learningTakeaway:
    'A SaludGest 3.0, Sistemes comprova la viabilitat tècnica, però cap canvi en circuits compartits entre centres es pot aplicar sense l’autorització de l’òrgan que el valida.',
  mechanic: {
    type: 'hangman',
    solution: 'VALIDA',
    maxErrors: 6,
    clue: 'Abans d’activar un canvi entre centres a SaludGest 3.0, Direcció General revisa i _____ la petició.',
    hint: 'Verb de 6 lletres (acaba en A) sinònim d’aprovar o donar el vistiplau.',
  },
};