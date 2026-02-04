const { poolPromise, sql } = require('../db');

const getAll = async () => {
  const pool = await poolPromise;
  const result = await pool.request().query(`
    SELECT 
    e.event_id,
    e.name,
    e.data_time,
    e.description,
    en.number AS enclosure_number,
    en.segment
    FROM events e
    LEFT JOIN enclosures en 
      ON e.enclosure_id = en.enclosure_id
  `);
  return result.recordset;
};


const getById = async (id) => {
  const pool = await poolPromise;
  const result = await pool.request()
    .input('id', sql.Int, id)
    .query('SELECT * FROM events WHERE event_id = @id');

  return result.recordset[0];
};

const create = async (data) => {
  const pool = await poolPromise;
  await pool.request()
    .input('name', sql.NVarChar, data.name)
    .input('data_time', sql.Int, data.data_time)
    .input('enclosure_id', sql.Int, data.enclosure_id)
    .input('description', sql.Text, data.description)
    .query(`
      INSERT INTO events (name, data_time, enclosure_id, description)
      VALUES (@name, @data_time, @enclosure_id, @description)
    `);
};

const update = async (id, data) => {
  const pool = await poolPromise;

  await pool.request()
    .input('event_id', sql.Int, id)
    .input('name', sql.NVarChar, data.name)
    .input('data_time', sql.Date, data.data_time)
    .input('description', sql.NVarChar(sql.MAX), data.description)
    .input('enclosure_id', sql.Int, data.enclosure_id)
    .query(`
      UPDATE events
      SET 
        name = @name,
        data_time = @data_time,
        description = @description,
        enclosure_id = @enclosure_id
      WHERE event_id = @event_id
    `);
};


const remove = async (id) => {
  const pool = await poolPromise;
  await pool.request()
    .input('id', sql.Int, id)
    .query(`
    DELETE FROM events
    WHERE event_id = @id
    `);
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove
};