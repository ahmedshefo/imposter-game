// ===== Result.jsx =====

import { useGame } from '../context/GameContext';

export default function Result() {
  const { gameState, room, playerId } = useGame();

  if (!gameState || gameState.gameState !== 'ended') {
    return <div className="text-center">جاري التحميل...</div>;
  }

  const winner = gameState.winner;
  const roles = gameState.roles || {};
  const playerRole = roles[playerId];
  const isWinner = winner === 'innocent' 
    ? playerRole === 'innocent'
    : playerRole === 'imposter';

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="card w-full max-w-2xl text-center">
        <div className="mb-8">
          {winner === 'innocent' ? (
            <div>
              <div className="text-8xl mb-4">🛡️</div>
              <h2 className="text-4xl font-bold text-green-500 mb-2">فوز اللاعبين العاديين!</h2>
            </div>
          ) : (
            <div>
              <div className="text-8xl mb-4">🎭</div>
              <h2 className="text-4xl font-bold text-red-500 mb-2">فوز المحتالين!</h2>
            </div>
          )}
          <p className="text-xl text-gray-300 mb-4">{gameState.reason}</p>
          <div className={`text-2xl font-bold ${isWinner ? 'text-green-400' : 'text-red-400'}`}>
            {isWinner ? '🎉 فزت!' : '😔 خسرت'}
          </div>
        </div>

        <div className="mb-8">
          <h3 className="text-2xl font-bold mb-4">الأدوار</h3>
          <div className="space-y-2">
            {room?.players?.map((player) => {
              const role = roles[player.id];
              return (
                <div
                  key={player.id}
                  className={`p-3 rounded-lg flex items-center justify-between ${
                    role === 'imposter'
                      ? 'bg-red-900'
                      : 'bg-green-900'
                  }`}
                >
                  <span className="font-medium">{player.name}</span>
                  <span className="font-bold">
                    {role === 'imposter' ? '🎭 محتال' : '🛡️ لاعب عادي'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <button
          onClick={() => window.location.reload()}
          className="btn-primary w-full text-lg"
        >
          العودة للقائمة الرئيسية
        </button>
      </div>
    </div>
  );
}

