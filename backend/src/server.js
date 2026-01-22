const express = require('express');
const cors = require('cors');
const { port, nodeEnv } = require('./config/env');
const initDatabase = require('./utils/db-init');
const errorHandler = require('./middleware/errorHandler');

// Import routes
const authRoutes = require('./routes/auth.routes');
const snippetRoutes = require('./routes/snippets.routes');
const projectRoutes = require('./routes/projects.routes');

// Initialize database
initDatabase();

// Create Express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'SaveSnip API is running!' });
});

app.use('/api/auth', authRoutes);
app.use('/api/snippets', snippetRoutes);
app.use('/api/projects', projectRoutes);

// Error handler (must be last)
app.use(errorHandler);

// Start server
app.listen(port, () => {
  console.log(`Server running in ${nodeEnv} mode on port ${port}`);
});

module.exports = app;
