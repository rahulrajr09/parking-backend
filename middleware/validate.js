const AppError = require('../utils/AppError');

function validateSlot(req, res, next) {
  const { slotNumber, floor, type } = req.body;

  if (!slotNumber || !floor || !type) {
    return next(
      new AppError('slotNumber, floor and type are required', 400)
    );
  }

  if (!['car', 'bike'].includes(type)) {
    return next(new AppError('type must be either "car" or "bike"', 400));
  }

  next();
}

function validateVehicleEntry(req, res, next) {
  const { vehicleNumber, slotId } = req.body;

  if (!vehicleNumber || !slotId) {
    return next(new AppError('vehicleNumber and slotId are required', 400));
  }

  next();
}

module.exports = { validateSlot, validateVehicleEntry };
