// In-memory "database" for the training project.
// Data resets every time the server restarts - that's fine for a lab.

let slots = [
  { id: 1, slotNumber: 'A1', floor: 1, type: 'car', status: 'available' },
  { id: 2, slotNumber: 'A2', floor: 1, type: 'car', status: 'occupied' },
  { id: 3, slotNumber: 'B1', floor: 2, type: 'bike', status: 'available' },
];

let vehicles = [];

let nextSlotId = 4;
let nextVehicleId = 1;

module.exports = {
  slots,
  vehicles,
  getNextSlotId: () => nextSlotId++,
  getNextVehicleId: () => nextVehicleId++,
};
