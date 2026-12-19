const { matchedData } = require('express-validator');
const gameplayService = require('../services/gameplay.service');
const { toQuestionJson } = require('./question.controller');

async function getQuestion(req, res) {
  const { code } = matchedData(req);
  const { session, question, total } = await gameplayService.getCurrentQuestion(code);
  res.status(200).json({
    position: session.current_position,
    total_questions: total,
    question_started_at: session.question_started_at,
    question: toQuestionJson(question, { hideCorrect: true }),
  });
}

async function submitAnswer(req, res) {
  const { code, question_id, choice_id } = matchedData(req);
  const result = await gameplayService.submitAnswer(code, { question_id, choice_id }, req.user);
  res.status(201).json(result);
}

async function getLeaderboard(req, res) {
  const { code, limit } = matchedData(req);
  const result = await gameplayService.getLeaderboard(code, limit || 10);
  res.status(200).json(result);
}

module.exports = { getQuestion, submitAnswer, getLeaderboard };
