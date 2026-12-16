import { Award, CheckCircle2, KeyRound, Printer, RotateCcw, ShieldCheck } from 'lucide-react';
import { LEVELS, MISSION_META } from '../data/mission';
import { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';

interface VictoryScreenProps {
  unlockedWords: Record<string, string>;
  attempts: Record<string, number>;
  onReset: () => void;
}

const NETWORK_NODES = [
  'Hospital A',
  'Hospital B',
  'Centre C',
  'Residència D',
  'Serveis Corporatius',
];

export function VictoryScreen({ unlockedWords, attempts, onReset }: VictoryScreenProps) {
  const [participantName, setParticipantName] = useState('');
  const [participantCenter, setParticipantCenter] = useState('Hospital A');

  const totalAttempts = Object.values(attempts).reduce((acc, n) => acc + n, 0);
  const [completionDate] = useState(() =>
    new Date().toLocaleDateString('ca-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    })
  );

useEffect(() => {
    const colors = ['#0d9488', '#10b981', '#f59e0b', '#0f766e'];

    const t1 = window.setTimeout(() => {
      void confetti({
        particleCount: 70,
        angle: 60,
        spread: 60,
        origin: { x: 0, y: 0.7 },
        colors,
        zIndex: 9999,
      });
    }, 150);

    const t2 = window.setTimeout(() => {
      void confetti({
        particleCount: 70,
        angle: 120,
        spread: 60,
        origin: { x: 1, y: 0.7 },
        colors,
        zIndex: 9999,
      });
    }, 380);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-dvh bg-slate-50 text-slate-800 py-6 px-4 sm:px-6 print:bg-white print:p-0">
      <div className="max-w-2xl mx-auto space-y-5">
        {/* Capçalera principal i estat de la xarxa */}
        <section className="bg-white border border-teal-200 rounded-2xl p-6 sm:p-7 shadow-xs space-y-5 print:border-slate-300 print:shadow-none">
          <div className="flex items-start gap-3 text-teal-700">
            <CheckCircle2 className="w-9 h-9 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-xs uppercase tracking-wider font-bold text-teal-600">
                Xarxa SaludConecta · 100% Operativa
              </p>
              <h1 className="text-2xl font-bold text-slate-900">
                {MISSION_META.title} — Completada
              </h1>
              <p className="text-sm text-slate-600 leading-relaxed">
                Has superat els {LEVELS.length}/{LEVELS.length} reptes del mòdul formatiu en{' '}
                <strong className="text-slate-900">{totalAttempts}</strong> intents i has reactivat
                el protocol compartit.
              </p>
            </div>
          </div>

          {/* Estat dels 4 centres + Corporatiu */}
          <div className="bg-slate-900 text-white rounded-xl p-4 space-y-2.5">
            <div className="flex items-center justify-between text-[11px] font-mono text-slate-300">
              <span className="inline-flex items-center gap-1.5 text-emerald-400 font-bold">
                <ShieldCheck className="w-4 h-4" />
                ESTAT DE LA XARXA
              </span>
              <span>PROTOCOL ACTIU</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {NETWORK_NODES.map((node) => (
                <div
                  key={node}
                  className="bg-emerald-500/15 border border-emerald-500/40 rounded-lg px-2.5 py-2 text-center"
                >
                  <p className="text-[11px] font-bold text-white leading-tight">{node}</p>
                  <p className="text-[10px] font-mono text-emerald-300 mt-0.5">OPERATIU</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Resum pedagògic: les 6 claus i les regles consolidades */}
        <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xs print:shadow-none">
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-slate-500 font-bold">
            <KeyRound className="w-4 h-4 text-teal-600" />
            Resum del Protocol Oficial consolidat
          </div>

          <div className="space-y-2.5">
            {LEVELS.map((level) => {
              const word = unlockedWords[level.id] ?? level.rewardWord;
              return (
                <div
                  key={level.id}
                  className="flex items-start gap-3 bg-slate-50 border border-slate-200 rounded-xl p-3"
                >
                  <span className="px-2.5 py-1 rounded-lg bg-teal-600 text-white text-xs font-mono font-bold shrink-0">
                    {word}
                  </span>
                  <div className="space-y-0.5 min-w-0">
                    <p className="text-xs font-bold text-slate-900">
                      Repte {level.number} · {level.title}
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {level.learningTakeaway}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Acreditació individual imprimible / PDF */}
        <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xs print:border-teal-600 print:shadow-none">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-teal-800 font-bold text-sm">
              <Award className="w-5 h-5 text-teal-600 shrink-0" />
              Acreditació individual de formació
            </div>
            <span className="text-xs font-mono text-slate-500">{completionDate}</span>
          </div>

          {/* Camps editables (s'oculten en imprimir) */}
          <div className="grid sm:grid-cols-2 gap-3 print:hidden">
            <label className="block space-y-1">
              <span className="text-xs font-semibold text-slate-600">Nom i cognoms (opcional)</span>
              <input
                type="text"
                value={participantName}
                onChange={(e) => setParticipantName(e.target.value)}
                placeholder="Ex. Marta Soler"
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:border-teal-500"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-semibold text-slate-600">Centre de treball</span>
              <select
                value={participantCenter}
                onChange={(e) => setParticipantCenter(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900 bg-white focus:outline-none focus:border-teal-500"
              >
                {NETWORK_NODES.map((node) => (
                  <option key={node} value={node}>
                    {node}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {/* Targeta resum de l'acreditació */}
          <div className="bg-teal-50/70 border border-teal-200 rounded-xl p-4 space-y-1.5 text-sm">
            <p className="text-xs uppercase tracking-wider font-bold text-teal-700">
              {MISSION_META.course}
            </p>
            <p className="text-slate-900">
              Se certifica que{' '}
              <strong>{participantName.trim() || 'Treballador/a de SaludConecta'}</strong> (
              <strong>{participantCenter}</strong>) ha completat satisfactòriament el mòdul{' '}
              <strong>{MISSION_META.title}</strong> ({LEVELS.length}/{LEVELS.length} reptes superats).
            </p>
          </div>

          {/* Botons finals (s'oculten en imprimir) */}
          <div className="flex flex-wrap items-center gap-3 pt-1 print:hidden">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              Imprimir / Desar PDF
            </button>
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Reiniciar missió
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}