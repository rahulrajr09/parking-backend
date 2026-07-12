const express = require('express');
const { validateSlot } = require('../middleware/validate');
const {
  getAllSlots,
  getSlotById,
  createSlot,
  updateSlot,
  deleteSlot,
} = require('../controllers/slotsController');

const router = express.Router();

router.get('/', getAllSlots);
router.get('/:id', getSlotById);
router.post('/', validateSlot, createSlot);
router.put('/:id', updateSlot);
router.delete('/:id', deleteSlot);

module.exports = router;
