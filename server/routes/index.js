const router = require('express').Router();

router.use('/animals', require('./animals.routes'));
router.use('/employees', require('./employees.routes'));
router.use('/visitor', require('./visitor.routes'));
router.use('/enclosures', require('./enclosures.routes'));
router.use('/events', require('./events.routes'));

module.exports = router;
