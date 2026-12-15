import { BriefingScreen } from './components/BriefingScreen';
import { GameShell } from './components/GameShell';
import { VictoryScreen } from './components/VictoryScreen';
import { useGameStore } from './state/useGameStore';

export default function App() {
  const { state, startMission, setActiveLevel, completeLevel, resetMission } = useGameStore();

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
    <GameShell
      state={state}
      onSelectLevel={setActiveLevel}
      onCompleteLevel={completeLevel}
      onReset={resetMission}
    />
  );
}