const pool = require('./config/db');

async function inspect() {
    try {
        const [rows] = await pool.query('SHOW TABLES');
        console.log('--- TABLES ---');
        console.log(rows);

        for (const row of rows) {
            const tableName = Object.values(row)[0];
            const [createTable] = await pool.query(`SHOW CREATE TABLE \`${tableName}\``);
            console.log(`\n--- CREATE TABLE ${tableName} ---`);
            console.log(createTable[0]['Create Table']);
        }
    } catch (err) {
        console.error(err);
    } finally {
        process.exit(0);
    }
}

inspect();
