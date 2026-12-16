import type { LevelModule } from '../../types/escape';

export const level02: LevelModule = {
  id: 'level-02',
  number: 2,
  center: 'Els 4 centres',
  title: 'Reconnectar la xarxa',
  subtitle: 'Toca les caselles per girar els cables i connectar CORP amb els 4 centres.',
  storyTime: '07:15 h',
storySender: 'INCIDÈNCIA #02 · Comunicat de Sistemes',
storyBrief:
  'Pel canal oficial es confirma que no és un ciberatac, però el bloqueig preventiu ha tallat l’enllaç entre seus. Reconnecta el servidor central (CORP) amb els 4 centres per recuperar la comunicació.',
  rewardWord: 'XARXA',
  learningTakeaway:
    'Cap centre pot operar aïllat: un tall de comunicació en un node bloqueja derivacions i circuits compartits entre l’Hospital A, l’Hospital B, el Centre C i la Residència D.',
  mechanic: {
    type: 'pipes',
    cols: 6,
    clue: 'Porta senyal des de CORP fins als 4 centres alhora esquivant els nodes bloquejats.',
    hint: 'Comença baixant des de CORP cap a la fila 2: des d’allà pots bifurcar cap a l’Hospital A a l’esquerra i cap a l’Hospital B i la resta a la dreta.',
    cells: [
      // Fila 0
      { kind: 'elbow', rotation: 2 },
      { kind: 'straight', rotation: 0 },
      { kind: 'source', rotation: 2, label: 'CORP' },
      { kind: 'blocked', rotation: 0 },
      { kind: 'elbow', rotation: 3 },
      { kind: 'straight', rotation: 1 },
      // Fila 1
      { kind: 'elbow', rotation: 3 },
      { kind: 'straight', rotation: 0 },
      { kind: 'tee', rotation: 1 },
      { kind: 'straight', rotation: 0 },
      { kind: 'tee', rotation: 3 },
      { kind: 'target', rotation: 3, label: 'HOSP B' },
      // Fila 2
      { kind: 'target', rotation: 0, label: 'HOSP A' },
      { kind: 'blocked', rotation: 0 },
      { kind: 'elbow', rotation: 0 },
      { kind: 'straight', rotation: 1 },
      { kind: 'straight', rotation: 1 },
      { kind: 'elbow', rotation: 2 },
      // Fila 3
      { kind: 'straight', rotation: 0 },
      { kind: 'elbow', rotation: 3 },
      { kind: 'straight', rotation: 0 },
      { kind: 'straight', rotation: 0 },
      { kind: 'tee', rotation: 0 },
      { kind: 'blocked', rotation: 0 },
      // Fila 4
      { kind: 'elbow', rotation: 1 },
      { kind: 'straight', rotation: 1 },
      { kind: 'blocked', rotation: 0 },
      { kind: 'elbow', rotation: 2 },
      { kind: 'straight', rotation: 1 },
      { kind: 'straight', rotation: 0 },
      // Fila 5
      { kind: 'elbow', rotation: 0 },
      { kind: 'target', rotation: 0, label: 'CENTRE C' },
      { kind: 'straight', rotation: 1 },
      { kind: 'tee', rotation: 2 },
      { kind: 'target', rotation: 0, label: 'RES. D' },
      { kind: 'elbow', rotation: 3 },
    ],
  },
};