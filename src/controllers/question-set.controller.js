const { matchedData } = require('express-validator');
const questionSetService = require('../services/question-set.service');

function toJson(questionSet) {
  return {
    id: questionSet.question_set_id,
    title: questionSet.title,
    description: questionSet.description,
    subject: questionSet.subject,
    grade_level: questionSet.grase_level,
    host_id: questionSet.user_id,
    created_at: questionSet.created_at,
  };
}

function mapPayload(data, isCreate = false) {
  const mapped = { ...data };
  if ('grade_level' in mapped) {
    mapped.grase_level = mapped.grade_level;
    delete mapped.grade_level;
  }
  if (isCreate) {
    if (!mapped.subject) mapped.subject = 'General';
    if (!mapped.grase_level) mapped.grase_level = 'General';
  }
  return mapped;
}


async function list(req, res) {
  const questionSets = await questionSetService.list(req.user);
  res.status(200).json(questionSets.map(toJson));
}

async function get(req, res) {
  const { id } = matchedData(req);
  const questionSet = await questionSetService.get(id, req.user);
  res.status(200).json(toJson(questionSet));
}

async function create(req, res) {
  const data = matchedData(req, { locations: ['body'] });
  const questionSet = await questionSetService.create(mapPayload(data, true), req.user);
  res.status(201).json(toJson(questionSet));
}

async function update(req, res) {
  const { id } = matchedData(req, { locations: ['params'] });
  const changes = matchedData(req, { locations: ['body'] });
  const questionSet = await questionSetService.update(id, mapPayload(changes), req.user);
  res.status(200).json(toJson(questionSet));
}

async function remove(req, res) {
  const { id } = matchedData(req);
  await questionSetService.remove(id, req.user);
  res.status(204).end();
}

module.exports = { list, get, create, update, remove };
