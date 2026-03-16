/**
 * Database connection
 * Handles database connections using Sequelize
 */
const { Sequelize } = require('sequelize');
const path = require('path');
const config = require('../config/database');
const logger = require('../utils/logger');

// Check if using SQLite
const useSqlite = process.env.USE_SQLITE === 'true' || config.dialect === 'sqlite';

// Log the database configuration
console.log('Database Configuration:');
console.log(`Dialect: ${config.dialect}`);
if (useSqlite) {
  const storagePath = path.join(__dirname, '..', 'database.sqlite');
  console.log(`Storage: ${storagePath}`);
} else {
  console.log(`Host: ${config.host}`);
  console.log(`Port: ${config.port}`);
  console.log(`Database: ${config.database}`);
  console.log(`Username: ${config.username}`);
  console.log(`Password: ${config.password ? '******' : 'None'}`);
}

// Create Sequelize instance
let sequelize;

if (useSqlite) {
  const storagePath = path.join(__dirname, '..', 'database.sqlite');
  sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: storagePath,
    logging: config.logging ? console.log : false,
    define: {
      underscored: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      ...config.define
    }
  });
} else {
  sequelize = new Sequelize(
    config.database,
    config.username,
    config.password,
    {
      host: config.host,
      port: config.port,
      dialect: config.dialect,
      logging: config.logging ? console.log : false,
      pool: config.pool,
      define: {
        underscored: true,
        timestamps: true,
        createdAt: 'created_at',
        updatedAt: 'updated_at',
        ...config.define
      },
      dialectOptions: config.dialectOptions
    }
  );
}

// Test connection function
const testConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connection has been established successfully.');
    return true;
  } catch (error) {
    console.error('Unable to connect to the database:', error);
    return false;
  }
};

module.exports = {
  sequelize,
  testConnection,
  Sequelize
};