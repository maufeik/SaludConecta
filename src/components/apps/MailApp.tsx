import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { ALL_EMAILS } from '../../data/mission';

export function MailApp() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = ALL_EMAILS.find((m) => m.id === selectedId) ?? ALL_EMAILS[0];

  return (
    <div className="max-w-5xl mx-auto space-y-4">
      <div>
        <h2 className="text-xl font-bold text-slate-900">Correu intern</h2>
        <p className="text-xs text-slate-500">
          Toca un correu per llegir-ne el contingut complet.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Llista: en mòbil s'amaga quan hi ha un correu obert */}
        <div className={`space-y-2 ${selectedId ? 'hidden md:block' : 'block'}`}>
          {ALL_EMAILS.map((mail) => {
            const active = mail.id === selected?.id;
            return (
              <button
                key={mail.id}
                type="button"
                onClick={() => setSelectedId(mail.id)}
                className={`w-full text-left p-3.5 rounded-xl border transition cursor-pointer ${
                  active
                    ? 'bg-teal-50 border-teal-300'
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                  <span className="font-semibold text-slate-900 truncate">{mail.from}</span>
                  <span className="shrink-0">{mail.date}</span>
                </div>
                <p className="text-xs text-slate-700 font-medium truncate">{mail.subject}</p>
              </button>
            );
          })}
        </div>

        {/* Detall: en mòbil ocupa tota la pantalla amb botó de retorn */}
        <div
          className={`md:col-span-2 bg-white border border-slate-200 rounded-2xl p-5 ${
            selectedId ? 'block' : 'hidden md:block'
          }`}
        >
          {selected ? (
            <div className="space-y-4">
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                className="md:hidden inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Tornar a la safata d’entrada
              </button>

              <div className="border-b border-slate-200 pb-3 space-y-1">
                <h3 className="text-base font-bold text-slate-900">{selected.subject}</h3>
                <p className="text-xs text-slate-500">
                  <strong className="text-slate-700">De:</strong> {selected.from} ({selected.role})
                </p>
                <p className="text-xs text-slate-500">
                  <strong className="text-slate-700">Per a:</strong> {selected.to} · {selected.date}
                </p>
              </div>
              <pre className="whitespace-pre-wrap font-sans text-sm text-slate-700 leading-relaxed">
                {selected.body}
              </pre>
            </div>
          ) : (
            <p className="text-sm text-slate-500">No hi ha correus disponibles.</p>
          )}
        </div>
      </div>
    </div>
  );
}