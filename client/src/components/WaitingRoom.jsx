// ===== WaitingRoom.jsx =====

import { useState, useRef } from 'react';
import { useGame } from '../context/GameContext';

// تحليل ملف الكلمات المخصص
function parseCustomWordList(text) {
  const lines = text.split('\n').map(line => line.trim()).filter(line => line);
  const words = [];
  
  for (const line of lines) {
    const match = line.match(/^(.+?):\s*(.+)$/);
    if (match) {
      words.push({
        secret: match[1].trim(),
        hint: match[2].trim()
      });
    }
  }
  
  return words;
}

// المواضيع المتاحة
const availableTopics = [
  'أشياء يومية',
  'طعام وشراب',
  'طبيعة',
  'أماكن',
  'أدوات',
  'رياضة',
  'مهن'
];

export default function WaitingRoom({ onGameStart }) {
  const { room, playerId, updateSettings, startGame, error, clearError } = useGame();
  const [settings, setSettings] = useState({
    maxPlayers: room?.settings?.maxPlayers || 12,
    rounds: room?.settings?.rounds || 1,
    difficulty: room?.settings?.difficulty || 'medium',
    topic: room?.settings?.topic || null,
    customWordList: room?.settings?.customWordList || null
  });
  const fileInputRef = useRef(null);

  if (!room) {
    return <div className="text-center">جاري التحميل...</div>;
  }

  const isHost = room.hostId === playerId;
  const canStart = room.playerCount >= 3;

  const handleSettingsChange = (key, value) => {
    const newSettings = { ...settings, [key]: value };
    setSettings(newSettings);
    if (isHost) {
      updateSettings(newSettings);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.name.endsWith('.txt')) {
      alert('يرجى رفع ملف نصي (.txt)');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const text = event.target.result;
        const wordList = parseCustomWordList(text);
        
        if (wordList.length === 0) {
          alert('الملف فارغ أو التنسيق غير صحيح. التنسيق المطلوب: السر: الكلمة المساعدة');
          return;
        }

        const newSettings = { ...settings, customWordList: wordList, topic: null };
        setSettings(newSettings);
        updateSettings(newSettings);
        alert(`تم رفع ${wordList.length} كلمة بنجاح`);
      } catch (error) {
        alert('خطأ في قراءة الملف');
      }
    };
    reader.readAsText(file);
  };

  const handleRemoveCustomWordList = () => {
    const newSettings = { ...settings, customWordList: null };
    setSettings(newSettings);
    updateSettings(newSettings);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleStart = () => {
    if (!canStart) {
      alert('يجب أن يكون هناك 3 لاعبين على الأقل');
      return;
    }
    startGame();
    onGameStart();
  };

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-2xl mx-auto">
        <div className="card mb-4">
          <h2 className="text-2xl font-bold mb-4 text-center">غرفة الانتظار</h2>
          
          <div className="bg-gray-900 rounded-lg p-4 mb-4 text-center">
            <div className="text-sm text-gray-400 mb-1">رمز الغرفة</div>
            <div className="text-3xl font-bold text-blue-400">{room.id}</div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-gray-900 rounded-lg p-4 text-center">
              <div className="text-sm text-gray-400 mb-1">اللاعبون</div>
              <div className="text-2xl font-bold">{room.playerCount} / {room.settings.maxPlayers}</div>
            </div>
            <div className="bg-gray-900 rounded-lg p-4 text-center">
              <div className="text-sm text-gray-400 mb-1">الحالة</div>
              <div className="text-2xl font-bold text-green-400">جاهز</div>
            </div>
          </div>

          {error && (
            <div className="bg-red-600 text-white p-3 rounded-lg mb-4 text-center">
              {error}
            </div>
          )}

          <div className="mb-6">
            <h3 className="text-lg font-bold mb-3">قائمة اللاعبين</h3>
            <div className="space-y-2">
              {room.players.map((player) => (
                <div
                  key={player.id}
                  className={`p-3 rounded-lg flex items-center justify-between ${
                    player.isHost
                      ? 'bg-blue-900 border-2 border-blue-500'
                      : 'bg-gray-900'
                  }`}
                >
                  <span className="font-medium">{player.name}</span>
                  {player.isHost && (
                    <span className="text-xs bg-blue-600 px-2 py-1 rounded">مضيف</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {isHost && (
            <div className="mb-6 space-y-4">
              <h3 className="text-lg font-bold">إعدادات اللعبة</h3>

              <div>
                <label className="block text-sm font-medium mb-2">
                  الحد الأقصى للاعبين: {settings.maxPlayers}
                </label>
                <input
                  type="range"
                  min="3"
                  max="12"
                  value={settings.maxPlayers}
                  onChange={(e) => handleSettingsChange('maxPlayers', parseInt(e.target.value))}
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  عدد الجولات: {settings.rounds}
                </label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={settings.rounds}
                  onChange={(e) => handleSettingsChange('rounds', parseInt(e.target.value))}
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">مستوى الصعوبة</label>
                <select
                  value={settings.difficulty}
                  onChange={(e) => handleSettingsChange('difficulty', e.target.value)}
                  className="input-field"
                >
                  <option value="easy">سهل</option>
                  <option value="medium">متوسط</option>
                  <option value="hard">صعب</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">موضوع الكلمات</label>
                <select
                  value={settings.topic || ''}
                  onChange={(e) => {
                    const newSettings = { ...settings, topic: e.target.value || null, customWordList: null };
                    setSettings(newSettings);
                    updateSettings(newSettings);
                  }}
                  className="input-field"
                  disabled={!!settings.customWordList}
                >
                  <option value="">عشوائي (جميع المواضيع)</option>
                  {availableTopics.map(topic => (
                    <option key={topic} value={topic}>{topic}</option>
                  ))}
                </select>
                {settings.customWordList && (
                  <p className="text-xs text-yellow-400 mt-1">
                    تم رفع ملف مخصص - سيتم استخدامه بدلاً من الموضوع
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">رفع ملف كلمات مخصص</label>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".txt"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <div className="flex gap-2">
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="btn-secondary flex-1"
                  >
                    {settings.customWordList ? 'تغيير الملف' : 'اختر ملف (.txt)'}
                  </button>
                  {settings.customWordList && (
                    <button
                      onClick={handleRemoveCustomWordList}
                      className="btn-danger"
                    >
                      إزالة
                    </button>
                  )}
                </div>
                {settings.customWordList && (
                  <p className="text-xs text-green-400 mt-2">
                    ✓ تم رفع {settings.customWordList.length} كلمة مخصصة
                  </p>
                )}
                <p className="text-xs text-gray-400 mt-2">
                  التنسيق: السر: الكلمة المساعدة (سطر واحد لكل كلمة)
                </p>
              </div>
            </div>
          )}

          {isHost && (
            <button
              onClick={handleStart}
              disabled={!canStart}
              className={`btn-primary w-full text-lg ${
                !canStart ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              {canStart ? 'بدء اللعبة' : 'ينتظر المزيد من اللاعبين...'}
            </button>
          )}

          {!isHost && (
            <div className="text-center text-gray-400">
              في انتظار المضيف لبدء اللعبة...
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

