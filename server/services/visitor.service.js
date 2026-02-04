const { poolPromise, sql } = require('../db');

const getAll = async () => {
  const pool = await poolPromise;
  const result = await pool.request()
    .query('SELECT * FROM visitors');
  return result.recordset;
};

const getById = async (id) => {
  const pool = await poolPromise;
  const result = await pool.request()
    .input('id', sql.Int, id)
    .query('SELECT * FROM visitors WHERE visitor_id = @id');

  return result.recordset[0];
};

const create = async (data) => {
  const pool = await poolPromise;
  await pool.request()
    .input('name', sql.NVarChar, data.name)
    .input('email', sql.NVarChar, data.email)
    .input('phone', sql.NVarChar, data.phone)
    .query(`
      INSERT INTO visitors (name, email, phone)
      VALUES (@name, @email, @phone)
    `);
};

const update = async (id, data) => {
  const pool = await poolPromise;
  await pool.request()
    .input('id', sql.Int, id)
    .input('name', sql.NVarChar, data.name)
    .input('email', sql.NVarChar, data.email)
    .input('phone', sql.NVarChar, data.phone)
    .query(`
      UPDATE visitors
      SET name = @name,
          email = @email,
          phone = @phone
      WHERE visitor_id = @id
    `);
};

const remove = async (id) => {
  const pool = await poolPromise;
  await pool.request()
    .input('id', sql.Int, id)
    .query('DELETE FROM visitors WHERE visitor_id = @id');
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
};
