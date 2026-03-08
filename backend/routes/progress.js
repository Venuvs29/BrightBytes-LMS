const express = require('express');
const pool = require('../config/db');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// POST /api/progress/complete - Mark a lesson as completed
router.post('/complete', authenticateToken, async (req, res) => {
    try {
        const { lessonId, courseId } = req.body;
        const userId = req.user.userId;

        if (!lessonId || !courseId) {
            return res.status(400).json({ message: 'lessonId and courseId are required' });
        }

        // Verify enrolled
        const [enrollment] = await pool.execute(
            'SELECT id FROM enrollments WHERE user_id = ? AND course_id = ?',
            [userId, courseId]
        );
        if (enrollment.length === 0) {
            return res.status(403).json({ message: 'Not enrolled in this course' });
        }

        // Verify lesson belongs to course
        const [lesson] = await pool.execute(
            `SELECT l.id, l.order_num, s.order_num as section_order FROM lessons l 
       JOIN sections s ON l.section_id = s.id 
       WHERE l.id = ? AND s.course_id = ?`,
            [lessonId, courseId]
        );
        if (lesson.length === 0) {
            return res.status(404).json({ message: 'Lesson not found in this course' });
        }

        // Upsert progress
        await pool.execute(
            `INSERT INTO lesson_progress (user_id, lesson_id, completed, completed_at) 
       VALUES (?, ?, 1, NOW())
       ON DUPLICATE KEY UPDATE completed = 1, completed_at = NOW()`,
            [userId, lessonId]
        );

        // Check if all lessons completed
        const [totalLessons] = await pool.execute(
            `SELECT COUNT(*) as total FROM lessons l 
       JOIN sections s ON l.section_id = s.id WHERE s.course_id = ?`,
            [courseId]
        );
        const [completedLessons] = await pool.execute(
            `SELECT COUNT(*) as completed FROM lesson_progress lp
       JOIN lessons l ON lp.lesson_id = l.id
       JOIN sections s ON l.section_id = s.id
       WHERE s.course_id = ? AND lp.user_id = ? AND lp.completed = 1`,
            [courseId, userId]
        );

        const total = totalLessons[0].total;
        const completed = completedLessons[0].completed;
        const progress = total > 0 ? Math.round((completed / total) * 100) : 0;
        const courseCompleted = completed >= total;

        // Mark course as completed
        if (courseCompleted) {
            await pool.execute(
                'UPDATE enrollments SET completed_at = NOW() WHERE user_id = ? AND course_id = ? AND completed_at IS NULL',
                [userId, courseId]
            );

            // Create certificate record if not exists
            const [certExists] = await pool.execute(
                'SELECT id FROM certificates WHERE user_id = ? AND course_id = ?',
                [userId, courseId]
            );
            if (certExists.length === 0) {
                await pool.execute(
                    'INSERT INTO certificates (user_id, course_id) VALUES (?, ?)',
                    [userId, courseId]
                );
            }
        }

        res.json({ message: 'Progress saved', progress, total, completed, courseCompleted });
    } catch (err) {
        console.error('Progress error:', err);
        res.status(500).json({ message: 'Error saving progress' });
    }
});

// GET /api/progress/:courseId - Get progress for a course
router.get('/:courseId', authenticateToken, async (req, res) => {
    try {
        const { courseId } = req.params;
        const userId = req.user.userId;

        const [completedLessons] = await pool.execute(
            `SELECT lp.lesson_id, lp.completed, lp.completed_at 
       FROM lesson_progress lp
       JOIN lessons l ON lp.lesson_id = l.id
       JOIN sections s ON l.section_id = s.id
       WHERE s.course_id = ? AND lp.user_id = ? AND lp.completed = 1`,
            [courseId, userId]
        );

        const [totalResult] = await pool.execute(
            `SELECT COUNT(*) as total FROM lessons l 
       JOIN sections s ON l.section_id = s.id WHERE s.course_id = ?`,
            [courseId]
        );

        const [allLessons] = await pool.execute(
            `SELECT l.id, l.title, l.order_num, l.youtube_url, l.duration_mins, 
              s.id as section_id, s.title as section_title, s.order_num as section_order
       FROM lessons l 
       JOIN sections s ON l.section_id = s.id 
       WHERE s.course_id = ? 
       ORDER BY s.order_num, l.order_num`,
            [courseId]
        );

        const completedIds = new Set(completedLessons.map(l => l.lesson_id));
        const total = totalResult[0].total;
        const completed = completedLessons.length;
        const progress = total > 0 ? Math.round((completed / total) * 100) : 0;

        // Find first incomplete lesson (for resume)
        const firstIncomplete = allLessons.find(l => !completedIds.has(l.id));

        res.json({
            progress,
            total,
            completed,
            completedLessonIds: [...completedIds],
            firstIncompleteLesson: firstIncomplete || null,
            courseCompleted: completed >= total,
        });
    } catch (err) {
        console.error('Get progress error:', err);
        res.status(500).json({ message: 'Error fetching progress' });
    }
});

module.exports = router;
