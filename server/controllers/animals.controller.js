const service = require('../services/animals.service');

const getAnimals = async ( req, res) => {
  const animals = await service.getAll();
  res.json(animals);
};

const getAnimalById = async (req, res) => {
  const animal = await service.getById(req.params.id);
  if (!animal) {
    return res.status(404).json({ message: 'Animal not found' });
  }
  res.json(animal);
};

const createAnimal = async (req, res) => {
  await service.create(req.body);
  res.status(201).json({ message: 'Create' });
};

const updateAnimal = async (req, res) => {
  await service.update(req.params.id, req.body);
  res.json({ message: 'Update' });
};

const deleteAnimal = async (req, res) => {
  await service.remove(req.params.id);
  res.json({ message: 'Delete' });
};

module.exports = {
  getAnimals,
  getAnimalById,
  createAnimal,
  updateAnimal,
  deleteAnimal
};
