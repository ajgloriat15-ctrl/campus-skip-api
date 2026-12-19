const { Op } = require('sequelize');
const { QuestionSet, Question, QuestionChoice, GameSession } = require('../models');
const { toOffset } = require('../utils/paginate');

const SORT_COLUMN = {
  id: 'question_set_id',
  title: 'title',
  subject: 'subject',
  created_at: 'created_at',
};

function findPaged({ ownerId, q, sort = 'created_at', order = 'desc', page = 1, limit = 10 }) {
  const where = {};
  if (ownerId) where.user_id = ownerId;
  if (q) {
    where[Op.or] = [
      { title: { [Op.iLike]: `%${q}%` } },
      { subject: { [Op.iLike]: `%${q}%` } },
    ];
  }
  const col = SORT_COLUMN[sort] || 'created_at';
  const dir = String(order).toUpperCase() === 'ASC' ? 'ASC' : 'DESC';

  return QuestionSet.findAndCountAll({
    where,
    order: [[col, dir]],
    ...toOffset({ page, limit }),
  });
}

function findById(id, { includeQuestions = false } = {}) {
  const include = includeQuestions
    ? [
        {
          model: Question,
          as: 'questions',
          include: [{ model: QuestionChoice, as: 'choices' }],
        },
      ]
    : [];

  return QuestionSet.findByPk(id, {
    include,
    order: includeQuestions
      ? [
          [{ model: Question, as: 'questions' }, 'question_id', 'ASC'],
          [{ model: Question, as: 'questions' }, { model: QuestionChoice, as: 'choices' }, 'choices_index', 'ASC'],
        ]
      : undefined,
  });
}

function countSessionsUsing(id) {
  return GameSession.count({ where: { question_set_id: id } });
}

function create(data) {
  return QuestionSet.create(data);
}

function update(questionSet, changes) {
  return questionSet.update(changes);
}

function remove(questionSet) {
  return questionSet.destroy();
}

module.exports = { findPaged, findById, countSessionsUsing, create, update, remove };
