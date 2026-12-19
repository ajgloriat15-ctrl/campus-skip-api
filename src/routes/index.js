const { Router } = require('express');
const currentUser = require('../middlewares/current-user');

const router = Router();

router.use('/health', require('./health.routes'));
router.use('/game-info', require('./game-info.routes'));
router.use('/results', require('./results.routes'));
router.use(require('./docs.routes'));

// Everything below reads the Bearer token once.
router.use(currentUser);

router.use('/auth', require('./auth.routes'));
router.use('/users', require('./user.routes'));
router.use('/question-sets', require('./question-set.routes'));
router.use('/sessions', require('./session.routes'));

module.exports = router;
