import { useEffect, useState } from 'react';
import { Clock, Eye, EyeOff, KeyRound, Lock, Radio, RotateCcw, Unlock } from 'lucide-react';
import { LEVELS, MISSION_META } from '../data/mission';
import type { GameState } from '../types/escape';
import { WordleGame } from './games/WordleGame';
import { PipesGame } from './games/PipesGame';
import { HangmanGame } from './games/HangmanGame';
import { MastermindGame } from './games/MastermindGame';
import { LightsOutGame } from './games/LightsOutGame';
import { ProtocolGame } from './games/ProtocolGame';

interface GameShellProps {
  state: GameState;
  onSelectLevel: (id: string) => void;
  onCompleteLevel: (levelId: string, rewardWord: string, usedAttempts: number) => void;
  onReset: () => void;
}

export function GameShell({
  state,
  onSelectLevel,
  onCompleteLevel,
  onReset,
}: GameShellProps) {
  const [secondsLeft, setSecondsLeft] = useState(60 * 60);
  const [evaluatorMode, setEvaluatorMode] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const activeLevel = LEVELS.find((l) => l.id === state.activeLevelId) ?? LEVELS[0];
  const isSolved = state.solvedIds.includes(activeLevel.id);
  const words = Object.values(state.unlockedWords);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');
  const isUrgent = secondsLeft <= 10 * 60;

  return (
    <div className="min-h-dvh flex flex-col bg-slate-50 text-slate-800">
      {/* Barra superior amb progrés i compte enrere */}
      <header className="border-b border-slate-200 bg-white px-4 py-3 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-teal-500 shrink-0" />
            <span className="font-bold text-sm text-slate-900 truncate">{MISSION_META.title}</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-200 font-semibold shrink-0">
              {state.solvedIds.length}/{LEVELS.length}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span
              title="Temps restant abans del canvi de torn (08:00 h)"
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-mono text-xs font-bold border ${
                secondsLeft === 0
                  ? 'bg-rose-100 text-rose-800 border-rose-300'
                  : isUrgent
                    ? 'bg-amber-100 text-amber-900 border-amber-300'
                    : 'bg-slate-900 text-teal-300 border-slate-800'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              {secondsLeft === 0 ? 'FORA DE TERMINI' : `${mins}:${secs}`}
            </span>

            <button
              type="button"
              onClick={onReset}
              title="Reiniciar progrés"
              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {words.length > 0 && (
          <div className="max-w-3xl mx-auto mt-2 flex items-center gap-1.5 overflow-x-auto text-xs">
            <KeyRound className="w-3.5 h-3.5 text-teal-600 shrink-0" />
            {words.map((word) => (
              <span
                key={word}
                className="px-2 py-0.5 rounded bg-teal-50 border border-teal-200 text-teal-800 font-mono font-semibold shrink-0"
              >
                {word}
              </span>
            ))}
          </div>
        )}
      </header>

      <main className="flex-1 max-w-3xl w-full mx-auto p-4 sm:p-6 space-y-5">
        {/* Selector de sales amb bloqueig seqüencial */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          {LEVELS.map((level, idx) => {
            const solved = state.solvedIds.includes(level.id);
            const active = level.id === activeLevel.id;
            const prevSolved = idx === 0 || state.solvedIds.includes(LEVELS[idx - 1].id);
            const unlocked = evaluatorMode || solved || prevSolved;

            return (
              <button
                key={level.id}
                type="button"
                disabled={!unlocked}
                onClick={() => onSelectLevel(level.id)}
                title={
                  unlocked
                    ? `Sala ${level.number}: ${level.title}`
                    : `Supera la Sala ${level.number - 1} per desbloquejar`
                }
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold shrink-0 transition ${
                  active
                    ? 'bg-teal-600 text-white border-teal-600 cursor-pointer'
                    : unlocked
                      ? 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 cursor-pointer'
                      : 'bg-slate-100 text-slate-400 border-slate-200 opacity-70 cursor-not-allowed'
                }`}
              >
                {solved ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                Sala {level.number}
              </button>
            );
          })}
        </div>

        {/* Alerta narrativa de la crisi (fil conductor) */}
        <section className="bg-slate-900 text-slate-100 rounded-2xl p-4 border border-slate-800 space-y-1.5 shadow-xs">
          <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
            <span className="inline-flex items-center gap-1.5 text-amber-400 font-bold uppercase tracking-wider">
              <Radio className="w-3.5 h-3.5 animate-pulse" />
              {activeLevel.storySender}
            </span>
            <span className="px-2 py-0.5 rounded bg-slate-800 text-teal-300 font-bold">
              {activeLevel.storyTime}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
            {activeLevel.storyBrief}
          </p>
        </section>

        {/* Capçalera del repte */}
        <div className="text-center space-y-1">
          <span className="text-xs uppercase tracking-wider font-semibold text-teal-700">
            Sala {activeLevel.number} · {activeLevel.center}
          </span>
          <h1 className="text-2xl font-bold text-slate-900">{activeLevel.title}</h1>
          <p className="text-xs sm:text-sm text-slate-500">{activeLevel.subtitle}</p>
        </div>

        {/* Minijoc actiu */}
        {activeLevel.mechanic.type === 'wordle' && (
          <WordleGame
            key={activeLevel.id}
            level={activeLevel}
            mechanic={activeLevel.mechanic}
            isSolved={isSolved}
            onWin={(usedAttempts) =>
              onCompleteLevel(activeLevel.id, activeLevel.rewardWord, usedAttempts)
            }
          />
        )}

        {activeLevel.mechanic.type === 'pipes' && (
          <PipesGame
            key={activeLevel.id}
            level={activeLevel}
            mechanic={activeLevel.mechanic}
            isSolved={isSolved}
            onWin={(usedAttempts) =>
              onCompleteLevel(activeLevel.id, activeLevel.rewardWord, usedAttempts)
            }
          />
        )}

        {activeLevel.mechanic.type === 'hangman' && (
          <HangmanGame
            key={activeLevel.id}
            level={activeLevel}
            mechanic={activeLevel.mechanic}
            isSolved={isSolved}
            onWin={(usedAttempts) =>
              onCompleteLevel(activeLevel.id, activeLevel.rewardWord, usedAttempts)
            }
          />
        )}

        {activeLevel.mechanic.type === 'mastermind' && (
          <MastermindGame
            key={activeLevel.id}
            level={activeLevel}
            mechanic={activeLevel.mechanic}
            isSolved={isSolved}
            onWin={(usedAttempts) =>
              onCompleteLevel(activeLevel.id, activeLevel.rewardWord, usedAttempts)
            }
          />
        )}

        {activeLevel.mechanic.type === 'lights-out' && (
          <LightsOutGame
            key={activeLevel.id}
            level={activeLevel}
            mechanic={activeLevel.mechanic}
            isSolved={isSolved}
            onWin={(usedAttempts) =>
              onCompleteLevel(activeLevel.id, activeLevel.rewardWord, usedAttempts)
            }
          />
        )}

        {activeLevel.mechanic.type === 'protocol' && (
          <ProtocolGame
            key={activeLevel.id}
            level={activeLevel}
            mechanic={activeLevel.mechanic}
            isSolved={isSolved}
            onWin={(usedAttempts) =>
              onCompleteLevel(activeLevel.id, activeLevel.rewardWord, usedAttempts)
            }
          />
        )}
      </main>

      {/* Peu discret amb accés per al professor/avaluador */}
      <footer className="border-t border-slate-200 bg-white/80 py-3 px-4 mt-6">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-2 text-[11px] text-slate-500">
          <span>SaludConecta S.A. · Escape Room Formatiu</span>
          <button
            type="button"
            onClick={() => setEvaluatorMode((prev) => !prev)}
            className="inline-flex items-center gap-1 text-slate-500 hover:text-teal-700 font-medium transition cursor-pointer"
          >
            {evaluatorMode ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            {evaluatorMode ? 'Tancar mode avaluador' : 'Mode avaluador (obrir totes les sales)'}
          </button>
        </div>
      </footer>
    </div>
  );
}