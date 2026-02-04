require('dotenv').config();

const express = require('express');
const cors = require('cors');
const sql = require('mssql');
const dbConfig = require('./db');
const routes = require('./routes');
const PORT = process.env.PORT || 5000;

const app = express();
app.use(cors());          // дозвіл запити з браузера
app.use(express.json());
app.use('/api', routes);

const start = async () => {
  try {
    await sql.connect(dbConfig);
    console.log('✅ Connected to MSSQL');

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error(' Server start error:', error);
    process.exit(1);
  }
};
const { poolPromise } = require('./db');

poolPromise.then(pool => {
console.log('DB_SERVER:', process.env.DB_SERVER);
console.log('DB_INSTANCE_NAME:', process.env.DB_INSTANCE_NAME);
console.log('DB_DATABASE:', process.env.DB_DATABASE);
console.log('DB_USER:', process.env.DB_USER);
console.log('DB_PASSWORD:', process.env.DB_PASSWORD);
start();

process.on('SIGINT', async () => {
  console.log('Shutting down server...');
  await sql.close();
  process.exit(0);
});
});
