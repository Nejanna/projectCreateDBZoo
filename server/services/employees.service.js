const { poolPromise, sql } = require('../db');
const getAll = async () => {
    const pool = await poolPromise;
    const result = await pool.request().query(`
            SELECT 
            e.employee_id,
            e.name,
            e.salary,
            e.position,
            cs.weekday,
            cs.time,
            en.number AS enclosure_number,
            en.segment
        FROM employees e
        LEFT JOIN cleaningSchedule cs 
            ON e.cleaning_id = cs.cleaning_id
        LEFT JOIN enclosures en 
            ON cs.enclosure_id = en.enclosure_id;

    `);
  
    return result.recordset;
  };
  const createWithSchedule = async (data) => {
    console.log("CREATE SERVICE CALLED", data);
  
    const pool = await poolPromise;  
    const transaction = new sql.Transaction(pool);
    await transaction.begin();
  
    try {
      const request = new sql.Request(transaction);

        const schedule = await request
        .input("weekday", sql.VarChar, data.weekday)
        .input("time", sql.VarChar, data.time)
        .input("enclosure_id", sql.Int, data.enclosure_id)
        .query(`
          INSERT INTO cleaningSchedule (weekday, time, enclosure_id)
          OUTPUT INSERTED.cleaning_id
          VALUES (@weekday, @time, @enclosure_id)
        `);

        console.log("schedule inserted", schedule.recordset);

        const cleaning_id = schedule.recordset[0].cleaning_id;   
        const employee = await request
        .input("name", sql.VarChar, data.name)
        .input("position", sql.VarChar, data.position)
        .input("hire_date", sql.Date, data.hire_date)
        .input("salary", sql.Float, data.salary)
        .input("cleaning_id", sql.Int, cleaning_id)   
        .query(`
          INSERT INTO employees
          (name, position, hire_date, salary, cleaning_id)
          OUTPUT INSERTED.*
          VALUES
          (@name, @position, @hire_date, @salary, @cleaning_id)
        `);

  
      await transaction.commit();
      console.log("COMMIT DONE");
  
      return employee.recordset[0];
  
    } catch (err) {
      console.log("ERROR:", err);
      await transaction.rollback();
      throw err;
    }
  };

  const remove = async (id) => {
    const pool = await poolPromise;
    await pool.request()
      .input('id', sql.Int, id)
      .query(`
        DELETE FROM employees 
        WHERE employee_id = @id
      `);
  };

module.exports = {
    getAll,
    remove,  
    createWithSchedule
};

