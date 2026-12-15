export type GamePhase = 'briefing' | 'playing' | 'victory';

export interface WordleMechanic {
  type: 'wordle';
  /** Paraula de 5 lletres en majúscules i sense accents */
  solution: string;
  maxAttempts: number;
  clue: string;
  hint: string;
}

export type LevelMechanic = WordleMechanic;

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