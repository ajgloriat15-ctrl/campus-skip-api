const { SessionPlayer } = require('../models');

function findSeat(sessionId, userId) {
  return SessionPlayer.findOne({
    where: { session_id: sessionId, user_id: userId },
  });
}

function countBySession(sessionId) {
  return SessionPlayer.count({ where: { session_id: sessionId } });
}

function listBySession(sessionId) {
  return SessionPlayer.findAll({
    where: { session_id: sessionId },
    order: [
      ['score', 'DESC'],
      ['joined_at', 'ASC'],
    ],
  });
}

function create(data) {
  return SessionPlayer.create(data);
}

function markSeen(player) {
  return player.update({ last_seen_at: new Date() });
}

module.exports = { findSeat, countBySession, listBySession, create, markSeen };
