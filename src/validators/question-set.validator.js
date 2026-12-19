const { body, param, query } = require('express-validator');
const { pageRules, sortRules } = require('./list.validator');

const idParam = param('id')
  .isInt({ min: 1 })
  .withMessage('id must be a positive whole number')
  .toInt();

const listRules = [
  ...pageRules,
  ...sortRules(['id', 'title', 'subject', 'created_at']),
  query('q').optional().isString().withMessage('q must be text').trim().isLength({ max: 100 }),
];

const getRules = [
  idParam,
  query('include').optional().isIn(['questions']).withMessage('include may only be questions'),
];

const title = () =>
  body('title')
    .exists()
    .withMessage('title is required')
    .bail()
    .isString()
    .withMessage('title must be text')
    .bail()
    .trim()
    .isLength({ min: 3, max: 150 })
    .withMessage('title must be 3 to 150 characters long');

const description = () =>
  body('description')
    .optional({ values: 'null' })
    .isString()
    .withMessage('description must be text')
    .bail()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('description must be at most 1000 characters long');

const subject = () =>
  body('subject')
    .optional({ values: 'null' })
    .isString()
    .withMessage('subject must be text')
    .bail()
    .trim()
    .isLength({ max: 60 })
    .withMessage('subject must be at most 60 characters long');

const gradeLevel = () =>
  body('grade_level')
    .optional({ values: 'null' })
    .isString()
    .withMessage('grade_level must be text')
    .bail()
    .trim()
    .isLength({ max: 60 })
    .withMessage('grade_level must be at most 60 characters long');

const createRules = [title(), description(), subject(), gradeLevel()];

const updateRules = [
  idParam,
  title().optional(),
  description(),
  subject(),
  gradeLevel(),
  body().custom((value) => {
    const sent = Object.keys(value || {});
    if (!sent.some((key) => ['title', 'description', 'subject', 'grade_level'].includes(key))) {
      throw new Error('send at least one of: title, description, subject, grade_level');
    }
    return true;
  }),
];

module.exports = { idParam, listRules, getRules, createRules, updateRules };
