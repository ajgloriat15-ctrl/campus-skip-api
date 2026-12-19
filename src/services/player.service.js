const sessionService = require('./session.service');
const playerRepository = require('../repositories/player.repository');
const { conflict } = require('../errors/app-error');
const { constraintOf } = require('../errors/db-errors');

const MAX_PLAYERS = 50;

async function join(code, nickname, user) {
  const session = await sessionService.findOrFail(code);

  // Rejoin: this account already has a seat here. Same row, same score.
  const seat = await playerRepository.findSeat(session.session_id, user.user_id);
  if (seat) {
    await playerRepository.markSeen(seat);
    return { session, player: seat, created: false };
  }

  // New seat: only while the game is still in the lobby ('waiting'), and only if there is room.
  if (session.statu === 'ended') {
    throw conflict('SESSION_ENDED', 'This game has ended.');
  }
  if (session.statu !== 'waiting') {
    throw conflict('SESSION_NOT_JOINABLE', 'This game has already started.');
  }

  const seatsTaken = await playerRepository.countBySession(session.session_id);
  if (seatsTaken >= MAX_PLAYERS) {
    throw conflict('SESSION_FULL', 'This game is full.');
  }

  try {
    const player = await playerRepository.create({
      session_id: session.session_id,
      user_id: user.user_id,
      nickname,
      current_stage: 'stage_1',
      last_seen_at: new Date(),
    });
    return { session, player, created: true };
  } catch (error) {
    // Concurrent double-join race condition caught by UNIQUE(session_id, user_id)
    const constraint = String(constraintOf(error) || '');
    if (constraint.includes('session_id') && constraint.includes('user_id')) {
      const existing = await playerRepository.findSeat(session.session_id, user.user_id);
      return { session, player: existing, created: false };
    }
    throw error;
  }
}

async function list(code) {
  const session = await sessionService.findOrFail(code);
  const players = await playerRepository.listBySession(session.session_id);
  return { session, players };
}

module.exports = { join, list };
