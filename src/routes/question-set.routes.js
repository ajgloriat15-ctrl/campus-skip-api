const { Router } = require('express');
const controller = require('../controllers/question-set.controller');
const questionController = require('../controllers/question.controller');
const rules = require('../validators/question-set.validator');
const questionRules = require('../validators/question.validator');
const validate = require('../middlewares/validate');
const requireUser = require('../middlewares/require-user');
const uploadCover = require('../middlewares/upload-cover');

const router = Router();

router.use(requireUser('HOST', 'ADMIN'));

router.get('/', rules.listRules, validate, controller.list);
router.post('/', rules.createRules, validate, controller.create);
router.get('/:id', rules.getRules, validate, controller.get);
router.patch('/:id', rules.updateRules, validate, controller.update);
router.put('/:id/cover', rules.idParam, validate, uploadCover, controller.uploadCover);
router.delete('/:id', rules.idParam, validate, controller.remove);

// Nested questions & choices
router.get('/:id/questions', questionRules.setIdParam, validate, questionController.list);
router.post('/:id/questions', questionRules.createQuestionRules, validate, questionController.create);
router.patch('/:id/questions/:questionId', questionRules.updateQuestionRules, validate, questionController.update);
router.delete('/:id/questions/:questionId', questionRules.setIdParam, questionRules.questionIdParam, validate, questionController.remove);

module.exports = router;
