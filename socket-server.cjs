/**
 * SkillGap Arena - Socket.io Server
 * Run with: node socket-server.cjs
 */

const { createServer } = require('http');
const { Server } = require('socket.io');
const {
  ARENA,
  TICK_RATE,
  TICK_DT,
  createServerPlayer,
  applyServerInput,
  playerState,
  DEFAULT_STATS,
} = require('./server-game.js');

const httpServer = createServer();
const io = new Server(httpServer, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
  },
});

const PORT = process.env.PORT || 3002;

// Matchmaking queue
const matchQueue = []; // { socketId, champion, settings, joinedAt }

// Room state (servidor é a autoridade central da partida):
// rooms[roomCode] = {
//   players: { p1: socketId, p2: socketId },
//   champions: { p1: alias, p2: alias },
//   settings: { p1: {}, p2: {} },
//   ready: { p1: false, p2: false },
//   game: { p1: ServerPlayer, p2: ServerPlayer, started: false, score: {p1:0,p2:0}, matchTime: 0, timeLeft: 180, finished: false, outcome: null },
//   inputBuffer: { p1: [], p2: [] },   // inputs recebidos entre ticks
//   confirmTimer: null,
//   createdAt: Date.now(),
// }
const rooms = {};
const socketToRoom = {};

const CONFIRM_TIMEOUT_MS = 15000;
const MATCH_DURATION_SEC = 180;
const WIN_KILLS = 5;

// Tick de simulação do servidor (autoridade central). Roda para todas as salas ativas.
setInterval(() => {
  for (const [roomCode, room] of Object.entries(rooms)) {
    if (!room.game || !room.game.started) continue;
    if (room.game.finished) continue;

    // Aplica inputs acumulados desde o último tick (um por jogador)
    const p1Input = room.inputBuffer.p1.shift() || null;
    const p2Input = room.inputBuffer.p2.shift() || null;
    if (p1Input) console.log(`[DEBUG] tick aplicando input p1 room=${roomCode} analog=${p1Input.input?.analog ? 'sim' : 'não'}`);
    if (p2Input) console.log(`[DEBUG] tick aplicando input p2 room=${roomCode} analog=${p2Input.input?.analog ? 'sim' : 'não'}`);
    applyServerInput(room.game.p1, p1Input, TICK_DT, room.game.p2);
    applyServerInput(room.game.p2, p2Input, TICK_DT, room.game.p1);

    room.game.matchTime += TICK_DT;
    room.game.timeLeft = Math.max(0, MATCH_DURATION_SEC - room.game.matchTime);
    // Sincroniza placar com os kills do servidor (autoridade)
    room.game.score.p1 = room.game.p1.kills || 0;
    room.game.score.p2 = room.game.p2.kills || 0;

    // Vitória por abates
    if (room.game.score.p1 >= WIN_KILLS) {
      room.game.finished = true;
      room.game.outcome = 'p1';
    } else if (room.game.score.p2 >= WIN_KILLS) {
      room.game.finished = true;
      room.game.outcome = 'p2';
    } else if (room.game.timeLeft <= 0) {
      room.game.finished = true;
      room.game.outcome = room.game.score.p1 > room.game.score.p2 ? 'p1'
        : room.game.score.p2 > room.game.score.p1 ? 'p2' : 'draw';
    }

    // Emitir estado para ambos os clientes
    const state = {
      roomCode,
      matchTime: room.game.matchTime,
      timeLeft: room.game.timeLeft,
      finished: room.game.finished,
      outcome: room.game.outcome,
      score: { ...room.game.score },
      players: {
        p1: playerState(room.game.p1),
        p2: playerState(room.game.p2),
      },
    };
    io.to(roomCode).emit('game-state', state);
  }
}, 1000 / TICK_RATE);

function clearConfirmTimer(room) {
  if (room.confirmTimer) {
    clearTimeout(room.confirmTimer);
    room.confirmTimer = null;
  }
}

function startConfirmTimer(roomCode) {
  const room = rooms[roomCode];
  if (!room) return;
  clearConfirmTimer(room);
  room.confirmTimer = setTimeout(() => {
    // Timeout de confirmação: cancela a partida para ambos
    const p1Id = room.players.p1;
    const p2Id = room.players.p2;
    clearConfirmTimer(room);
    delete rooms[roomCode];
    socketToRoom[p1Id] = null;
    socketToRoom[p2Id] = null;
    io.to(p1Id).emit('match-cancelled', { reason: 'confirm-timeout' });
    io.to(p2Id).emit('match-cancelled', { reason: 'confirm-timeout' });
    p1Id.leave(roomCode);
    p2Id.leave(roomCode);
    console.log('Confirm timeout:', roomCode);
  }, CONFIRM_TIMEOUT_MS);
}

function matchPlayers() {
  if (matchQueue.length < 2) return;
  const p1 = matchQueue.shift();
  const p2 = matchQueue.shift();
  const roomCode = Math.random().toString(36).substring(2, 8).toUpperCase();
  rooms[roomCode] = {
    players: { p1: p1.socketId, p2: p2.socketId },
    champions: { p1: p1.champion, p2: p2.champion },
    settings: { p1: p1.settings || {}, p2: p2.settings || {} },
    ready: { p1: false, p2: false },
    game: {
      p1: createServerPlayer(p1.socketId, 'p1', ARENA.w * 0.25, ARENA.h / 2),
      p2: createServerPlayer(p2.socketId, 'p2', ARENA.w * 0.75, ARENA.h / 2),
      started: false,
      score: { p1: 0, p2: 0 },
      matchTime: 0,
      timeLeft: MATCH_DURATION_SEC,
      finished: false,
      outcome: null,
    },
    inputBuffer: { p1: [], p2: [] },
    state: {},
    createdAt: Date.now(),
  };
  socketToRoom[p1.socketId] = { roomCode, role: 'p1' };
  socketToRoom[p2.socketId] = { roomCode, role: 'p2' };
  p1.socketId.join(roomCode);
  p2.socketId.join(roomCode);
  console.log('Match found:', roomCode, p1.socketId, 'vs', p2.socketId);
  io.to(p1.socketId).emit('match-found', {
    matchId: roomCode,
    roomCode,
    role: 'p1',
    champion: p1.champion,
    opponentChampion: p2.champion,
    opponentName: 'Oponente',
    settings: p1.settings || {},
    confirmTimeoutMs: CONFIRM_TIMEOUT_MS,
  });
  io.to(p2.socketId).emit('match-found', {
    matchId: roomCode,
    roomCode,
    role: 'p2',
    champion: p2.champion,
    opponentChampion: p1.champion,
    opponentName: 'Oponente',
    settings: p2.settings || {},
    confirmTimeoutMs: CONFIRM_TIMEOUT_MS,
  });
  startConfirmTimer(roomCode);
}

io.on('connection', (socket) => {
  console.log('Player connected:', socket.id);

  socket.on('find-match', ({ champion, settings }) => {
    // Remove any existing queue entry for this socket
    const idx = matchQueue.findIndex(q => q.socketId === socket.id);
    if (idx >= 0) matchQueue.splice(idx, 1);
    matchQueue.push({ socketId: socket.id, champion, settings: settings || {}, joinedAt: Date.now() });
    console.log('Player queued:', socket.id, 'champion:', champion, 'settings:', settings, 'queue size:', matchQueue.length);
    matchPlayers();
  });

  // Jogador envia input para o servidor central (autoridade)
  socket.on('player-input', ({ roomCode, role, input, timestamp }) => {
    const room = rooms[roomCode];
    if (!room) {
      console.log('[DEBUG] player-input: sala não encontrada', roomCode);
      return;
    }
    if (!room.game || !room.game.started) {
      console.log('[DEBUG] player-input: jogo não iniciado', roomCode, !!room.game, room.game?.started);
      return;
    }
    // Verifica se o socket é realmente o jogador dessa role
    const expectedSocketId = room.players[role];
    if (expectedSocketId !== socket.id) {
      console.log('[DEBUG] player-input: socket não corresponde à role', { role, socketId: socket.id, expected: expectedSocketId });
      return;
    }
    // Bufferiza o input mais recente por jogador para aplicar no próximo tick
    room.inputBuffer[role] = room.inputBuffer[role] || [];
    room.inputBuffer[role].push({ input, timestamp: Date.now() });
    // Limite defensivo: não deixa o buffer crescer indefinidamente
    if (room.inputBuffer[role].length > 10) {
      room.inputBuffer[role].shift();
    }
    console.log(`[DEBUG] input recebido role=${role} room=${roomCode} analog=${input?.analog ? 'sim' : 'não'} clicks=${input?.clicks?.length ?? 0}`);
  });

  // Jogador confirma a partida encontrada
  socket.on('player-ready', () => {
    const info = socketToRoom[socket.id];
    if (!info) return;
    const room = rooms[info.roomCode];
    if (!room) return;
    if (room.ready[info.role]) return; // já confirmado

    room.ready[info.role] = true;
    console.log('Player ready:', socket.id, 'role', info.role, 'room', info.roomCode);

    // Notifica ambos sobre o estado de ready
    io.to(info.roomCode).emit('ready-state', { ready: room.ready });

    // Se ambos confirmaram, inicia a simulação no servidor central
    if (room.ready.p1 && room.ready.p2) {
      clearConfirmTimer(room);
      room.game.started = true;
      const matchPayload = {
        matchId: info.roomCode,
        roomCode: info.roomCode,
        role: info.role,
        champion: room.champions[info.role],
        opponentChampion: room.champions[info.role === 'p1' ? 'p2' : 'p1'],
        opponentName: 'Oponente',
        settings: room.settings[info.role] || {},
        serverAuthoritative: true,
        arena: ARENA,
      };
      io.to(room.players.p1).emit('match-start', matchPayload);
      io.to(room.players.p2).emit('match-start', matchPayload);
      console.log('Both ready — server-authoritative match started:', info.roomCode);
    }
  });

  // Jogador cancela a fila ou a confirmação
  socket.on('cancel-match', () => {
    const info = socketToRoom[socket.id];
    if (!info) return;
    const room = rooms[info.roomCode];
    if (room) {
      const otherRole = info.role === 'p1' ? 'p2' : 'p1';
      const otherSocketId = room.players[otherRole];
      clearConfirmTimer(room);
      delete rooms[info.roomCode];
      socketToRoom[socket.id] = null;
      socketToRoom[otherSocketId] = null;
      if (otherSocketId) {
        if (room.game && room.game.started && !room.game.finished) {
          io.to(otherSocketId).emit('match-cancelled', { reason: 'opponent-left' });
        } else {
          io.to(otherSocketId).emit('match-cancelled', { reason: 'player-cancelled' });
        }
        try { otherSocketId.leave(info.roomCode); } catch {}
      }
      try { socket.leave(info.roomCode); } catch {}
      console.log('Match cancelled by player:', socket.id, 'room', info.roomCode);
    } else {
      // Ainda está na fila
      const idx = matchQueue.findIndex(q => q.socketId === socket.id);
      if (idx >= 0) matchQueue.splice(idx, 1);
      socketToRoom[socket.id] = null;
      console.log('Player left queue:', socket.id);
    }
  });

  socket.on('disconnect', () => {
    // Remove from queue
    const idx = matchQueue.findIndex(q => q.socketId === socket.id);
    if (idx >= 0) matchQueue.splice(idx, 1);
    
    const info = socketToRoom[socket.id];
    if (info) {
      const room = rooms[info.roomCode];
      if (room) {
        clearConfirmTimer(room);
        const otherRole = info.role === 'p1' ? 'p2' : 'p1';
        const otherSocketId = room.players[otherRole];
        if (otherSocketId) {
          if (room.game && room.game.started && !room.game.finished) {
            io.to(otherSocketId).emit('match-cancelled', { reason: 'opponent-left' });
          } else {
            io.to(otherSocketId).emit('opponent-disconnected');
          }
        }
        delete rooms[info.roomCode];
        socketToRoom[otherSocketId] = null;
      }
      delete socketToRoom[socket.id];
    }
    console.log('Player disconnected:', socket.id);
  });
});

httpServer.listen(PORT, () => {
  console.log('SkillGap Arena Server listening on port', PORT);
});
