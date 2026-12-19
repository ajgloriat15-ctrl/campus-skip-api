const questionSetRepository = require('../repositories/question-set.repository');
const { notFound, forbidden, conflict } = require('../errors/app-error');
const { envelope } = require('../utils/paginate');

function assertMayEdit(questionSet, user) {
  const role = String(user.role || '').toUpperCase();
  if (questionSet.user_id !== user.user_id && role !== 'ADMIN') {
    throw forbidden('You can only access your own question sets.');
  }
}

async function assertNotInUse(id) {
  const sessions = await questionSetRepository.countSessionsUsing(id);
  if (sessions > 0) {
    throw conflict('QUESTION_SET_IN_USE', 'This question set was used in a game and cannot be changed or deleted.');
  }
}

async function list(query, user) {
  const role = String(user.role || '').toUpperCase();
  const ownerId = role === 'ADMIN' ? null : user.user_id;
  const page = Number(query.page) || 1;
  const limit = Number(query.limit) || 10;
  const { rows, count } = await questionSetRepository.findPaged({
    ownerId,
    q: query.q,
    sort: query.sort,
    order: query.order,
    page,
    limit,
  });
  return { rows, meta: envelope(rows, count, { page, limit }).meta };
}

async function getById(id, user, { includeQuestions = false } = {}) {
  const questionSet = await questionSetRepository.findById(id, { includeQuestions });
  if (!questionSet) {
    throw notFound('QUESTION_SET_NOT_FOUND', `No question set has the id ${id}.`);
  }
  assertMayEdit(questionSet, user);
  return questionSet;
}

function create(data, user) {
  return questionSetRepository.create({
    ...data,
    user_id: user.user_id,
  });
}

async function update(id, changes, user) {
  const questionSet = await getById(id, user);
  await assertNotInUse(id);
  return questionSetRepository.update(questionSet, changes);
}

async function updateCover(id, pictureUrl, user) {
  const questionSet = await getById(id, user);
  return questionSetRepository.update(questionSet, { picture: pictureUrl });
}

async function remove(id, user) {
  const questionSet = await getById(id, user);
  await assertNotInUse(id);
  await questionSetRepository.remove(questionSet);
}

module.exports = { assertMayEdit, assertNotInUse, list, getById, create, update, updateCover, remove };
