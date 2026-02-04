const router = require('express').Router();
const {   getAllVisitor , getByIdVisitor ,createVisitor ,updateVisitor ,removeVisitor } = require('../controllers/visitor.controller');

router.get('/', getAllVisitor );
router.get('/:id', getByIdVisitor );
router.post('/', createVisitor );
router.put('/:id', updateVisitor );
router.delete('/:id', removeVisitor );

module.exports = router; 
