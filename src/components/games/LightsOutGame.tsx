import { useState } from 'react';
import { CheckCircle2, Lightbulb, Power, RotateCcw } from 'lucide-react';
import type { LevelModule, LightsOutMechanic } from '../../types/escape';

interface LightsOutGameProps {
  level: LevelModule;
  mechanic: LightsOutMechanic;
  isSolved: boolean;
  onWin: (usedAttempts: number) => void;
}

function toggleGrid(grid: boolean[], idx: number, size: number): boolean[] {
  const next = [...grid];
  const r = Math.floor(idx / size);
  const c = idx % size;

  const targets = [
    [r, c],
    [r - 1, c],
    [r + 1, c],
    [r, c - 1],
    [r, c + 1],
  ];

  for (const [nr, nc] of targets) {
    if (nr >= 0 && nr < size && nc >= 0 && nc < size) {
      const targetIdx = nr * size + nc;
      next[targetIdx] = !next[targetIdx];
    }
  }

  return next;
}

export function LightsOutGame({ level, mechanic, isSolved, onWin }: LightsOutGameProps) {
  const totalNodes = mechanic.size * mechanic.size;

  const [grid, setGrid] = useState<boolean[]>(() =>
    isSolved ? Array.from({ length: totalNodes }, () => true) : [...mechanic.initialState]
  );
  const [moves, setMoves] = useState(0);
  const [showHint, setShowHint] = useState(false);

  const activeCount = grid.filter(Boolean).length;
  const hasWon = isSolved || activeCount === totalNodes;

  const handleToggle = (idx: number) => {
    if (hasWon) return;
    setGrid((prev) => toggleGrid(prev, idx, mechanic.size));
    setMoves((m) => m + 1);
  };

  const handleReset = () => {
    setGrid([...mechanic.initialState]);
    setMoves(0);
  };

  return (
    <div className="max-w-md mx-auto space-y-4">
      {/* Pista i marcador */}
      <div className="bg-teal-50 border border-teal-200 rounded-2xl p-4 space-y-2">
        <p className="text-sm font-medium text-teal-950 leading-snug">{mechanic.clue}</p>
        <div className="flex items-center justify-between gap-2 text-xs text-teal-800">
          <span>
            Nodes estables:{' '}
            <strong>
              {activeCount}/{totalNodes}
            </strong>{' '}
            · Tocs: <strong>{moves}</strong>
          </span>
          <div className="flex items-center gap-1.5">
            {!hasWon && (
              <button
                type="button"
                onClick={handleReset}
                title="Reiniciar servidor"
                className="p-1.5 rounded-lg bg-white border border-teal-200 text-teal-700 hover:bg-teal-100 transition cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}
            {!showHint && !hasWon && (
              <button
                type="button"
                onClick={() => setShowHint(true)}
                className="inline-flex items-center gap-1 font-semibold text-amber-700 bg-amber-100 hover:bg-amber-200 px-2.5 py-1 rounded-lg transition cursor-pointer"
              >
                <Lightbulb className="w-3.5 h-3.5" />
                Pista
              </button>
            )}
          </div>
        </div>
        {showHint && (
          <p className="text-xs bg-amber-50 border border-amber-200 text-amber-900 rounded-lg px-3 py-2">
            <strong>Pista:</strong> {mechanic.hint}
          </p>
        )}
      </div>

      {/* Panell 3x3 del servidor */}
      <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 space-y-3 select-none">
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 px-1">
          <span>PANELL DE NODES · 3x3</span>
          <span className={hasWon ? 'text-emerald-400 font-bold' : 'text-rose-400'}>
            {hasWon ? 'SISTEMA ESTABLE' : `${totalNodes - activeCount} EN ERROR`}
          </span>
        </div>

        <div
          className="grid gap-2.5"
          style={{ gridTemplateColumns: `repeat(${mechanic.size}, minmax(0, 1fr))` }}
        >
          {grid.map((isOn, idx) => (
            <button
              key={idx}
              type="button"
              disabled={hasWon}
              onClick={() => handleToggle(idx)}
              className={`aspect-square rounded-xl border-2 flex flex-col items-center justify-center gap-1.5 transition-all duration-150 ${
                isOn
                  ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300 shadow-[0_0_16px_rgba(16,185,129,0.2)]'
                  : 'bg-rose-500/15 border-rose-500/70 text-rose-300'
              } ${hasWon ? 'cursor-default' : 'hover:brightness-110 active:scale-95 cursor-pointer'}`}
            >
              <Power className={`w-6 h-6 ${isOn ? 'text-emerald-400' : 'text-rose-400'}`} />
              <span className="text-[11px] font-bold tracking-tight text-white">
                {mechanic.labels[idx] ?? `N-${idx + 1}`}
              </span>
              <span className="text-[9px] font-mono uppercase opacity-80">
                {isOn ? 'OK' : 'ERROR'}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Targeta de victòria */}
      {hasWon && (
        <div className="bg-emerald-50 border border-emerald-300 rounded-2xl p-4 space-y-3">
          <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>Paraula desbloquejada: {level.rewardWord}</span>
          </div>
          <p className="text-xs sm:text-sm text-emerald-950 leading-relaxed">
            {level.learningTakeaway}
          </p>
          {!isSolved && (
            <button
              type="button"
              onClick={() => onWin(Math.max(moves, 1))}
              className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm py-2.5 rounded-xl transition cursor-pointer"
            >
              Desar paraula clau i continuar
            </button>
          )}
        </div>
      )}
    </div>
  );
}