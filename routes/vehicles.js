const express = require('express');
const { slots, vehicles } = require('../data/store');
const AppError = require('../utils/AppError');
const { validateVehicleEntry } = require('../middleware/validate');
const { getAllVehicles, vehicleEntry } = require('../controllers/vehiclesController');

const router = express.Router();

router.get('/', getAllVehicles);
router.post('/entry', validateVehicleEntry, vehicleEntry);

router.put('/exit/:id', (req, res, next) => {
  const entry = vehicles.find((v) => v.id === Number(req.params.id));

  if (!entry) {
    return next(new AppError('Vehicle entry not found', 404));
  }

  if (entry.status === 'exited') {
    return next(new AppError('Vehicle has already exited', 400));
  }

  entry.exitTime = new Date().toISOString();
  entry.status = 'exited';

  const slot = slots.find((s) => s.id === entry.slotId);
  if (slot) {
    slot.status = 'available';
  }

  res.status(200).json({ success: true, data: entry });
});

module.exports = router;
