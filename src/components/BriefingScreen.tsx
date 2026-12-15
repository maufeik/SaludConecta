import { ArrowRight, Compass, KeyRound, Search, ShieldCheck } from 'lucide-react';
import { MISSION_META } from '../data/mission';

interface BriefingScreenProps {
  onStart: () => void;
}

export function BriefingScreen({ onStart }: BriefingScreenProps) {
  return (
    <div className="min-h-dvh bg-slate-50 text-slate-800 flex items-center justify-center p-4 sm:p-6">
      <div className="max-w-3xl w-full bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex items-center gap-2 text-teal-700 text-xs sm:text-sm font-semibold">
          <ShieldCheck className="w-5 h-5 shrink-0" />
          <span>{MISSION_META.course}</span>
        </div>

        <div className="space-y-1.5">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            {MISSION_META.title}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            <strong className="text-slate-700">Col·lectiu:</strong> {MISSION_META.targetGroup} ·{' '}
            <strong className="text-slate-700">Durada:</strong> {MISSION_META.duration}
          </p>
        </div>

        <div className="bg-teal-50 border border-teal-200 rounded-xl p-4">
          <p className="text-xs uppercase tracking-wider text-teal-800 font-semibold mb-1">
            Objectiu SMART del mòdul
          </p>
          <p className="text-sm text-teal-950 leading-relaxed">{MISSION_META.smartObjective}</p>
        </div>

        <div className="space-y-2.5 text-slate-600 text-sm leading-relaxed">
          {MISSION_META.introParagraphs.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        {/* Guia visual de 3 passos perquè ningú es perdi */}
        <div className="space-y-2">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Com es juga? (en 3 passos)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-1">
              <div className="flex items-center gap-1.5 text-teal-700 font-semibold text-xs">
                <Compass className="w-4 h-4" />
                1. Llegeix el repte
              </div>
              <p className="text-xs text-slate-600">
                Cada prova planteja una incidència real. Fes servir els botons guia per anar a les
                eines.
              </p>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-1">
              <div className="flex items-center gap-1.5 text-teal-700 font-semibold text-xs">
                <Search className="w-4 h-4" />
                2. Creua pistes
              </div>
              <p className="text-xs text-slate-600">
                La solució no s’endevina: contrasta SaludGest, Carpetes i el Correu intern.
              </p>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-1">
              <div className="flex items-center gap-1.5 text-teal-700 font-semibold text-xs">
                <KeyRound className="w-4 h-4" />
                3. Valida i desbloqueja
              </div>
              <p className="text-xs text-slate-600">
                Torna al Repte, introdueix la solució i aconsegueix la paraula clau del protocol.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-1">
          <button
            type="button"
            onClick={onStart}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold px-6 py-3 rounded-xl transition cursor-pointer shadow-sm"
          >
            Començar la missió
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}