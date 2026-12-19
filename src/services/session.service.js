const sessionRepository = require('../repositories/session.repository');
const questionSetRepository = require('../repositories/question-set.repository');
const questionRepository = require('../repositories/question.repository');
const { notFound, forbidden, conflict } = require('../errors/app-error');
const { constraintOf } = require('../errors/db-errors');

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

  const role = String(user.role || '').toUpperCase();
  const mayUse = questionSet.user_id === user.user_id || role === 'ADMIN';
  if (!mayUse) {
    throw forbidden('This question set belongs to another host.');
  }

  for (let attempt = 1; attempt <= 5; attempt += 1) {
    try {
      const created = await sessionRepository.create({
        question_set_id: questionSet.question_set_id,
        join_code: randomCode(),
        statu: 'waiting',
        current_position: 0,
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

const NEXT_STATUS = {
  waiting: ['playing', 'ended'],
  playing: ['ended'],
  ended: [],
};

async function patchSession(code, { status, current_position }, user) {
  const session = await findOrFail(code);
  const role = String(user.role || '').toUpperCase();
  const hostId = session.questionSet ? session.questionSet.user_id : null;

  if (hostId !== user.user_id && role !== 'ADMIN') {
    throw forbidden('This game belongs to another host.');
  }

  const changes = {};
  const now = new Date();

  if (status !== undefined) {
    if (!NEXT_STATUS[session.statu].includes(status)) {
      throw conflict('INVALID_STATUS_CHANGE', `A ${session.statu} game cannot become ${status}.`);
    }
    changes.statu = status;
    if (status === 'playing') {
      changes.started_at = now;
      changes.current_position = 1;
      changes.question_started_at = now;
    }
    if (status === 'ended') {
      changes.ended_at = now;
    }
  }

  if (current_position !== undefined) {
    const activeStatus = changes.statu || session.statu;
    if (activeStatus !== 'playing') {
      throw conflict('SESSION_NOT_RUNNING', 'Questions can only advance while the game is playing.');
    }
    const questions = await questionRepository.listBySet(session.question_set_id);
    if (current_position > questions.length) {
      throw conflict('NO_MORE_QUESTIONS', 'There are no more questions in this set.');
    }
    const basePos = changes.current_position !== undefined ? changes.current_position : session.current_position;
    if (status === undefined && current_position !== basePos + 1) {
      throw conflict('NOT_NEXT_QUESTION', `Expected current_position ${basePos + 1}, got ${current_position}.`);
    }
    changes.current_position = current_position;
    changes.question_started_at = now;
  }

  return sessionRepository.update(session, changes);
}

module.exports = { findOrFail, create, patchSession };
