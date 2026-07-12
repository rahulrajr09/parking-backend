const express = require('express');
const { validateVehicleEntry } = require('../middleware/validate');
const {
  getAllVehicles,
  vehicleEntry,
  vehicleExit,
} = require('../controllers/vehiclesController');

const router = express.Router();

router.get('/', getAllVehicles);
router.post('/entry', validateVehicleEntry, vehicleEntry);
router.put('/exit/:id', vehicleExit);

module.exports = router;
