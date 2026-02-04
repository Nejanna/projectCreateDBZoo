const sql = require('mssql')

const config = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  server: `${process.env.DB_SERVER}\\${process.env.DB_INSTANCE_NAME}`,
  database: process.env.DB_DATABASE,
  options: {
    encrypt: false,
    trustServerCertificate: true
  }
}

sql.connect(config)

console.log('CONFIG:', config);

const poolPromise = new sql.ConnectionPool(config)
  .connect()
  .then(pool => {
    console.log('✅ MSSQL connected');
    return pool;
  })
  .catch(err => {
    console.error('❌ MSSQL connection error:', err);
  });

module.exports = { sql, poolPromise };


