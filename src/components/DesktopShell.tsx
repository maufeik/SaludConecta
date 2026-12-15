import {
  Activity,
  ArrowLeft,
  CalendarClock,
  FolderOpen,
  KeyRound,
  Mail,
  RotateCcw,
  Terminal,
} from 'lucide-react';
import {
  ALL_DOCUMENTS,
  ALL_EMAILS,
  ALL_QUADRANT_NOTICES,
  ALL_SALUDGEST_ALERTS,
  CHALLENGES,
  MISSION_META,
} from '../data/mission';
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
  { id: 'console', label: 'Repte actiu', shortLabel: 'Repte', icon: Terminal },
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
  const currentChallenge =
    CHALLENGES.find((c) => c.id === state.activeChallengeId) ?? CHALLENGES[0];

  const badges: Record<AppId, number> = {
    console: Math.max(CHALLENGES.length - state.solvedIds.length, 0),
    saludgest: ALL_SALUDGEST_ALERTS.length,
    mail: ALL_EMAILS.length,
    drive: ALL_DOCUMENTS.length,
    quadrants: ALL_QUADRANT_NOTICES.length,
  };

  return (
    <div className="h-dvh flex flex-col bg-slate-50 text-slate-800 overflow-hidden">
      {/* Barra superior */}
      <header className="border-b border-slate-200 bg-white px-3 py-2.5 md:px-5 shrink-0 space-y-2 md:space-y-0 md:flex md:items-center md:justify-between md:gap-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-teal-500 shrink-0" />
            <span className="font-bold text-sm text-slate-900 truncate">{MISSION_META.title}</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-200 font-medium shrink-0">
              {state.solvedIds.length}/{CHALLENGES.length}
            </span>
          </div>

          <button
            type="button"
            onClick={resetMission}
            title="Reiniciar progrés"
            className="md:hidden p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition cursor-pointer shrink-0"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-0.5 md:pb-0">
          <div className="flex items-center gap-1.5 text-xs text-slate-500 shrink-0">
            <KeyRound className="w-3.5 h-3.5 text-teal-600 shrink-0" />
            {words.length === 0 ? (
              <span>Sense paraules clau encara</span>
            ) : (
              words.map((word) => (
                <span
                  key={word}
                  className="px-2 py-0.5 rounded bg-teal-50 border border-teal-200 text-teal-800 font-mono font-semibold"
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
            className="hidden md:inline-flex p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition cursor-pointer shrink-0"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Cos principal */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar escriptori */}
        <aside className="hidden md:flex w-64 border-r border-slate-200 bg-white p-3 flex-col gap-1.5 shrink-0">
          <p className="px-3 py-1 text-xs uppercase tracking-wider text-slate-400 font-semibold">
            Intranet SaludConecta
          </p>
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const active = state.activeApp === id;
            const count = badges[id];
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveApp(id)}
                className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-sm font-medium transition cursor-pointer text-left ${
                  active
                    ? 'bg-teal-50 text-teal-800 border border-teal-200'
                    : 'text-slate-600 hover:bg-slate-100 border border-transparent'
                }`}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{label}</span>
                </span>
                {count > 0 && (
                  <span
                    className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                      active ? 'bg-teal-600 text-white' : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </aside>

        <main className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
          {/* Banner de retorn ràpid quan ets fora de la pantalla del repte */}
          {state.activeApp !== 'console' && (
            <div className="max-w-5xl mx-auto bg-teal-50 border border-teal-200 rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-3">
              <p className="text-xs text-teal-900 truncate">
                <strong>Repte {currentChallenge.number}:</strong> {currentChallenge.title}
              </p>
              <button
                type="button"
                onClick={() => setActiveApp('console')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold bg-teal-600 hover:bg-teal-700 text-white px-3 py-1.5 rounded-lg transition cursor-pointer shrink-0"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Tornar al repte
              </button>
            </div>
          )}

          {state.activeApp === 'console' && (
            <ConsoleApp
              key={state.activeChallengeId}
              activeChallengeId={state.activeChallengeId}
              solvedIds={state.solvedIds}
              unlockedWords={state.unlockedWords}
              hintsRevealed={state.hintsRevealed}
              onSelectChallenge={setActiveChallenge}
              onNavigateApp={setActiveApp}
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

      {/* Barra inferior mòbil amb notificacions */}
      <nav className="md:hidden border-t border-slate-200 bg-white px-1 py-1.5 grid grid-cols-5 gap-1 shrink-0">
        {NAV_ITEMS.map(({ id, shortLabel, icon: Icon }) => {
          const active = state.activeApp === id;
          const count = badges[id];
          return (
            <button
              key={id}
              type="button"
              onClick={() => setActiveApp(id)}
              className={`relative flex flex-col items-center justify-center gap-1 py-1.5 rounded-lg text-[11px] font-medium transition cursor-pointer ${
                active ? 'text-teal-700 bg-teal-50' : 'text-slate-500'
              }`}
            >
              <div className="relative">
                <Icon className="w-4 h-4" />
                {count > 0 && (
                  <span className="absolute -top-1.5 -right-2.5 min-w-4 h-4 px-1 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
                    {count}
                  </span>
                )}
              </div>
              <span className="truncate max-w-full">{shortLabel}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}