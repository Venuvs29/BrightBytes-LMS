const pool = require('../config/db');

const courses = [
    {
        title: 'Python Programming',
        description: 'Learn Python basics, data structures, and real-world programming.',
        thumbnail: 'https://img.icons8.com/?size=100&id=13441&format=png&color=000000',
        price: 49.99,
        category: 'Programming',
        sections: [
            {
                title: 'Python Fundamentals',
                lessons: [
                    { title: 'Introduction to Python', youtube_url: 'https://www.youtube.com/embed/rfscVS0vtbw', duration_mins: 28 },
                    { title: 'Variables and Data Types', youtube_url: 'https://www.youtube.com/embed/Z1Yd7upQsXY', duration_mins: 22 },
                    { title: 'Control Flow and Loops', youtube_url: 'https://www.youtube.com/embed/6iF8Xb7Z3wQ', duration_mins: 30 },
                ],
            },
            {
                title: 'Python Advanced',
                lessons: [
                    { title: 'Functions and Modules', youtube_url: 'https://www.youtube.com/embed/9Os0o3wzS_I', duration_mins: 25 },
                    { title: 'Data Structures', youtube_url: 'https://www.youtube.com/embed/W8KRzm-HUcc', duration_mins: 35 },
                    { title: 'File Handling', youtube_url: 'https://www.youtube.com/embed/Uh2ebFW8OYM', duration_mins: 20 },
                ],
            },
        ],
    },
    {
        title: 'Java Programming',
        description: 'Object-Oriented Programming, Java fundamentals, and application development.',
        thumbnail: 'https://img.icons8.com/?size=100&id=13679&format=png&color=000000',
        price: 59.99,
        category: 'Programming',
        sections: [
            {
                title: 'Java Basics',
                lessons: [
                    { title: 'Introduction to Java', youtube_url: 'https://www.youtube.com/embed/eIrMbAQSU34', duration_mins: 30 },
                    { title: 'Java OOP Concepts', youtube_url: 'https://www.youtube.com/embed/pTB0EiLXUC8', duration_mins: 28 },
                    { title: 'Java Collections', youtube_url: 'https://www.youtube.com/embed/GdAon80-0KA', duration_mins: 32 },
                ],
            },
            {
                title: 'Java Advanced',
                lessons: [
                    { title: 'Java Exception Handling', youtube_url: 'https://www.youtube.com/embed/1XAfapkBQjk', duration_mins: 22 },
                    { title: 'Java Streams and Lambda', youtube_url: 'https://www.youtube.com/embed/t1-YZ6bF-g0', duration_mins: 35 },
                ],
            },
        ],
    },
    {
        title: 'Web Development',
        description: 'Build responsive and interactive websites with HTML, CSS, and JavaScript.',
        thumbnail: 'https://img.icons8.com/?size=100&id=20909&format=png&color=000000',
        price: 44.99,
        category: 'Web',
        sections: [
            {
                title: 'HTML & CSS',
                lessons: [
                    { title: 'HTML Fundamentals', youtube_url: 'https://www.youtube.com/embed/qz0aGYrrlhU', duration_mins: 25 },
                    { title: 'CSS Styling', youtube_url: 'https://www.youtube.com/embed/1Rs2ND1ryYc', duration_mins: 30 },
                    { title: 'Responsive Design', youtube_url: 'https://www.youtube.com/embed/srvUrASNj0s', duration_mins: 28 },
                ],
            },
            {
                title: 'JavaScript',
                lessons: [
                    { title: 'JavaScript Basics', youtube_url: 'https://www.youtube.com/embed/hdI2bqOjy3c', duration_mins: 35 },
                    { title: 'DOM Manipulation', youtube_url: 'https://www.youtube.com/embed/5fb2aPlgoys', duration_mins: 28 },
                    { title: 'JavaScript ES6+', youtube_url: 'https://www.youtube.com/embed/NCwa_xi0Uuc', duration_mins: 32 },
                ],
            },
        ],
    },
    {
        title: 'React.js Development',
        description: 'Learn modern frontend development using React.',
        thumbnail: 'https://img.icons8.com/?size=100&id=123603&format=png&color=000000',
        price: 69.99,
        category: 'Web',
        sections: [
            {
                title: 'React Fundamentals',
                lessons: [
                    { title: 'Introduction to React', youtube_url: 'https://www.youtube.com/embed/bMknfKXIFA8', duration_mins: 32 },
                    { title: 'React Components & Props', youtube_url: 'https://www.youtube.com/embed/w7ejDZ8SWv8', duration_mins: 28 },
                    { title: 'React State & Hooks', youtube_url: 'https://www.youtube.com/embed/O6P86uwfdR0', duration_mins: 30 },
                ],
            },
            {
                title: 'React Advanced',
                lessons: [
                    { title: 'React Router', youtube_url: 'https://www.youtube.com/embed/Law7wfdg2NI', duration_mins: 25 },
                    { title: 'Context & useReducer', youtube_url: 'https://www.youtube.com/embed/5LrDIWkK_Bc', duration_mins: 35 },
                ],
            },
        ],
    },
    {
        title: 'Node.js Backend Development',
        description: 'Build APIs and backend applications using Node.js.',
        thumbnail: 'https://img.icons8.com/?size=100&id=54087&format=png&color=000000',
        price: 64.99,
        category: 'Backend',
        sections: [
            {
                title: 'Node.js Basics',
                lessons: [
                    { title: 'Introduction to Node.js', youtube_url: 'https://www.youtube.com/embed/TlB_eWDSMt4', duration_mins: 30 },
                    { title: 'Express.js Framework', youtube_url: 'https://www.youtube.com/embed/L72fhGm1tfE', duration_mins: 28 },
                    { title: 'RESTful APIs with Node', youtube_url: 'https://www.youtube.com/embed/vjf774RKrLc', duration_mins: 35 },
                ],
            },
            {
                title: 'Node.js Advanced',
                lessons: [
                    { title: 'Authentication with JWT', youtube_url: 'https://www.youtube.com/embed/mbsmsi7l3r4', duration_mins: 32 },
                    { title: 'MySQL with Node.js', youtube_url: 'https://www.youtube.com/embed/EN6Dx22cY5M', duration_mins: 28 },
                ],
            },
        ],
    },
    {
        title: 'Full Stack Web Development',
        description: 'Learn frontend + backend development together.',
        thumbnail: 'https://img.icons8.com/?size=100&id=21441&format=png&color=000000',
        price: 99.99,
        category: 'Full Stack',
        sections: [
            {
                title: 'Full Stack Fundamentals',
                lessons: [
                    { title: 'Full Stack Overview', youtube_url: 'https://www.youtube.com/embed/nu_pCVPKzTk', duration_mins: 25 },
                    { title: 'MERN Stack Setup', youtube_url: 'https://www.youtube.com/embed/7CqJlxBYj-M', duration_mins: 32 },
                    { title: 'Building REST APIs', youtube_url: 'https://www.youtube.com/embed/fgTGADljAeg', duration_mins: 38 },
                    { title: 'React + Node Integration', youtube_url: 'https://www.youtube.com/embed/w3vs4a03y3I', duration_mins: 35 },
                    { title: 'Deployment Basics', youtube_url: 'https://www.youtube.com/embed/l134cBAJCuc', duration_mins: 28 },
                ],
            },
        ],
    },
    {
        title: 'Data Structures and Algorithms',
        description: 'Improve problem-solving skills and coding interview preparation.',
        thumbnail: 'https://img.icons8.com/?size=100&id=103186&format=png&color=000000',
        price: 74.99,
        category: 'Computer Science',
        sections: [
            {
                title: 'Core Data Structures',
                lessons: [
                    { title: 'Arrays and Strings', youtube_url: 'https://www.youtube.com/embed/RBSGKlAvoiM', duration_mins: 30 },
                    { title: 'Linked Lists', youtube_url: 'https://www.youtube.com/embed/njTh_OwMljA', duration_mins: 28 },
                    { title: 'Trees and Graphs', youtube_url: 'https://www.youtube.com/embed/oSWTXtMglKE', duration_mins: 35 },
                    { title: 'Sorting Algorithms', youtube_url: 'https://www.youtube.com/embed/kgBjXUE_Nwc', duration_mins: 32 },
                ],
            },
        ],
    },
    {
        title: 'Machine Learning Fundamentals',
        description: 'Introduction to ML algorithms and data modeling.',
        thumbnail: 'https://img.icons8.com/?size=100&id=yjSFO4TGdYdb&format=png&color=000000',
        price: 89.99,
        category: 'AI/ML',
        sections: [
            {
                title: 'ML Basics',
                lessons: [
                    { title: 'Introduction to Machine Learning', youtube_url: 'https://www.youtube.com/embed/ukzFI9rgwfU', duration_mins: 35 },
                    { title: 'Linear Regression', youtube_url: 'https://www.youtube.com/embed/nk2CQITm_eo', duration_mins: 28 },
                    { title: 'Classification Algorithms', youtube_url: 'https://www.youtube.com/embed/pqNCD_5r0IU', duration_mins: 32 },
                    { title: 'Neural Networks Intro', youtube_url: 'https://www.youtube.com/embed/aircAruvnKk', duration_mins: 38 },
                ],
            },
        ],
    },
    {
        title: 'Artificial Intelligence Basics',
        description: 'Learn AI concepts and intelligent systems.',
        thumbnail: 'https://img.icons8.com/?size=100&id=sMKAGhZe3Vec&format=png&color=000000',
        price: 84.99,
        category: 'AI/ML',
        sections: [
            {
                title: 'AI Fundamentals',
                lessons: [
                    { title: 'Introduction to AI', youtube_url: 'https://www.youtube.com/embed/mJeNghZXtMo', duration_mins: 28 },
                    { title: 'Search Algorithms', youtube_url: 'https://www.youtube.com/embed/bZkzH5x0SKU', duration_mins: 30 },
                    { title: 'Natural Language Processing', youtube_url: 'https://www.youtube.com/embed/X2vAabgKiuM', duration_mins: 35 },
                    { title: 'Computer Vision Basics', youtube_url: 'https://www.youtube.com/embed/01sAkU_NvOY', duration_mins: 32 },
                ],
            },
        ],
    },
    {
        title: 'Cyber Security Fundamentals',
        description: 'Understand security threats and ethical hacking basics.',
        thumbnail: 'https://img.icons8.com/?size=100&id=DckHArF0XT9p&format=png&color=000000',
        price: 79.99,
        category: 'Security',
        sections: [
            {
                title: 'Security Basics',
                lessons: [
                    { title: 'Introduction to Cybersecurity', youtube_url: 'https://www.youtube.com/embed/inWWhr5tnEA', duration_mins: 30 },
                    { title: 'Network Security', youtube_url: 'https://www.youtube.com/embed/E03gh1huvW4', duration_mins: 28 },
                    { title: 'Ethical Hacking Basics', youtube_url: 'https://www.youtube.com/embed/3Kq1MIfTWCE', duration_mins: 35 },
                    { title: 'Web Application Security', youtube_url: 'https://www.youtube.com/embed/WtHnT73NaaQ', duration_mins: 32 },
                ],
            },
        ],
    },
    {
        title: 'Cloud Computing (AWS / Azure / GCP)',
        description: 'Learn how to deploy applications in the cloud.',
        thumbnail: 'https://img.icons8.com/?size=100&id=63777&format=png&color=000000',
        price: 94.99,
        category: 'Cloud',
        sections: [
            {
                title: 'Cloud Fundamentals',
                lessons: [
                    { title: 'Introduction to Cloud Computing', youtube_url: 'https://www.youtube.com/embed/M988_fsOSWo', duration_mins: 30 },
                    { title: 'AWS Fundamentals', youtube_url: 'https://www.youtube.com/embed/ubCNZFXmPo6', duration_mins: 35 },
                    { title: 'Cloud Deployment Strategies', youtube_url: 'https://www.youtube.com/embed/vI_1x1cFCJc', duration_mins: 28 },
                    { title: 'Serverless Architecture', youtube_url: 'https://www.youtube.com/embed/97q30JjEq9Y', duration_mins: 32 },
                ],
            },
        ],
    },
    {
        title: 'Docker & DevOps Basics',
        description: 'Learn containerization and CI/CD workflows.',
        thumbnail: 'https://img.icons8.com/?size=100&id=cdYUlRaag9G9&format=png&color=000000',
        price: 69.99,
        category: 'DevOps',
        sections: [
            {
                title: 'Docker & DevOps',
                lessons: [
                    { title: 'Introduction to Docker', youtube_url: 'https://www.youtube.com/embed/3c-iBn73dDE', duration_mins: 30 },
                    { title: 'Docker Compose', youtube_url: 'https://www.youtube.com/embed/HG6yIjZapSA', duration_mins: 28 },
                    { title: 'CI/CD with GitHub Actions', youtube_url: 'https://www.youtube.com/embed/scEDHsr3APg', duration_mins: 35 },
                    { title: 'Kubernetes Introduction', youtube_url: 'https://www.youtube.com/embed/X48VuDVv0do', duration_mins: 40 },
                ],
            },
        ],
    },
    {
        title: 'SQL & Database Management',
        description: 'Learn relational databases and SQL queries.',
        thumbnail: 'https://img.icons8.com/?size=100&id=qGUfLiYVYBO6&format=png&color=000000',
        price: 44.99,
        category: 'Database',
        sections: [
            {
                title: 'SQL Fundamentals',
                lessons: [
                    { title: 'Introduction to SQL', youtube_url: 'https://www.youtube.com/embed/HXV3zeQKqGY', duration_mins: 30 },
                    { title: 'SELECT Queries', youtube_url: 'https://www.youtube.com/embed/nWeW3sCmD2k', duration_mins: 25 },
                    { title: 'Joins and Relationships', youtube_url: 'https://www.youtube.com/embed/9yeOJ0ZMUYw', duration_mins: 32 },
                    { title: 'Database Design', youtube_url: 'https://www.youtube.com/embed/ztHopE5Wnpc', duration_mins: 28 },
                ],
            },
        ],
    },
    {
        title: 'MongoDB & NoSQL Databases',
        description: 'Learn modern database management systems.',
        thumbnail: 'https://img.icons8.com/?size=100&id=bosfkHB3BHBH&format=png&color=000000',
        price: 49.99,
        category: 'Database',
        sections: [
            {
                title: 'MongoDB Basics',
                lessons: [
                    { title: 'Introduction to MongoDB', youtube_url: 'https://www.youtube.com/embed/ofme2o29ngU', duration_mins: 28 },
                    { title: 'CRUD Operations', youtube_url: 'https://www.youtube.com/embed/-56x56UppqQ', duration_mins: 30 },
                    { title: 'Aggregation Framework', youtube_url: 'https://www.youtube.com/embed/A3jvoE0jGdE', duration_mins: 35 },
                    { title: 'MongoDB with Node.js', youtube_url: 'https://www.youtube.com/embed/fbYExfeFsI0', duration_mins: 32 },
                ],
            },
        ],
    },
    {
        title: 'UI/UX Design with Figma',
        description: 'Learn user interface design and user experience principles.',
        thumbnail: 'https://img.icons8.com/?size=100&id=zfHRZ6i1Wg0U&format=png&color=000000',
        price: 59.99,
        category: 'Design',
        sections: [
            {
                title: 'UI/UX Fundamentals',
                lessons: [
                    { title: 'Introduction to UI/UX Design', youtube_url: 'https://www.youtube.com/embed/c9Wg6Cb_YlU', duration_mins: 25 },
                    { title: 'Figma Basics', youtube_url: 'https://www.youtube.com/embed/FTFaQWZBqQ8', duration_mins: 30 },
                    { title: 'Design Systems', youtube_url: 'https://www.youtube.com/embed/EK-pHkc5EL4', duration_mins: 28 },
                    { title: 'Prototyping in Figma', youtube_url: 'https://www.youtube.com/embed/lTIeZ2ahEkQ', duration_mins: 32 },
                ],
            },
        ],
    },
];

async function seedDatabase() {
    try {
        console.log('🌱 Starting database seed...');

        // Check if already seeded
        const [existing] = await pool.execute('SELECT COUNT(*) as count FROM courses');
        if (existing[0].count > 0) {
            console.log('✅ Database already seeded. Skipping...');
            return;
        }

        for (const course of courses) {
            const { sections, ...courseData } = course;

            const [courseResult] = await pool.execute(
                'INSERT INTO courses (title, description, thumbnail, price, category) VALUES (?, ?, ?, ?, ?)',
                [courseData.title, courseData.description, courseData.thumbnail, courseData.price, courseData.category]
            );
            const courseId = courseResult.insertId;

            for (let si = 0; si < sections.length; si++) {
                const section = sections[si];
                const [sectionResult] = await pool.execute(
                    'INSERT INTO sections (course_id, title, order_num) VALUES (?, ?, ?)',
                    [courseId, section.title, si + 1]
                );
                const sectionId = sectionResult.insertId;

                for (let li = 0; li < section.lessons.length; li++) {
                    const lesson = section.lessons[li];
                    await pool.execute(
                        'INSERT INTO lessons (section_id, title, order_num, youtube_url, duration_mins) VALUES (?, ?, ?, ?, ?)',
                        [sectionId, lesson.title, li + 1, lesson.youtube_url, lesson.duration_mins]
                    );
                }
            }

            console.log(`✅ Seeded course: ${courseData.title}`);
        }

        console.log('🎉 Database seeded successfully!');
    } catch (err) {
        console.error('❌ Seed error:', err);
    }
}

seedDatabase().then(() => process.exit(0));
