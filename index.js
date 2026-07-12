const express = require('express');
const slotsRouter = require('./routes/slots');
const vehiclesRouter = require('./routes/vehicles');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Parking API is running');
});

app.use('/slots', slotsRouter);
app.use('/vehicles', vehiclesRouter);

app.listen(PORT, () => {
  console.log(`Parking API listening on http://localhost:${PORT}`);
});
