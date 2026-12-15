import { useState } from 'react';
import { FileText } from 'lucide-react';
import { ALL_DOCUMENTS } from '../../data/mission';

export function DriveApp() {
  const [selectedId, setSelectedId] = useState<string>(ALL_DOCUMENTS[0]?.id ?? '');
  const selected = ALL_DOCUMENTS.find((d) => d.id === selectedId) ?? ALL_DOCUMENTS[0];

  return (
    <div className="max-w-5xl mx-auto space-y-4">
      <div>
        <h2 className="text-xl font-bold">Carpetes compartides</h2>
        <p className="text-xs text-slate-400">
          Procediments, autoritzacions i documentació de referència (comprova sempre la versió).
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="space-y-2">
          {ALL_DOCUMENTS.map((doc) => {
            const active = doc.id === selected?.id;
            return (
              <button
                key={doc.id}
                type="button"
                onClick={() => setSelectedId(doc.id)}
                className={`w-full text-left p-3.5 rounded-xl border transition cursor-pointer ${
                  active
                    ? 'bg-slate-800 border-emerald-500/50'
                    : 'bg-slate-900 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center gap-2 text-xs text-emerald-400 mb-1">
                  <FileText className="w-3.5 h-3.5 shrink-0" />
                  <span>{doc.folder}</span>
                </div>
                <p className="text-xs font-medium text-slate-200 break-all">{doc.title}</p>
                <p className="text-[11px] text-slate-400 mt-1">
                  {doc.version} · {doc.updatedAt}
                </p>
              </button>
            );
          })}
        </div>

        <div className="md:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-5">
          {selected ? (
            <div className="space-y-4">
              <div className="border-b border-slate-800 pb-3 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-white">{selected.title}</h3>
                  <p className="text-xs text-slate-400">
                    Carpeta: {selected.folder} · Actualitzat: {selected.updatedAt}
                  </p>
                </div>
                {selected.statusLabel && (
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-200">
                    {selected.statusLabel}
                  </span>
                )}
              </div>
              <pre className="whitespace-pre-wrap font-sans text-sm text-slate-200 leading-relaxed">
                {selected.content}
              </pre>
            </div>
          ) : (
            <p className="text-sm text-slate-400">No hi ha documents disponibles.</p>
          )}
        </div>
      </div>
    </div>
  );
}