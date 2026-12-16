import { KeyRound, Lock, RotateCcw, Unlock } from 'lucide-react';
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
  const activeLevel = LEVELS.find((l) => l.id === state.activeLevelId) ?? LEVELS[0];
  const isSolved = state.solvedIds.includes(activeLevel.id);
  const words = Object.values(state.unlockedWords);

  return (
    <div className="min-h-dvh flex flex-col bg-slate-50 text-slate-800">
      {/* Barra superior compacta */}
      <header className="border-b border-slate-200 bg-white px-4 py-3 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-teal-500 shrink-0" />
            <span className="font-bold text-sm text-slate-900 truncate">{MISSION_META.title}</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-200 font-semibold shrink-0">
              {state.solvedIds.length}/{LEVELS.length}
            </span>
          </div>

          <button
            type="button"
            onClick={onReset}
            title="Reiniciar progrés"
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition cursor-pointer shrink-0"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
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
        {/* Selector de reptes (es veu quan n'hi ha més d'1) */}
        {LEVELS.length > 1 && (
          <div className="flex gap-2 overflow-x-auto pb-1">
            {LEVELS.map((level) => {
              const solved = state.solvedIds.includes(level.id);
              const active = level.id === activeLevel.id;
              return (
                <button
                  key={level.id}
                  type="button"
                  onClick={() => onSelectLevel(level.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold shrink-0 transition cursor-pointer ${
                    active
                      ? 'bg-teal-600 text-white border-teal-600'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {solved ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                  Repte {level.number}
                </button>
              );
            })}
          </div>
        )}

        {/* Capçalera del repte */}
        <div className="text-center space-y-1">
          <span className="text-xs uppercase tracking-wider font-semibold text-teal-700">
            Repte {activeLevel.number} · {activeLevel.center}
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
    </div>
  );
}