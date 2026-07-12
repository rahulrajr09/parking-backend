const { slots } = require('../data/store');
const AppError = require('../utils/AppError');

// GET /slots?status=&type=
function getAllSlots(req, res) {
  const { status, type } = req.query;
  let result = slots;

  if (status) {
    result = result.filter((s) => s.status === status);
  }

  if (type) {
    result = result.filter((s) => s.type === type);
  }

  res.status(200).json({ success: true, data: result });
}

// GET /slots/:id
function getSlotById(req, res, next) {
  const slot = slots.find((s) => s.id === Number(req.params.id));

  if (!slot) {
    return next(new AppError('Slot not found', 404));
  }

  res.status(200).json({ success: true, data: slot });
}

module.exports = { getAllSlots, getSlotById };
