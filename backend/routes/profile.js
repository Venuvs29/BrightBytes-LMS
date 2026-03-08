const express = require('express');
const multer = require('multer');
const path = require('path');
const pool = require('../config/db');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Multer setup for profile pictures
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'uploads/'),
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname);
        cb(null, `profile_${req.user.userId}_${Date.now()}${ext}`);
    },
});
const upload = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith('image/')) cb(null, true);
        else cb(new Error('Only image files allowed'), false);
    },
});

// GET /api/profile - Get profile
router.get('/', authenticateToken, async (req, res) => {
    try {
        const [users] = await pool.execute(
            'SELECT id, name, email, dob, gender, phone, profession, profile_pic, linkedin_url, github_url, created_at FROM users WHERE id = ?',
            [req.user.userId]
        );
        if (users.length === 0) return res.status(404).json({ message: 'User not found' });
        res.json(users[0]);
    } catch (err) {
        res.status(500).json({ message: 'Error fetching profile' });
    }
});

// PUT /api/profile - Update profile
router.put('/', authenticateToken, async (req, res) => {
    try {
        const { name, phone, profession, linkedin_url, github_url, dob, gender } = req.body;
        const userId = req.user.userId;

        await pool.execute(
            `UPDATE users SET name = ?, phone = ?, profession = ?, linkedin_url = ?, github_url = ?, dob = ?, gender = ?
       WHERE id = ?`,
            [name, phone, profession, linkedin_url, github_url, dob, gender, userId]
        );

        const [updated] = await pool.execute(
            'SELECT id, name, email, dob, gender, phone, profession, profile_pic, linkedin_url, github_url FROM users WHERE id = ?',
            [userId]
        );

        res.json({ message: 'Profile updated', user: updated[0] });
    } catch (err) {
        console.error('Update profile error:', err);
        res.status(500).json({ message: 'Error updating profile' });
    }
});

// POST /api/profile/picture - Upload profile picture
router.post('/picture', authenticateToken, upload.single('picture'), async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

        const picPath = `/uploads/${req.file.filename}`;
        await pool.execute(
            'UPDATE users SET profile_pic = ? WHERE id = ?',
            [picPath, req.user.userId]
        );

        res.json({ message: 'Profile picture updated', profile_pic: picPath });
    } catch (err) {
        console.error('Profile picture error:', err);
        res.status(500).json({ message: 'Error uploading profile picture' });
    }
});

module.exports = router;
