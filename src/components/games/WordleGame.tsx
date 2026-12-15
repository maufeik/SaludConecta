import { useCallback, useEffect, useState } from 'react';
import { CheckCircle2, Delete, Lightbulb, RotateCcw } from 'lucide-react';
import type { LevelModule, WordleMechanic } from '../../types/escape';
import { VALID_WORDS_CA_5 } from '../../data/dictionary-ca-5';

type LetterState = 'correct' | 'present' | 'absent' | 'empty';

interface WordleGameProps {
  level: LevelModule;
  mechanic: WordleMechanic;
  isSolved: boolean;
  onWin: (usedAttempts: number) => void;
}

const KEYBOARD_ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'BACK'],
];

const PRIORITY: Record<LetterState, number> = {
  empty: 0,
  absent: 1,
  present: 2,
  correct: 3,
};

function evaluateGuess(guess: string, solution: string): LetterState[] {
  const result: LetterState[] = Array.from({ length: solution.length }, () => 'absent');
  const remaining: Record<string, number> = {};

  for (let i = 0; i < solution.length; i += 1) {
    if (guess[i] === solution[i]) {
      result[i] = 'correct';
    } else {
      const ch = solution[i];
      remaining[ch] = (remaining[ch] ?? 0) + 1;
    }
  }

  for (let i = 0; i < solution.length; i += 1) {
    if (result[i] === 'correct') continue;
    const ch = guess[i];
    if ((remaining[ch] ?? 0) > 0) {
      result[i] = 'present';
      remaining[ch] -= 1;
    }
  }

  return result;
}

function getTileClasses(state: LetterState, filled: boolean): string {
  if (state === 'correct') return 'bg-emerald-500 border-emerald-500 text-white';
  if (state === 'present') return 'bg-amber-400 border-amber-400 text-slate-950';
  if (state === 'absent') return 'bg-slate-500 border-slate-500 text-white';
  return filled
    ? 'bg-white border-slate-500 text-slate-900 scale-[1.02]'
    : 'bg-white border-slate-200 text-slate-900';
}

function getKeyClasses(state: LetterState | undefined): string {
  if (state === 'correct') return 'bg-emerald-500 text-white border-emerald-600';
  if (state === 'present') return 'bg-amber-400 text-slate-950 border-amber-500';
  if (state === 'absent') return 'bg-slate-400 text-white border-slate-400';
  return 'bg-slate-200 hover:bg-slate-300 text-slate-900 border-slate-300';
}

export function WordleGame({ level, mechanic, isSolved, onWin }: WordleGameProps) {
  const solution = mechanic.solution.toUpperCase();
  const wordLength = solution.length;

  const [guesses, setGuesses] = useState<string[]>(() => (isSolved ? [solution] : []));
  const [currentGuess, setCurrentGuess] = useState('');
  const [status, setStatus] = useState<'playing' | 'won' | 'lost'>(() =>
    isSolved ? 'won' : 'playing'
  );
  const [showHint, setShowHint] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const keyStates: Record<string, LetterState> = {};
  for (const guess of guesses) {
    const evaluation = evaluateGuess(guess, solution);
    for (let i = 0; i < guess.length; i += 1) {
      const ch = guess[i];
      const next = evaluation[i];
      const prev = keyStates[ch] ?? 'empty';
      if (PRIORITY[next] > PRIORITY[prev]) {
        keyStates[ch] = next;
      }
    }
  }

  const handleKey = useCallback(
    (key: string) => {
      if (status !== 'playing') return;
      setErrorMsg(null);

      if (key === 'BACK') {
        setCurrentGuess((prev) => prev.slice(0, -1));
        return;
      }

      if (key === 'ENTER') {
        if (currentGuess.length < wordLength) {
          setErrorMsg(`Falten ${wordLength - currentGuess.length} lletres.`);
          return;
        }
        if (currentGuess !== solution && !VALID_WORDS_CA_5.has(currentGuess)) {
            setErrorMsg('Aquesta paraula no és al diccionari català.');
            return;
        }
        const nextGuesses = [...guesses, currentGuess];
        setGuesses(nextGuesses);
        setCurrentGuess('');

        if (currentGuess === solution) {
          setStatus('won');
        } else if (nextGuesses.length >= mechanic.maxAttempts) {
          setStatus('lost');
        }
        return;
      }

      if (/^[A-Z]$/.test(key) && currentGuess.length < wordLength) {
        setCurrentGuess((prev) => prev + key);
      }
    },
    [currentGuess, guesses, mechanic.maxAttempts, solution, status, wordLength]
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.key === 'Backspace') {
        handleKey('BACK');
      } else if (event.key === 'Enter') {
        event.preventDefault();
        handleKey('ENTER');
      } else {
        const upper = event.key.toUpperCase();
        if (/^[A-Z]$/.test(upper)) {
          handleKey(upper);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleKey]);

  const handleRetry = () => {
    setGuesses([]);
    setCurrentGuess('');
    setStatus('playing');
    setErrorMsg(null);
  };

  return (
    <div className="max-w-md mx-auto space-y-4">
      {/* Pista del repte */}
      <div className="bg-teal-50 border border-teal-200 rounded-2xl p-4 space-y-2">
        <p className="text-sm font-medium text-teal-950 leading-snug">{mechanic.clue}</p>
        <div className="flex items-center justify-between gap-2 text-xs text-teal-700">
          <span>
            Verd: lloc correcte · Groc: hi és però en un altre lloc
          </span>
          {!showHint && status === 'playing' && (
            <button
              type="button"
              onClick={() => setShowHint(true)}
              className="inline-flex items-center gap-1 font-semibold text-amber-700 bg-amber-100 hover:bg-amber-200 px-2.5 py-1 rounded-lg transition cursor-pointer shrink-0"
            >
              <Lightbulb className="w-3.5 h-3.5" />
              Pista
            </button>
          )}
        </div>
        {showHint && (
          <p className="text-xs bg-amber-50 border border-amber-200 text-amber-900 rounded-lg px-3 py-2">
            <strong>Pista:</strong> {mechanic.hint}
          </p>
        )}
      </div>

      {/* Graella 6x5 */}
      <div className="grid gap-1.5 justify-center">
        {Array.from({ length: mechanic.maxAttempts }).map((_, rowIdx) => {
          const isSubmitted = rowIdx < guesses.length;
          const isCurrent = rowIdx === guesses.length && status === 'playing';
          const word = isSubmitted ? guesses[rowIdx] : isCurrent ? currentGuess : '';
          const evaluation = isSubmitted ? evaluateGuess(word, solution) : null;

          return (
            <div key={rowIdx} className="grid grid-cols-5 gap-1.5">
              {Array.from({ length: wordLength }).map((__, colIdx) => {
                const letter = word[colIdx] ?? '';
                const tileState: LetterState = evaluation ? evaluation[colIdx] : 'empty';
                return (
                  <div
                    key={colIdx}
                    className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl border-2 flex items-center justify-center text-xl font-bold uppercase transition ${getTileClasses(
                      tileState,
                      Boolean(letter)
                    )}`}
                  >
                    {letter}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>

      {errorMsg && (
        <p className="text-center text-xs font-semibold text-rose-600">{errorMsg}</p>
      )}

      {/* Targeta de victòria amb l'aprenentatge */}
      {status === 'won' && (
        <div className="bg-emerald-50 border border-emerald-300 rounded-2xl p-4 space-y-3">
          <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>Paraula desbloquejada: {level.rewardWord}</span>
          </div>
          <p className="text-xs sm:text-sm text-emerald-950 leading-relaxed">
            {level.learningTakeaway}
          </p>
          {!isSolved && (
            <button
              type="button"
              onClick={() => onWin(guesses.length)}
              className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm py-2.5 rounded-xl transition cursor-pointer"
            >
              Desar paraula clau i continuar
            </button>
          )}
        </div>
      )}

      {/* Derrota: permet reintentar a l'instant */}
      {status === 'lost' && (
        <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4 space-y-3 text-center">
          <p className="text-sm font-semibold text-rose-900">
            S’han esgotat els intents! Torna-ho a provar amb les lletres que ja has descobert.
          </p>
          <button
            type="button"
            onClick={handleRetry}
            className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold px-4 py-2 rounded-xl transition cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Tornar a intentar
          </button>
        </div>
      )}

      {/* Teclat tàctil en pantalla */}
      {status === 'playing' && (
        <div className="space-y-1.5 pt-1 select-none">
          {KEYBOARD_ROWS.map((row, rIdx) => (
            <div key={rIdx} className="flex justify-center gap-1">
              {row.map((key) => {
                const isAction = key === 'ENTER' || key === 'BACK';
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => handleKey(key)}
                    className={`h-11 rounded-lg border font-bold text-xs sm:text-sm flex items-center justify-center transition active:scale-95 cursor-pointer ${
                      isAction
                        ? 'px-2.5 sm:px-3 bg-teal-600 hover:bg-teal-700 text-white border-teal-700'
                        : `flex-1 max-w-9 ${getKeyClasses(keyStates[key])}`
                    }`}
                  >
                    {key === 'BACK' ? <Delete className="w-4 h-4" /> : key === 'ENTER' ? 'OK' : key}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}