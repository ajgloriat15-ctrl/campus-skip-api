const { body, param } = require('express-validator');

const userIdParam = param('id')
  .isInt({ min: 1 })
  .withMessage('id must be a positive whole number')
  .toInt();

const registerRules = [
  body('school_id')
    .exists()
    .withMessage('school_id is required')
    .bail()
    .isString()
    .withMessage('school_id must be text')
    .bail()
    .trim()
    .matches(/^[0-9]{4}-[0-9]{4,6}$/)
    .withMessage('school_id must match YYYY-NNNN (for example 2026-0101)'),
  body('full_name')
    .exists()
    .withMessage('full_name is required')
    .bail()
    .isString()
    .withMessage('full_name must be text')
    .bail()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('full_name must be 2 to 100 characters long'),
  body('email')
    .exists()
    .withMessage('email is required')
    .bail()
    .isString()
    .withMessage('email must be text')
    .bail()
    .trim()
    .isEmail()
    .withMessage('email must be a valid email address')
    .normalizeEmail(),
  body('password')
    .exists()
    .withMessage('password is required')
    .bail()
    .isString()
    .withMessage('password must be text')
    .bail()
    .isLength({ min: 8, max: 72 })
    .withMessage('password must be 8 to 72 characters long')
    .bail()
    .matches(/[A-Za-z]/)
    .withMessage('password must contain at least one letter')
    .bail()
    .matches(/[0-9]/)
    .withMessage('password must contain at least one number'),
];

const loginRules = [
  body('school_id')
    .exists()
    .withMessage('school_id is required')
    .bail()
    .isString()
    .withMessage('school_id must be text')
    .bail()
    .trim()
    .notEmpty()
    .withMessage('school_id cannot be empty'),
  body('password')
    .exists()
    .withMessage('password is required')
    .bail()
    .isString()
    .withMessage('password must be text')
    .bail()
    .notEmpty()
    .withMessage('password cannot be empty'),
];

const roleRules = [
  userIdParam,
  body('role')
    .exists()
    .withMessage('role is required')
    .bail()
    .isString()
    .withMessage('role must be text')
    .bail()
    .trim()
    .toUpperCase()
    .isIn(['PLAYER', 'HOST', 'ADMIN'])
    .withMessage('role must be PLAYER, HOST, or ADMIN'),
];

module.exports = { userIdParam, registerRules, loginRules, roleRules };
