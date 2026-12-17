const { QueryTypes } = require('sequelize');
const { sequelize } = require('../models');

async function findFinishedGamePlayers(since) {
  const sql = `
    SELECT s.join_code AS session_code,
           s.started_at,
           s.ended_at,
           u.school_id,
           sp.nickname,
           sp.score,
           (sp.current_stage = 'completed') AS completed
      FROM session s
      JOIN session_players sp ON sp.session_id = s.session_id
      JOIN users u ON u.user_id = sp.user_id
     WHERE s.statu = 'ended'
       AND (CAST(:since AS timestamptz) IS NULL OR s.ended_at > CAST(:since AS timestamptz))
     ORDER BY s.ended_at, sp.score DESC
  `;

  return sequelize.query(sql, {
    type: QueryTypes.SELECT,
    replacements: { since: since ? since.toISOString() : null },
  });
}

module.exports = { findFinishedGamePlayers };
