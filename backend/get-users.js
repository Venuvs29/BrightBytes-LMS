const pool = require('./config/db');

async function listAllUsers() {
    console.log('--- BrightBytes: Total Registered Students ---');
    try {
        const [users] = await pool.execute(
            'SELECT id, name, email, profession, created_at FROM users ORDER BY created_at DESC'
        );

        if (users.length === 0) {
            console.log('No students registered yet.');
        } else {
            console.table(users);
            console.log(`Total Students: ${users.length}`);
        }
        process.exit(0);
    } catch (err) {
        console.error('❌ Error fetching students:', err.message);
        process.exit(1);
    }
}

listAllUsers();
