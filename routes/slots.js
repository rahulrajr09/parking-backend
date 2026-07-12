const express = require('express');
const { slots, getNextSlotId } = require('../data/store');

const router = express.Router();

// GET /slots?status=available&type=car
router.get('/', (req, res) => {
  const { status, type } = req.query;
  let result = slots;

  if (status) {
    result = result.filter((s) => s.status === status);
  }

  if (type) {
    result = result.filter((s) => s.type === type);
  }

  res.json(result);
});

router.get('/:id', (req, res) => {
  const slot = slots.find((s) => s.id === Number(req.params.id));

  if (!slot) {
    return res.status(404).json({ message: 'Slot not found' });
  }

  res.json(slot);
});

router.post('/', (req, res) => {
  const { slotNumber, floor, type } = req.body;

  const newSlot = {
    id: getNextSlotId(),
    slotNumber,
    floor,
    type,
    status: 'available',
  };

  slots.push(newSlot);
  res.status(201).json(newSlot);
});

router.put('/:id', (req, res) => {
  const slot = slots.find((s) => s.id === Number(req.params.id));

  if (!slot) {
    return res.status(404).json({ message: 'Slot not found' });
  }

  const { slotNumber, floor, type, status } = req.body;

  if (slotNumber !== undefined) slot.slotNumber = slotNumber;
  if (floor !== undefined) slot.floor = floor;
  if (type !== undefined) slot.type = type;
  if (status !== undefined) slot.status = status;

  res.json(slot);
});

router.delete('/:id', (req, res) => {
  const index = slots.findIndex((s) => s.id === Number(req.params.id));

  if (index === -1) {
    return res.status(404).json({ message: 'Slot not found' });
  }

  const [removed] = slots.splice(index, 1);
  res.json({ message: 'Slot deleted', slot: removed });
});

module.exports = router;
