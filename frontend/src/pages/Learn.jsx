import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Certificate from '../components/Certificate';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import './Learn.css';

export default function Learn() {
    const { courseId } = useParams();
    const { user } = useAuth();
    const navigate = useNavigate();

    const [course, setCourse] = useState(null);
    const [allLessons, setAllLessons] = useState([]);
    const [currentLesson, setCurrentLesson] = useState(null);
    const [completedIds, setCompletedIds] = useState(new Set());
    const [progress, setProgress] = useState(0);
    const [totalLessons, setTotalLessons] = useState(0);
    const [courseCompleted, setCourseCompleted] = useState(false);
    const [certData, setCertData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [videoWatched, setVideoWatched] = useState(false);
    const [markingComplete, setMarkingComplete] = useState(false);
    const [showCert, setShowCert] = useState(false);
    const videoRef = useRef(null);
    const playerRef = useRef(null);

    useEffect(() => {
        fetchAll();
    }, [courseId]);

    const fetchAll = async () => {
        try {
            const [courseRes, progressRes] = await Promise.all([
                api.get(`/courses/${courseId}`),
                api.get(`/progress/${courseId}`),
            ]);

            const courseData = courseRes.data;
            setCourse(courseData);

            // Flatten lessons in order
            const lessons = [];
            courseData.sections.forEach(section => {
                section.lessons.forEach(lesson => {
                    lessons.push({ ...lesson, sectionTitle: section.title });
                });
            });
            setAllLessons(lessons);
            setTotalLessons(lessons.length);

            const prog = progressRes.data;
            setCompletedIds(new Set(prog.completedLessonIds));
            setProgress(prog.progress);
            setCourseCompleted(prog.courseCompleted);

            // Start from first incomplete lesson (resume)
            const startLesson = prog.firstIncompleteLesson
                ? lessons.find(l => l.id === prog.firstIncompleteLesson.id) || lessons[0]
                : lessons[0];
            setCurrentLesson(startLesson);

            // Fetch certificate if completed
            if (prog.courseCompleted) {
                const certRes = await api.get(`/certificates/${courseId}`);
                setCertData(certRes.data);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const selectLesson = (lesson, idx) => {
        // Check if lesson is unlocked (prev completed or first)
        const isUnlocked = idx === 0 || completedIds.has(allLessons[idx - 1]?.id);
        if (!isUnlocked) return;
        setCurrentLesson(lesson);
        setVideoWatched(false);
    };

    const handleMarkComplete = async () => {
        if (!currentLesson || completedIds.has(currentLesson.id) || markingComplete) return;
        setMarkingComplete(true);
        try {
            const { data } = await api.post('/progress/complete', {
                lessonId: currentLesson.id,
                courseId: parseInt(courseId),
            });
            const newCompleted = new Set([...completedIds, currentLesson.id]);
            setCompletedIds(newCompleted);
            setProgress(data.progress);
            if (data.courseCompleted) {
                setCourseCompleted(true);
                const certRes = await api.get(`/certificates/${courseId}`);
                setCertData(certRes.data);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setMarkingComplete(false);
        }
    };

    const goToLesson = (direction) => {
        const idx = allLessons.findIndex(l => l.id === currentLesson?.id);
        const nextIdx = idx + direction;
        if (nextIdx >= 0 && nextIdx < allLessons.length) {
            selectLesson(allLessons[nextIdx], nextIdx);
        }
    };

    const currentIdx = allLessons.findIndex(l => l.id === currentLesson?.id);
    const isCompleted = currentLesson && completedIds.has(currentLesson.id);
    const nextLessonUnlocked = currentLesson && (isCompleted || videoWatched);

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

    if (!course) {
        return (
            <div className="page-container">
                <Navbar />
                <div className="main-content" style={{ textAlign: 'center', padding: 80 }}>
                    <h2>Course not found.</h2>
                    <button className="btn btn-orange" onClick={() => navigate('/courses')} style={{ marginTop: 16 }}>Back to Courses</button>
                </div>
            </div>
        );
    }

    return (
        <div className="page-container">
            <Navbar />
            <div className="main-content learn-layout">
                {/* LESSON SIDEBAR */}
                <div className="lesson-sidebar">
                    <div className="sidebar-header">
                        <button className="back-btn" onClick={() => navigate('/my-learnings')}>← My Learnings</button>
                        <h2 className="sidebar-course-title">{course.title}</h2>
                        <div className="sidebar-progress">
                            <div className="sidebar-progress-meta">
                                <span>Progress</span>
                                <span className="text-orange" style={{ fontWeight: 700 }}>{progress}%</span>
                            </div>
                            <div className="progress-container" style={{ height: 6, marginTop: 6 }}>
                                <div className="progress-bar" style={{ width: `${progress}%` }} />
                            </div>
                        </div>
                    </div>

                    <div className="lesson-list">
                        {course.sections.map((section, si) => (
                            <div key={section.id} className="section-group">
                                <div className="section-label">{section.title}</div>
                                {section.lessons.map((lesson, li) => {
                                    const globalIdx = allLessons.findIndex(l => l.id === lesson.id);
                                    const done = completedIds.has(lesson.id);
                                    const isActive = currentLesson?.id === lesson.id;
                                    const unlocked = globalIdx === 0 || completedIds.has(allLessons[globalIdx - 1]?.id);

                                    return (
                                        <div
                                            key={lesson.id}
                                            className={`lesson-item ${isActive ? 'active' : ''} ${done ? 'done' : ''} ${!unlocked ? 'locked' : ''}`}
                                            onClick={() => selectLesson(lesson, globalIdx)}
                                            id={`lesson-item-${lesson.id}`}
                                        >
                                            <div className="lesson-icon">
                                                {done ? '✓' : !unlocked ? '🔒' : '▶'}
                                            </div>
                                            <div className="lesson-info">
                                                <div className="lesson-name">{lesson.title}</div>
                                                <div className="lesson-meta">{lesson.duration_mins} min</div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        ))}
                    </div>
                </div>

                {/* MAIN VIDEO AREA */}
                <div className="video-area">
                    {currentLesson && (
                        <>
                            <div className="video-header">
                                <div>
                                    <div className="video-section-label">{currentLesson.sectionTitle}</div>
                                    <h2 className="video-lesson-title">{currentLesson.title}</h2>
                                </div>
                                <div className="video-nav-btns">
                                    <button
                                        className="btn btn-outline-orange btn-sm"
                                        onClick={() => goToLesson(-1)}
                                        disabled={currentIdx === 0}
                                    >← Previous</button>

                                    {isCompleted ? (
                                        <button
                                            className="btn btn-blue btn-sm"
                                            onClick={() => goToLesson(1)}
                                            disabled={currentIdx === allLessons.length - 1}
                                        >Next →</button>
                                    ) : (
                                        <button
                                            className="btn btn-orange btn-sm"
                                            onClick={handleMarkComplete}
                                            disabled={markingComplete}
                                        >
                                            {markingComplete ? '...' : '✓ Mark Complete'}
                                        </button>
                                    )}
                                </div>
                            </div>

                            <div className="video-wrapper">
                                <iframe
                                    src={`${currentLesson.youtube_url}?rel=0&modestbranding=1&autoplay=0`}
                                    title={currentLesson.title}
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                    className="video-iframe"
                                    onLoad={() => setVideoWatched(true)}
                                />
                            </div>

                            <div className="video-footer">
                                <div className="lesson-status">
                                    {isCompleted ? (
                                        <span className="badge badge-green">✓ Lesson Completed</span>
                                    ) : (
                                        <span className="badge badge-gray">📹 {currentLesson.duration_mins} min lesson</span>
                                    )}
                                    <span className="lesson-position">
                                        Lesson {currentIdx + 1} of {totalLessons}
                                    </span>
                                </div>

                                {!isCompleted && (
                                    <div className="complete-hint">
                                        Watch the video and click <strong>"✓ Mark Complete"</strong> to unlock the next lesson.
                                    </div>
                                )}

                                {isCompleted && currentIdx < allLessons.length - 1 && (
                                    <div className="next-lesson-banner">
                                        🎉 Great job! <button className="btn btn-orange btn-sm" onClick={() => goToLesson(1)}>Next Lesson →</button>
                                    </div>
                                )}
                            </div>
                        </>
                    )}

                    {/* CERTIFICATE SECTION */}
                    <div className="certificate-section">
                        <div className={`cert-card ${courseCompleted ? 'unlocked' : 'locked'}`}>
                            {!courseCompleted ? (
                                <>
                                    <div className="cert-lock-icon">🔒</div>
                                    <h3 className="cert-title">Certificate Locked</h3>
                                    <p className="cert-desc">Complete all {totalLessons} lessons to unlock your certificate</p>
                                    <div className="cert-progress-info">
                                        <span>{completedIds.size} / {totalLessons} lessons completed</span>
                                        <div className="progress-container" style={{ height: 6, marginTop: 8 }}>
                                            <div className="progress-bar" style={{ width: `${progress}%` }} />
                                        </div>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <div className="cert-unlock-icon">🏆</div>
                                    <h3 className="cert-title">Certificate Earned!</h3>
                                    <p className="cert-desc">Congratulations! You've completed <strong>{course.title}</strong></p>
                                    <div className="cert-btns">
                                        <button className="btn btn-orange" onClick={() => setShowCert(true)} id="view-cert-btn">
                                            👁 View Certificate
                                        </button>
                                        {certData && (
                                            <Certificate
                                                studentName={certData.user?.name || user?.name}
                                                courseName={course.title}
                                                completionDate={certData.certificate?.issued_at}
                                                downloadOnly
                                            />
                                        )}
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* CERTIFICATE MODAL */}
            {showCert && certData && (
                <div className="modal-overlay" onClick={() => setShowCert(false)}>
                    <div className="cert-modal-box" onClick={e => e.stopPropagation()}>
                        <button className="modal-close-btn" onClick={() => setShowCert(false)}>✕ Close</button>
                        <Certificate
                            studentName={certData.user?.name || user?.name}
                            courseName={course.title}
                            completionDate={certData.certificate?.issued_at}
                        />
                    </div>
                </div>
            )}
        </div>
    );
}
