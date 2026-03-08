import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import './Courses.css';

export default function Courses() {
    const [courses, setCourses] = useState([]);
    const [enrolledIds, setEnrolledIds] = useState(new Set());
    const [loading, setLoading] = useState(true);
    const [paymentModal, setPaymentModal] = useState(null);
    const [paying, setPaying] = useState(false);
    const [successMsg, setSuccessMsg] = useState('');
    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        fetchAll();
    }, []);

    const fetchAll = async () => {
        try {
            const [coursesRes, enrollmentsRes] = await Promise.all([
                api.get('/courses'),
                api.get('/enrollments'),
            ]);
            setCourses(coursesRes.data);
            setEnrolledIds(new Set(enrollmentsRes.data.map(e => e.id)));
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleEnroll = (course) => {
        if (enrolledIds.has(course.id)) {
            navigate(`/learn/${course.id}`);
            return;
        }
        if (course.price > 36) {
            setPaymentModal(course);
        } else {
            doEnroll(course.id);
        }
    };

    const doEnroll = async (courseId) => {
        try {
            await api.post('/enrollments', { courseId });
            setEnrolledIds(prev => new Set([...prev, courseId]));
            setPaymentModal(null);
            setSuccessMsg('🎉 Payment Successful! Course Enrolled Successfully.');
            setTimeout(() => {
                setSuccessMsg('');
                navigate('/my-learnings');
            }, 2500);
        } catch (err) {
            if (err.response?.status === 409) {
                setEnrolledIds(prev => new Set([...prev, courseId]));
                setPaymentModal(null);
            }
        }
    };

    const handlePayNow = async () => {
        if (!paymentModal) return;
        setPaying(true);
        await new Promise(r => setTimeout(r, 1500)); // Simulate payment
        await doEnroll(paymentModal.id);
        setPaying(false);
    };

    const thumbnailColors = [
        '#FFF7ED', '#EFF6FF', '#F0FDF4', '#FDF4FF', '#FFFBEB',
        '#F0F9FF', '#FFF1F2', '#F7FEE7', '#FAFAF9', '#ECFDF5',
        '#FEF2F2', '#F0FDFA', '#FFF7ED', '#EFF6FF', '#F5F3FF',
    ];

    if (loading) {
        return (
            <div className="page-container">
                <Navbar />
                <div className="main-content" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
                    <div><span className="spinner" style={{ width: 40, height: 40 }} /></div>
                </div>
            </div>
        );
    }

    return (
        <div className="page-container">
            <Navbar />
            <div className="main-content">
                {/* Success message */}
                {successMsg && (
                    <div className="success-banner">
                        {successMsg}
                    </div>
                )}

                <div className="container">
                    <div className="courses-page-header">
                        <h1>Course Catalog</h1>
                        <p>Expand your skills with our expert-crafted courses</p>
                    </div>

                    <div className="courses-grid">
                        {courses.map((course, idx) => {
                            const isEnrolled = enrolledIds.has(course.id);
                            return (
                                <div key={course.id} className="course-card card">
                                    <div className="course-thumb" style={{ background: thumbnailColors[idx % thumbnailColors.length] }}>
                                        {course.thumbnail ? (
                                            <img src={course.thumbnail} alt={course.title} onError={(e) => { e.target.style.display = 'none'; }} />
                                        ) : null}
                                        <div className="course-thumb-emoji">
                                            {['🐍', '☕', '🌐', '⚛️', '🟢', '🔄', '📊', '🤖', '🧠', '🔐', '☁️', '🐳', '🗃️', '🍃', '🎨'][idx % 15]}
                                        </div>
                                        <div className="course-category-badge">{course.category}</div>
                                        {isEnrolled && <div className="enrolled-badge">✓ Enrolled</div>}
                                    </div>
                                    <div className="course-card-body">
                                        <h3 className="course-card-title">{course.title}</h3>
                                        <p className="course-card-desc">{course.description}</p>
                                        <div className="course-card-footer">
                                            <span className="course-price">${parseFloat(course.price).toFixed(2)}</span>
                                            <button
                                                className={`btn ${isEnrolled ? 'btn-outline-blue' : 'btn-orange'} btn-sm`}
                                                onClick={() => handleEnroll(course)}
                                                id={`enroll-btn-${course.id}`}
                                            >
                                                {isEnrolled ? '▶ Continue' : 'Enroll Now'}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* PAYMENT MODAL */}
            {paymentModal && (
                <div className="modal-overlay" onClick={() => !paying && setPaymentModal(null)}>
                    <div className="modal-box payment-modal" onClick={e => e.stopPropagation()}>
                        <div className="payment-header">
                            <div className="logo">
                                <span className="logo-icon">BB</span>
                                <span><span className="logo-bright">Bright</span><span className="logo-bytes">Bytes</span></span>
                            </div>
                            <button className="modal-close" onClick={() => !paying && setPaymentModal(null)}>✕</button>
                        </div>
                        <h2 style={{ fontSize: 22, marginBottom: 20 }}>Complete Enrollment</h2>
                        <div className="payment-details">
                            <div className="payment-row">
                                <span>Student</span>
                                <strong>{user?.name}</strong>
                            </div>
                            <div className="payment-row">
                                <span>Course</span>
                                <strong>{paymentModal.title}</strong>
                            </div>
                            <div className="payment-row total">
                                <span>Total Amount</span>
                                <strong className="text-orange">${parseFloat(paymentModal.price).toFixed(2)}</strong>
                            </div>
                        </div>
                        <div className="payment-info">
                            🔒 Secure Checkout – Your payment information is encrypted
                        </div>
                        <button
                            className="btn btn-orange btn-lg"
                            style={{ width: '100%', justifyContent: 'center', marginTop: 8 }}
                            onClick={handlePayNow}
                            disabled={paying}
                            id="pay-now-btn"
                        >
                            {paying ? <><span className="spinner" style={{ width: 18, height: 18 }} /> Processing...</> : '💳 Pay Now'}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
