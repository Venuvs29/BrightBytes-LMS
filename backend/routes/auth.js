const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/db');
const { sendWelcomeEmail } = require('../utils/email');
require('dotenv').config();

const router = express.Router();

const generateTokens = (userId, email, isAdmin) => {
    const accessToken = jwt.sign(
        { userId, email, isAdmin: !!isAdmin },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN }
    );
    const refreshToken = jwt.sign(
        { userId, email, isAdmin: !!isAdmin },
        process.env.JWT_REFRESH_SECRET,
        { expiresIn: process.env.JWT_REFRESH_EXPIRES_IN }
    );
    return { accessToken, refreshToken };
};

// POST /api/auth/signup
router.post('/signup', async (req, res) => {
    try {
        const { name, email, password, dob, gender, phone, profession } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: 'Name, email, and password are required' });
        }

        // Check if user already exists
        const [existing] = await pool.execute('SELECT id FROM users WHERE email = ?', [email]);
        if (existing.length > 0) {
            return res.status(409).json({ message: 'Email already registered' });
        }

        // Hash password
        const passwordHash = await bcrypt.hash(password, 12);

        // Insert user
        const [result] = await pool.execute(
            `INSERT INTO users (name, email, password_hash, dob, gender, phone, profession) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [name, email, passwordHash, dob || null, gender || null, phone || null, profession || null]
        );

        const userId = result.insertId;
        const { accessToken, refreshToken } = generateTokens(userId, email, false);

        // Send welcome email (non-blocking)
        sendWelcomeEmail(email, name).catch(console.error);

        res.status(201).json({
            message: 'Account created successfully',
            accessToken,
            refreshToken,
            user: { id: userId, name, email, phone, profession, gender, dob, is_admin: false },
        });
    } catch (err) {
        console.error('Signup error:', err);
        res.status(500).json({ message: 'Server error during signup' });
    }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password are required' });
        }

        const [users] = await pool.execute(
            'SELECT id, name, email, password_hash, phone, profession, gender, dob, profile_pic, linkedin_url, github_url, is_admin FROM users WHERE email = ?',
            [email]
        );

        if (users.length === 0) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        const user = users[0];
        const isValid = await bcrypt.compare(password, user.password_hash);

        if (!isValid) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        const { accessToken, refreshToken } = generateTokens(user.id, user.email, user.is_admin);

        res.json({
            message: 'Login successful',
            accessToken,
            refreshToken,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                profession: user.profession,
                gender: user.gender,
                dob: user.dob,
                profile_pic: user.profile_pic,
                linkedin_url: user.linkedin_url,
                github_url: user.github_url,
            },
        });
    } catch (err) {
        console.error('Login error:', err);
        res.status(500).json({ message: 'Server error during login' });
    }
});

// POST /api/auth/refresh
router.post('/refresh', async (req, res) => {
    try {
        const { refreshToken } = req.body;
        if (!refreshToken) return res.status(401).json({ message: 'Refresh token required' });

        const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
        const { accessToken, refreshToken: newRefreshToken } = generateTokens(decoded.userId, decoded.email, decoded.isAdmin);

        res.json({ accessToken, refreshToken: newRefreshToken });
    } catch (err) {
        res.status(403).json({ message: 'Invalid refresh token' });
    }
});

// POST /api/auth/logout
router.post('/logout', (req, res) => {
    res.json({ message: 'Logged out successfully' });
});

module.exports = router;
