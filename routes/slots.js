const express = require('express');
const { slots, getNextSlotId } = require('../data/store');
const AppError = require('../utils/AppError');
const { validateSlot } = require('../middleware/validate');
const { getAllSlots, getSlotById } = require('../controllers/slotsController');

const router = express.Router();

router.get('/', getAllSlots);
router.get('/:id', getSlotById);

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
