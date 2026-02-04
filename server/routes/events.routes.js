const router = require('express').Router();
const { getEvents, getEventById, createEvent, updateEvent, deleteEvent } = require('../controllers/events.controller');

router.get('/', getEvents);
router.get('/:id', getEventById);
router.post('/', createEvent);
router.put('/:id', updateEvent);
router.delete('/:id', deleteEvent);

module.exports = router; 
