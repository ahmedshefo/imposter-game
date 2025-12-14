// ===== gameManager.js =====

import { getRandomWord, getWordListByTopic } from './wordList.js';

export class GameManager {
  constructor(roomManager) {
    this.roomManager = roomManager;
  }

  startGame(roomId) {
    const room = this.roomManager.getRoom(roomId);
    if (!room) return { error: 'الغرفة غير موجودة' };

    if (room.gameState !== 'waiting') {
      return { error: 'اللعبة بدأت بالفعل' };
    }

    if (room.players.size < 3) {
      return { error: 'يجب أن يكون هناك 3 لاعبين على الأقل' };
    }

    // تعيين الأدوار
    const playerIds = Array.from(room.players.keys());
    // إذا كان عدد اللاعبين 5 أو أقل = 1 محتال، إذا كان أكثر من 5 = 2 محتالين
    const numImposters = room.players.size <= 5 ? 1 : 2;
    const imposters = this.selectRandomPlayers(playerIds, numImposters);

    // تعيين الأدوار
    playerIds.forEach(playerId => {
      room.roles.set(playerId, imposters.includes(playerId) ? 'imposter' : 'innocent');
    });

    // اختيار كلمة عشوائية
    let wordList = null;
    if (room.settings.customWordList) {
      wordList = room.settings.customWordList;
    } else if (room.settings.topic) {
      wordList = getWordListByTopic(room.settings.topic);
    }
    room.word = getRandomWord(wordList);

    // إعادة تعيين حالة اللعبة
    room.gameState = 'roleReveal';
    room.currentRound = 1;
    room.alivePlayers = new Set(playerIds);
    room.eliminatedPlayers.clear();
    room.voteRequests.clear();
    room.currentVote = null;

    return {
      success: true,
      roles: Object.fromEntries(room.roles),
      word: room.word,
      imposters: imposters.length
    };
  }

  selectRandomPlayers(playerIds, count) {
    const shuffled = [...playerIds].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
  }

  requestVote(roomId, requesterId) {
    const room = this.roomManager.getRoom(roomId);
    if (!room) return { error: 'الغرفة غير موجودة' };

    if (room.gameState !== 'discussion') {
      return { error: 'غير مسموح بالتصويت في هذه المرحلة' };
    }

    if (!room.alivePlayers.has(requesterId)) {
      return { error: 'اللاعب غير موجود أو تم إقصاؤه' };
    }

    if (room.currentVote) {
      return { error: 'يوجد تصويت جاري بالفعل' };
    }

    // إضافة طلب التصويت
    if (!room.voteRequests.has(requesterId)) {
      room.voteRequests.set(requesterId, new Set());
    }

    const approvers = room.voteRequests.get(requesterId);
    approvers.add(requesterId); // المطالب يعتبر موافق تلقائياً

    // التحقق من وجود موافقين كافيين (2 على الأقل)
    if (approvers.size >= 2) {
      // بدء التصويت
      room.currentVote = {
        target: null,
        votes: new Map(),
        startedAt: Date.now()
      };
      room.gameState = 'voting';
      room.voteRequests.delete(requesterId);
      return { success: true, voteStarted: true };
    }

    return { success: true, approvers: Array.from(approvers), needed: 2 };
  }

  approveVoteRequest(roomId, approverId, requesterId) {
    const room = this.roomManager.getRoom(roomId);
    if (!room) return { error: 'الغرفة غير موجودة' };

    if (room.gameState !== 'discussion') {
      return { error: 'غير مسموح بالتصويت في هذه المرحلة' };
    }

    if (!room.alivePlayers.has(approverId)) {
      return { error: 'اللاعب غير موجود أو تم إقصاؤه' };
    }

    if (!room.voteRequests.has(requesterId)) {
      return { error: 'طلب التصويت غير موجود' };
    }

    const approvers = room.voteRequests.get(requesterId);
    approvers.add(approverId);

    // التحقق من وجود موافقين كافيين
    if (approvers.size >= 2) {
      room.currentVote = {
        target: null,
        votes: new Map(),
        startedAt: Date.now()
      };
      room.gameState = 'voting';
      room.voteRequests.delete(requesterId);
      return { success: true, voteStarted: true };
    }

    return { success: true, approvers: Array.from(approvers), needed: 2 };
  }

  castVote(roomId, voterId, targetId) {
    const room = this.roomManager.getRoom(roomId);
    if (!room) return { error: 'الغرفة غير موجودة' };

    if (room.gameState !== 'voting') {
      return { error: 'لا يوجد تصويت جاري' };
    }

    if (!room.currentVote) {
      return { error: 'لا يوجد تصويت جاري' };
    }

    if (!room.alivePlayers.has(voterId)) {
      return { error: 'اللاعب غير موجود أو تم إقصاؤه' };
    }

    if (voterId === targetId) {
      return { error: 'لا يمكنك التصويت لنفسك' };
    }

    if (!room.alivePlayers.has(targetId)) {
      return { error: 'اللاعب المستهدف غير موجود أو تم إقصاؤه' };
    }

    // تسجيل الصوت
    room.currentVote.votes.set(voterId, targetId);

    // التحقق من اكتمال التصويت
    const allVoted = room.alivePlayers.size === room.currentVote.votes.size;
    
    if (allVoted) {
      return this.finishVote(roomId);
    }

    return { success: true, votes: room.currentVote.votes.size, total: room.alivePlayers.size };
  }

  finishVote(roomId) {
    const room = this.roomManager.getRoom(roomId);
    if (!room) return { error: 'الغرفة غير موجودة' };

    if (!room.currentVote) {
      return { error: 'لا يوجد تصويت جاري' };
    }

    // حساب الأصوات
    const voteCounts = new Map();
    room.currentVote.votes.forEach(targetId => {
      voteCounts.set(targetId, (voteCounts.get(targetId) || 0) + 1);
    });

    // العثور على اللاعب الأكثر تصويتاً
    let maxVotes = 0;
    let eliminatedId = null;
    let tie = false;

    voteCounts.forEach((count, playerId) => {
      if (count > maxVotes) {
        maxVotes = count;
        eliminatedId = playerId;
        tie = false;
      } else if (count === maxVotes && maxVotes > 0) {
        tie = true;
      }
    });

    // إقصاء اللاعب
    if (eliminatedId && !tie) {
      room.alivePlayers.delete(eliminatedId);
      room.eliminatedPlayers.add(eliminatedId);
      const player = room.players.get(eliminatedId);
      if (player) {
        player.isAlive = false;
      }

      // التحقق من شروط الفوز
      const result = this.checkWinCondition(room);
      if (result.gameEnded) {
        room.gameState = 'ended';
        return {
          success: true,
          eliminated: eliminatedId,
          voteCounts: Object.fromEntries(voteCounts),
          gameEnded: true,
          winner: result.winner,
          reason: result.reason
        };
      }

      // العودة إلى المناقشة
      room.currentVote = null;
      room.gameState = 'discussion';
      return {
        success: true,
        eliminated: eliminatedId,
        voteCounts: Object.fromEntries(voteCounts),
        gameEnded: false
      };
    }

    // في حالة التعادل، لا يتم إقصاء أحد
    room.currentVote = null;
    room.gameState = 'discussion';
    return {
      success: true,
      eliminated: null,
      voteCounts: Object.fromEntries(voteCounts),
      tie: true
    };
  }

  checkWinCondition(room) {
    const aliveCount = room.alivePlayers.size;
    const aliveImposters = Array.from(room.alivePlayers).filter(
      playerId => room.roles.get(playerId) === 'imposter'
    ).length;

    // جميع المحتالين تم إقصاؤهم
    if (aliveImposters === 0) {
      return {
        gameEnded: true,
        winner: 'innocent',
        reason: 'تم إقصاء جميع المحتالين'
      };
    }

    // بقي محتال واحد فقط مع لاعبين آخرين (2 لاعبين فقط)
    if (aliveCount <= 2 && aliveImposters > 0) {
      return {
        gameEnded: true,
        winner: 'imposter',
        reason: 'بقي المحتال حتى النهاية'
      };
    }

    return { gameEnded: false };
  }

  getPlayerRole(roomId, playerId) {
    const room = this.roomManager.getRoom(roomId);
    if (!room) return null;

    const role = room.roles.get(playerId);
    const word = room.word;

    if (role === 'imposter') {
      return { role: 'imposter', word: 'محتال' };
    }

    return { role: 'innocent', word: word?.secret, hint: word?.hint };
  }

  getGameState(roomId) {
    const room = this.roomManager.getRoom(roomId);
    if (!room) return null;

    return {
      gameState: room.gameState,
      currentRound: room.currentRound,
      word: room.word,
      alivePlayers: Array.from(room.alivePlayers),
      eliminatedPlayers: Array.from(room.eliminatedPlayers),
      currentVote: room.currentVote ? {
        votes: Object.fromEntries(room.currentVote.votes),
        startedAt: room.currentVote.startedAt
      } : null,
      voteRequests: Object.fromEntries(
        Array.from(room.voteRequests.entries()).map(([requester, approvers]) => [
          requester,
          Array.from(approvers)
        ])
      )
    };
  }
}

