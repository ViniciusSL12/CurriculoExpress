const router = require('express').Router();
const ctrl   = require('../controllers/profileController');
const { body } = require('express-validator');
const { validate } = require('../middleware/errorHandler');

const rules = [
  body('full_name').notEmpty().withMessage('full_name is required'),
  body('email').isEmail().withMessage('Valid email required'),
];

router.get('/',           ctrl.getAll);
router.get('/:id',        ctrl.getById);
router.post('/',   rules, validate, ctrl.create);
router.put('/:id', rules, validate, ctrl.update);
router.delete('/:id',     ctrl.remove);

module.exports = router;
