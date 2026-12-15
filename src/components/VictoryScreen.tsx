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
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6">
      <div className="max-w-2xl w-full bg-slate-900 border border-emerald-700/60 rounded-2xl p-8 shadow-2xl space-y-6">
        <div className="flex items-center gap-3 text-emerald-400">
          <CheckCircle2 className="w-8 h-8" />
          <div>
            <p className="text-xs uppercase tracking-wider font-semibold">Xarxa desbloquejada</p>
            <h1 className="text-2xl font-bold text-white">{MISSION_META.title} — Completada</h1>
          </div>
        </div>

        <p className="text-sm text-slate-300 leading-relaxed">
          Heu resolt tots els reptes actius ({CHALLENGES.length}/{CHALLENGES.length}) amb un total de{' '}
          <strong>{totalAttempts}</strong> intents.
        </p>

        <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 space-y-3">
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-slate-400 font-semibold">
            <KeyRound className="w-4 h-4 text-emerald-400" />
            Paraules clau aconseguides
          </div>
          <div className="flex flex-wrap gap-2">
            {CHALLENGES.map((challenge) => (
              <span
                key={challenge.id}
                className="px-3 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-mono font-semibold"
              >
                {unlockedWords[challenge.id] ?? challenge.rewardWord}
              </span>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-100 text-sm font-medium px-5 py-2.5 rounded-xl transition cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          Reiniciar missió
        </button>
      </div>
    </div>
  );
}