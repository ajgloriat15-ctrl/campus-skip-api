const { body, param } = require('express-validator');

const codeParam = param('code')
  .matches(/^[1-9][0-9]{5}$/)
  .withMessage('code must be a six-digit join code not starting with 0');

const createRules = [
  body('question_set_id')
    .exists()
    .withMessage('question_set_id is required')
    .bail()
    .isInt({ min: 1 })
    .withMessage('question_set_id must be a positive whole number')
    .toInt(),
];

const statusRules = [
  codeParam,
  body('status')
    .exists()
    .withMessage('status is required')
    .bail()
    .isString()
    .withMessage('status must be text')
    .bail()
    .isIn(['waiting', 'playing', 'ended', 'LOBBY', 'RUNNING', 'CLOSED'])
    .withMessage('status must be playing, ended, RUNNING, or CLOSED'),
];

const joinRules = [
  codeParam,
  body('nickname')
    .exists()
    .withMessage('nickname is required')
    .bail()
    .isString()
    .withMessage('nickname must be text')
    .bail()
    .trim()
    .isLength({ min: 2, max: 24 })
    .withMessage('nickname must be 2 to 24 characters long'),
];

module.exports = { codeParam, createRules, statusRules, joinRules };
