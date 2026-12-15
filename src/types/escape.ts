export type AppId = 'console' | 'saludgest' | 'mail' | 'drive' | 'quadrants';

export type CenterId =
  | 'Hospital A'
  | 'Hospital B'
  | 'Centre C'
  | 'Residència D'
  | 'Serveis Corporatius';

export interface EmailItem {
  id: string;
  from: string;
  role: string;
  to: string;
  subject: string;
  date: string;
  body: string;
  /** Etiqueta visual opcional (ex. "Urgent", "Direcció", "Incidència") */
  tag?: string;
}

export interface DriveDocument {
  id: string;
  folder: 'Procediments' | 'Autoritzacions' | 'Qualitat i Seguretat' | 'Guies SaludGest';
  title: string;
  version: string;
  updatedAt: string;
  /** Marca visual útil per a pistes, sense regalar la resposta */
  statusLabel?: string;
  content: string;
}

export interface SaludGestAlert {
  id: string;
  ticketCode: string;
  center: CenterId;
  area: string;
  reporter: string;
  status: 'Bloquejat' | 'Pendent de validació' | 'Incidència oberta';
  summary: string;
  fields: Array<{ label: string; value: string }>;
}

export interface QuadrantNotice {
  id: string;
  center: CenterId;
  shift: 'Matí' | 'Tarda' | 'Nit' | 'General';
  author: string;
  date: string;
  message: string;
}

/** Les 4 mecàniques suportades pel motor de la Consola */
export type ChallengeMechanic =
  | {
      type: 'code';
      placeholder: string;
      /** Valors acceptats (es normalitzen majúscules, accents i espais) */
      acceptedValues: string[];
      /** Codis trampa habituals per donar feedback específic si cauen a la trampa */
      trapFeedback?: Record<string, string>;
    }
  | {
      type: 'select';
      multiple: boolean;
      options: Array<{ id: string; label: string }>;
      correctOptionIds: string[];
    }
  | {
      type: 'order';
      items: Array<{ id: string; label: string }>;
      correctOrderIds: string[];
    }
  | {
      type: 'final-assembly';
      /** Text amb marcadors {{0}}, {{1}}, etc. on encaixar les paraules desbloquejades */
      template: string;
      expectedWordsInOrder: string[];
    };

export interface ChallengeClues {
  emails?: EmailItem[];
  documents?: DriveDocument[];
  saludGestAlerts?: SaludGestAlert[];
  quadrantNotices?: QuadrantNotice[];
}

export interface ChallengeModule {
  id: string;
  number: number;
  center: CenterId;
  title: string;
  shortAlert: string;
  prompt: string;
  mechanic: ChallengeMechanic;
  /** Pistes escalonades (de menys a més directa) */
  hints: [string, string];
  /** Paraula clau operativa que es desbloqueja per al repte final */
  rewardWord: string;
  feedbackSuccess: string;
  feedbackError: string;
  clues: ChallengeClues;
  /** Accessos directes opcionals per guiar el jugador cap a les apps clau */
  quickLinks?: Array<{
    app: AppId;
    label: string;
    detail: string;
  }>;
}

export type GamePhase = 'briefing' | 'playing' | 'victory';

export interface GameState {
  phase: GamePhase;
  activeApp: AppId;
  activeChallengeId: string;
  solvedIds: string[];
  unlockedWords: Record<string, string>;
  attempts: Record<string, number>;
  hintsRevealed: Record<string, number>;
}