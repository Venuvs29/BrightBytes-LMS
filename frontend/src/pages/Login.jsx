import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import './Auth.css';

export default function Login() {
    const [form, setForm] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const { data } = await api.post('/auth/login', form);
            login(data.user, data.accessToken, data.refreshToken);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            {/* LEFT - IMAGE */}
            <div className="auth-right">
                <div className="auth-right-image-container">
                    <img src="/login_student.png" alt="Student Learning" className="auth-hero-img" />
                    <div className="auth-image-overlay">
                        <div className="auth-overlay-content">
                            <h2 className="overlay-title">Your journey to <span className="text-orange">mastery</span> continues here.</h2>
                            <p className="overlay-text">
                                Access your courses, track your progress, and level up your skills.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* RIGHT - FORM */}
            <div className="auth-left">
                <div className="auth-form-container">
                    <Link to="/" className="logo auth-logo">
                        <span className="logo-icon">BB</span>
                        <span><span className="logo-bright">Bright</span><span className="logo-bytes">Bytes</span></span>
                    </Link>

                    <h1 className="auth-title">Welcome back</h1>
                    <p className="auth-subtitle">Sign in to continue your learning journey</p>

                    {error && <div className="alert alert-error">{error}</div>}

                    <form onSubmit={handleSubmit} className="auth-form">
                        <div className="form-group">
                            <label className="form-label">Email Address</label>
                            <input
                                type="email" name="email" className="form-input"
                                placeholder="you@example.com" value={form.email}
                                onChange={handleChange} required id="login-email"
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Password</label>
                            <input
                                type="password" name="password" className="form-input"
                                placeholder="••••••••" value={form.password}
                                onChange={handleChange} required id="login-password"
                            />
                        </div>
                        <button type="submit" className="btn btn-orange btn-lg auth-submit-btn" disabled={loading} id="login-btn">
                            {loading ? <><span className="spinner" style={{ width: 18, height: 18 }} /> Signing In...</> : 'Sign In'}
                        </button>
                    </form>

                    <p className="auth-switch">
                        Don't have an account? <Link to="/signup" className="text-orange" style={{ fontWeight: 600 }}>Sign Up</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
