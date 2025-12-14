// ===== GameContext.jsx =====

import { createContext, useContext, useState, useEffect } from 'react';
import { io } from 'socket.io-client';

const GameContext = createContext();

export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within GameProvider');
  }
  return context;
}

export function GameProvider({ children }) {
  const [socket, setSocket] = useState(null);
  const [roomId, setRoomId] = useState(null);
  const [playerId, setPlayerId] = useState(null);
  const [playerName, setPlayerName] = useState('');
  const [room, setRoom] = useState(null);
  const [role, setRole] = useState(null);
  const [gameState, setGameState] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const newSocket = io(import.meta.env.VITE_SERVER_URL || 'http://localhost:3000', {
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionAttempts: 5,
      timeout: 20000
    });
    setSocket(newSocket);

    newSocket.on('connect', () => {
      console.log('متصل بالخادم:', newSocket.id);
      setPlayerId(newSocket.id);
    });

    newSocket.on('disconnect', () => {
      console.log('انقطع الاتصال بالخادم');
    });

    newSocket.on('reconnect', (attemptNumber) => {
      console.log('إعادة الاتصال:', attemptNumber);
      setPlayerId(newSocket.id);
    });

    newSocket.on('error', (data) => {
      setError(data.message);
    });

    newSocket.on('room:update', (data) => {
      setRoom(data);
      // تحديث playerId من البيانات إذا كان متاحاً
      if (newSocket.id) {
        setPlayerId(newSocket.id);
      }
    });

    newSocket.on('game:role', (data) => {
      console.log('تم استلام الدور:', data);
      setRole(data);
    });

    newSocket.on('game:start', (data) => {
      console.log('تم بدء اللعبة:', data);
      setGameState(data);
    });

    // تم إزالة أحداث الدردشة والتصويت

    newSocket.on('game:end', (data) => {
      setGameState(prev => ({
        ...prev,
        gameState: 'ended',
        winner: data.winner,
        reason: data.reason,
        roles: data.roles
      }));
    });

    return () => {
      newSocket.close();
    };
  }, []);

  const createRoom = (roomId, name) => {
    const emitCreate = () => {
      if (socket && socket.connected) {
        socket.emit('room:create', { roomId, playerName: name });
        setRoomId(roomId);
        setPlayerName(name);
        return true;
      }
      return false;
    };

    if (!emitCreate()) {
      // انتظار الاتصال بالخادم
      const checkSocket = setInterval(() => {
        if (emitCreate()) {
          clearInterval(checkSocket);
        }
      }, 100);
      
      // إلغاء المحاولة بعد 5 ثوان
      setTimeout(() => clearInterval(checkSocket), 5000);
    }
  };

  const joinRoom = (roomId, name) => {
    const emitJoin = () => {
      if (socket && socket.connected) {
        socket.emit('room:join', { roomId, playerName: name });
        setRoomId(roomId);
        setPlayerName(name);
        return true;
      }
      return false;
    };

    if (!emitJoin()) {
      // انتظار الاتصال بالخادم
      const checkSocket = setInterval(() => {
        if (emitJoin()) {
          clearInterval(checkSocket);
        }
      }, 100);
      
      // إلغاء المحاولة بعد 5 ثوان
      setTimeout(() => clearInterval(checkSocket), 5000);
    }
  };

  const updateSettings = (settings) => {
    if (socket && roomId) {
      socket.emit('room:settings:update', { settings });
    }
  };

  const startGame = () => {
    if (socket && roomId) {
      socket.emit('game:start');
    }
  };

  // تم إزالة وظائف الدردشة والتصويت

  const clearError = () => {
    setError(null);
  };

  const value = {
    socket,
    roomId,
    playerId,
    playerName,
    room,
    role,
    gameState,
    error,
    createRoom,
    joinRoom,
    updateSettings,
    startGame,
    clearError
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

