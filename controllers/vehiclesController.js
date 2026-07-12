const { slots, vehicles, getNextVehicleId } = require('../data/store');
const AppError = require('../utils/AppError');

// GET /vehicles?status=
function getAllVehicles(req, res) {
  const { status } = req.query;
  let result = vehicles;

  if (status) {
    result = result.filter((v) => v.status === status);
  }

  res.status(200).json({ success: true, data: result });
}

// POST /vehicles/entry
function vehicleEntry(req, res, next) {
  const { vehicleNumber, slotId } = req.body;

  const slot = slots.find((s) => s.id === Number(slotId));

  if (!slot) {
    return next(new AppError('Slot not found', 404));
  }

  if (slot.status === 'occupied') {
    return next(new AppError('Slot is already occupied', 400));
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
  res.status(201).json({ success: true, data: entry });
}

// PUT /vehicles/exit/:id
function vehicleExit(req, res, next) {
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
}

module.exports = { getAllVehicles, vehicleEntry, vehicleExit };
