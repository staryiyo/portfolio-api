const express = require('express');
const logger = require('./middleware/logger');
const profileRoutes = require('./routes/profileRoutes');

const app = express();

app.use(express.json());
app.use(logger);

app.use('/api/profiles', profileRoutes);

app.use((req, res, next) => {
  res.status(404).json({ error: 'Route not found' });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  const status = err.status || err.statusCode || 500;
  res.status(status).json({
    error: status === 500 ? 'Internal Server Error' : err.message
  });
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});