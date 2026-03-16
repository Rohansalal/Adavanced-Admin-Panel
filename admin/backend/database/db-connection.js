const mysql = require('mysql2/promise');
const { Sequelize } = require('sequelize');
const path = require('path');
const fs = require('fs');
const logger = require('../utils/logger');

// MySQL configuration
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'admin_panel'
};

console.log('Database Configuration:');
console.log(`Dialect: mysql`);
console.log(`Host: ${dbConfig.host}`);
console.log(`Database: ${dbConfig.database}`);

// Create MySQL connection pool
const pool = mysql.createPool({
  host: dbConfig.host,
  user: dbConfig.user,
  password: dbConfig.password,
  database: dbConfig.database,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Create Sequelize instance for ORM operations
const sequelize = new Sequelize(
  dbConfig.database,
  dbConfig.user,
  dbConfig.password,
  {
    host: dbConfig.host,
    dialect: 'mysql',
    logging: (msg) => logger.debug(msg),
    pool: {
      max: 10,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  }
);

// Test the connection
async function testConnection() {
  try {
    // Test raw connection
    const connection = await pool.getConnection();
    connection.release();
    
    // Test Sequelize connection
    await sequelize.authenticate();
    
    logger.info('Database connection established successfully.');
    return true;
  } catch (error) {
    logger.error('Database connection failed:', error);
    return false;
  }
}

// Execute query with parameters using raw SQL
async function query(sql, params = []) {
  try {
    const [results] = await pool.execute(sql, params);
    return results;
  } catch (error) {
    logger.error('Query error:', error);
    throw error;
  }
}

module.exports = {
  sequelize,
  pool,
  query,
  testConnection
}; 