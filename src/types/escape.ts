export type GamePhase = 'briefing' | 'playing' | 'victory';

export interface WordleMechanic {
  type: 'wordle';
  /** Paraula de 5 lletres en majúscules i sense accents */
  solution: string;
  maxAttempts: number;
  clue: string;
  hint: string;
}

export type PipeKind = 'straight' | 'elbow' | 'tee' | 'cross' | 'source' | 'target' | 'blocked';

export interface PipeCellConfig {
  kind: PipeKind;
  /** Rotació inicial (0, 1, 2 o 3 girs de 90° en sentit horari) */
  rotation: 0 | 1 | 2 | 3;
  /** Etiqueta curta per a source/target (ex. 'CORP', 'HOSP A') */
  label?: string;
}

export interface PipesMechanic {
  type: 'pipes';
  cols: number;
  clue: string;
  hint: string;
  cells: PipeCellConfig[];
}

export interface LevelModule {
  id: string;
  number: number;
  center: string;
  title: string;
  subtitle: string;
  rewardWord: string;
  /** Aprenentatge curt (2 línies) que apareix només en guanyar */
  learningTakeaway: string;
  mechanic: LevelMechanic;
}

export interface GameState {
  phase: GamePhase;
  activeLevelId: string;
  solvedIds: string[];
  unlockedWords: Record<string, string>;
  attempts: Record<string, number>;
}
export interface HangmanMechanic {
  type: 'hangman';
  /** Paraula en majúscules i sense accents */
  solution: string;
  maxErrors: number;
  clue: string;
  hint: string;
}

export interface MastermindToken {
  id: string;
  code: string;
  label: string;
  colorClass: string;
}

export interface MastermindMechanic {
  type: 'mastermind';
  tokens: MastermindToken[];
  /** Seqüència de 4 ids de tokens (sense repetir) */
  solution: string[];
  maxAttempts: number;
  clue: string;
  hint: string;
}

export type LevelMechanic =
  | WordleMechanic
  | PipesMechanic
  | HangmanMechanic
  | MastermindMechanic;