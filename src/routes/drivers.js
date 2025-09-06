const express = require('express');
const router = express.Router();
const DriverController = require('../controllers/DriverController');

router.post('/', DriverController.create);

module.exports = router;