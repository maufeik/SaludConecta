import { useCallback, useEffect, useState } from 'react';
import { CheckCircle2, Lightbulb, RotateCcw, Wifi, WifiOff } from 'lucide-react';
import type { HangmanMechanic, LevelModule } from '../../types/escape';

interface HangmanGameProps {
  level: LevelModule;
  mechanic: HangmanMechanic;
  isSolved: boolean;
  onWin: (usedAttempts: number) => void;
}

const KEYBOARD_ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['Z', 'X', 'C', 'V', 'B', 'N', 'M'],
];

export function HangmanGame({ level, mechanic, isSolved, onWin }: HangmanGameProps) {
  const solution = mechanic.solution.toUpperCase();
  const uniqueSolutionLetters = Array.from(new Set(solution.split('')));

  const [guessed, setGuessed] = useState<string[]>(() =>
    isSolved ? uniqueSolutionLetters : []
  );
  const [showHint, setShowHint] = useState(false);

  const wrongLetters = guessed.filter((ch) => !solution.includes(ch));
  const errors = wrongLetters.length;
  const remainingSignal = Math.max(mechanic.maxErrors - errors, 0);

  const hasWon =
    isSolved || uniqueSolutionLetters.every((ch) => guessed.includes(ch));
  const hasLost = !hasWon && errors >= mechanic.maxErrors;
  const isPlaying = !hasWon && !hasLost;

  const handleGuess = useCallback(
    (letter: string) => {
      if (!isPlaying) return;
      if (!/^[A-Z]$/.test(letter)) return;
      setGuessed((prev) => (prev.includes(letter) ? prev : [...prev, letter]));
    },
    [isPlaying]
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const upper = event.key.toUpperCase();
      if (/^[A-Z]$/.test(upper)) {
        handleGuess(upper);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleGuess]);

  const handleRetry = () => {
    setGuessed([]);
  };

  const signalColor =
    remainingSignal <= 1
      ? 'bg-rose-500'
      : remainingSignal <= 3
        ? 'bg-amber-400'
        : 'bg-emerald-500';

  const statusText =
    remainingSignal === 0
      ? 'Connexió perduda'
      : remainingSignal <= 2
        ? 'Senyal crític'
        : remainingSignal <= 4
          ? 'Inestabilitat detectada'
          : 'Servidor estable';

  return (
    <div className="max-w-md mx-auto space-y-4">
      {/* Pista del repte */}
      <div className="bg-teal-50 border border-teal-200 rounded-2xl p-4 space-y-2">
        <p className="text-sm font-medium text-teal-950 leading-snug">{mechanic.clue}</p>
        <div className="flex items-center justify-between gap-2 text-xs text-teal-700">
          <span>Cada lletra incorrecta redueix l’estabilitat de la xarxa.</span>
          {!showHint && isPlaying && (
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

      {/* Monitor d'estabilitat de senyal (substitueix la forca) */}
      <div className="bg-slate-900 text-white rounded-2xl p-4 space-y-3 border border-slate-800">
        <div className="flex items-center justify-between text-xs">
          <span className="inline-flex items-center gap-1.5 font-semibold">
            {remainingSignal > 0 ? (
              <Wifi className="w-4 h-4 text-teal-400" />
            ) : (
              <WifiOff className="w-4 h-4 text-rose-400" />
            )}
            {statusText}
          </span>
          <span className="font-mono text-slate-300">
            Senyal: {remainingSignal}/{mechanic.maxErrors}
          </span>
        </div>

        <div className="grid grid-cols-6 gap-1.5 items-end h-12 pt-1">
          {Array.from({ length: mechanic.maxErrors }).map((_, idx) => {
            const active = idx < remainingSignal;
            const heightPercent = 35 + ((idx + 1) / mechanic.maxErrors) * 65;
            return (
              <div key={idx} className="h-full flex items-end">
                <div
                  style={{ height: `${heightPercent}%` }}
                  className={`w-full rounded-md transition-all duration-300 ${
                    active ? signalColor : 'bg-slate-700/70'
                  }`}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Caselles de la paraula */}
      <div className="flex justify-center gap-2 py-2">
        {solution.split('').map((char, idx) => {
          const revealed = guessed.includes(char) || hasWon;
          return (
            <div
              key={idx}
              className={`w-11 h-13 sm:w-12 sm:h-14 rounded-xl border-2 flex items-center justify-center text-2xl font-bold uppercase transition ${
                hasWon
                  ? 'bg-emerald-500 border-emerald-500 text-white'
                  : revealed
                    ? 'bg-white border-teal-500 text-slate-900'
                    : hasLost
                      ? 'bg-rose-50 border-rose-300 text-rose-400'
                      : 'bg-white border-slate-300 text-slate-400'
              }`}
            >
              {revealed ? char : '_'}
            </div>
          );
        })}
      </div>

      {/* Victòria */}
      {hasWon && (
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
              onClick={() => onWin(errors + 1)}
              className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm py-2.5 rounded-xl transition cursor-pointer"
            >
              Desar paraula clau i continuar
            </button>
          )}
        </div>
      )}

      {/* Derrota */}
      {hasLost && (
        <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4 space-y-3 text-center">
          <p className="text-sm font-semibold text-rose-900">
            El servidor s’ha desconnectat per massa errors! Reinicia el monitor per tornar-ho a
            provar.
          </p>
          <button
            type="button"
            onClick={handleRetry}
            className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold px-4 py-2 rounded-xl transition cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Reconnectar i reintentar
          </button>
        </div>
      )}

      {/* Teclat tàctil */}
      {isPlaying && (
        <div className="space-y-1.5 pt-1 select-none">
          {KEYBOARD_ROWS.map((row, rIdx) => (
            <div key={rIdx} className="flex justify-center gap-1">
              {row.map((key) => {
                const used = guessed.includes(key);
                const hit = used && solution.includes(key);
                const miss = used && !solution.includes(key);
                return (
                  <button
                    key={key}
                    type="button"
                    disabled={used}
                    onClick={() => handleGuess(key)}
                    className={`h-11 flex-1 max-w-9 rounded-lg border font-bold text-xs sm:text-sm flex items-center justify-center transition ${
                      hit
                        ? 'bg-emerald-500 text-white border-emerald-600 cursor-default'
                        : miss
                          ? 'bg-rose-200 text-rose-700 border-rose-300 opacity-60 cursor-default'
                          : 'bg-slate-200 hover:bg-slate-300 text-slate-900 border-slate-300 active:scale-95 cursor-pointer'
                    }`}
                  >
                    {key}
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