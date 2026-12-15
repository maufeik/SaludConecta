import { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  ExternalLink,
  Lightbulb,
  Lock,
  Send,
  Unlock,
} from 'lucide-react';
import { CHALLENGES } from '../../data/mission';
import type { ValidationResult } from '../../state/useGameStore';
import type { AppId, ChallengeModule } from '../../types/escape';

interface ConsoleAppProps {
  activeChallengeId: string;
  solvedIds: string[];
  unlockedWords: Record<string, string>;
  hintsRevealed: Record<string, number>;
  onSelectChallenge: (id: string) => void;
  onNavigateApp: (app: AppId) => void;
  onRevealHint: (id: string) => void;
  onSubmit: (challenge: ChallengeModule, answer: string | string[]) => ValidationResult;
}

export function ConsoleApp({
  activeChallengeId,
  solvedIds,
  unlockedWords,
  hintsRevealed,
  onSelectChallenge,
  onNavigateApp,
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
    <div className="max-w-4xl mx-auto space-y-5">
      {/* Selector de reptes */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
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
                  ? 'bg-teal-50 border-teal-400 shadow-xs'
                  : 'bg-white border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="font-semibold text-slate-500">Repte {item.number}</span>
                {solved ? (
                  <Unlock className="w-3.5 h-3.5 text-teal-600" />
                ) : (
                  <Lock className="w-3.5 h-3.5 text-amber-500" />
                )}
              </div>
              <p className="text-xs font-medium text-slate-800 truncate">{item.center}</p>
            </button>
          );
        })}
      </div>

      {/* Targeta del repte actiu */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-xs space-y-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="text-xs uppercase tracking-wider text-teal-700 font-semibold">
              Repte {challenge.number} · {challenge.center}
            </span>
            <h2 className="text-xl font-bold text-slate-900 mt-1">{challenge.title}</h2>
            <p className="text-xs font-medium text-amber-700 bg-amber-50 border border-amber-200 inline-block px-2.5 py-1 rounded-lg mt-2">
              {challenge.shortAlert}
            </p>
          </div>
          {isSolved && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-teal-50 text-teal-700 border border-teal-200 shrink-0">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {unlockedWords[challenge.id]}
            </span>
          )}
        </div>

        <p className="text-sm text-slate-700 leading-relaxed">{challenge.prompt}</p>

        {/* Botons guia d'investigació */}
        {challenge.quickLinks && challenge.quickLinks.length > 0 && (
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2.5">
            <p className="text-xs uppercase tracking-wider font-semibold text-slate-500">
              On investigar les pistes d’aquest repte
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {challenge.quickLinks.map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => onNavigateApp(link.app)}
                  className="text-left bg-white hover:bg-teal-50/70 border border-slate-200 hover:border-teal-300 rounded-xl p-3 transition cursor-pointer space-y-1"
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-teal-700">
                    <span>{link.label}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </div>
                  <p className="text-xs text-slate-600 leading-snug">{link.detail}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Formulari segons mecànica */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {challenge.mechanic.type === 'code' && (
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-600">
                Introdueix el codi trobat per desbloquejar el repte:
              </label>
              <input
                type="text"
                value={codeValue}
                onChange={(e) => setCodeValue(e.target.value)}
                placeholder={challenge.mechanic.placeholder}
                disabled={isSolved}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm font-mono text-slate-900 focus:outline-none focus:border-teal-500 focus:bg-white disabled:opacity-50"
              />
            </div>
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
                        ? 'bg-teal-50 border-teal-500 text-teal-900 font-medium'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300'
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
                    className="flex items-center justify-between gap-3 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800"
                  >
                    <span>
                      <strong className="text-teal-700 mr-2">{idx + 1}.</strong>
                      {item.label}
                    </span>
                    <div className="flex gap-1">
                      <button
                        type="button"
                        disabled={isSolved || idx === 0}
                        onClick={() => handleMoveOrder(idx, -1)}
                        className="p-1.5 rounded bg-white border border-slate-200 hover:bg-slate-100 disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={isSolved || idx === orderIds.length - 1}
                        onClick={() => handleMoveOrder(idx, 1)}
                        className="p-1.5 rounded bg-white border border-slate-200 hover:bg-slate-100 disabled:opacity-30 cursor-pointer"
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
            <div className="space-y-3 bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm text-slate-700">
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
                    className="bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs font-mono text-slate-900"
                  />
                ))}
              </div>
            </div>
          )}

          {!isSolved && (
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm px-5 py-2.5 rounded-xl transition cursor-pointer shadow-xs"
              >
                <Send className="w-4 h-4" />
                Validar resposta
              </button>

              {revealedCount < challenge.hints.length && (
                <button
                  type="button"
                  onClick={() => onRevealHint(challenge.id)}
                  className="inline-flex items-center gap-2 bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 text-sm font-medium px-4 py-2.5 rounded-xl transition cursor-pointer"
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
                className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-900"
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
                ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                : 'bg-rose-50 border-rose-300 text-rose-950'
            }`}
          >
            {feedback.message}
          </div>
        )}
      </div>
    </div>
  );
}