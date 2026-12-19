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
  const { code, status } = matchedData(req);
  const normalizedStatus = STATUS_MAP[status] || status;
  const session = await sessionService.changeStatus(code, normalizedStatus, req.user);
  res.status(200).json(toJson(session));
}

module.exports = { create, get, changeStatus };
