// ===== socket.js =====

import { Server } from 'socket.io';
import { RoomManager } from './roomManager.js';
import { GameManager } from './gameManager.js';

export function setupSocket(server) {
  const io = new Server(server, {
    cors: {
      origin: process.env.FRONTEND_URL || '*',
      methods: ['GET', 'POST'],
      credentials: true
    }
  });

  const roomManager = new RoomManager();
  const gameManager = new GameManager(roomManager);

  io.on('connection', (socket) => {
    console.log('لاعب متصل:', socket.id);
    
    socket.on('disconnect', (reason) => {
      console.log('لاعب انقطع:', socket.id, reason);
    });

    // إنشاء غرفة
    socket.on('room:create', ({ roomId, playerName }) => {
      try {
        // التحقق من أن الغرفة غير موجودة بالفعل
        const existingRoom = roomManager.getRoom(roomId);
        if (existingRoom) {
          socket.emit('error', { message: 'الغرفة موجودة بالفعل' });
          return;
        }

        const room = roomManager.createRoom(roomId, socket.id, playerName);
        const addResult = roomManager.addPlayer(roomId, socket.id, playerName);
        
        if (addResult.error) {
          socket.emit('error', { message: addResult.error });
          return;
        }

        socket.join(roomId);
        socket.roomId = roomId;
        socket.playerId = socket.id;
        socket.playerName = playerName;

        const roomData = roomManager.getRoomData(roomId, socket.id);
        // إرسال تحديث للغرفة لجميع اللاعبين
        io.to(roomId).emit('room:update', roomData);
        console.log(`تم إنشاء غرفة ${roomId} بواسطة ${playerName} (${socket.id})`);
      } catch (error) {
        console.error('خطأ في إنشاء الغرفة:', error);
        socket.emit('error', { message: 'خطأ في إنشاء الغرفة' });
      }
    });

    // الانضمام إلى غرفة
    socket.on('room:join', ({ roomId, playerName }) => {
      try {
        const room = roomManager.getRoom(roomId);
        if (!room) {
          socket.emit('error', { message: 'الغرفة غير موجودة' });
          return;
        }

        if (room.gameState !== 'waiting') {
          socket.emit('error', { message: 'اللعبة بدأت بالفعل' });
          return;
        }

        // التحقق من أن اللاعب غير موجود بالفعل في الغرفة
        if (room.players.has(socket.id)) {
          socket.emit('error', { message: 'أنت في الغرفة بالفعل' });
          return;
        }

        const addResult = roomManager.addPlayer(roomId, socket.id, playerName);
        
        if (addResult.error) {
          socket.emit('error', { message: addResult.error });
          return;
        }

        socket.join(roomId);
        socket.roomId = roomId;
        socket.playerId = socket.id;
        socket.playerName = playerName;

        const roomData = roomManager.getRoomData(roomId, socket.id);
        // إرسال تحديث للغرفة لجميع اللاعبين
        io.to(roomId).emit('room:update', roomData);
        console.log(`انضم ${playerName} (${socket.id}) إلى الغرفة ${roomId}`);
      } catch (error) {
        console.error('خطأ في الانضمام للغرفة:', error);
        socket.emit('error', { message: 'خطأ في الانضمام للغرفة' });
      }
    });

    // تحديث إعدادات الغرفة
    socket.on('room:settings:update', ({ settings }) => {
      try {
        if (!socket.roomId) {
          socket.emit('error', { message: 'أنت غير متصل بغرفة' });
          return;
        }

        const room = roomManager.getRoom(socket.roomId);
        if (!room) {
          socket.emit('error', { message: 'الغرفة غير موجودة' });
          return;
        }

        if (room.hostId !== socket.id) {
          socket.emit('error', { message: 'فقط المضيف يمكنه تعديل الإعدادات' });
          return;
        }

        const result = roomManager.updateSettings(socket.roomId, settings);
        if (result.error) {
          socket.emit('error', { message: result.error });
          return;
        }

        const roomData = roomManager.getRoomData(socket.roomId, socket.id);
        io.to(socket.roomId).emit('room:update', roomData);
      } catch (error) {
        socket.emit('error', { message: 'خطأ في تحديث الإعدادات' });
      }
    });

    // بدء اللعبة
    socket.on('game:start', () => {
      try {
        if (!socket.roomId) {
          socket.emit('error', { message: 'أنت غير متصل بغرفة' });
          return;
        }

        const room = roomManager.getRoom(socket.roomId);
        if (!room) {
          socket.emit('error', { message: 'الغرفة غير موجودة' });
          return;
        }

        if (room.hostId !== socket.id) {
          socket.emit('error', { message: 'فقط المضيف يمكنه بدء اللعبة' });
          return;
        }

        const result = gameManager.startGame(socket.roomId);
        if (result.error) {
          socket.emit('error', { message: result.error });
          return;
        }

        // إرسال الأدوار وحالة اللعبة لجميع اللاعبين
        const players = Array.from(room.players.keys());
        const gameState = gameManager.getGameState(socket.roomId);
        
        // تحديث حالة الغرفة وإرسالها لجميع اللاعبين
        const roomData = roomManager.getRoomData(socket.roomId);
        
        // إرسال الدور وحالة اللعبة لكل لاعب في نفس الوقت
        players.forEach(playerId => {
          const roleData = gameManager.getPlayerRole(socket.roomId, playerId);
          const playerSocket = io.sockets.sockets.get(playerId);
          if (playerSocket) {
            // إرسال الدور أولاً
            playerSocket.emit('game:role', roleData);
            // ثم إرسال حالة اللعبة
            playerSocket.emit('game:start', gameState);
            // تحديث حالة الغرفة
            playerSocket.emit('room:update', roomData);
          }
        });
        
        console.log(`تم بدء اللعبة في الغرفة ${socket.roomId} مع ${players.length} لاعبين`);
      } catch (error) {
        socket.emit('error', { message: 'خطأ في بدء اللعبة' });
      }
    });

    // تم إزالة الدردشة والتصويت

    // انقطاع الاتصال
    socket.on('disconnect', () => {
      try {
        if (socket.roomId) {
          const removeResult = roomManager.removePlayer(socket.roomId, socket.id);
          
          if (removeResult && !removeResult.deleted) {
            const roomData = roomManager.getRoomData(socket.roomId);
            io.to(socket.roomId).emit('room:update', roomData);
          }
        }
      } catch (error) {
        console.error('خطأ في معالجة انقطاع الاتصال:', error);
      }
    });
  });

  return io;
}

