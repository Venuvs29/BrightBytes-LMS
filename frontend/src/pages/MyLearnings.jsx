import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../api/axios';
import './MyLearnings.css';

export default function MyLearnings() {
    const [learnings, setLearnings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchLearnings();
    }, []);

    const fetchLearnings = async () => {
        try {
            const { data } = await api.get('/enrollments');
            setLearnings(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const thumbnailColors = [
        '#FFF7ED', '#EFF6FF', '#F0FDF4', '#FDF4FF', '#FFFBEB',
        '#F0F9FF', '#FFF1F2', '#F7FEE7', '#FAFAF9', '#ECFDF5',
        '#FEF2F2', '#F0FDFA', '#FFF7ED', '#EFF6FF', '#F5F3FF',
    ];
    const emojis = ['🐍', '☕', '🌐', '⚛️', '🟢', '🔄', '📊', '🤖', '🧠', '🔐', '☁️', '🐳', '🗃️', '🍃', '🎨'];

    if (loading) {
        return (
            <div className="page-container">
                <Navbar />
                <div className="main-content" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
                    <span className="spinner" style={{ width: 40, height: 40 }} />
                </div>
            </div>
        );
    }

    return (
        <div className="page-container">
            <Navbar />
            <div className="main-content">
                <div className="container">
                    <div className="learnings-header">
                        <h1>My Learnings</h1>
                        <p>Continue where you left off</p>
                    </div>

                    {learnings.length === 0 ? (
                        <div className="empty-learnings">
                            <div className="empty-icon">📚</div>
                            <h2>No courses yet!</h2>
                            <p>Enroll in a course to start your learning journey.</p>
                            <Link to="/courses" className="btn btn-orange btn-lg" style={{ marginTop: 20 }}>Browse Courses</Link>
                        </div>
                    ) : (
                        <div className="learnings-grid">
                            {learnings.map((course, idx) => (
                                <div key={course.id} className="learning-card card">
                                    <div className="learning-thumb" style={{ background: thumbnailColors[idx % thumbnailColors.length] }}>
                                        <div className="learning-emoji">{emojis[idx % emojis.length]}</div>
                                        {course.completed_at && (
                                            <div className="completed-badge">🏆 Completed</div>
                                        )}
                                    </div>
                                    <div className="learning-body">
                                        <div className="learning-category">{course.category}</div>
                                        <h3 className="learning-title">{course.title}</h3>
                                        <div className="progress-section">
                                            <div className="progress-meta">
                                                <span className="progress-label">Progress</span>
                                                <span className="progress-pct">{course.progress}%</span>
                                            </div>
                                            <div className="progress-container" style={{ height: 8, marginTop: 6 }}>
                                                <div className="progress-bar" style={{ width: `${course.progress}%` }} />
                                            </div>
                                            <div className="progress-detail">
                                                {course.completedLessons} / {course.totalLessons} lessons completed
                                            </div>
                                        </div>
                                        <div className="learning-footer">
                                            <span className="enrolled-date">
                                                Enrolled {new Date(course.enrolled_at).toLocaleDateString()}
                                            </span>
                                            <Link to={`/learn/${course.id}`} className="btn btn-orange btn-sm" id={`continue-btn-${course.id}`}>
                                                {course.progress === 0 ? 'Start' : course.progress === 100 ? '🏆 View Certificate' : '▶ Continue'}
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
