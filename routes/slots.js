const express = require('express');
const AppError = require('../utils/AppError');
const { slots } = require('../data/store');
const { validateSlot } = require('../middleware/validate');
const {
  getAllSlots,
  getSlotById,
  createSlot,
  updateSlot,
} = require('../controllers/slotsController');

const router = express.Router();

router.get('/', getAllSlots);
router.get('/:id', getSlotById);
router.post('/', validateSlot, createSlot);
router.put('/:id', updateSlot);

router.delete('/:id', (req, res, next) => {
  const index = slots.findIndex((s) => s.id === Number(req.params.id));

  if (index === -1) {
    return next(new AppError('Slot not found', 404));
  }

  const [removed] = slots.splice(index, 1);
  res.status(200).json({ success: true, data: removed });
});

module.exports = router;
