const express = require('express');
const pool = require('../config/db');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// GET /api/certificates/:courseId - Get certificate status
router.get('/:courseId', authenticateToken, async (req, res) => {
    try {
        const { courseId } = req.params;
        const userId = req.user.userId;

        // Get certificate
        const [cert] = await pool.execute(
            'SELECT * FROM certificates WHERE user_id = ? AND course_id = ?',
            [userId, courseId]
        );

        // Get user and course details
        const [user] = await pool.execute(
            'SELECT name, email FROM users WHERE id = ?',
            [userId]
        );
        const [course] = await pool.execute(
            'SELECT title FROM courses WHERE id = ?',
            [courseId]
        );

        if (cert.length === 0) {
            // Check progress
            const [totalResult] = await pool.execute(
                `SELECT COUNT(*) as total FROM lessons l 
         JOIN sections s ON l.section_id = s.id WHERE s.course_id = ?`,
                [courseId]
            );
            const [completedResult] = await pool.execute(
                `SELECT COUNT(*) as completed FROM lesson_progress lp
         JOIN lessons l ON lp.lesson_id = l.id
         JOIN sections s ON l.section_id = s.id
         WHERE s.course_id = ? AND lp.user_id = ? AND lp.completed = 1`,
                [courseId, userId]
            );

            return res.json({
                earned: false,
                progress: {
                    total: totalResult[0].total,
                    completed: completedResult[0].completed,
                },
                user: user[0],
                course: course[0],
            });
        }

        res.json({
            earned: true,
            certificate: cert[0],
            user: user[0],
            course: course[0],
        });
    } catch (err) {
        console.error('Certificate error:', err);
        res.status(500).json({ message: 'Error fetching certificate' });
    }
});

module.exports = router;
