import { useState } from 'react';
import { ALL_EMAILS } from '../../data/mission';

export function MailApp() {
  const [selectedId, setSelectedId] = useState<string>(ALL_EMAILS[0]?.id ?? '');
  const selected = ALL_EMAILS.find((m) => m.id === selectedId) ?? ALL_EMAILS[0];

  return (
    <div className="max-w-5xl mx-auto space-y-4">
      <div>
        <h2 className="text-xl font-bold">Correu intern</h2>
        <p className="text-xs text-slate-400">Safata d’entrada de coordinació de xarxa.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="space-y-2">
          {ALL_EMAILS.map((mail) => {
            const active = mail.id === selected?.id;
            return (
              <button
                key={mail.id}
                type="button"
                onClick={() => setSelectedId(mail.id)}
                className={`w-full text-left p-3.5 rounded-xl border transition cursor-pointer ${
                  active
                    ? 'bg-slate-800 border-emerald-500/50'
                    : 'bg-slate-900 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                  <span className="font-semibold text-slate-200 truncate">{mail.from}</span>
                  <span>{mail.date}</span>
                </div>
                <p className="text-xs text-slate-300 truncate">{mail.subject}</p>
              </button>
            );
          })}
        </div>

        <div className="md:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-5">
          {selected ? (
            <div className="space-y-4">
              <div className="border-b border-slate-800 pb-3 space-y-1">
                <h3 className="text-base font-bold text-white">{selected.subject}</h3>
                <p className="text-xs text-slate-400">
                  <strong>De:</strong> {selected.from} ({selected.role})
                </p>
                <p className="text-xs text-slate-400">
                  <strong>Per a:</strong> {selected.to} · {selected.date}
                </p>
              </div>
              <pre className="whitespace-pre-wrap font-sans text-sm text-slate-200 leading-relaxed">
                {selected.body}
              </pre>
            </div>
          ) : (
            <p className="text-sm text-slate-400">No hi ha correus disponibles.</p>
          )}
        </div>
      </div>
    </div>
  );
}