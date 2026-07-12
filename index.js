const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Parking API is running');
});

app.listen(PORT, () => {
  console.log(`Parking API listening on http://localhost:${PORT}`);
});
