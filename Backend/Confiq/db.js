const Sequelize = require('sequelize');

// Use environment variables when available. Default to SQLite for local quick-start.
const DB_DIALECT = process.env.DB_DIALECT || 'sqlite';

let sequelize;

if (DB_DIALECT === 'mysql') {
  const DB_NAME = process.env.DB_NAME || 'zamato';
  const DB_USER = process.env.DB_USER || 'root';
  const DB_PASS = process.env.DB_PASS || '';
  const DB_HOST = process.env.DB_HOST || 'localhost';

  sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASS, {
    host: DB_HOST,
    dialect: 'mysql',
    logging: false,
  });
} else {
  // sqlite fallback (no external DB required)
  const storage = process.env.DB_STORAGE || './database.sqlite';
  sequelize = new Sequelize({
    dialect: 'sqlite',
    storage,
    logging: false,
  });
}

module.exports = sequelize;