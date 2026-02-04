const service = require('../services/visitor.service');

const getAllVisitor = async (req, res) => {
  try {
    const visitors = await service.getAll();
    res.json(visitors);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getByIdVisitor = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const visitor = await service.getById(id);

    if (!visitor) {
      return res.status(404).json({ message: 'Visitor not found' });
    }

    res.json(visitor);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const createVisitor = async (req, res) => {
  try {
    const { name, email, phone } = req.body;

    if (!name || !email) {
      return res.status(400).json({ message: 'Name and email are required' });
    }

    await service.create({ name, email, phone });

    res.status(201).json({ message: 'Visitor created' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const updateVisitor = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { name, email, phone } = req.body;

    await service.update(id, { name, email, phone });

    res.json({ message: 'Visitor updated' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const removeVisitor = async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    await service.remove(id);

    res.json({ message: 'Visitor deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getAllVisitor ,
  getByIdVisitor ,
  createVisitor ,
  updateVisitor ,
  removeVisitor 
};

