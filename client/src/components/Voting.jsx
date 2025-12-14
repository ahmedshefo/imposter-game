// ===== Voting.jsx =====

import { useState, useEffect } from 'react';
import { useGame } from '../context/GameContext';

export default function Voting({ onVoteComplete }) {
  const { room, playerId, gameState, castVote } = useGame();
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [hasVoted, setHasVoted] = useState(false);

  useEffect(() => {
    if (gameState?.currentVote?.votes) {
      const votes = gameState.currentVote.votes;
      if (votes[playerId]) {
        setHasVoted(true);
        setSelectedPlayer(votes[playerId]);
      }
    }
  }, [gameState, playerId]);

  if (!room || !gameState) {
    return <div className="text-center">جاري التحميل...</div>;
  }

  const alivePlayers = room.players.filter(p => 
    gameState.alivePlayers?.includes(p.id)
  );

  const isAlive = gameState.alivePlayers?.includes(playerId);
  const votes = gameState.currentVote?.votes || {};
  const totalVotes = Object.keys(votes).length;
  const totalAlive = gameState.alivePlayers?.length || 0;

  const handleVote = (targetId) => {
    if (!hasVoted && isAlive && targetId !== playerId) {
      castVote(targetId);
      setSelectedPlayer(targetId);
      setHasVoted(true);
    }
  };

  // حساب الأصوات لكل لاعب
  const voteCounts = {};
  Object.values(votes).forEach(targetId => {
    voteCounts[targetId] = (voteCounts[targetId] || 0) + 1;
  });

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-2xl mx-auto">
        <div className="card">
          <h2 className="text-3xl font-bold mb-6 text-center">التصويت</h2>

          <div className="bg-gray-900 rounded-lg p-4 mb-6 text-center">
            <div className="text-lg mb-2">الأصوات: {totalVotes} / {totalAlive}</div>
            {totalVotes === totalAlive && (
              <div className="text-green-400 font-bold">اكتمل التصويت</div>
            )}
          </div>

          <div className="space-y-3 mb-6">
            {alivePlayers.map((player) => {
              const count = voteCounts[player.id] || 0;
              const isSelected = selectedPlayer === player.id;
              const isMe = player.id === playerId;

              return (
                <button
                  key={player.id}
                  onClick={() => !hasVoted && !isMe && handleVote(player.id)}
                  disabled={hasVoted || isMe}
                  className={`w-full p-4 rounded-lg text-right transition-all ${
                    isMe
                      ? 'bg-gray-700 opacity-50 cursor-not-allowed'
                      : isSelected
                      ? 'bg-blue-600 border-2 border-blue-400'
                      : hasVoted
                      ? 'bg-gray-800 opacity-50 cursor-not-allowed'
                      : 'bg-gray-800 hover:bg-gray-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-bold text-lg">{player.name}</div>
                      {isMe && <div className="text-sm text-gray-400">أنت</div>}
                    </div>
                    <div className="text-2xl font-bold">
                      {count > 0 ? count : '-'}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {hasVoted && (
            <div className="text-center text-gray-400 py-4">
              لقد صوتت بالفعل - في انتظار باقي اللاعبين
            </div>
          )}

          {!isAlive && (
            <div className="text-center text-red-400 py-4">
              تم إقصاؤك - لا يمكنك التصويت
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

