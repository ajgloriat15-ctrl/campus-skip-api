const { matchedData } = require('express-validator');
const sessionService = require('../services/session.service');

const STATUS_MAP = {
  LOBBY: 'waiting',
  RUNNING: 'playing',
  CLOSED: 'ended',
  waiting: 'waiting',
  playing: 'playing',
  ended: 'ended',
};

function toJson(session) {
  return {
    id: session.session_id,
    code: session.join_code,
    question_set_id: session.question_set_id,
    status: session.statu,
    current_position: session.current_position,
    question_started_at: session.question_started_at,
    duration_sec: session.duration_sec,
    started_at: session.started_at,
    ended_at: session.ended_at,
  };
}

async function create(req, res) {
  const { question_set_id } = matchedData(req);
  const session = await sessionService.create(question_set_id, req.user);
  res.status(201).json(toJson(session));
}

async function get(req, res) {
  const { code } = matchedData(req);
  const session = await sessionService.findOrFail(code);
  res.status(200).json(toJson(session));
}

async function changeStatus(req, res) {
  const { code, status, current_position } = matchedData(req);
  const normalizedStatus = status !== undefined ? (STATUS_MAP[status] || status) : undefined;
  const session = await sessionService.patchSession(
    code,
    { status: normalizedStatus, current_position },
    req.user
  );
  res.status(200).json(toJson(session));
}

module.exports = { create, get, changeStatus };
