const express = require('express');
const pool = require('../config/db');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// GET /api/courses - Get all courses
router.get('/', async (req, res) => {
    try {
        const [courses] = await pool.execute(
            'SELECT id, title, description, thumbnail, price, category FROM courses ORDER BY id'
        );
        res.json(courses);
    } catch (err) {
        console.error('Get courses error:', err);
        res.status(500).json({ message: 'Error fetching courses' });
    }
});

// GET /api/courses/:id - Get single course with sections and lessons
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const [courses] = await pool.execute(
            'SELECT * FROM courses WHERE id = ?',
            [id]
        );
        if (courses.length === 0) {
            return res.status(404).json({ message: 'Course not found' });
        }

        const [sections] = await pool.execute(
            'SELECT * FROM sections WHERE course_id = ? ORDER BY order_num',
            [id]
        );

        const [lessons] = await pool.execute(
            `SELECT l.* FROM lessons l 
       JOIN sections s ON l.section_id = s.id 
       WHERE s.course_id = ? 
       ORDER BY s.order_num, l.order_num`,
            [id]
        );

        const sectionsWithLessons = sections.map(section => ({
            ...section,
            lessons: lessons.filter(l => l.section_id === section.id),
        }));

        res.json({ ...courses[0], sections: sectionsWithLessons });
    } catch (err) {
        console.error('Get course error:', err);
        res.status(500).json({ message: 'Error fetching course' });
    }
});

module.exports = router;
