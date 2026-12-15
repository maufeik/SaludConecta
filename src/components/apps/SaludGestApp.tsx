import { AlertTriangle } from 'lucide-react';
import { ALL_SALUDGEST_ALERTS } from '../../data/mission';

export function SaludGestApp() {
  return (
    <div className="max-w-4xl mx-auto space-y-4">
      <div>
        <h2 className="text-xl font-bold">SaludGest 3.0 — Panell d’Incidències</h2>
        <p className="text-xs text-slate-400">
          Tickets operatius i bloquejos pendents de validació a la xarxa.
        </p>
      </div>

      {ALL_SALUDGEST_ALERTS.length === 0 ? (
        <p className="text-sm text-slate-400">No hi ha incidències actives.</p>
      ) : (
        ALL_SALUDGEST_ALERTS.map((alert) => (
          <div
            key={alert.id}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-400" />
                <span className="font-mono text-sm font-bold text-white">
                  {alert.ticketCode}
                </span>
                <span className="text-xs text-slate-400">
                  · {alert.center} ({alert.area})
                </span>
              </div>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-rose-500/15 text-rose-300 border border-rose-500/40">
                {alert.status}
              </span>
            </div>

            <p className="text-sm text-slate-200">{alert.summary}</p>
            <p className="text-xs text-slate-400">Obert per: {alert.reporter}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
              {alert.fields.map((field) => (
                <div
                  key={field.label}
                  className="bg-slate-950 border border-slate-800 rounded-xl p-3"
                >
                  <p className="text-[11px] uppercase tracking-wider text-slate-500">
                    {field.label}
                  </p>
                  <p className="text-xs text-slate-200 mt-0.5">{field.value}</p>
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}