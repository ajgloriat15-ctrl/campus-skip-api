'use strict';

module.exports = {
  async up(queryInterface) {
    const db = queryInterface.sequelize;

    const [sets] = await db.query(
      "SELECT question_set_id FROM question_set WHERE title = 'Library Orientation Basics'"
    );
    const setId = sets[0].question_set_id;

    const [users] = await db.query(
      "SELECT user_id, email FROM users WHERE email LIKE '%@campus.test'"
    );
    const getUser = (email) => users.find((u) => u.email === email).user_id;

    const p1Id = getUser('player1.star@campus.test');
    const p2Id = getUser('player2.comet@campus.test');
    const p3Id = getUser('player3.nova@campus.test');
    const p4Id = getUser('player4.early@campus.test');

    await queryInterface.bulkInsert('session', [
      {
        question_set_id: setId,
        join_code: '418263',
        statu: 'ended',
        duration_sec: 360,
        started_at: new Date('2026-10-09T01:00:00Z'),
        ended_at: new Date('2026-10-09T01:12:00Z')
      }
    ]);

    const [sessions] = await db.query(
      "SELECT session_id FROM session WHERE join_code = '418263'"
    );
    const sessionId = sessions[0].session_id;

    await queryInterface.bulkInsert('session_players', [
      {
        player_id: p1Id,
        session_id: sessionId,
        nickname: 'StarRunner',
        score: 200,
        session_rank: 1,
        current_stage: 'completed',
        time_penalty_sec: 0,
        token_expires_at: new Date('2026-10-09T02:00:00Z'),
        joined_at: new Date('2026-10-09T00:58:00Z'),
        last_seen_at: new Date('2026-10-09T01:12:00Z')
      },
      {
        player_id: p2Id,
        session_id: sessionId,
        nickname: 'CometDash',
        score: 200,
        session_rank: 1,
        current_stage: 'completed',
        time_penalty_sec: 5,
        token_expires_at: new Date('2026-10-09T02:00:00Z'),
        joined_at: new Date('2026-10-09T00:58:15Z'),
        last_seen_at: new Date('2026-10-09T01:12:00Z')
      },
      {
        player_id: p3Id,
        session_id: sessionId,
        nickname: 'NovaSpark',
        score: 100,
        session_rank: 3,
        current_stage: 'completed',
        time_penalty_sec: 0,
        token_expires_at: new Date('2026-10-09T02:00:00Z'),
        joined_at: new Date('2026-10-09T00:59:00Z'),
        last_seen_at: new Date('2026-10-09T01:12:00Z')
      },
      {
        player_id: p4Id,
        session_id: sessionId,
        nickname: 'EarlyExit',
        score: 0,
        session_rank: null,
        current_stage: 'stage_1_incomplete',
        time_penalty_sec: 15,
        token_expires_at: new Date('2026-10-09T02:00:00Z'),
        joined_at: new Date('2026-10-09T00:59:30Z'),
        last_seen_at: new Date('2026-10-09T01:03:00Z')
      }
    ]);

    const [questions] = await db.query(
      "SELECT question_id FROM question WHERE question_set__id = " + setId + " ORDER BY question_id ASC"
    );
    const q1Id = questions[0].question_id;
    const q2Id = questions[1].question_id;

    await queryInterface.bulkInsert('answers', [
      {
        player_id: p1Id,
        question_id: q1Id,
        choices_index: 1,
        is_correct: true,
        answer_at: new Date('2026-10-09T01:02:00Z')
      },
      {
        player_id: p1Id,
        question_id: q2Id,
        choices_index: 0,
        is_correct: true,
        answer_at: new Date('2026-10-09T01:04:00Z')
      },
      {
        player_id: p2Id,
        question_id: q1Id,
        choices_index: 1,
        is_correct: true,
        answer_at: new Date('2026-10-09T01:02:10Z')
      },
      {
        player_id: p3Id,
        question_id: q1Id,
        choices_index: 0,
        is_correct: false,
        answer_at: new Date('2026-10-09T01:03:00Z')
      }
    ]);

    await queryInterface.bulkInsert('reward_claim', [
      {
        player_id: p1Id,
        target_player_id: p2Id,
        stage: 'stage_1',
        box_index: 2,
        points_rewarded: 50,
        claimed_at: new Date('2026-10-09T01:05:00Z')
      }
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('session', { join_code: '418263' });
  }
};
