/**
 * Main application entry point for the Express server.
 * Sets up middleware, routes, and error handling.
 */
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const errorHandler = require('./middleware/errorHandler');
const githubRouter = require('./routes/github');

const app = express();
const PORT = process.env.PORT || 3001;
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';

app.use(cors({ origin: CLIENT_URL }));
app.use(express.json());

// Basic health route
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/github', githubRouter);

app.use(errorHandler);

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;
