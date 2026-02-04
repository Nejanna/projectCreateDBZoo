const router = require('express').Router();
const {
    getAllEmployees,
    createEmployee,
    deleteEmployee
} = require('../controllers/employees.controller');

router.get('/', getAllEmployees);
router.post('/', createEmployee);
router.delete('/:id', deleteEmployee);
module.exports = router;

