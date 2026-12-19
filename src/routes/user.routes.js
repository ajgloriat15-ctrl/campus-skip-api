const { Router } = require('express');
const authController = require('../controllers/auth.controller');
const rules = require('../validators/auth.validator');
const validate = require('../middlewares/validate');
const requireUser = require('../middlewares/require-user');

const router = Router();

router.use(requireUser('ADMIN'));

router.get('/', authController.listUsers);
router.patch('/:id/role', rules.roleRules, validate, authController.changeRole);

module.exports = router;
