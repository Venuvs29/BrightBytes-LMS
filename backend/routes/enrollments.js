const express = require('express');
const pool = require('../config/db');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// POST /api/enrollments - Enroll in a course
router.post('/', authenticateToken, async (req, res) => {
    try {
        const { courseId } = req.body;
        const userId = req.user.userId;

        if (!courseId) {
            return res.status(400).json({ message: 'Course ID is required' });
        }

        // Check if already enrolled
        const [existing] = await pool.execute(
            'SELECT id FROM enrollments WHERE user_id = ? AND course_id = ?',
            [userId, courseId]
        );
        if (existing.length > 0) {
            return res.status(409).json({ message: 'Already enrolled in this course' });
        }

        // Check course exists
        const [courses] = await pool.execute('SELECT id, title FROM courses WHERE id = ?', [courseId]);
        if (courses.length === 0) {
            return res.status(404).json({ message: 'Course not found' });
        }

        await pool.execute(
            'INSERT INTO enrollments (user_id, course_id) VALUES (?, ?)',
            [userId, courseId]
        );

        res.status(201).json({
            message: 'Enrolled successfully',
            course: courses[0],
        });
    } catch (err) {
        console.error('Enrollment error:', err);
        res.status(500).json({ message: 'Error enrolling in course' });
    }
});

// GET /api/enrollments - Get my enrolled courses
router.get('/', authenticateToken, async (req, res) => {
    try {
        const userId = req.user.userId;

        const [enrollments] = await pool.execute(
            `SELECT e.id as enrollment_id, e.enrolled_at, e.completed_at,
              c.id, c.title, c.description, c.thumbnail, c.price, c.category
       FROM enrollments e
       JOIN courses c ON e.course_id = c.id
       WHERE e.user_id = ?
       ORDER BY e.enrolled_at DESC`,
            [userId]
        );

        // Get progress for each enrollment
        const enrollmentsWithProgress = await Promise.all(
            enrollments.map(async (enrollment) => {
                const [totalLessons] = await pool.execute(
                    `SELECT COUNT(*) as total FROM lessons l 
           JOIN sections s ON l.section_id = s.id 
           WHERE s.course_id = ?`,
                    [enrollment.id]
                );
                const [completedLessons] = await pool.execute(
                    `SELECT COUNT(*) as completed FROM lesson_progress lp
           JOIN lessons l ON lp.lesson_id = l.id
           JOIN sections s ON l.section_id = s.id
           WHERE s.course_id = ? AND lp.user_id = ? AND lp.completed = 1`,
                    [enrollment.id, userId]
                );

                const total = totalLessons[0].total;
                const completed = completedLessons[0].completed;
                const progress = total > 0 ? Math.round((completed / total) * 100) : 0;

                return { ...enrollment, progress, totalLessons: total, completedLessons: completed };
            })
        );

        res.json(enrollmentsWithProgress);
    } catch (err) {
        console.error('Get enrollments error:', err);
        res.status(500).json({ message: 'Error fetching enrollments' });
    }
});

// GET /api/enrollments/check/:courseId - Check if enrolled
router.get('/check/:courseId', authenticateToken, async (req, res) => {
    try {
        const userId = req.user.userId;
        const { courseId } = req.params;

        const [enrollment] = await pool.execute(
            'SELECT id, enrolled_at, completed_at FROM enrollments WHERE user_id = ? AND course_id = ?',
            [userId, courseId]
        );

        res.json({ enrolled: enrollment.length > 0, enrollment: enrollment[0] || null });
    } catch (err) {
        res.status(500).json({ message: 'Error checking enrollment' });
    }
});

module.exports = router;
