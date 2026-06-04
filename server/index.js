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

// Allow all origins so Vercel can fetch the API without CORS errors
app.use(cors());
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
