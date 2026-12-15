import { useState } from 'react';
import { ArrowLeft, FileText } from 'lucide-react';
import { ALL_DOCUMENTS } from '../../data/mission';

export function DriveApp() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = ALL_DOCUMENTS.find((d) => d.id === selectedId) ?? ALL_DOCUMENTS[0];

  return (
    <div className="max-w-5xl mx-auto space-y-4">
      <div>
        <h2 className="text-xl font-bold text-slate-900">Carpetes compartides</h2>
        <p className="text-xs text-slate-500">
          Toca un document per obrir-lo. Comprova sempre la data i la versió.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className={`space-y-2 ${selectedId ? 'hidden md:block' : 'block'}`}>
          {ALL_DOCUMENTS.map((doc) => {
            const active = doc.id === selected?.id;
            return (
              <button
                key={doc.id}
                type="button"
                onClick={() => setSelectedId(doc.id)}
                className={`w-full text-left p-3.5 rounded-xl border transition cursor-pointer ${
                  active
                    ? 'bg-teal-50 border-teal-300'
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-2 text-xs text-teal-700 font-medium mb-1">
                  <FileText className="w-3.5 h-3.5 shrink-0" />
                  <span>{doc.folder}</span>
                </div>
                <p className="text-xs font-semibold text-slate-900 break-all">{doc.title}</p>
                <p className="text-[11px] text-slate-500 mt-1">
                  {doc.version} · {doc.updatedAt}
                </p>
              </button>
            );
          })}
        </div>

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
                Tornar a les carpetes
              </button>

              <div className="border-b border-slate-200 pb-3 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-slate-900">{selected.title}</h3>
                  <p className="text-xs text-slate-500">
                    Carpeta: {selected.folder} · Actualitzat: {selected.updatedAt}
                  </p>
                </div>
                {selected.statusLabel && (
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-100 border border-slate-200 text-slate-700 font-medium">
                    {selected.statusLabel}
                  </span>
                )}
              </div>
              <pre className="whitespace-pre-wrap font-sans text-sm text-slate-700 leading-relaxed">
                {selected.content}
              </pre>
            </div>
          ) : (
            <p className="text-sm text-slate-500">No hi ha documents disponibles.</p>
          )}
        </div>
      </div>
    </div>
  );
}