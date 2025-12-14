// ===== Discussion.jsx =====

import { useState, useEffect, useRef } from 'react';
import { useGame } from '../context/GameContext';

export default function Discussion({ onVoteStart }) {
  const { room, playerId, gameState, chatMessages, sendChatMessage, requestVote, approveVote, voteRequest } = useGame();
  
  useEffect(() => {
    if (gameState?.gameState === 'voting') {
      onVoteStart();
    }
  }, [gameState?.gameState, onVoteStart]);
  const [message, setMessage] = useState('');
  const [showChat, setShowChat] = useState(true);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  if (!room || !gameState) {
    return <div className="text-center">جاري التحميل...</div>;
  }

  const alivePlayers = room.players.filter(p => 
    gameState.alivePlayers?.includes(p.id)
  );

  const isAlive = gameState.alivePlayers?.includes(playerId);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (message.trim() && isAlive) {
      sendChatMessage(message.trim());
      setMessage('');
    }
  };

  const handleRequestVote = () => {
    if (isAlive) {
      requestVote();
    }
  };

  const handleApproveVote = () => {
    if (isAlive && voteRequest) {
      approveVote(voteRequest.requesterId);
    }
  };

  const isRequester = voteRequest?.requesterId === playerId;
  const hasApproved = voteRequest?.approvers?.includes(playerId);

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-4xl mx-auto">
        <div className="card mb-4">
          <h2 className="text-2xl font-bold mb-4 text-center">مرحلة المناقشة</h2>

          <div className="mb-4">
            <button
              onClick={() => setShowChat(!showChat)}
              className="btn-secondary w-full mb-4"
            >
              {showChat ? 'إخفاء الدردشة' : 'إظهار الدردشة'}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-4">
              <h3 className="text-lg font-bold">اللاعبون الأحياء ({alivePlayers.length})</h3>
              <div className="space-y-2">
                {alivePlayers.map((player) => (
                  <div
                    key={player.id}
                    className={`p-3 rounded-lg ${
                      player.id === playerId
                        ? 'bg-blue-900 border-2 border-blue-500'
                        : 'bg-gray-900'
                    }`}
                  >
                    <span className="font-medium">{player.name}</span>
                    {player.id === playerId && (
                      <span className="text-xs bg-blue-600 px-2 py-1 rounded mr-2">أنت</span>
                    )}
                  </div>
                ))}
              </div>

              {gameState.eliminatedPlayers && gameState.eliminatedPlayers.length > 0 && (
                <div className="mt-4">
                  <h3 className="text-lg font-bold text-red-400 mb-2">
                    المطرودون ({gameState.eliminatedPlayers.length})
                  </h3>
                  <div className="space-y-2">
                    {room.players
                      .filter(p => gameState.eliminatedPlayers.includes(p.id))
                      .map((player) => (
                        <div
                          key={player.id}
                          className="p-3 rounded-lg bg-red-900 opacity-60"
                        >
                          <span className="font-medium">{player.name}</span>
                        </div>
                      ))}
                  </div>
                </div>
              )}
            </div>

            {showChat && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold">الدردشة</h3>
                <div className="bg-gray-900 rounded-lg p-4 h-64 overflow-y-auto">
                  {chatMessages.length === 0 ? (
                    <div className="text-center text-gray-400 py-8">
                      لا توجد رسائل بعد
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {chatMessages.map((msg, idx) => (
                        <div
                          key={idx}
                          className={`p-2 rounded-lg ${
                            msg.playerId === playerId
                              ? 'bg-blue-900 ml-4'
                              : 'bg-gray-800 mr-4'
                          }`}
                        >
                          <div className="text-xs text-gray-400 mb-1">
                            {msg.playerName}
                          </div>
                          <div>{msg.message}</div>
                        </div>
                      ))}
                      <div ref={chatEndRef} />
                    </div>
                  )}
                </div>

                {isAlive && (
                  <form onSubmit={handleSendMessage} className="flex gap-2">
                    <input
                      type="text"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="input-field flex-1"
                      placeholder="اكتب رسالتك..."
                      maxLength={200}
                    />
                    <button type="submit" className="btn-primary">
                      إرسال
                    </button>
                  </form>
                )}

                {!isAlive && (
                  <div className="text-center text-gray-400 py-4">
                    تم إقصاؤك - لا يمكنك المشاركة في الدردشة
                  </div>
                )}
              </div>
            )}
          </div>

          {voteRequest && (
            <div className="mt-4 bg-yellow-900 rounded-lg p-4">
              <div className="text-center mb-3">
                <div className="font-bold text-lg mb-2">
                  طلب تصويت من {voteRequest.requesterName}
                </div>
                <div className="text-sm text-gray-300">
                  الموافقون: {voteRequest.approvers?.length || 0} / {voteRequest.needed}
                </div>
              </div>
              {!isRequester && !hasApproved && isAlive && (
                <button
                  onClick={handleApproveVote}
                  className="btn-primary w-full"
                >
                  موافق على التصويت
                </button>
              )}
              {isRequester && (
                <div className="text-center text-gray-300">
                  أنت طلبت التصويت - في انتظار الموافقات
                </div>
              )}
              {hasApproved && !isRequester && (
                <div className="text-center text-green-400">
                  لقد وافقت على التصويت
                </div>
              )}
            </div>
          )}

          {isAlive && !voteRequest && (
            <div className="mt-4">
              <button
                onClick={handleRequestVote}
                className="btn-danger w-full text-lg"
              >
                طلب التصويت
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

