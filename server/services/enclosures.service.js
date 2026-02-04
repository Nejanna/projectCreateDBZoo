const { poolPromise } = require("../db");

const getAll = async () => {
  const pool = await poolPromise;
  const result = await pool.request().query(`
    SELECT enclosure_id, number, segment
    FROM enclosures
  `);
  return result.recordset;
};

module.exports = {
  getAll
};

