import { ArrowRight, ShieldCheck } from 'lucide-react';
import { MISSION_META } from '../data/mission';

interface BriefingScreenProps {
  onStart: () => void;
}

export function BriefingScreen({ onStart }: BriefingScreenProps) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6">
      <div className="max-w-3xl w-full bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl space-y-6">
        <div className="flex items-center gap-3 text-emerald-400 text-sm font-medium">
          <ShieldCheck className="w-5 h-5" />
          <span>{MISSION_META.course}</span>
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">{MISSION_META.title}</h1>
          <p className="text-sm text-slate-400">
            <strong>Col·lectiu:</strong> {MISSION_META.targetGroup} ·{' '}
            <strong>Durada estimada:</strong> {MISSION_META.duration}
          </p>
        </div>

        <div className="bg-emerald-950/40 border border-emerald-800/60 rounded-xl p-4">
          <p className="text-xs uppercase tracking-wider text-emerald-400 font-semibold mb-1">
            Objectiu SMART del mòdul
          </p>
          <p className="text-sm text-emerald-100 leading-relaxed">
            {MISSION_META.smartObjective}
          </p>
        </div>

        <div className="space-y-3 text-slate-300 text-sm leading-relaxed">
          {MISSION_META.introParagraphs.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        <div className="space-y-2">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
            Com funciona?
          </h2>
          <ul className="space-y-2 text-sm text-slate-300">
            {MISSION_META.howItWorks.map((item, idx) => (
              <li key={idx} className="flex gap-2">
                <span className="text-emerald-400 font-bold">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={onStart}
            className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold px-6 py-3 rounded-xl transition cursor-pointer"
          >
            Començar la missió
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}