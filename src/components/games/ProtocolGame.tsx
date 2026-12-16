import { useMemo, useState } from 'react';
import { CheckCircle2, FileCheck2, Lightbulb, RotateCcw, ShieldAlert } from 'lucide-react';
import type { LevelModule, ProtocolChip, ProtocolMechanic } from '../../types/escape';

interface ProtocolGameProps {
  level: LevelModule;
  mechanic: ProtocolMechanic;
  isSolved: boolean;
  onWin: (usedAttempts: number) => void;
}

type SlotStatus = 'idle' | 'correct' | 'wrong' | 'trap';

export function ProtocolGame({ level, mechanic, isSolved, onWin }: ProtocolGameProps) {
  const chipMap = useMemo(() => {
    const map = new Map<string, ProtocolChip>();
    for (const chip of mechanic.chips) {
      map.set(chip.id, chip);
    }
    return map;
  }, [mechanic.chips]);

  const [assignments, setAssignments] = useState<Record<string, string>>(() => {
    if (!isSolved) return {};
    const solvedMap: Record<string, string> = {};
    for (const slot of mechanic.slots) {
      solvedMap[slot.id] = slot.expectedChipId;
    }
    return solvedMap;
  });

  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(
    () => mechanic.slots[0]?.id ?? null
  );
  const [slotStatuses, setSlotStatuses] = useState<Record<string, SlotStatus>>(() => {
    if (!isSolved) return {};
    const solvedStatus: Record<string, SlotStatus> = {};
    for (const slot of mechanic.slots) {
      solvedStatus[slot.id] = 'correct';
    }
    return solvedStatus;
  });

  const [feedbackList, setFeedbackList] = useState<string[]>([]);
  const [attempts, setAttempts] = useState(0);
  const [hasWon, setHasWon] = useState(isSolved);
  const [showHint, setShowHint] = useState(false);

  const usedChipIds = new Set(Object.values(assignments));
  const allFilled = mechanic.slots.every((slot) => Boolean(assignments[slot.id]));

  const findNextEmptySlot = (nextAssignments: Record<string, string>): string | null => {
    const empty = mechanic.slots.find((slot) => !nextAssignments[slot.id]);
    return empty?.id ?? null;
  };

  const handleSelectChip = (chipId: string) => {
    if (hasWon || usedChipIds.has(chipId)) return;

    const targetSlotId =
      selectedSlotId && !assignments[selectedSlotId]
        ? selectedSlotId
        : findNextEmptySlot(assignments);

    if (!targetSlotId) return;

    const nextAssignments = { ...assignments, [targetSlotId]: chipId };
    setAssignments(nextAssignments);
    setSlotStatuses((prev) => ({ ...prev, [targetSlotId]: 'idle' }));
    setFeedbackList([]);
    setSelectedSlotId(findNextEmptySlot(nextAssignments));
  };

  const handleSlotClick = (slotId: string) => {
    if (hasWon) return;

    if (assignments[slotId]) {
      const nextAssignments = { ...assignments };
      delete nextAssignments[slotId];
      setAssignments(nextAssignments);
      setSlotStatuses((prev) => ({ ...prev, [slotId]: 'idle' }));
      setFeedbackList([]);
      setSelectedSlotId(slotId);
    } else {
      setSelectedSlotId(slotId);
    }
  };

  const handleReset = () => {
    setAssignments({});
    setSlotStatuses({});
    setFeedbackList([]);
    setSelectedSlotId(mechanic.slots[0]?.id ?? null);
  };

  const handleVerify = () => {
    if (hasWon || !allFilled) return;

    const nextStatuses: Record<string, SlotStatus> = {};
    const messages: string[] = [];
    let correctCount = 0;

    for (const slot of mechanic.slots) {
      const placedId = assignments[slot.id];
      const chip = chipMap.get(placedId);

      if (placedId === slot.expectedChipId) {
        nextStatuses[slot.id] = 'correct';
        correctCount += 1;
      } else if (chip?.trapFeedback) {
        nextStatuses[slot.id] = 'trap';
        messages.push(chip.trapFeedback);
      } else {
        nextStatuses[slot.id] = 'wrong';
        messages.push(slot.wrongFeedback);
      }
    }

    setAttempts((prev) => prev + 1);
    setSlotStatuses(nextStatuses);
    setFeedbackList(messages);

    if (correctCount === mechanic.slots.length) {
      setHasWon(true);
    }
  };

  return (
    <div className="max-w-lg mx-auto space-y-4">
      {/* Pista del repte */}
      <div className="bg-teal-50 border border-teal-200 rounded-2xl p-4 space-y-2">
        <p className="text-sm font-medium text-teal-950 leading-snug">{mechanic.clue}</p>
        <div className="flex items-center justify-between gap-2 text-xs text-teal-800">
          <span>Toca una fitxa per col·locar-la · Toca un buit ple per treure-la</span>
          <div className="flex items-center gap-1.5 shrink-0">
            {!hasWon && (
              <button
                type="button"
                onClick={handleReset}
                title="Buidar protocol"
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

      {/* Document del Protocol amb 5 buits */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-3 shadow-xs">
        <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-slate-500 border-b border-slate-100 pb-2">
          <FileCheck2 className="w-4 h-4 text-teal-600" />
          Protocol Operatiu SaludConecta
        </div>

        <div className="space-y-3">
          {mechanic.slots.map((slot) => {
            const placedId = assignments[slot.id];
            const chip = placedId ? chipMap.get(placedId) : undefined;
            const status = slotStatuses[slot.id] ?? 'idle';
            const isSelected = !hasWon && selectedSlotId === slot.id;

            const buttonClasses =
              status === 'correct'
                ? 'bg-emerald-100 border-emerald-500 text-emerald-900'
                : status === 'trap'
                  ? 'bg-rose-100 border-rose-500 text-rose-900'
                  : status === 'wrong'
                    ? 'bg-amber-100 border-amber-500 text-amber-950'
                    : chip
                      ? 'bg-teal-50 border-teal-500 text-teal-900'
                      : isSelected
                        ? 'bg-teal-50/70 border-teal-500 border-dashed text-teal-700 ring-2 ring-teal-200'
                        : 'bg-slate-50 border-slate-300 border-dashed text-slate-400';

            return (
              <p key={slot.id} className="text-sm text-slate-800 leading-relaxed">
                <span>{slot.before}</span>
                <button
                  type="button"
                  disabled={hasWon}
                  onClick={() => handleSlotClick(slot.id)}
                  className={`inline-flex items-center justify-center min-w-24 px-2.5 py-0.5 mx-1 rounded-lg border-2 font-mono text-xs font-extrabold align-baseline transition ${buttonClasses} ${
                    hasWon ? 'cursor-default' : 'cursor-pointer active:scale-95'
                  }`}
                >
                  {chip ? chip.label : '_____'}
                </button>
                <span>{slot.after}</span>
              </p>
            );
          })}
        </div>
      </div>

      {/* Feedback formatiu immediat en cas d'error o fitxa trampa */}
      {feedbackList.length > 0 && !hasWon && (
        <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-800">
            <ShieldAlert className="w-4 h-4 shrink-0" />
            Revisa aquests punts del protocol
          </div>
          <ul className="list-disc pl-4 space-y-1 text-xs text-rose-950 leading-relaxed">
            {feedbackList.map((msg, idx) => (
              <li key={idx}>{msg}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Banc de 7 fitxes (5 claus + 2 trampes) */}
      {!hasWon && (
        <div className="bg-slate-100 border border-slate-200 rounded-2xl p-3 space-y-3 select-none">
          <div className="flex flex-wrap justify-center gap-2">
            {mechanic.chips.map((chip) => {
              const used = usedChipIds.has(chip.id);
              return (
                <button
                  key={chip.id}
                  type="button"
                  disabled={used}
                  onClick={() => handleSelectChip(chip.id)}
                  className={`px-3.5 py-2 rounded-xl border font-mono text-xs font-extrabold transition ${
                    used
                      ? 'bg-slate-200 border-slate-300 text-slate-400 opacity-50 cursor-default'
                      : 'bg-white hover:bg-teal-50 border-slate-300 hover:border-teal-500 text-slate-900 active:scale-95 cursor-pointer shadow-2xs'
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            disabled={!allFilled}
            onClick={handleVerify}
            className="w-full py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 disabled:bg-slate-300 text-white font-semibold text-sm transition cursor-pointer"
          >
            Validar protocol oficial
          </button>
        </div>
      )}

      {/* Victòria */}
      {hasWon && (
        <div className="bg-emerald-50 border border-emerald-300 rounded-2xl p-4 space-y-3">
          <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>Protocol validat · Clau final: {level.rewardWord}</span>
          </div>
          <p className="text-xs sm:text-sm text-emerald-950 leading-relaxed">
            {level.learningTakeaway}
          </p>
          {!isSolved && (
            <button
              type="button"
              onClick={() => onWin(Math.max(attempts, 1))}
              className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm py-2.5 rounded-xl transition cursor-pointer"
            >
              Finalitzar missió i activar la xarxa
            </button>
          )}
        </div>
      )}
    </div>
  );
}