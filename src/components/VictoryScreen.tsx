import { CheckCircle2, KeyRound, RotateCcw } from 'lucide-react';
import { CHALLENGES, MISSION_META } from '../data/mission';

interface VictoryScreenProps {
  unlockedWords: Record<string, string>;
  attempts: Record<string, number>;
  onReset: () => void;
}

export function VictoryScreen({ unlockedWords, attempts, onReset }: VictoryScreenProps) {
  const totalAttempts = Object.values(attempts).reduce((acc, n) => acc + n, 0);

  return (
    <div className="min-h-dvh bg-slate-50 text-slate-800 flex items-center justify-center p-4 sm:p-6">
      <div className="max-w-2xl w-full bg-white border border-teal-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex items-center gap-3 text-teal-700">
          <CheckCircle2 className="w-8 h-8 shrink-0" />
          <div>
            <p className="text-xs uppercase tracking-wider font-semibold">Xarxa desbloquejada</p>
            <h1 className="text-2xl font-bold text-slate-900">{MISSION_META.title} — Completada</h1>
          </div>
        </div>

        <p className="text-sm text-slate-600 leading-relaxed">
          Heu resolt tots els reptes actius ({CHALLENGES.length}/{CHALLENGES.length}) amb un total de{' '}
          <strong className="text-slate-900">{totalAttempts}</strong> intents.
        </p>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-slate-500 font-semibold">
            <KeyRound className="w-4 h-4 text-teal-600" />
            Paraules clau aconseguides
          </div>
          <div className="flex flex-wrap gap-2">
            {CHALLENGES.map((challenge) => (
              <span
                key={challenge.id}
                className="px-3 py-1 rounded-lg bg-teal-50 border border-teal-200 text-teal-800 text-xs font-mono font-semibold"
              >
                {unlockedWords[challenge.id] ?? challenge.rewardWord}
              </span>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          Reiniciar missió
        </button>
      </div>
    </div>
  );
}