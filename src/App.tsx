import { BriefingScreen } from './components/BriefingScreen';
import { DesktopShell } from './components/DesktopShell';
import { VictoryScreen } from './components/VictoryScreen';
import { useGameStore } from './state/useGameStore';

export default function App() {
  const {
    state,
    startMission,
    setActiveApp,
    setActiveChallenge,
    revealNextHint,
    submitAnswer,
    resetMission,
  } = useGameStore();

  if (state.phase === 'briefing') {
    return <BriefingScreen onStart={startMission} />;
  }

  if (state.phase === 'victory') {
    return (
      <VictoryScreen
        unlockedWords={state.unlockedWords}
        attempts={state.attempts}
        onReset={resetMission}
      />
    );
  }

  return (
    <DesktopShell
      state={state}
      setActiveApp={setActiveApp}
      setActiveChallenge={setActiveChallenge}
      revealNextHint={revealNextHint}
      submitAnswer={submitAnswer}
      resetMission={resetMission}
    />
  );
}