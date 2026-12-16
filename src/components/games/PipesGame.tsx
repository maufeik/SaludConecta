import { useMemo, useState } from 'react';
import { CheckCircle2, Lightbulb, RotateCcw, ShieldAlert } from 'lucide-react';
import type { LevelModule, PipeCellConfig, PipeKind, PipesMechanic } from '../../types/escape';

interface PipesGameProps {
  level: LevelModule;
  mechanic: PipesMechanic;
  isSolved: boolean;
  onWin: (usedAttempts: number) => void;
}

// Ports: 0 = dalt, 1 = dreta, 2 = baix, 3 = esquerra
const BASE_PORTS: Record<PipeKind, number[]> = {
  straight: [0, 2],
  elbow: [0, 1],
  tee: [0, 1, 2],
  cross: [0, 1, 2, 3],
  source: [0],
  target: [0],
  blocked: [],
};

const DELTAS: Record<number, { dr: number; dc: number; opposite: number }> = {
  0: { dr: -1, dc: 0, opposite: 2 },
  1: { dr: 0, dc: 1, opposite: 3 },
  2: { dr: 1, dc: 0, opposite: 0 },
  3: { dr: 0, dc: -1, opposite: 1 },
};

const PORT_COORDS: Record<number, { x: number; y: number }> = {
  0: { x: 50, y: 0 },
  1: { x: 100, y: 50 },
  2: { x: 50, y: 100 },
  3: { x: 0, y: 50 },
};

function getPorts(kind: PipeKind, rotation: number): number[] {
  return BASE_PORTS[kind].map((p) => (p + rotation) % 4);
}

function isFixed(kind: PipeKind): boolean {
  return kind === 'source' || kind === 'target' || kind === 'blocked';
}

function computePowered(cells: PipeCellConfig[], rotations: number[], cols: number): Set<number> {
  const rows = Math.ceil(cells.length / cols);
  const powered = new Set<number>();
  const queue: number[] = [];

  cells.forEach((cell, idx) => {
    if (cell.kind === 'source') {
      powered.add(idx);
      queue.push(idx);
    }
  });

  while (queue.length > 0) {
    const current = queue.shift()!;
    const r = Math.floor(current / cols);
    const c = current % cols;
    const ports = getPorts(cells[current].kind, rotations[current]);

    for (const dir of ports) {
      const { dr, dc, opposite } = DELTAS[dir];
      const nr = r + dr;
      const nc = c + dc;
      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;

      const nextIdx = nr * cols + nc;
      if (powered.has(nextIdx)) continue;

      const neighborPorts = getPorts(cells[nextIdx].kind, rotations[nextIdx]);
      if (neighborPorts.includes(opposite)) {
        powered.add(nextIdx);
        queue.push(nextIdx);
      }
    }
  }

  return powered;
}

export function PipesGame({ level, mechanic, isSolved, onWin }: PipesGameProps) {
  const [rotations, setRotations] = useState<number[]>(() =>
    mechanic.cells.map((cell) => cell.rotation)
  );
  const [moves, setMoves] = useState(0);
  const [showHint, setShowHint] = useState(false);

  const powered = useMemo(
    () => computePowered(mechanic.cells, rotations, mechanic.cols),
    [mechanic.cells, mechanic.cols, rotations]
  );

  const targetIndices = useMemo(
    () =>
      mechanic.cells.reduce<number[]>((acc, cell, idx) => {
        if (cell.kind === 'target') acc.push(idx);
        return acc;
      }, []),
    [mechanic.cells]
  );

  const connectedTargets = targetIndices.filter((idx) => powered.has(idx)).length;
  const hasWon = isSolved || (targetIndices.length > 0 && connectedTargets === targetIndices.length);

  const handleRotate = (idx: number) => {
    if (hasWon || isFixed(mechanic.cells[idx].kind)) return;
    setRotations((prev) => prev.map((rot, i) => (i === idx ? (rot + 1) % 4 : rot)));
    setMoves((m) => m + 1);
  };

  const handleResetBoard = () => {
    setRotations(mechanic.cells.map((cell) => cell.rotation));
    setMoves(0);
  };

  return (
    <div className="max-w-md mx-auto space-y-4">
      {/* Pista i marcador */}
      <div className="bg-teal-50 border border-teal-200 rounded-2xl p-4 space-y-2">
        <p className="text-sm font-medium text-teal-950 leading-snug">{mechanic.clue}</p>
        <div className="flex items-center justify-between gap-2 text-xs text-teal-800">
          <span>
            Centres connectats:{' '}
            <strong>
              {connectedTargets}/{targetIndices.length}
            </strong>{' '}
            · Girs: <strong>{moves}</strong>
          </span>
          <div className="flex items-center gap-1.5">
            {!hasWon && (
              <button
                type="button"
                onClick={handleResetBoard}
                title="Reiniciar tauler"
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

      {/* Graella 6x6 */}
      <div
        className="grid gap-1 bg-slate-200 p-1.5 rounded-2xl border border-slate-300 select-none"
        style={{ gridTemplateColumns: `repeat(${mechanic.cols}, minmax(0, 1fr))` }}
      >
        {mechanic.cells.map((cell, idx) => {
          const isLit = powered.has(idx);
          const fixed = isFixed(cell.kind);
          const ports = getPorts(cell.kind, rotations[idx]);
          const strokeColor = isLit ? '#0d9488' : '#94a3b8';

          return (
            <button
              key={idx}
              type="button"
              disabled={fixed || hasWon}
              onClick={() => handleRotate(idx)}
              className={`relative aspect-square rounded-lg overflow-hidden transition flex items-center justify-center ${
                cell.kind === 'blocked'
                  ? 'bg-slate-800 text-rose-400 cursor-not-allowed'
                  : cell.kind === 'source'
                    ? 'bg-teal-700 text-white cursor-default'
                    : cell.kind === 'target'
                      ? isLit
                        ? 'bg-emerald-600 text-white cursor-default'
                        : 'bg-slate-700 text-slate-200 cursor-default'
                      : isLit
                        ? 'bg-teal-50 hover:bg-teal-100 active:scale-95 cursor-pointer'
                        : 'bg-white hover:bg-slate-50 active:scale-95 cursor-pointer'
              }`}
            >
              {cell.kind === 'blocked' ? (
                <ShieldAlert className="w-5 h-5 opacity-80" />
              ) : (
                <>
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    {ports.map((dir) => (
                      <line
                        key={dir}
                        x1="50"
                        y1="50"
                        x2={PORT_COORDS[dir].x}
                        y2={PORT_COORDS[dir].y}
                        stroke={cell.kind === 'source' || cell.kind === 'target' ? '#ffffff' : strokeColor}
                        strokeWidth="22"
                        strokeLinecap="butt"
                      />
                    ))}
                    <circle
                      cx="50"
                      cy="50"
                      r="11"
                      fill={cell.kind === 'source' || cell.kind === 'target' ? '#ffffff' : strokeColor}
                    />
                  </svg>

                  {(cell.kind === 'source' || cell.kind === 'target') && cell.label && (
                    <span className="absolute inset-0 flex items-center justify-center text-[9px] sm:text-[10px] font-extrabold tracking-tight text-center leading-none px-0.5 drop-shadow">
                      <span
                        className={`px-1 py-0.5 rounded ${
                          cell.kind === 'source'
                            ? 'bg-teal-900/90 text-white'
                            : isLit
                              ? 'bg-emerald-800/90 text-white'
                              : 'bg-slate-900/85 text-slate-100'
                        }`}
                      >
                        {cell.label}
                      </span>
                    </span>
                  )}
                </>
              )}
            </button>
          );
        })}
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