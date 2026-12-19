const sessionRepository = require('../repositories/session.repository');
const questionSetRepository = require('../repositories/question-set.repository');
const { notFound, forbidden, conflict } = require('../errors/app-error');
const { constraintOf } = require('../errors/db-errors');

// Hub Contract rule 5: six digits, 100000 to 999999 never starts with 0.
function randomCode() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

async function findOrFail(code) {
  const session = await sessionRepository.findByCode(code);
  if (!session) {
    throw notFound('SESSION_NOT_FOUND', `No session has the code ${code}.`);
  }
  return session;
}

async function create(questionSetId, user) {
  const questionSet = await questionSetRepository.findById(questionSetId);
  if (!questionSet) {
    throw notFound('QUESTION_SET_NOT_FOUND', `No question set has the id ${questionSetId}.`);
  }

  const role = String(user.role || '').toLowerCase();
  const mayUse = questionSet.user_id === user.user_id || role === 'admin';
  if (!mayUse) {
    throw forbidden('This question set belongs to another host.');
  }

  for (let attempt = 1; attempt <= 5; attempt += 1) {
    try {
      const created = await sessionRepository.create({
        question_set_id: questionSet.question_set_id,
        join_code: randomCode(),
        statu: 'waiting',
      });
      return findOrFail(created.join_code);
    } catch (error) {
      if (!String(constraintOf(error) || '').includes('join_code')) {
        throw error;
      }
    }
  }
  throw new Error('Could not find a free join code after 5 attempts.');
}

// Rule: which status may follow which (LOBBY -> waiting, RUNNING -> playing, CLOSED -> ended).
const NEXT_STATUS = {
  waiting: ['playing', 'ended'],
  playing: ['ended'],
  ended: [],
};

async function changeStatus(code, status, user) {
  const session = await findOrFail(code);
  const role = String(user.role || '').toLowerCase();
  const hostId = session.questionSet ? session.questionSet.user_id : null;

  if (hostId !== user.user_id && role !== 'admin') {
    throw forbidden('This game belongs to another host.');
  }

  if (!NEXT_STATUS[session.statu].includes(status)) {
    throw conflict('INVALID_STATUS_CHANGE', `A ${session.statu} game cannot become ${status}.`);
  }

  const changes = { statu: status };
  if (status === 'playing') changes.started_at = new Date();
  if (status === 'ended') changes.ended_at = new Date();

  return sessionRepository.update(session, changes);
}

module.exports = { findOrFail, create, changeStatus };
