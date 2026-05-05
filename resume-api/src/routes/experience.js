const router = require('express').Router({ mergeParams: true });
const ctrl   = require('../controllers/experienceController');
const { body } = require('express-validator');
const { validate } = require('../middleware/errorHandler');

const rules = [
  body('company').notEmpty(),
  body('role').notEmpty(),
  body('start_date').isDate(),
];

router.get('/',           ctrl.getByProfile);
router.get('/:id',        ctrl.getById);
router.post('/',   rules, validate, ctrl.create);
router.put('/:id', rules, validate, ctrl.update);
router.delete('/:id',     ctrl.remove);

module.exports = router;
