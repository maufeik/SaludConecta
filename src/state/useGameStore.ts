import { useEffect, useState } from 'react';
import { CHALLENGES } from '../data/mission';
import type { AppId, ChallengeModule, GameState } from '../types/escape';

const STORAGE_KEY = 'saludconecta-escape-state-v1';

const normalize = (value: string): string =>
  value
    .trim()
    .toUpperCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ');

const createInitialState = (): GameState => ({
  phase: 'briefing',
  activeApp: 'console',
  activeChallengeId: CHALLENGES[0]?.id ?? 'reto-01',
  solvedIds: [],
  unlockedWords: {},
  attempts: {},
  hintsRevealed: {},
});

const loadInitialState = (): GameState => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as GameState;
    const validIds = new Set(CHALLENGES.map((c) => c.id));
    if (!validIds.has(parsed.activeChallengeId)) {
      parsed.activeChallengeId = CHALLENGES[0]?.id ?? 'reto-01';
    }
    parsed.solvedIds = (parsed.solvedIds ?? []).filter((id) => validIds.has(id));
    if (parsed.phase === 'victory' && parsed.solvedIds.length < CHALLENGES.length) {
        parsed.phase = 'playing';
    }
    return parsed;
  } catch {
    return createInitialState();
  }
};

export interface ValidationResult {
  ok: boolean;
  message: string;
}

export function validateChallengeAnswer(
  challenge: ChallengeModule,
  answer: string | string[]
): ValidationResult {
  const { mechanic } = challenge;

  if (mechanic.type === 'code') {
    const clean = normalize(typeof answer === 'string' ? answer : '');
    const accepted = mechanic.acceptedValues.map(normalize);

    if (accepted.includes(clean)) {
      return { ok: true, message: challenge.feedbackSuccess };
    }

    if (mechanic.trapFeedback) {
      for (const [trapCode, trapMsg] of Object.entries(mechanic.trapFeedback)) {
        if (normalize(trapCode) === clean) {
          return { ok: false, message: trapMsg };
        }
      }
    }

    return { ok: false, message: challenge.feedbackError };
  }

  if (mechanic.type === 'select') {
    const selected = Array.isArray(answer) ? [...answer].sort() : [answer];
    const expected = [...mechanic.correctOptionIds].sort();
    const ok =
      selected.length === expected.length &&
      selected.every((id, idx) => id === expected[idx]);
    return { ok, message: ok ? challenge.feedbackSuccess : challenge.feedbackError };
  }

  if (mechanic.type === 'order') {
    const submitted = Array.isArray(answer) ? answer : [];
    const ok =
      submitted.length === mechanic.correctOrderIds.length &&
      submitted.every((id, idx) => id === mechanic.correctOrderIds[idx]);
    return { ok, message: ok ? challenge.feedbackSuccess : challenge.feedbackError };
  }

  // final-assembly
  const words = Array.isArray(answer) ? answer.map(normalize) : [];
  const expected = mechanic.expectedWordsInOrder.map(normalize);
  const ok =
    words.length === expected.length &&
    words.every((w, idx) => w === expected[idx]);
  return { ok, message: ok ? challenge.feedbackSuccess : challenge.feedbackError };
}

export function useGameStore() {
  const [state, setState] = useState<GameState>(loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignora errors de quota en mode privat
    }
  }, [state]);

  const startMission = () =>
    setState((prev) => ({ ...prev, phase: 'playing', activeApp: 'console' }));

  const setActiveApp = (app: AppId) =>
    setState((prev) => ({ ...prev, activeApp: app }));

  const setActiveChallenge = (challengeId: string) =>
    setState((prev) => ({ ...prev, activeChallengeId: challengeId, activeApp: 'console' }));

  const revealNextHint = (challengeId: string) =>
    setState((prev) => {
      const current = prev.hintsRevealed[challengeId] ?? 0;
      return {
        ...prev,
        hintsRevealed: { ...prev.hintsRevealed, [challengeId]: Math.min(current + 1, 2) },
      };
    });

  const submitAnswer = (
    challenge: ChallengeModule,
    answer: string | string[]
  ): ValidationResult => {
    const result = validateChallengeAnswer(challenge, answer);

    setState((prev) => {
      const nextAttempts = {
        ...prev.attempts,
        [challenge.id]: (prev.attempts[challenge.id] ?? 0) + 1,
      };

      if (!result.ok) {
        return { ...prev, attempts: nextAttempts };
      }

      const solvedIds = prev.solvedIds.includes(challenge.id)
        ? prev.solvedIds
        : [...prev.solvedIds, challenge.id];

      const unlockedWords = {
        ...prev.unlockedWords,
        [challenge.id]: challenge.rewardWord,
      };

      const allSolved = solvedIds.length >= CHALLENGES.length;

      return {
        ...prev,
        attempts: nextAttempts,
        solvedIds,
        unlockedWords,
        phase: allSolved ? 'victory' : prev.phase,
      };
    });

    return result;
  };

  const resetMission = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(createInitialState());
  };

  return {
    state,
    startMission,
    setActiveApp,
    setActiveChallenge,
    revealNextHint,
    submitAnswer,
    resetMission,
  };
}