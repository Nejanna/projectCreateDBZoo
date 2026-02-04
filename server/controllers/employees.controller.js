const service = require('../services/employees.service');

// Отримати всіх працівників
const getAllEmployees = async (req, res) => {
    try {
        const employees = await service.getAll();
        res.json(employees);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Додати нового співробітника
const createEmployee = async (req, res) => {
  console.log("BODY FROM FRONT:", req.body);
  try {
    const data = req.body;

    const result = await service.createWithSchedule(data);

    res.status(201).json({
      message: 'Cleaning schedule created successfully',
      data: result
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: 'Error creating cleaning schedule',
      error: error.message
    });
  }
};
const deleteEmployee = async (req, res) => {
    await service.remove(req.params.id);
    res.json({ message: 'Delete' });
  };


module.exports = {
    getAllEmployees,
    createEmployee ,
    deleteEmployee

};
