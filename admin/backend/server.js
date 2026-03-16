/**
 * E-commerce Admin Panel API Server
 */
const express = require('express');
const cors = require('cors');
const path = require('path');
const dotenv = require('dotenv');
const helmet = require('helmet');
const compression = require('compression');
const morgan = require('morgan');
const fs = require('fs');

// Load environment variables
dotenv.config();

// Import database connection
const { sequelize, testConnection } = require('./database/connection');

// Import logger
const logger = require('./utils/logger');

// Import models
const db = require('./models');

// Import routes
const apiRoutes = require('./routes/api/v1');

// Initialize Express app
const app = express();

// Middlewares
app.use(helmet()); // Security headers
app.use(compression()); // Compress responses
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files
app.use('/uploads', express.static(path.join(__dirname, 'storage/uploads')));

// Logging
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
} else {
  // Create logs directory if it doesn't exist
  const logsDir = path.join(__dirname, 'storage', 'logs');
  if (!fs.existsSync(logsDir)) {
    fs.mkdirSync(logsDir, { recursive: true });
  }

  // Create write stream for access logs
  const accessLogStream = fs.createWriteStream(
    path.join(logsDir, 'access.log'),
    { flags: 'a' }
  );

  app.use(morgan('combined', { stream: accessLogStream }));
}

// API routes
app.use('/api/v1', apiRoutes);

// Default route
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to E-commerce Admin Panel API',
    version: '1.0.0'
  });
});

// Test database connection and start server
async function startServer() {
  try {
    // Test database connection first
    const connected = await testConnection();
    
    if (!connected) {
      console.error('Failed to connect to database. Server will not start.');
      process.exit(1);
    }
    
    // If we got here, database connection is successful
    console.log('Database connection successful');
    
    // Sync all models to create tables if they don't exist
    console.log('Synchronizing database models...');
    await db.sequelize.sync({ force: false, alter: true });
    console.log('Database synchronized successfully!');
    
    // Choose a port that is not in use
    const PORT = process.env.PORT || 5000;
    
    const server = app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
    
    // Handle server errors
    server.on('error', (error) => {
      if (error.code === 'EADDRINUSE') {
        console.error(`Port ${PORT} is already in use. Trying port ${PORT + 1}`);
        setTimeout(() => {
          server.close();
          app.listen(PORT + 1, () => {
            console.log(`Server running on port ${PORT + 1}`);
          });
        }, 1000);
      } else {
        console.error('Server error:', error);
      }
    });
    
    // Handle process termination
    process.on('SIGTERM', () => {
      console.info('SIGTERM signal received. Closing server.');
      server.close(() => {
        console.log('Server closed.');
        process.exit(0);
      });
    });
    
    process.on('SIGINT', () => {
      console.info('SIGINT signal received. Closing server.');
      server.close(() => {
        console.log('Server closed.');
        process.exit(0);
      });
    });
    
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}

// Start the server
startServer();

// Error handling middleware
app.use((err, req, res, next) => {
  logger.error(`${err.stack}`);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
});

// Handle 404
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'API endpoint not found'
  });
});

// Export app for testing
module.exports = app;