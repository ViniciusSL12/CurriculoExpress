const router = require('express').Router({ mergeParams: true });
const ctrl   = require('../controllers/skillController');
const { body } = require('express-validator');
const { validate } = require('../middleware/errorHandler');

// Categories
router.get('/categories',            ctrl.getCategories);
router.post('/categories',           body('name').notEmpty(), validate, ctrl.createCategory);
router.put('/categories/:catId',     body('name').notEmpty(), validate, ctrl.updateCategory);
router.delete('/categories/:catId',  ctrl.removeCategory);

// Skills
router.get('/',           ctrl.getByProfile);
router.get('/:id',        ctrl.getById);
router.post('/',   body('name').notEmpty(), validate, ctrl.create);
router.put('/:id', body('name').notEmpty(), validate, ctrl.update);
router.delete('/:id',     ctrl.remove);

module.exports = router;
