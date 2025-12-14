// ===== App.jsx =====

import { useState, useEffect } from 'react';
import { GameProvider, useGame } from './context/GameContext';
import Lobby from './components/Lobby';
import WaitingRoom from './components/WaitingRoom';
import RoleReveal from './components/RoleReveal';
import Result from './components/Result';

function AppContent() {
  const { room, gameState, role } = useGame();
  const [screen, setScreen] = useState('lobby');

  useEffect(() => {
    if (!room) {
      setScreen('lobby');
      return;
    }

    if (room.gameState === 'waiting') {
      setScreen('waiting');
    } else if (role && gameState) {
      // إذا كان هناك دور وحالة لعبة، عرض شاشة كشف الدور
      setScreen('roleReveal');
    } else if (gameState?.gameState === 'ended') {
      setScreen('result');
    }
  }, [room, gameState, role]);

  const handleJoinRoom = () => {
    setScreen('waiting');
  };

  const handleGameStart = () => {
    // لا تغيير الشاشة هنا - سيتم التغيير تلقائياً عند استلام game:role و game:start
  };

  const handleRoleContinue = () => {
    // بعد كشف الدور، الانتقال مباشرة إلى اللوبي
    // إعادة تعيين حالة اللعبة للعودة للوبي
    window.location.reload(); // إعادة تحميل الصفحة للعودة للوبي النظيف
  };

  return (
    <div className="min-h-screen" dir="rtl">
      {screen === 'lobby' && <Lobby onJoinRoom={handleJoinRoom} />}
      {screen === 'waiting' && <WaitingRoom onGameStart={handleGameStart} />}
      {screen === 'roleReveal' && <RoleReveal onContinue={handleRoleContinue} />}
      {screen === 'result' && <Result />}
    </div>
  );
}

function App() {
  return (
    <GameProvider>
      <AppContent />
    </GameProvider>
  );
}

export default App;

