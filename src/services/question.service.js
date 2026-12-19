const questionSetService = require('./question-set.service');
const questionRepository = require('../repositories/question.repository');
const { notFound } = require('../errors/app-error');

async function list(questionSetId, user) {
  await questionSetService.getById(questionSetId, user);
  return questionRepository.listBySet(questionSetId);
}

async function create(questionSetId, payload, user) {
  await questionSetService.getById(questionSetId, user);
  await questionSetService.assertNotInUse(questionSetId);

  const correctIndex = payload.choices.findIndex((c) => Boolean(c.is_correct));
  return questionRepository.createWithChoices(
    {
      question_set__id: questionSetId,
      question_text: payload.prompt,
      question_type: payload.question_type || 'multiple_choices',
      difficulty_level: payload.difficulty_level || 1,
      time_limit_sec: payload.time_limit_sec || 20,
      correct_index: correctIndex,
    },
    payload.choices
  );
}

async function update(questionSetId, questionId, payload, user) {
  await questionSetService.getById(questionSetId, user);
  await questionSetService.assertNotInUse(questionSetId);

  const question = await questionRepository.findByIdInSet(questionSetId, questionId);
  if (!question) {
    throw notFound('QUESTION_NOT_FOUND', `No question ${questionId} exists in set ${questionSetId}.`);
  }

  const changes = {};
  if (payload.prompt !== undefined) changes.question_text = payload.prompt;
  if (payload.question_type !== undefined) changes.question_type = payload.question_type;
  if (payload.difficulty_level !== undefined) changes.difficulty_level = payload.difficulty_level;
  if (payload.time_limit_sec !== undefined) changes.time_limit_sec = payload.time_limit_sec;
  if (payload.choices !== undefined) {
    changes.correct_index = payload.choices.findIndex((c) => Boolean(c.is_correct));
  }

  return questionRepository.updateWithChoices(question, changes, payload.choices);
}

async function remove(questionSetId, questionId, user) {
  await questionSetService.getById(questionSetId, user);
  await questionSetService.assertNotInUse(questionSetId);

  const question = await questionRepository.findByIdInSet(questionSetId, questionId);
  if (!question) {
    throw notFound('QUESTION_NOT_FOUND', `No question ${questionId} exists in set ${questionSetId}.`);
  }
  await questionRepository.remove(question);
}

module.exports = { list, create, update, remove };
