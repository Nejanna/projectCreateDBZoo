const router = require('express').Router();
const controller = require("../controllers/enclosures.controller");

router.get('/', controller.getAll);

module.exports = router;
