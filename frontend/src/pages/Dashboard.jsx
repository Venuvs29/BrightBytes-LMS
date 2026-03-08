import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import './Dashboard.css';

export default function Dashboard() {
    const { user } = useAuth();

    return (
        <div className="page-container">
            <Navbar />
            <div className="main-content">
                <div className="dashboard-hero">
                    <div className="container">
                        <div className="dashboard-hero-inner">
                            <div className="dashboard-text">
                                <div className="welcome-badge">👋 Welcome back!</div>
                                <h1 className="dashboard-title">
                                    Hello, <span className="text-orange">{user?.name?.split(' ')[0]}</span>!
                                </h1>
                                <p className="dashboard-subtitle">
                                    Ready to continue your learning journey? Pick up where you left off or explore new courses.
                                </p>
                                <div className="dashboard-quote">
                                    "Every expert was once a beginner. Start your learning journey today." 🚀
                                </div>
                                <div className="dashboard-actions">
                                    <Link to="/courses" className="btn btn-orange btn-lg">Browse Courses</Link>
                                    <Link to="/my-learnings" className="btn btn-outline-blue btn-lg">My Learnings</Link>
                                </div>
                            </div>
                            <div className="dashboard-illustration">
                                <svg viewBox="0 0 380 380" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    {/* Floor shadow */}
                                    <ellipse cx="190" cy="355" rx="130" ry="15" fill="#f3f4f6" />
                                    {/* Body - Yellow hoodie */}
                                    <rect x="135" y="205" width="120" height="118" rx="24" fill="#FBBF24" />
                                    {/* Hoodie details */}
                                    <path d="M165 218 Q190 200 215 218" stroke="#F59E0B" strokeWidth="6" fill="none" strokeLinecap="round" />
                                    {/* Pocket */}
                                    <rect x="163" y="265" width="54" height="38" rx="10" fill="#F59E0B" />
                                    {/* Arms */}
                                    <path d="M135 230 Q95 255 90 295" stroke="#FBBF24" strokeWidth="26" strokeLinecap="round" />
                                    <path d="M255 230 Q295 255 300 295" stroke="#FBBF24" strokeWidth="26" strokeLinecap="round" />
                                    {/* Books in left arm */}
                                    <rect x="60" y="270" width="55" height="42" rx="5" fill="#3B82F6" />
                                    <rect x="64" y="274" width="24" height="36" rx="2" fill="#2563eb" />
                                    <rect x="60" y="280" width="55" height="36" rx="5" fill="#60a5fa" />
                                    <rect x="60" y="288" width="55" height="30" rx="5" fill="#93c5fd" />
                                    <rect x="65" y="294" width="18" height="2" rx="1" fill="#3B82F6" />
                                    <rect x="65" y="300" width="14" height="2" rx="1" fill="#3B82F6" />
                                    {/* Right hand open */}
                                    <ellipse cx="298" cy="308" rx="16" ry="14" fill="#FBBF24" />
                                    {/* Legs */}
                                    <rect x="155" y="313" width="32" height="42" rx="12" fill="#374151" />
                                    <rect x="195" y="313" width="32" height="42" rx="12" fill="#374151" />
                                    {/* Shoes */}
                                    <ellipse cx="171" cy="355" rx="24" ry="10" fill="#1a1a1a" />
                                    <ellipse cx="211" cy="355" rx="24" ry="10" fill="#1a1a1a" />
                                    {/* Head */}
                                    <circle cx="190" cy="168" r="52" fill="#FBBF24" />
                                    <circle cx="190" cy="168" r="44" fill="#F5CBA7" />
                                    {/* Hair */}
                                    <path d="M148 153 Q190 112 232 153 Q230 126 190 122 Q150 126 148 153Z" fill="#1a1a1a" />
                                    {/* Glasses */}
                                    <rect x="163" y="165" width="26" height="17" rx="7" fill="none" stroke="#3B82F6" strokeWidth="2.5" />
                                    <rect x="197" y="165" width="26" height="17" rx="7" fill="none" stroke="#3B82F6" strokeWidth="2.5" />
                                    <line x1="189" y1="173" x2="197" y2="173" stroke="#3B82F6" strokeWidth="2.5" />
                                    <line x1="140" y1="173" x2="163" y2="173" stroke="#3B82F6" strokeWidth="2.5" />
                                    <line x1="223" y1="173" x2="246" y2="173" stroke="#3B82F6" strokeWidth="2.5" />
                                    {/* Eyes */}
                                    <circle cx="176" cy="174" r="5" fill="#333" />
                                    <circle cx="210" cy="174" r="5" fill="#333" />
                                    {/* Smile */}
                                    <path d="M178 188 Q190 200 202 188" stroke="#333" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                                    {/* Floating bubbles */}
                                    <circle cx="320" cy="100" r="28" fill="#FFF7ED" stroke="#F97316" strokeWidth="2" />
                                    <text x="312" y="107" fontSize="18">🎓</text>
                                    <circle cx="60" cy="130" r="24" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="2" />
                                    <text x="50" y="138" fontSize="18">📚</text>
                                    <circle cx="340" cy="200" r="20" fill="#F0FDF4" stroke="#22c55e" strokeWidth="2" />
                                    <text x="330" y="208" fontSize="16">⭐</text>
                                    <circle cx="50" cy="220" r="18" fill="#FFF7ED" stroke="#F97316" strokeWidth="2" />
                                    <text x="42" y="227" fontSize="14">💡</text>
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>

                {/* QUICK STATS */}
                <div className="container">
                    <div className="dashboard-quick-links">
                        <Link to="/courses" className="quick-link-card">
                            <div className="quick-link-icon" style={{ background: '#FFF7ED', color: 'var(--color-orange)' }}>📚</div>
                            <div className="quick-link-text">
                                <strong>Browse Courses</strong>
                                <span>Explore 15+ courses</span>
                            </div>
                            <span className="quick-link-arrow">→</span>
                        </Link>
                        <Link to="/my-learnings" className="quick-link-card">
                            <div className="quick-link-icon" style={{ background: '#EFF6FF', color: 'var(--color-blue)' }}>🎯</div>
                            <div className="quick-link-text">
                                <strong>My Learnings</strong>
                                <span>Track your progress</span>
                            </div>
                            <span className="quick-link-arrow">→</span>
                        </Link>
                        <Link to="/profile" className="quick-link-card">
                            <div className="quick-link-icon" style={{ background: '#F0FDF4', color: '#16a34a' }}>👤</div>
                            <div className="quick-link-text">
                                <strong>My Profile</strong>
                                <span>Manage your account</span>
                            </div>
                            <span className="quick-link-arrow">→</span>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
