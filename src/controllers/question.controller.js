const { matchedData } = require('express-validator');
const questionService = require('../services/question.service');

function toQuestionJson(q, { hideCorrect = false } = {}) {
  const choices = (q.choices || [])
    .slice()
    .sort((a, b) => a.choices_index - b.choices_index)
    .map((c) => {
      const base = {
        id: c.question_choices_id,
        index: c.choices_index,
        text: c.choices_text,
      };
      if (!hideCorrect) {
        base.is_correct = c.choices_index === q.correct_index;
      }
      return base;
    });

  return {
    id: q.question_id,
    question_set_id: q.question_set__id,
    prompt: q.question_text,
    question_type: q.question_type,
    difficulty_level: q.difficulty_level,
    time_limit_sec: q.time_limit_sec,
    choices,
  };
}

async function list(req, res) {
  const { id } = matchedData(req);
  const questions = await questionService.list(id, req.user);
  res.status(200).json(questions.map((q) => toQuestionJson(q)));
}

async function create(req, res) {
  const data = matchedData(req);
  const question = await questionService.create(data.id, data, req.user);
  res.status(201).json(toQuestionJson(question));
}

async function update(req, res) {
  const data = matchedData(req);
  const question = await questionService.update(data.id, data.questionId, data, req.user);
  res.status(200).json(toQuestionJson(question));
}

async function remove(req, res) {
  const { id, questionId } = matchedData(req);
  await questionService.remove(id, questionId, req.user);
  res.status(204).end();
}

module.exports = { toQuestionJson, list, create, update, remove };
