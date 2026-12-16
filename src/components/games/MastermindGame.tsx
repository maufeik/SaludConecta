import { useMemo, useState } from 'react';
import { CheckCircle2, Delete, Lightbulb, Lock, RotateCcw, Unlock } from 'lucide-react';
import type { LevelModule, MastermindMechanic, MastermindToken } from '../../types/escape';

interface MastermindGameProps {
  level: LevelModule;
  mechanic: MastermindMechanic;
  isSolved: boolean;
  onWin: (usedAttempts: number) => void;
}

interface AttemptResult {
  guess: string[];
  exact: number;
  misplaced: number;
}

function evaluateMastermind(guess: string[], solution: string[]): { exact: number; misplaced: number } {
  let exact = 0;
  const remainingSolution: Record<string, number> = {};
  const remainingGuess: string[] = [];

  for (let i = 0; i < solution.length; i += 1) {
    if (guess[i] === solution[i]) {
      exact += 1;
    } else {
      const solId = solution[i];
      remainingSolution[solId] = (remainingSolution[solId] ?? 0) + 1;
      remainingGuess.push(guess[i]);
    }
  }

  let misplaced = 0;
  for (const id of remainingGuess) {
    if ((remainingSolution[id] ?? 0) > 0) {
      misplaced += 1;
      remainingSolution[id] -= 1;
    }
  }

  return { exact, misplaced };
}

export function MastermindGame({ level, mechanic, isSolved, onWin }: MastermindGameProps) {
  const codeLength = mechanic.solution.length;

  const tokenMap = useMemo(() => {
    const map = new Map<string, MastermindToken>();
    for (const token of mechanic.tokens) {
      map.set(token.id, token);
    }
    return map;
  }, [mechanic.tokens]);

  const [history, setHistory] = useState<AttemptResult[]>(() =>
    isSolved ? [{ guess: mechanic.solution, exact: codeLength, misplaced: 0 }] : []
  );
  const [current, setCurrent] = useState<string[]>([]);
  const [status, setStatus] = useState<'playing' | 'won' | 'lost'>(() =>
    isSolved ? 'won' : 'playing'
  );
  const [showHint, setShowHint] = useState(false);

  const handleAddToken = (tokenId: string) => {
    if (status !== 'playing') return;
    if (current.length >= codeLength) return;
    if (current.includes(tokenId)) return;
    setCurrent((prev) => [...prev, tokenId]);
  };

  const handleRemoveAt = (idx: number) => {
    if (status !== 'playing') return;
    setCurrent((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleBackspace = () => {
    if (status !== 'playing') return;
    setCurrent((prev) => prev.slice(0, -1));
  };

  const handleSubmit = () => {
    if (status !== 'playing' || current.length < codeLength) return;

    const { exact, misplaced } = evaluateMastermind(current, mechanic.solution);
    const nextHistory = [...history, { guess: current, exact, misplaced }];
    setHistory(nextHistory);
    setCurrent([]);

    if (exact === codeLength) {
      setStatus('won');
    } else if (nextHistory.length >= mechanic.maxAttempts) {
      setStatus('lost');
    }
  };

  const handleRetry = () => {
    setHistory([]);
    setCurrent([]);
    setStatus('playing');
  };

  return (
    <div className="max-w-md mx-auto space-y-4">
      {/* Pista del repte */}
      <div className="bg-teal-50 border border-teal-200 rounded-2xl p-4 space-y-2">
        <p className="text-sm font-medium text-teal-950 leading-snug">{mechanic.clue}</p>
        <div className="flex items-center justify-between gap-2 text-xs text-teal-800">
          <span>
            Intents:{' '}
            <strong>
              {history.length}/{mechanic.maxAttempts}
            </strong>{' '}
            · Sense repetir fitxes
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

      {/* Historial d'intents */}
      <div className="bg-white border border-slate-200 rounded-2xl p-3 space-y-2">
        <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-slate-500 px-1">
          <span className="inline-flex items-center gap-1">
            {status === 'won' ? (
              <Unlock className="w-3.5 h-3.5 text-emerald-600" />
            ) : (
              <Lock className="w-3.5 h-3.5 text-slate-400" />
            )}
            Combinació provada
          </span>
          <span>Resultat</span>
        </div>

        {history.length === 0 ? (
          <p className="text-xs text-slate-400 text-center py-4">
            Selecciona 4 fitxes a sota i prem <strong>Provar</strong> per obtenir pistes.
          </p>
        ) : (
          <div className="space-y-1.5">
            {history.map((item, rowIdx) => (
              <div
                key={rowIdx}
                className="flex items-center justify-between gap-2 bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2"
              >
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] font-mono text-slate-400 w-4">{rowIdx + 1}.</span>
                  {item.guess.map((id, idx) => {
                    const token = tokenMap.get(id);
                    return (
                      <span
                        key={idx}
                        className={`px-2 py-1 rounded-lg border text-[11px] font-bold tracking-tight ${
                          token?.colorClass ?? 'bg-slate-200 text-slate-800 border-slate-300'
                        }`}
                      >
                        {token?.code ?? id}
                      </span>
                    );
                  })}
                </div>

                <div className="flex items-center gap-1 shrink-0 text-[11px] font-bold">
                  <span
                    title="Fitxes al lloc exacte"
                    className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 border border-emerald-200"
                  >
                    {item.exact} ✓
                  </span>
                  <span
                    title="Fitxes que existeixen però en una altra posició"
                    className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 border border-amber-200"
                  >
                    {item.misplaced} ↔
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="flex items-center justify-center gap-4 pt-1 text-[11px] text-slate-500">
          <span>
            <strong className="text-emerald-700">✓</strong> = lloc exacte
          </span>
          <span>
            <strong className="text-amber-700">↔</strong> = existeix, altre lloc
          </span>
        </div>
      </div>

      {/* Zona de selecció activa */}
      {status === 'playing' && (
        <div className="bg-slate-100 border border-slate-200 rounded-2xl p-3 space-y-3 select-none">
          {/* 4 ranures del cadenat */}
          <div className="grid grid-cols-4 gap-2">
            {Array.from({ length: codeLength }).map((_, idx) => {
              const tokenId = current[idx];
              const token = tokenId ? tokenMap.get(tokenId) : undefined;
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={!token}
                  onClick={() => handleRemoveAt(idx)}
                  className={`h-13 rounded-xl border-2 flex flex-col items-center justify-center transition ${
                    token
                      ? `${token.colorClass} cursor-pointer active:scale-95`
                      : 'bg-white border-dashed border-slate-300 text-slate-400 cursor-default'
                  }`}
                >
                  <span className="text-xs font-extrabold">{token ? token.code : idx + 1}</span>
                  {token && <span className="text-[10px] opacity-90 leading-none">{token.label}</span>}
                </button>
              );
            })}
          </div>

          {/* Fitxes disponibles */}
          <div className="grid grid-cols-3 gap-2">
            {mechanic.tokens.map((token) => {
              const alreadyUsed = current.includes(token.id);
              const disabled = alreadyUsed || current.length >= codeLength;
              return (
                <button
                  key={token.id}
                  type="button"
                  disabled={disabled}
                  onClick={() => handleAddToken(token.id)}
                  className={`py-2.5 px-2 rounded-xl border flex flex-col items-center justify-center gap-0.5 transition ${
                    alreadyUsed
                      ? 'bg-slate-200 text-slate-400 border-slate-300 opacity-50 cursor-default'
                      : `${token.colorClass} hover:brightness-105 active:scale-95 cursor-pointer`
                  }`}
                >
                  <span className="text-xs font-extrabold leading-none">{token.code}</span>
                  <span className="text-[10px] font-medium opacity-90 truncate max-w-full">
                    {token.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Accions */}
          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleBackspace}
              disabled={current.length === 0}
              className="px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 transition cursor-pointer inline-flex items-center justify-center"
              title="Esborrar última fitxa"
            >
              <Delete className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              disabled={current.length < codeLength}
              className="flex-1 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 disabled:bg-slate-300 text-white font-semibold text-sm transition cursor-pointer"
            >
              Provar combinació
            </button>
          </div>
        </div>
      )}

      {/* Victòria */}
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
              onClick={() => onWin(history.length)}
              className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm py-2.5 rounded-xl transition cursor-pointer"
            >
              Desar paraula clau i continuar
            </button>
          )}
        </div>
      )}

      {/* Derrota */}
      {status === 'lost' && (
        <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4 space-y-3 text-center">
          <p className="text-sm font-semibold text-rose-900">
            El cadenat s’ha bloquejat després de {mechanic.maxAttempts} intents! Torna-ho a provar.
          </p>
          <button
            type="button"
            onClick={handleRetry}
            className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold px-4 py-2 rounded-xl transition cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Reiniciar cadenat
          </button>
        </div>
      )}
    </div>
  );
}