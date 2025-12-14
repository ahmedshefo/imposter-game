// ===== RoleReveal.jsx =====

import { useState, useEffect } from 'react';
import { useGame } from '../context/GameContext';

export default function RoleReveal({ onContinue }) {
  const { role } = useGame();
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    // كشف الدور تلقائياً بعد ثانية واحدة
    const revealTimer = setTimeout(() => {
      setRevealed(true);
    }, 1000);

    return () => {
      clearTimeout(revealTimer);
    };
  }, []);

  if (!role) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-2xl font-bold mb-4">جاري التحميل...</div>
          <div className="text-gray-400">في انتظار استلام الدور</div>
        </div>
      </div>
    );
  }

  const handleContinue = () => {
    // الانتقال إلى اللوبي
    onContinue();
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="card w-full max-w-md text-center">
        <h2 className="text-3xl font-bold mb-8">الكشف عن الدور</h2>

        <div className="mb-8">
          {role.role === 'imposter' ? (
            <div className="space-y-4">
              <div className="text-6xl mb-4">🎭</div>
              <div className="text-4xl font-bold text-red-500 mb-2">محتال</div>
              <p className="text-gray-300">
                أنت المحتال! يجب أن تخفي هويتك وتكتشف الكلمة السرية من خلال أسئلة اللاعبين الآخرين.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="text-6xl mb-4">🛡️</div>
              <div className="text-2xl font-bold text-green-500 mb-2">لاعب عادي</div>
              {revealed ? (
                <div className="space-y-4">
                  <div className="bg-blue-900 rounded-lg p-6">
                    <div className="text-sm text-gray-400 mb-2">الكلمة السرية</div>
                    <div className="text-3xl font-bold mb-4">{role.word}</div>
                    <div className="text-sm text-gray-400 mb-2">الكلمة المساعدة</div>
                    <div className="text-xl">{role.hint}</div>
                  </div>
                  <p className="text-gray-300">
                    يجب أن تساعد اللاعبين الآخرين في اكتشاف الكلمة السرية دون ذكرها مباشرة.
                  </p>
                </div>
              ) : (
                <div>
                  <div className="text-gray-400 mb-4">جاري الكشف...</div>
                </div>
              )}
            </div>
          )}
        </div>

        {revealed && (
          <button
            onClick={handleContinue}
            className="btn-primary w-full text-lg"
          >
            المتابعة
          </button>
        )}
      </div>
    </div>
  );
}

