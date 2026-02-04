const service = require('../services/events.service');

const getEvents = async ( req, res) => {
  const events = await service.getAll();
  res.json(events);
};

const getEventById = async (req, res) => {
  const events = await service.getById(req.params.id);
  if (!animal) {
    return res.status(404).json({ message: 'Animal not found' });
  }
  res.json(events);
};

const createEvent = async (req, res) => {
  await service.create(req.body);
  res.status(201).json({ message: 'Create' });
};

const updateEvent = async (req, res) => {
  await service.update(req.params.id, req.body);
  res.json({ message: 'Update' });
};

const deleteEvent = async (req, res) => {
  await service.remove(req.params.id);
  res.json({ message: 'Delete' });
};

module.exports = {
  getEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent
};