import { AlertTriangle } from 'lucide-react';
import { ALL_SALUDGEST_ALERTS } from '../../data/mission';

export function SaludGestApp() {
  return (
    <div className="max-w-4xl mx-auto space-y-4">
      <div>
        <h2 className="text-xl font-bold text-slate-900">SaludGest 3.0 — Panell d’Incidències</h2>
        <p className="text-xs text-slate-500">
          Tickets operatius i bloquejos pendents de validació a la xarxa.
        </p>
      </div>

      {ALL_SALUDGEST_ALERTS.length === 0 ? (
        <p className="text-sm text-slate-500">No hi ha incidències actives.</p>
      ) : (
        ALL_SALUDGEST_ALERTS.map((alert) => (
          <div
            key={alert.id}
            className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                <span className="font-mono text-sm font-bold text-slate-900">
                  {alert.ticketCode}
                </span>
                <span className="text-xs text-slate-500">
                  · {alert.center} ({alert.area})
                </span>
              </div>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200">
                {alert.status}
              </span>
            </div>

            <p className="text-sm text-slate-800">{alert.summary}</p>
            <p className="text-xs text-slate-500">Obert per: {alert.reporter}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
              {alert.fields.map((field) => (
                <div
                  key={field.label}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-3"
                >
                  <p className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
                    {field.label}
                  </p>
                  <p className="text-xs text-slate-800 mt-0.5">{field.value}</p>
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}