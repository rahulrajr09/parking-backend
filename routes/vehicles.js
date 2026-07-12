const express = require('express');
const { slots, vehicles, getNextVehicleId } = require('../data/store');

const router = express.Router();

// GET all vehicle entries (optionally filter by status)
router.get('/', (req, res) => {
  const { status } = req.query;
  let result = vehicles;

  if (status) {
    result = result.filter((v) => v.status === status);
  }

  res.json(result);
});

// A vehicle enters the parking lot and is assigned a slot
router.post('/entry', (req, res) => {
  const { vehicleNumber, slotId } = req.body;

  const slot = slots.find((s) => s.id === Number(slotId));

  if (!slot) {
    return res.status(404).json({ message: 'Slot not found' });
  }

  if (slot.status === 'occupied') {
    return res.status(400).json({ message: 'Slot is already occupied' });
  }

  slot.status = 'occupied';

  const entry = {
    id: getNextVehicleId(),
    vehicleNumber,
    slotId: slot.id,
    entryTime: new Date().toISOString(),
    exitTime: null,
    status: 'parked',
  };

  vehicles.push(entry);
  res.status(201).json(entry);
});

// A vehicle exits - free up its slot
router.put('/exit/:id', (req, res) => {
  const entry = vehicles.find((v) => v.id === Number(req.params.id));

  if (!entry) {
    return res.status(404).json({ message: 'Vehicle entry not found' });
  }

  if (entry.status === 'exited') {
    return res.status(400).json({ message: 'Vehicle has already exited' });
  }

  entry.exitTime = new Date().toISOString();
  entry.status = 'exited';

  const slot = slots.find((s) => s.id === entry.slotId);
  if (slot) {
    slot.status = 'available';
  }

  res.json(entry);
});

module.exports = router;
