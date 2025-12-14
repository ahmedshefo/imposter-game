// ===== Lobby.jsx =====

import { useState } from 'react';
import { useGame } from '../context/GameContext';

// توليد رمز غرفة عشوائي
function generateRoomId() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export default function Lobby({ onJoinRoom }) {
  const { createRoom, joinRoom, error, clearError } = useGame();
  const [mode, setMode] = useState('create'); // 'create' or 'join'
  const [roomId, setRoomId] = useState('');
  const [playerName, setPlayerName] = useState('');

  const handleCreate = (e) => {
    e.preventDefault();
    if (!playerName.trim()) {
      alert('يرجى إدخال اسمك');
      return;
    }
    clearError();
    // توليد رمز غرفة عشوائي تلقائياً
    const newRoomId = generateRoomId();
    createRoom(newRoomId, playerName.trim());
    onJoinRoom();
  };

  const handleJoin = (e) => {
    e.preventDefault();
    if (!playerName.trim()) {
      alert('يرجى إدخال اسمك');
      return;
    }
    if (!roomId.trim()) {
      alert('يرجى إدخال رمز الغرفة');
      return;
    }
    clearError();
    joinRoom(roomId.trim().toUpperCase(), playerName.trim());
    onJoinRoom();
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="card w-full max-w-md">
        <h1 className="text-4xl font-bold text-center mb-8 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
          IMPOSTER
        </h1>
        <h2 className="text-2xl font-bold text-center mb-6">محتال</h2>

        {error && (
          <div className="bg-red-600 text-white p-3 rounded-lg mb-4 text-center">
            {error}
          </div>
        )}

        <div className="flex gap-2 mb-6">
          <button
            onClick={() => {
              setMode('create');
              clearError();
            }}
            className={`flex-1 py-2 px-4 rounded-lg font-bold transition-colors ${
              mode === 'create'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-700 text-gray-300'
            }`}
          >
            إنشاء غرفة
          </button>
          <button
            onClick={() => {
              setMode('join');
              clearError();
            }}
            className={`flex-1 py-2 px-4 rounded-lg font-bold transition-colors ${
              mode === 'join'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-700 text-gray-300'
            }`}
          >
            الانضمام
          </button>
        </div>

        <form onSubmit={mode === 'create' ? handleCreate : handleJoin}>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">اسم اللاعب</label>
            <input
              type="text"
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              className="input-field"
              placeholder="أدخل اسمك"
              maxLength={20}
              required
            />
          </div>

          {mode === 'join' && (
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">رمز الغرفة</label>
              <input
                type="text"
                value={roomId}
                onChange={(e) => setRoomId(e.target.value.toUpperCase())}
                className="input-field"
                placeholder="أدخل رمز الغرفة"
                maxLength={10}
                required
              />
            </div>
          )}

          {mode === 'create' && (
            <div className="mb-6">
              <div className="bg-gray-900 rounded-lg p-4 text-center">
                <div className="text-sm text-gray-400 mb-2">سيتم إنشاء رمز غرفة عشوائي تلقائياً</div>
                <div className="text-xs text-gray-500">رمز الغرفة سيظهر بعد الإنشاء</div>
              </div>
            </div>
          )}

          <button
            type="submit"
            className="btn-primary w-full text-lg"
          >
            {mode === 'create' ? 'إنشاء غرفة' : 'انضم'}
          </button>
        </form>
      </div>
    </div>
  );
}

