const express = require('express');
const { slots, getNextSlotId } = require('../data/store');
const AppError = require('../utils/AppError');
const { validateSlot } = require('../middleware/validate');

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

  res.status(200).json({ success: true, data: result });
});

router.get('/:id', (req, res, next) => {
  const slot = slots.find((s) => s.id === Number(req.params.id));

  if (!slot) {
    return next(new AppError('Slot not found', 404));
  }

  res.status(200).json({ success: true, data: slot });
});

router.post('/', validateSlot, (req, res) => {
  const { slotNumber, floor, type } = req.body;

  const newSlot = {
    id: getNextSlotId(),
    slotNumber,
    floor,
    type,
    status: 'available',
  };

  slots.push(newSlot);
  res.status(201).json({ success: true, data: newSlot });
});

router.put('/:id', (req, res, next) => {
  const slot = slots.find((s) => s.id === Number(req.params.id));

  if (!slot) {
    return next(new AppError('Slot not found', 404));
  }

  const { slotNumber, floor, type, status } = req.body;

  if (slotNumber !== undefined) slot.slotNumber = slotNumber;
  if (floor !== undefined) slot.floor = floor;
  if (type !== undefined) slot.type = type;
  if (status !== undefined) slot.status = status;

  res.status(200).json({ success: true, data: slot });
});

router.delete('/:id', (req, res, next) => {
  const index = slots.findIndex((s) => s.id === Number(req.params.id));

  if (index === -1) {
    return next(new AppError('Slot not found', 404));
  }

  const [removed] = slots.splice(index, 1);
  res.status(200).json({ success: true, data: removed });
});

module.exports = router;
