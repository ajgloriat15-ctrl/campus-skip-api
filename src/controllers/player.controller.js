const { matchedData } = require('express-validator');
const playerService = require('../services/player.service');

async function join(req, res) {
  const { code, nickname } = matchedData(req);
  const { session, player, created } = await playerService.join(code, nickname, req.user);

  // 201 Created for a new seat, 200 OK when the account already had one (rejoin).
  res.status(created ? 201 : 200).json({
    player_id: player.session_player_id,
    nickname: player.nickname,
    score: player.score,
    current_stage: player.current_stage,
    rejoined: !created,
    session: {
      code: session.join_code,
      status: session.statu,
    },
  });
}

async function list(req, res) {
  const { code } = matchedData(req);
  const { players } = await playerService.list(code);

  // Rule: nicknames and scores only. Never school_id, full_name, or email.
  res.status(200).json(
    players.map((p) => ({
      player_id: p.session_player_id,
      nickname: p.nickname,
      score: p.score,
      current_stage: p.current_stage,
    }))
  );
}

module.exports = { join, list };
