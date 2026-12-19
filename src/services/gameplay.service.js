const sessionService = require('./session.service');
const questionRepository = require('../repositories/question.repository');
const playerRepository = require('../repositories/player.repository');
const answerRepository = require('../repositories/answer.repository');
const { pointsFor } = require('./scoring');
const { badRequest, forbidden, conflict } = require('../errors/app-error');
const { constraintOf } = require('../errors/db-errors');

async function getCurrentQuestion(code) {
  const session = await sessionService.findOrFail(code);
  if (session.statu !== 'playing') {
    throw conflict('SESSION_NOT_RUNNING', 'No active question unless the game is playing.');
  }

  const questions = await questionRepository.listBySet(session.question_set_id);
  const current = questions[session.current_position - 1];
  if (!current) {
    throw conflict('NO_MORE_QUESTIONS', 'No question is active at the current position.');
  }

  return { session, question: current, total: questions.length };
}

async function submitAnswer(code, { question_id, choice_id }, user) {
  // 1. Check game RUNNING (409)
  const session = await sessionService.findOrFail(code);
  if (session.statu !== 'playing') {
    throw conflict('SESSION_NOT_RUNNING', 'Answers are only accepted while the game is playing.');
  }

  // 2. Check caller seated (403)
  const player = await playerRepository.findSeat(session.session_id, user.user_id);
  if (!player) {
    throw forbidden('You are not seated in this game.');
  }

  // 3. Check current question (409)
  const questions = await questionRepository.listBySet(session.question_set_id);
  const current = questions[session.current_position - 1];
  if (!current || Number(current.question_id) !== Number(question_id)) {
    throw conflict('WRONG_QUESTION', 'This question is not the active question.');
  }

  // 4. Check choice belongs to this question (400)
  const choice = (current.choices || []).find((c) => Number(c.question_choices_id) === Number(choice_id));
  if (!choice) {
    throw badRequest('INVALID_CHOICE', 'That choice does not belong to the active question.');
  }

  // Duplicate answer check (409)
  const existing = await answerRepository.findExisting(session.session_id, user.user_id, current.question_id);
  if (existing) {
    throw conflict('ALREADY_ANSWERED', 'You have already answered this question.');
  }

  const startedAt = session.question_started_at ? new Date(session.question_started_at).getTime() : Date.now();
  const elapsedMs = Math.max(0, Date.now() - startedAt);
  const isCorrect = Number(choice.choices_index) === Number(current.correct_index);
  const pointsAwarded = pointsFor(current, isCorrect, elapsedMs);

  const priorCount = await answerRepository.countByPlayerInSession(session.session_id, user.user_id);
  const markCompleted = priorCount + 1 >= questions.length;

  try {
    const result = await answerRepository.recordAndScore({
      sessionId: session.session_id,
      player,
      questionId: current.question_id,
      choicesIndex: choice.choices_index,
      isCorrect,
      pointsAwarded,
      markCompleted,
    });
    return {
      is_correct: isCorrect,
      points_awarded: pointsAwarded,
      total_score: result.player.score,
      completed: result.player.current_stage === 'completed',
    };
  } catch (error) {
    if (constraintOf(error) === 'uq_one_answer_per_question') {
      throw conflict('ALREADY_ANSWERED', 'You have already answered this question.');
    }
    throw error;
  }
}

async function getLeaderboard(code, limit = 10) {
  const session = await sessionService.findOrFail(code);
  const players = await playerRepository.listBySession(session.session_id);

  // Ties share a rank: 1, 2, 2, 4.
  const sorted = players.slice().sort((a, b) => b.score - a.score || new Date(a.joined_at) - new Date(b.joined_at));
  let rank = 0;
  let prevScore = null;
  const ranked = sorted.map((p, index) => {
    if (p.score !== prevScore) {
      rank = index + 1;
      prevScore = p.score;
    }
    return {
      rank,
      player_id: p.session_player_id,
      nickname: p.nickname,
      score: p.score,
      completed: p.current_stage === 'completed',
    };
  });

  return {
    code: session.join_code,
    status: session.statu,
    leaderboard: ranked.slice(0, limit),
  };
}

module.exports = { getCurrentQuestion, submitAnswer, getLeaderboard };
