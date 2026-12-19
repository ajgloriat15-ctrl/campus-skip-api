const { sequelize, Answer, SessionPlayer } = require('../models');

function findExisting(sessionId, userId, questionId) {
  return Answer.findOne({
    where: { session_id: sessionId, player_id: userId, question_id: questionId },
  });
}

function countByPlayerInSession(sessionId, userId) {
  return Answer.count({
    where: { session_id: sessionId, player_id: userId },
  });
}

async function recordAndScore({ sessionId, player, questionId, choicesIndex, isCorrect, pointsAwarded, markCompleted }) {
  return sequelize.transaction(async (t) => {
    const answer = await Answer.create(
      {
        session_id: sessionId,
        player_id: player.user_id,
        question_id: questionId,
        choices_index: choicesIndex,
        is_correct: isCorrect,
        points_awarded: pointsAwarded,
      },
      { transaction: t }
    );

    if (pointsAwarded > 0) {
      await SessionPlayer.increment('score', {
        by: pointsAwarded,
        where: { session_player_id: player.session_player_id },
        transaction: t,
      });
    }

    if (markCompleted) {
      await player.update({ current_stage: 'completed', last_seen_at: new Date() }, { transaction: t });
    } else {
      await player.update({ last_seen_at: new Date() }, { transaction: t });
    }

    const updatedPlayer = await SessionPlayer.findByPk(player.session_player_id, { transaction: t });
    return { answer, player: updatedPlayer };
  });
}

module.exports = { findExisting, countByPlayerInSession, recordAndScore };
