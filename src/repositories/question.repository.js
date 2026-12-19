const { sequelize, Question, QuestionChoice } = require('../models');

function listBySet(questionSetId) {
  return Question.findAll({
    where: { question_set__id: questionSetId },
    include: [{ model: QuestionChoice, as: 'choices' }],
    order: [
      ['question_id', 'ASC'],
      [{ model: QuestionChoice, as: 'choices' }, 'choices_index', 'ASC'],
    ],
  });
}

function findByIdInSet(questionSetId, questionId) {
  return Question.findOne({
    where: { question_id: questionId, question_set__id: questionSetId },
    include: [{ model: QuestionChoice, as: 'choices' }],
    order: [[{ model: QuestionChoice, as: 'choices' }, 'choices_index', 'ASC']],
  });
}

async function createWithChoices(questionData, choices) {
  return sequelize.transaction(async (t) => {
    const question = await Question.create(questionData, { transaction: t });
    const rows = choices.map((c, idx) => ({
      question_id: question.question_id,
      choices_index: idx,
      choices_text: c.text,
    }));
    await QuestionChoice.bulkCreate(rows, { transaction: t });
    return Question.findByPk(question.question_id, {
      include: [{ model: QuestionChoice, as: 'choices' }],
      order: [[{ model: QuestionChoice, as: 'choices' }, 'choices_index', 'ASC']],
      transaction: t,
    });
  });
}

async function updateWithChoices(question, changes, choices) {
  return sequelize.transaction(async (t) => {
    if (Object.keys(changes).length > 0) {
      await question.update(changes, { transaction: t });
    }
    if (choices) {
      await QuestionChoice.destroy({ where: { question_id: question.question_id }, transaction: t });
      const rows = choices.map((c, idx) => ({
        question_id: question.question_id,
        choices_index: idx,
        choices_text: c.text,
      }));
      await QuestionChoice.bulkCreate(rows, { transaction: t });
    }
    return Question.findByPk(question.question_id, {
      include: [{ model: QuestionChoice, as: 'choices' }],
      order: [[{ model: QuestionChoice, as: 'choices' }, 'choices_index', 'ASC']],
      transaction: t,
    });
  });
}

function remove(question) {
  return question.destroy();
}

module.exports = { listBySet, findByIdInSet, createWithChoices, updateWithChoices, remove };
