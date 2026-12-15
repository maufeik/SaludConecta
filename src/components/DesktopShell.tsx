import {
  Activity,
  CalendarClock,
  FolderOpen,
  KeyRound,
  Mail,
  RotateCcw,
  Terminal,
} from 'lucide-react';
import { CHALLENGES, MISSION_META } from '../data/mission';
import type { ValidationResult } from '../state/useGameStore';
import type { AppId, ChallengeModule, GameState } from '../types/escape';
import { ConsoleApp } from './apps/ConsoleApp';
import { DriveApp } from './apps/DriveApp';
import { MailApp } from './apps/MailApp';
import { QuadrantsApp } from './apps/QuadrantsApp';
import { SaludGestApp } from './apps/SaludGestApp';

interface DesktopShellProps {
  state: GameState;
  setActiveApp: (app: AppId) => void;
  setActiveChallenge: (id: string) => void;
  revealNextHint: (id: string) => void;
  submitAnswer: (challenge: ChallengeModule, answer: string | string[]) => ValidationResult;
  resetMission: () => void;
}

const NAV_ITEMS: Array<{
  id: AppId;
  label: string;
  shortLabel: string;
  icon: typeof Terminal;
}> = [
  { id: 'console', label: 'Consola Xarxa', shortLabel: 'Consola', icon: Terminal },
  { id: 'saludgest', label: 'SaludGest 3.0', shortLabel: 'SaludGest', icon: Activity },
  { id: 'mail', label: 'Correu intern', shortLabel: 'Correu', icon: Mail },
  { id: 'drive', label: 'Carpetes compartides', shortLabel: 'Carpetes', icon: FolderOpen },
  { id: 'quadrants', label: 'Quadrants i tauler', shortLabel: 'Torns', icon: CalendarClock },
];

export function DesktopShell({
  state,
  setActiveApp,
  setActiveChallenge,
  revealNextHint,
  submitAnswer,
  resetMission,
}: DesktopShellProps) {
  const words = Object.values(state.unlockedWords);

  return (
    <div className="h-dvh flex flex-col bg-slate-950 text-slate-100 overflow-hidden">
      {/* Barra superior responsive */}
      <header className="border-b border-slate-800 bg-slate-900 px-3 py-2.5 md:px-4 shrink-0 space-y-2 md:space-y-0 md:flex md:items-center md:justify-between md:gap-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shrink-0" />
            <span className="font-semibold text-sm truncate">{MISSION_META.title}</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 shrink-0">
              {state.solvedIds.length}/{CHALLENGES.length}
            </span>
          </div>

          <button
            type="button"
            onClick={resetMission}
            title="Reiniciar progrés"
            className="md:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer shrink-0"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-0.5 md:pb-0">
          <div className="flex items-center gap-1.5 text-xs text-slate-400 shrink-0">
            <KeyRound className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            {words.length === 0 ? (
              <span>Sense paraules clau</span>
            ) : (
              words.map((word) => (
                <span
                  key={word}
                  className="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-mono"
                >
                  {word}
                </span>
              ))
            )}
          </div>

          <button
            type="button"
            onClick={resetMission}
            title="Reiniciar progrés"
            className="hidden md:inline-flex p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer shrink-0"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Cos principal */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar només en escriptori (md+) */}
        <aside className="hidden md:flex w-60 border-r border-slate-800 bg-slate-900/60 p-3 flex-col gap-1.5 shrink-0">
          <p className="px-3 py-1 text-xs uppercase tracking-wider text-slate-500 font-semibold">
            Escriptori SaludConecta
          </p>
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const active = state.activeApp === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveApp(id)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition cursor-pointer text-left ${
                  active
                    ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/40'
                    : 'text-slate-300 hover:bg-slate-800/80 border border-transparent'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{label}</span>
              </button>
            );
          })}
        </aside>

        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          {state.activeApp === 'console' && (
            <ConsoleApp
              key={state.activeChallengeId}
              activeChallengeId={state.activeChallengeId}
              solvedIds={state.solvedIds}
              unlockedWords={state.unlockedWords}
              hintsRevealed={state.hintsRevealed}
              onSelectChallenge={setActiveChallenge}
              onRevealHint={revealNextHint}
              onSubmit={submitAnswer}
            />
          )}
          {state.activeApp === 'saludgest' && <SaludGestApp />}
          {state.activeApp === 'mail' && <MailApp />}
          {state.activeApp === 'drive' && <DriveApp />}
          {state.activeApp === 'quadrants' && <QuadrantsApp />}
        </main>
      </div>

      {/* Barra inferior només en mòbil */}
      <nav className="md:hidden border-t border-slate-800 bg-slate-900 px-1 py-1.5 grid grid-cols-5 gap-1 shrink-0">
        {NAV_ITEMS.map(({ id, shortLabel, icon: Icon }) => {
          const active = state.activeApp === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setActiveApp(id)}
              className={`flex flex-col items-center justify-center gap-1 py-1.5 rounded-lg text-[11px] font-medium transition cursor-pointer ${
                active ? 'text-emerald-400 bg-emerald-500/10' : 'text-slate-400'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="truncate max-w-full">{shortLabel}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}