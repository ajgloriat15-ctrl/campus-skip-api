const { matchedData } = require('express-validator');
const questionSetService = require('../services/question-set.service');
const { toQuestionJson } = require('./question.controller');

function toJson(qs) {
  const obj = {
    id: qs.question_set_id,
    owner_id: qs.user_id,
    title: qs.title,
    description: qs.description,
    subject: qs.subject,
    grade_level: qs.grase_level,
    picture: qs.picture || null,
    created_at: qs.created_at,
  };
  if (qs.questions) {
    obj.questions = qs.questions
      .slice()
      .sort((a, b) => a.question_id - b.question_id)
      .map((q) => toQuestionJson(q));
  }
  return obj;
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
  const query = matchedData(req, { locations: ['query'] });
  const { rows, meta } = await questionSetService.list(query, req.user);
  res.status(200).json({ data: rows.map(toJson), meta });
}

async function get(req, res) {
  const { id, include } = matchedData(req);
  const questionSet = await questionSetService.getById(id, req.user, {
    includeQuestions: include === 'questions',
  });
  res.status(200).json(toJson(questionSet));
}

async function create(req, res) {
  const data = matchedData(req, { locations: ['body'] });
  const questionSet = await questionSetService.create(mapPayload(data, true), req.user);
  res.status(201).json(toJson(questionSet));
}

async function update(req, res) {
  const data = matchedData(req, { locations: ['body'] });
  const { id } = matchedData(req, { locations: ['params'] });
  const questionSet = await questionSetService.update(id, mapPayload(data), req.user);
  res.status(200).json(toJson(questionSet));
}

async function uploadCover(req, res) {
  const { id } = matchedData(req, { locations: ['params'] });
  const pictureUrl = `/uploads/covers/${req.file.filename}`;
  const questionSet = await questionSetService.updateCover(id, pictureUrl, req.user);
  res.status(200).json(toJson(questionSet));
}

async function remove(req, res) {
  const { id } = matchedData(req);
  await questionSetService.remove(id, req.user);
  res.status(204).end();
}

module.exports = { list, get, create, update, uploadCover, remove };
