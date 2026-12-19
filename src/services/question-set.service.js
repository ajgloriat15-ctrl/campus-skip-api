const questionSetRepository = require('../repositories/question-set.repository');
const { notFound, forbidden } = require('../errors/app-error');

async function findOrFail(id) {
  const questionSet = await questionSetRepository.findById(id);
  if (!questionSet) {
    throw notFound('QUESTION_SET_NOT_FOUND', `No question set has the id ${id}.`);
  }
  return questionSet;
}

function isOwner(questionSet, user) {
  const role = String(user.role || '').toLowerCase();
  return questionSet.user_id === user.user_id || role === 'admin';
}

// Rule: a host sees their own sets. An admin sees every set.
function list(user) {
  const role = String(user.role || '').toLowerCase();
  return role === 'admin'
    ? questionSetRepository.findAll()
    : questionSetRepository.findAllByHost(user.user_id);
}

// Rule: a set can be read by its owner or an admin.
async function get(id, user) {
  const questionSet = await findOrFail(id);
  if (!isOwner(questionSet, user)) {
    throw forbidden('This question set belongs to another host.');
  }
  return questionSet;
}

// Rule: the owner is the caller. A client can never choose user_id.
function create(data, user) {
  return questionSetRepository.create({ ...data, user_id: user.user_id });
}

// Rule: only the owner (or an admin) may change or delete a set.
async function update(id, changes, user) {
  const questionSet = await findOrFail(id);
  if (!isOwner(questionSet, user)) {
    throw forbidden('This question set belongs to another host.');
  }
  return questionSetRepository.update(questionSet, changes);
}

async function remove(id, user) {
  const questionSet = await findOrFail(id);
  if (!isOwner(questionSet, user)) {
    throw forbidden('This question set belongs to another host.');
  }
  await questionSetRepository.remove(questionSet);
}

module.exports = { list, get, create, update, remove };
