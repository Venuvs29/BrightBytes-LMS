import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import './Auth.css';

export default function Signup() {
    const [form, setForm] = useState({
        name: '', email: '', password: '', confirmPassword: '',
        dob: '', gender: '', phone: '', profession: '',
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (form.password !== form.confirmPassword) {
            return setError('Passwords do not match');
        }
        if (form.password.length < 6) {
            return setError('Password must be at least 6 characters');
        }

        setLoading(true);
        try {
            const { data } = await api.post('/auth/signup', {
                name: form.name, email: form.email, password: form.password,
                dob: form.dob, gender: form.gender, phone: form.phone, profession: form.profession,
            });
            login(data.user, data.accessToken, data.refreshToken);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Signup failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            {/* LEFT - IMAGE */}
            <div className="auth-right">
                <div className="auth-right-image-container">
                    <img src="/signup_student.png" alt="Student Learning" className="auth-hero-img" />
                    <div className="auth-image-overlay">
                        <div className="auth-overlay-content">
                            <h2 className="overlay-title">Join thousands of <span className="text-orange">learners</span> today.</h2>
                            <p className="overlay-text">
                                Start your journey to mastery with project-based learning and expert mentorship.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* RIGHT - FORM */}
            <div className="auth-left" style={{ overflowY: 'auto' }}>
                <div className="auth-form-container">
                    <Link to="/" className="logo auth-logo">
                        <span className="logo-icon">BB</span>
                        <span><span className="logo-bright">Bright</span><span className="logo-bytes">Bytes</span></span>
                    </Link>
                    <h1 className="auth-title">Create your account</h1>
                    <p className="auth-subtitle">Join thousands of learners on BrightBytes</p>

                    {error && <div className="alert alert-error">{error}</div>}

                    <form onSubmit={handleSubmit} className="auth-form">
                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label">Full Name *</label>
                                <input type="text" name="name" className="form-input" placeholder="John Doe" value={form.name} onChange={handleChange} required id="signup-name" />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Email Address *</label>
                                <input type="email" name="email" className="form-input" placeholder="you@example.com" value={form.email} onChange={handleChange} required id="signup-email" />
                            </div>
                        </div>
                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label">Date of Birth</label>
                                <input type="date" name="dob" className="form-input" value={form.dob} onChange={handleChange} id="signup-dob" />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Gender</label>
                                <select name="gender" className="form-input" value={form.gender} onChange={handleChange} id="signup-gender">
                                    <option value="">Select gender</option>
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                    <option value="Other">Other</option>
                                    <option value="Prefer not to say">Prefer not to say</option>
                                </select>
                            </div>
                        </div>
                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label">Phone Number</label>
                                <input type="tel" name="phone" className="form-input" placeholder="+1 234 567 8900" value={form.phone} onChange={handleChange} id="signup-phone" />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Profession</label>
                                <input type="text" name="profession" className="form-input" placeholder="Software Engineer" value={form.profession} onChange={handleChange} id="signup-profession" />
                            </div>
                        </div>
                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label">Password *</label>
                                <input type="password" name="password" className="form-input" placeholder="Min. 6 characters" value={form.password} onChange={handleChange} required id="signup-password" />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Confirm Password *</label>
                                <input type="password" name="confirmPassword" className="form-input" placeholder="Repeat password" value={form.confirmPassword} onChange={handleChange} required id="signup-confirm" />
                            </div>
                        </div>
                        <button type="submit" className="btn btn-orange btn-lg auth-submit-btn" disabled={loading} id="signup-btn">
                            {loading ? <><span className="spinner" style={{ width: 18, height: 18 }} /> Creating Account...</> : 'Create Account'}
                        </button>
                    </form>

                    <p className="auth-switch">
                        Already have an account? <Link to="/login" className="text-orange" style={{ fontWeight: 600 }}>Sign In</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
