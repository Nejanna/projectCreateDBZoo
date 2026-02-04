const { poolPromise, sql } = require('../db');

const getAll = async () => {
  const pool = await poolPromise;
  const result = await pool.request().query(`
    SELECT 
    a.animal_id,
    a.name,
    a.species,
    a.data_birth,
    a.description,
    en.number AS enclosure_number,
    en.segment
    FROM animals a
    LEFT JOIN enclosures en 
      ON a.enclosure_id = en.enclosure_id
  `);
  return result.recordset;
};


const getById = async (id) => {
  const pool = await poolPromise;
  const result = await pool.request()
    .input('id', sql.Int, id)
    .query('SELECT * FROM animals WHERE animal_id = @id');

  return result.recordset[0];
};

const create = async (data) => {
  const pool = await poolPromise;
  await pool.request()
    .input('name', sql.NVarChar, data.name)
    .input('species', sql.NVarChar, data.species)
    .input('data_birth', sql.Int, data.data_birth)
    .input('enclosure_id', sql.Int, data.enclosure_id)
    .input('description', sql.Text, data.description)
    .query(`
      INSERT INTO animals (name, species, data_birth, enclosure_id, description)
      VALUES (@name, @species, @data_birth, @enclosure_id, @description)
    `);
};

const update = async (id, data) => {
  const pool = await poolPromise;

  await pool.request()
    .input('animal_id', sql.Int, id)
    .input('name', sql.NVarChar, data.name)
    .input('species', sql.NVarChar, data.species)
    .input('data_birth', sql.Date, data.date_birth)
    .input('description', sql.NVarChar(sql.MAX), data.description)
    .input('enclosure_id', sql.Int, data.enclosure_id)
    .query(`
      UPDATE animals
      SET 
        name = @name,
        species = @species,
        data_birth = @data_birth,
        description = @description,
        enclosure_id = @enclosure_id
      WHERE animal_id = @animal_id
    `);
};


const remove = async (id) => {
  const pool = await poolPromise;
  await pool.request()
    .input('id', sql.Int, id)
    .query(`
    DELETE FROM animals
    WHERE animal_id = @id
    `);
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove
};
