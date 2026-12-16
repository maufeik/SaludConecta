import { useEffect, useState } from 'react';
import { LEVELS } from '../data/mission';
import type { GameState } from '../types/escape';

const STORAGE_KEY = 'saludconecta_escape_v2';

const createInitialState = (): GameState => ({
  phase: 'briefing',
  activeLevelId: LEVELS[0]?.id ?? 'level-01',
  solvedIds: [],
  unlockedWords: {},
  attempts: {},
});

const loadInitialState = (): GameState => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as GameState;
    const validIds = new Set(LEVELS.map((l) => l.id));
    parsed.solvedIds = (parsed.solvedIds ?? []).filter((id) => validIds.has(id));

    if (!validIds.has(parsed.activeLevelId)) {
      parsed.activeLevelId = LEVELS[0]?.id ?? 'level-01';
    }
    if (parsed.phase === 'victory' && parsed.solvedIds.length < LEVELS.length) {
      parsed.phase = 'playing';
    }
    return parsed;
  } catch {
    return createInitialState();
  }
};

export function useGameStore() {
  const [state, setState] = useState<GameState>(loadInitialState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const startMission = () => {
    setState((prev) => ({ ...prev, phase: 'playing' }));
  };

  const setActiveLevel = (id: string) => {
    setState((prev) => ({ ...prev, activeLevelId: id }));
  };

  const completeLevel = (levelId: string, rewardWord: string, usedAttempts: number) => {
    setState((prev) => {
      const nextSolved = prev.solvedIds.includes(levelId)
        ? prev.solvedIds
        : [...prev.solvedIds, levelId];

      const allSolved = nextSolved.length >= LEVELS.length;
      const nextPending = LEVELS.find((l) => !nextSolved.includes(l.id));

      return {
        ...prev,
        solvedIds: nextSolved,
        unlockedWords: { ...prev.unlockedWords, [levelId]: rewardWord },
        attempts: {
          ...prev.attempts,
          [levelId]: (prev.attempts[levelId] ?? 0) + usedAttempts,
        },
        activeLevelId: nextPending ? nextPending.id : prev.activeLevelId,
        phase: allSolved ? 'victory' : prev.phase,
      };
    });
  };

  const resetMission = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(createInitialState());
  };

  return {
    state,
    startMission,
    setActiveLevel,
    completeLevel,
    resetMission,
  };
}