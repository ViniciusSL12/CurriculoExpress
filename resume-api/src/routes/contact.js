const router = require('express').Router({ mergeParams: true });
const ctrl   = require('../controllers/contactController');
const { body } = require('express-validator');
const { validate } = require('../middleware/errorHandler');

const rules = [
  body('sender_name').notEmpty(),
  body('sender_email').isEmail(),
  body('body').notEmpty(),
];

router.get('/',                    ctrl.getByProfile);
router.get('/:id',                 ctrl.getById);
router.post('/',   rules, validate, ctrl.create);
router.patch('/:id/read',          body('read').isBoolean(), validate, ctrl.markRead);
router.delete('/:id',              ctrl.remove);

module.exports = router;
