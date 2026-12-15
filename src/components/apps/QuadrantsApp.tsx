import { ALL_QUADRANT_NOTICES } from '../../data/mission';

export function QuadrantsApp() {
  return (
    <div className="max-w-4xl mx-auto space-y-4">
      <div>
        <h2 className="text-xl font-bold text-slate-900">Quadrants i tauler d’avisos</h2>
        <p className="text-xs text-slate-500">
          Relleus de torn, cobertures i notes operatives dels centres.
        </p>
      </div>

      {ALL_QUADRANT_NOTICES.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-5 text-sm text-slate-500">
          Encara no hi ha avisos de quadrant en els reptes carregats. Apareixeran automàticament
          quan afegeixis els reptes de torns i relleus.
        </div>
      ) : (
        <div className="space-y-3">
          {ALL_QUADRANT_NOTICES.map((notice) => (
            <div
              key={notice.id}
              className="bg-white border border-slate-200 rounded-2xl p-4 space-y-2"
            >
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="font-semibold text-teal-700">
                  {notice.center} · Torn {notice.shift}
                </span>
                <span>{notice.date}</span>
              </div>
              <p className="text-sm text-slate-800 whitespace-pre-wrap">{notice.message}</p>
              <p className="text-xs text-slate-500">— {notice.author}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}