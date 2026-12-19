const { body, param } = require('express-validator');

const setIdParam = param('id')
  .isInt({ min: 1 })
  .withMessage('id must be a positive whole number')
  .toInt();

const questionIdParam = param('questionId')
  .isInt({ min: 1 })
  .withMessage('questionId must be a positive whole number')
  .toInt();

const promptRule = (optional = false) => {
  const chain = body('prompt');
  return (optional ? chain.optional() : chain.exists().withMessage('prompt is required').bail())
    .isString()
    .withMessage('prompt must be text')
    .bail()
    .trim()
    .isLength({ min: 3, max: 1000 })
    .withMessage('prompt must be 3 to 1000 characters long');
};

const choicesRule = (optional = false) => {
  const chain = body('choices');
  return (optional ? chain.optional() : chain.exists().withMessage('choices is required').bail())
    .isArray({ min: 2, max: 6 })
    .withMessage('choices must be an array of 2 to 6 items')
    .bail()
    .custom((choices) => {
      let correctCount = 0;
      for (const c of choices) {
        if (!c || typeof c.text !== 'string' || c.text.trim().length < 1 || c.text.trim().length > 300) {
          throw new Error('each choice must have text between 1 and 300 characters');
        }
        if (typeof c.is_correct !== 'boolean') {
          throw new Error('each choice must include boolean is_correct');
        }
        if (c.is_correct) correctCount += 1;
      }
      if (correctCount !== 1) {
        throw new Error('choices must have exactly one choice with is_correct: true');
      }
      return true;
    });
};

const optionalMeta = [
  body('question_type').optional().isIn(['multiple_choices', 'true_false']),
  body('difficulty_level').optional().isInt({ min: 1, max: 5 }).toInt(),
  body('time_limit_sec').optional().isInt({ min: 5, max: 120 }).toInt(),
];

const createQuestionRules = [setIdParam, promptRule(false), choicesRule(false), ...optionalMeta];

const updateQuestionRules = [
  setIdParam,
  questionIdParam,
  promptRule(true),
  choicesRule(true),
  ...optionalMeta,
  body().custom((value) => {
    const sent = Object.keys(value || {});
    if (!sent.some((k) => ['prompt', 'choices', 'question_type', 'difficulty_level', 'time_limit_sec'].includes(k))) {
      throw new Error('send at least one field to update');
    }
    return true;
  }),
];

module.exports = { setIdParam, questionIdParam, createQuestionRules, updateQuestionRules };
