// ===== roomManager.js =====

export class RoomManager {
  constructor() {
    this.rooms = new Map(); // roomId -> Room
  }

  createRoom(roomId, hostId, hostName) {
    const room = {
      id: roomId,
      hostId,
      players: new Map(), // playerId -> Player
      settings: {
        maxPlayers: 12,
        rounds: 1,
        difficulty: 'medium', // easy, medium, hard
        topic: null, // موضوع الكلمات
        customWordList: null
      },
      gameState: 'waiting', // waiting, roleReveal, discussion, voting, ended
      currentRound: 0,
      word: null,
      roles: new Map(), // playerId -> role
      alivePlayers: new Set(),
      eliminatedPlayers: new Set(),
      voteRequests: new Map(), // playerId -> Set of approvers
      currentVote: null, // { target, votes: Map<voterId, targetId> }
      createdAt: Date.now()
    };

    this.rooms.set(roomId, room);
    return room;
  }

  getRoom(roomId) {
    return this.rooms.get(roomId);
  }

  deleteRoom(roomId) {
    this.rooms.delete(roomId);
  }

  addPlayer(roomId, playerId, playerName) {
    const room = this.getRoom(roomId);
    if (!room) return null;

    // التحقق من عدم تكرار الاسم
    const existingNames = Array.from(room.players.values()).map(p => p.name.toLowerCase());
    if (existingNames.includes(playerName.toLowerCase())) {
      return { error: 'اسم اللاعب مستخدم بالفعل' };
    }

    // التحقق من الحد الأقصى للاعبين
    if (room.players.size >= room.settings.maxPlayers) {
      return { error: 'الغرفة ممتلئة' };
    }

    const player = {
      id: playerId,
      name: playerName,
      isHost: playerId === room.hostId,
      isAlive: true,
      joinedAt: Date.now()
    };

    room.players.set(playerId, player);
    room.alivePlayers.add(playerId);

    return { success: true, player };
  }

  removePlayer(roomId, playerId) {
    const room = this.getRoom(roomId);
    if (!room) return null;

    room.players.delete(playerId);
    room.alivePlayers.delete(playerId);
    room.eliminatedPlayers.delete(playerId);
    room.roles.delete(playerId);

    // إذا كان المضيف غادر، نقل المضيفية للاعب التالي
    if (room.hostId === playerId && room.players.size > 0) {
      const newHostId = Array.from(room.players.keys())[0];
      room.hostId = newHostId;
      const newHost = room.players.get(newHostId);
      if (newHost) {
        newHost.isHost = true;
      }
    }

    // إذا لم يعد هناك لاعبين، حذف الغرفة
    if (room.players.size === 0) {
      this.deleteRoom(roomId);
      return { deleted: true };
    }

    return { success: true };
  }

  updateSettings(roomId, settings) {
    const room = this.getRoom(roomId);
    if (!room) return null;

    if (settings.maxPlayers !== undefined) {
      room.settings.maxPlayers = Math.max(3, Math.min(12, settings.maxPlayers));
    }
    if (settings.rounds !== undefined) {
      room.settings.rounds = Math.max(1, Math.min(10, settings.rounds));
    }
    if (settings.difficulty !== undefined) {
      room.settings.difficulty = settings.difficulty;
    }
    if (settings.topic !== undefined) {
      room.settings.topic = settings.topic;
    }
    if (settings.customWordList !== undefined) {
      room.settings.customWordList = settings.customWordList;
    }

    return { success: true, settings: room.settings };
  }

  canStartGame(roomId) {
    const room = this.getRoom(roomId);
    if (!room) return false;
    return room.players.size >= 3 && room.gameState === 'waiting';
  }

  getRoomData(roomId, playerId = null) {
    const room = this.getRoom(roomId);
    if (!room) return null;

    const players = Array.from(room.players.values()).map(p => ({
      id: p.id,
      name: p.name,
      isHost: p.isHost,
      isAlive: p.isAlive
    }));

    return {
      id: room.id,
      hostId: room.hostId,
      players,
      settings: room.settings,
      gameState: room.gameState,
      currentRound: room.currentRound,
      playerCount: room.players.size,
      maxPlayers: room.settings.maxPlayers
    };
  }
}

