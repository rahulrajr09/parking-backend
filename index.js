const express = require('express');
const slotsRouter = require('./routes/slots');
const vehiclesRouter = require('./routes/vehicles');
const errorHandler = require('./middleware/errorHandler');
const AppError = require('./utils/AppError');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Parking API is running');
});

app.use('/slots', slotsRouter);
app.use('/vehicles', vehiclesRouter);

// Catch-all for undefined routes
app.use((req, res, next) => {
  next(new AppError(`Route ${req.originalUrl} not found`, 404));
});

// Centralized error handler - must be registered last
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Parking API listening on http://localhost:${PORT}`);
});
