const express = require('express');
const { slots, getNextSlotId } = require('./data/store');

const app = express();
const PORT = process.env.PORT || 3000;

// Parses incoming JSON request bodies into req.body
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Parking API is running');
});

// GET all slots
app.get('/slots', (req, res) => {
  res.json(slots);
});

// GET a single slot by id (route parameter)
app.get('/slots/:id', (req, res) => {
  const slot = slots.find((s) => s.id === Number(req.params.id));

  if (!slot) {
    return res.status(404).json({ message: 'Slot not found' });
  }

  res.json(slot);
});

// CREATE a new slot
app.post('/slots', (req, res) => {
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

app.listen(PORT, () => {
  console.log(`Parking API listening on http://localhost:${PORT}`);
});
