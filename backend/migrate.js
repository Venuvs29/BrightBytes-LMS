const pool = require('./config/db');

async function runMigrations() {
  const conn = await pool.getConnection();
  try {
    console.log('🔧 Cleaning and Running migrations on Aiven MySQL...');

    await conn.execute('SET FOREIGN_KEY_CHECKS = 0');

    // List of ALL possible tables to clear (including legacy ones found)
    const tablesToDrop = [
      'refresh_tokens', 'video_progress', 'videos', 'subjects',
      'certificates', 'lesson_progress', 'enrollments', 'lessons', 'sections', 'courses', 'users'
    ];

    for (const t of tablesToDrop) {
      await conn.execute(`DROP TABLE IF EXISTS \`${t}\``);
      console.log(`  Dropped ${t}`);
    }

    await conn.execute('SET FOREIGN_KEY_CHECKS = 1');

    // 1. users
    await conn.execute(`
      CREATE TABLE users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL UNIQUE,
        password_hash VARCHAR(255) NOT NULL,
        dob DATE,
        gender VARCHAR(20),
        phone VARCHAR(20),
        profession VARCHAR(100),
        profile_pic VARCHAR(500),
        linkedin_url VARCHAR(500),
        github_url VARCHAR(500),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);
    console.log('✅ Created users table');

    // 2. courses
    await conn.execute(`
      CREATE TABLE courses (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        description TEXT,
        thumbnail VARCHAR(500),
        price DECIMAL(10, 2) DEFAULT 0,
        category VARCHAR(100),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);
    console.log('✅ Created courses table');

    // 3. sections
    await conn.execute(`
      CREATE TABLE sections (
        id INT AUTO_INCREMENT PRIMARY KEY,
        course_id INT NOT NULL,
        title VARCHAR(255) NOT NULL,
        order_num INT DEFAULT 1
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);
    console.log('✅ Created sections table');

    // 4. lessons
    await conn.execute(`
      CREATE TABLE lessons (
        id INT AUTO_INCREMENT PRIMARY KEY,
        section_id INT NOT NULL,
        title VARCHAR(255) NOT NULL,
        order_num INT DEFAULT 1,
        youtube_url VARCHAR(500) NOT NULL,
        duration_mins INT DEFAULT 0
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);
    console.log('✅ Created lessons table');

    // 5. enrollments
    await conn.execute(`
      CREATE TABLE enrollments (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        course_id INT NOT NULL,
        enrolled_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        completed_at TIMESTAMP NULL,
        UNIQUE KEY unique_enrollment (user_id, course_id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);
    console.log('✅ Created enrollments table');

    // 6. lesson_progress
    await conn.execute(`
      CREATE TABLE lesson_progress (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        lesson_id INT NOT NULL,
        completed TINYINT(1) DEFAULT 0,
        completed_at TIMESTAMP NULL,
        UNIQUE KEY unique_progress (user_id, lesson_id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);
    console.log('✅ Created lesson_progress table');

    // 7. certificates
    await conn.execute(`
      CREATE TABLE certificates (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        course_id INT NOT NULL,
        issued_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        UNIQUE KEY unique_certificate (user_id, course_id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);
    console.log('✅ Created certificates table');

    console.log('\n🎉 All database tables created successfully!');
  } catch (err) {
    console.error('❌ Migration error:', err.message);
  } finally {
    conn.release();
    process.exit(0);
  }
}

runMigrations();
