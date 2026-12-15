import { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Lightbulb,
  Lock,
  Send,
  Unlock,
} from 'lucide-react';
import { CHALLENGES } from '../../data/mission';
import type { ValidationResult } from '../../state/useGameStore';
import type { ChallengeModule } from '../../types/escape';

interface ConsoleAppProps {
  activeChallengeId: string;
  solvedIds: string[];
  unlockedWords: Record<string, string>;
  hintsRevealed: Record<string, number>;
  onSelectChallenge: (id: string) => void;
  onRevealHint: (id: string) => void;
  onSubmit: (challenge: ChallengeModule, answer: string | string[]) => ValidationResult;
}

export function ConsoleApp({
  activeChallengeId,
  solvedIds,
  unlockedWords,
  hintsRevealed,
  onSelectChallenge,
  onRevealHint,
  onSubmit,
}: ConsoleAppProps) {
  const challenge = CHALLENGES.find((c) => c.id === activeChallengeId) ?? CHALLENGES[0];
  const isSolved = solvedIds.includes(challenge.id);
  const revealedCount = hintsRevealed[challenge.id] ?? 0;

  const [codeValue, setCodeValue] = useState('');
const [selectedIds, setSelectedIds] = useState<string[]>([]);
const [orderIds, setOrderIds] = useState<string[]>(() =>
  challenge.mechanic.type === 'order' ? challenge.mechanic.items.map((item) => item.id) : []
);
const [assemblyWords, setAssemblyWords] = useState<string[]>(() =>
  challenge.mechanic.type === 'final-assembly'
    ? challenge.mechanic.expectedWordsInOrder.map(() => '')
    : []
);
const [feedback, setFeedback] = useState<ValidationResult | null>(null);

  const handleToggleOption = (id: string, multiple: boolean) => {
    if (!multiple) {
      setSelectedIds([id]);
      return;
    }
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleMoveOrder = (index: number, delta: -1 | 1) => {
    setOrderIds((prev) => {
      const target = index + delta;
      if (target < 0 || target >= prev.length) return prev;
      const copy = [...prev];
      [copy[index], copy[target]] = [copy[target], copy[index]];
      return copy;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let answer: string | string[] = codeValue;
    if (challenge.mechanic.type === 'select') answer = selectedIds;
    if (challenge.mechanic.type === 'order') answer = orderIds;
    if (challenge.mechanic.type === 'final-assembly') answer = assemblyWords;

    const result = onSubmit(challenge, answer);
    setFeedback(result);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Selector de reptes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        {CHALLENGES.map((item) => {
          const solved = solvedIds.includes(item.id);
          const active = item.id === challenge.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectChallenge(item.id)}
              className={`p-3 rounded-xl border text-left transition cursor-pointer ${
                active
                  ? 'bg-slate-800 border-emerald-500/60'
                  : 'bg-slate-900 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="font-mono text-slate-400">Repte {item.number}</span>
                {solved ? (
                  <Unlock className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Lock className="w-3.5 h-3.5 text-amber-400" />
                )}
              </div>
              <p className="text-xs font-medium text-slate-200 truncate">{item.center}</p>
            </button>
          );
        })}
      </div>

      {/* Targeta del repte actiu */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-xs uppercase tracking-wider text-emerald-400 font-semibold">
              Repte {challenge.number} · {challenge.center}
            </span>
            <h2 className="text-xl font-bold mt-1">{challenge.title}</h2>
            <p className="text-xs text-amber-300 mt-1">{challenge.shortAlert}</p>
          </div>
          {isSolved && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/40">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Resolt ({unlockedWords[challenge.id]})
            </span>
          )}
        </div>

        <p className="text-sm text-slate-300 leading-relaxed">{challenge.prompt}</p>

        {/* Formulari segons mecànica */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {challenge.mechanic.type === 'code' && (
            <input
              type="text"
              value={codeValue}
              onChange={(e) => setCodeValue(e.target.value)}
              placeholder={challenge.mechanic.placeholder}
              disabled={isSolved}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-sm font-mono text-white focus:outline-none focus:border-emerald-400 disabled:opacity-50"
            />
          )}

          {challenge.mechanic.type === 'select' && (
            <div className="space-y-2">
              {challenge.mechanic.options.map((opt) => {
                const checked = selectedIds.includes(opt.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={isSolved}
                    onClick={() =>
                      handleToggleOption(
                        opt.id,
                        challenge.mechanic.type === 'select' && challenge.mechanic.multiple
                      )
                    }
                    className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition cursor-pointer ${
                      checked
                        ? 'bg-emerald-500/15 border-emerald-500 text-emerald-200'
                        : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          )}

          {challenge.mechanic.type === 'order' && (
            <div className="space-y-2">
              {orderIds.map((id, idx) => {
                const item =
                  challenge.mechanic.type === 'order'
                    ? challenge.mechanic.items.find((i) => i.id === id)
                    : null;
                if (!item) return null;
                return (
                  <div
                    key={id}
                    className="flex items-center justify-between gap-3 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm"
                  >
                    <span>
                      <strong className="text-emerald-400 mr-2">{idx + 1}.</strong>
                      {item.label}
                    </span>
                    <div className="flex gap-1">
                      <button
                        type="button"
                        disabled={isSolved || idx === 0}
                        onClick={() => handleMoveOrder(idx, -1)}
                        className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={isSolved || idx === orderIds.length - 1}
                        onClick={() => handleMoveOrder(idx, 1)}
                        className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {challenge.mechanic.type === 'final-assembly' && (
            <div className="space-y-3 bg-slate-950 border border-slate-800 rounded-xl p-4 text-sm text-slate-300">
              <p className="leading-relaxed">{challenge.mechanic.template}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {assemblyWords.map((word, idx) => (
                  <input
                    key={idx}
                    type="text"
                    value={word}
                    disabled={isSolved}
                    placeholder={`Paraula ${idx + 1}`}
                    onChange={(e) => {
                      const next = [...assemblyWords];
                      next[idx] = e.target.value;
                      setAssemblyWords(next);
                    }}
                    className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs font-mono text-white"
                  />
                ))}
              </div>
            </div>
          )}

          {!isSolved && (
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm px-5 py-2.5 rounded-xl transition cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Validar resposta
              </button>

              {revealedCount < challenge.hints.length && (
                <button
                  type="button"
                  onClick={() => onRevealHint(challenge.id)}
                  className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-amber-300 text-sm px-4 py-2.5 rounded-xl transition cursor-pointer"
                >
                  <Lightbulb className="w-4 h-4" />
                  Demanar pista ({revealedCount}/{challenge.hints.length})
                </button>
              )}
            </div>
          )}
        </form>

        {/* Pistes revelades */}
        {revealedCount > 0 && (
          <div className="space-y-2">
            {challenge.hints.slice(0, revealedCount).map((hint, idx) => (
              <div
                key={idx}
                className="bg-amber-950/30 border border-amber-800/50 rounded-xl p-3 text-xs text-amber-200"
              >
                <strong>Pista {idx + 1}:</strong> {hint}
              </div>
            ))}
          </div>
        )}

        {/* Feedback */}
        {feedback && (
          <div
            className={`rounded-xl p-4 text-sm leading-relaxed border ${
              feedback.ok
                ? 'bg-emerald-950/40 border-emerald-700 text-emerald-100'
                : 'bg-rose-950/40 border-rose-800 text-rose-200'
            }`}
          >
            {feedback.message}
          </div>
        )}
      </div>
    </div>
  );
}