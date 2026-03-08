import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Home.css';

const courseList = [
    { title: 'Python Programming', desc: 'Learn Python basics, data structures, and real-world programming.' },
    { title: 'Java Programming', desc: 'Object-Oriented Programming, Java fundamentals, and application development.' },
    { title: 'Web Development (HTML, CSS, JavaScript)', desc: 'Build responsive and interactive websites.' },
    { title: 'React.js Development', desc: 'Learn modern frontend development using React.' },
    { title: 'Node.js Backend Development', desc: 'Build APIs and backend applications using Node.js.' },
    { title: 'Full Stack Web Development', desc: 'Learn frontend + backend development together.' },
    { title: 'Data Structures and Algorithms', desc: 'Improve problem-solving skills and coding interview preparation.' },
    { title: 'Machine Learning Fundamentals', desc: 'Introduction to ML algorithms and data modeling.' },
    { title: 'Artificial Intelligence Basics', desc: 'Learn AI concepts and intelligent systems.' },
    { title: 'Cyber Security Fundamentals', desc: 'Understand security threats and ethical hacking basics.' },
    { title: 'Cloud Computing (AWS / Azure / GCP)', desc: 'Learn how to deploy applications in the cloud.' },
    { title: 'Docker & DevOps Basics', desc: 'Learn containerization and CI/CD workflows.' },
    { title: 'SQL & Database Management', desc: 'Learn relational databases and SQL queries.' },
    { title: 'MongoDB & NoSQL Databases', desc: 'Learn modern database management systems.' },
    { title: 'UI/UX Design with Figma', desc: 'Learn user interface design and user experience principles.' },
];

export default function Home() {
    const { isAuthenticated, user } = useAuth();
    return (
        <div className="home-page">
            {/* TOP NAV */}
            <header className="home-header">
                <div className="home-header-inner">
                    <div className="logo">
                        <span className="logo-icon">BB</span>
                        <span><span className="logo-bright">Bright</span><span className="logo-bytes">Bytes</span></span>
                    </div>
                    <div className="home-auth-btns">
                        {isAuthenticated ? (
                            <>
                                <Link to="/dashboard" className="btn btn-outline-orange btn-sm">Dashboard</Link>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="btn btn-outline-orange btn-sm">Sign In</Link>
                                <Link to="/signup" className="btn btn-orange btn-sm">Sign Up</Link>
                            </>
                        )}
                    </div>
                </div>
            </header>

            {/* HERO */}
            <section className="home-hero">
                <div className="hero-content">
                    <div className="hero-text">
                        <div className="hero-badge">🚀 Start Learning Today</div>
                        <h1 className="hero-title">
                            Welcome to <span className="text-orange">Bright</span><span className="text-blue">Bytes</span>
                        </h1>
                        <p className="hero-quote">
                            "Every expert was once a beginner. Start your learning journey today." 🚀
                        </p>
                        <p className="hero-sub">
                            Master modern technology with structured courses, expert video lessons, and a certificate upon completion.
                        </p>
                        <div className="hero-cta">
                            {isAuthenticated ? (
                                <div style={{ display: 'flex', gap: '15px' }}>
                                    <Link to="/dashboard" className="btn btn-orange btn-lg">Go to Dashboard</Link>
                                </div>
                            ) : (
                                <>
                                    <Link to="/signup" className="btn btn-orange btn-lg">Get Started Free</Link>
                                    <Link to="/login" className="btn btn-outline-blue btn-lg">Sign In</Link>
                                </>
                            )}
                        </div>
                        <div className="hero-stats">
                            <div className="stat"><strong>15+</strong><span>Courses</span></div>
                            <div className="stat-divider"></div>
                            <div className="stat"><strong>100+</strong><span>Video Lessons</span></div>
                            <div className="stat-divider"></div>
                            <div className="stat"><strong>Free</strong><span>Certificates</span></div>
                        </div>
                    </div>
                    <div className="hero-image">
                        <div className="hero-illustration">
                            <svg viewBox="0 0 400 380" fill="none" xmlns="http://www.w3.org/2000/svg">
                                {/* Person */}
                                <ellipse cx="200" cy="350" rx="120" ry="18" fill="#f3f4f6" />
                                {/* Body - yellow hoodie */}
                                <rect x="145" y="200" width="110" height="120" rx="20" fill="#FBBF24" />
                                {/* Hoodie pocket */}
                                <rect x="175" y="260" width="50" height="35" rx="8" fill="#F59E0B" />
                                {/* Hoodie hood part */}
                                <path d="M155 210 Q200 185 245 210" stroke="#F59E0B" strokeWidth="8" fill="none" />
                                {/* Arm left - holding book */}
                                <path d="M145 220 Q110 240 105 280" stroke="#FBBF24" strokeWidth="22" strokeLinecap="round" />
                                {/* Arm right */}
                                <path d="M255 220 Q290 240 295 280" stroke="#FBBF24" strokeWidth="22" strokeLinecap="round" />
                                {/* Legs */}
                                <rect x="163" y="310" width="30" height="40" rx="10" fill="#374151" />
                                <rect x="207" y="310" width="30" height="40" rx="10" fill="#374151" />
                                {/* Shoes */}
                                <ellipse cx="178" cy="350" rx="22" ry="10" fill="#1a1a1a" />
                                <ellipse cx="222" cy="350" rx="22" ry="10" fill="#1a1a1a" />
                                {/* Head */}
                                <circle cx="200" cy="165" r="48" fill="#FBBF24" />
                                <circle cx="200" cy="165" r="42" fill="#F5CBA7" />
                                {/* Hair */}
                                <path d="M160 145 Q200 110 240 145 Q240 120 200 118 Q160 120 160 145Z" fill="#1a1a1a" />
                                {/* Glasses */}
                                <rect x="174" y="162" width="22" height="14" rx="6" fill="none" stroke="#3B82F6" strokeWidth="2.5" />
                                <rect x="204" y="162" width="22" height="14" rx="6" fill="none" stroke="#3B82F6" strokeWidth="2.5" />
                                <line x1="196" y1="169" x2="204" y2="169" stroke="#3B82F6" strokeWidth="2" />
                                <line x1="152" y1="169" x2="174" y2="169" stroke="#3B82F6" strokeWidth="2" />
                                <line x1="226" y1="169" x2="248" y2="169" stroke="#3B82F6" strokeWidth="2" />
                                {/* Eyes */}
                                <circle cx="185" cy="169" r="4" fill="#333" />
                                <circle cx="215" cy="169" r="4" fill="#333" />
                                {/* Smile */}
                                <path d="M188 182 Q200 192 212 182" stroke="#333" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                                {/* Book in hands */}
                                <rect x="100" y="255" width="65" height="48" rx="4" fill="#3B82F6" />
                                <rect x="103" y="258" width="30" height="42" rx="2" fill="#2563eb" />
                                <line x1="133" y1="259" x2="133" y2="301" stroke="#1d4ed8" strokeWidth="1" />
                                <rect x="108" y="265" width="20" height="2" rx="1" fill="#93c5fd" />
                                <rect x="108" y="272" width="20" height="2" rx="1" fill="#93c5fd" />
                                <rect x="108" y="279" width="15" height="2" rx="1" fill="#93c5fd" />
                                <rect x="136" y="265" width="20" height="2" rx="1" fill="#93c5fd" />
                                <rect x="136" y="272" width="20" height="2" rx="1" fill="#93c5fd" />
                                <rect x="136" y="279" width="12" height="2" rx="1" fill="#93c5fd" />
                                {/* Floating elements */}
                                <circle cx="320" cy="120" r="12" fill="#FFF7ED" stroke="#F97316" strokeWidth="2" />
                                <text x="320" y="125" textAnchor="middle" fontSize="12">⭐</text>
                                <circle cx="80" cy="150" r="12" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="2" />
                                <text x="80" y="155" textAnchor="middle" fontSize="12">📚</text>
                                <circle cx="340" cy="200" r="10" fill="#F0FDF4" stroke="#22c55e" strokeWidth="2" />
                                <text x="340" y="205" textAnchor="middle" fontSize="10">✓</text>
                                <circle cx="60" cy="240" r="10" fill="#FFF7ED" stroke="#F97316" strokeWidth="2" />
                                <text x="60" y="245" textAnchor="middle" fontSize="10">🎓</text>
                            </svg>
                        </div>
                    </div>
                </div>
            </section>

            {/* COURSES LIST */}
            <section className="home-courses">
                <div className="container">
                    <h2 className="courses-title">Explore Our Courses</h2>
                    <p className="courses-subtitle">Choose from our wide range of technology courses</p>
                    <div className="courses-list">
                        {courseList.map((course, idx) => (
                            <div key={idx} className="course-list-item">
                                <div className="course-item-dot"></div>
                                <div>
                                    <div className="course-item-title">{course.title}</div>
                                    <div className="course-item-desc">{course.desc}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="home-cta-bottom">
                        <Link to="/signup" className="btn btn-orange btn-lg">Start Learning Now →</Link>
                    </div>
                </div>
            </section>

            {/* FOOTER */}
            <footer className="home-footer">
                <div className="container">
                    <div className="logo" style={{ justifyContent: 'center', marginBottom: 8 }}>
                        <span className="logo-icon">BB</span>
                        <span><span className="logo-bright">Bright</span><span className="logo-bytes">Bytes</span></span>
                    </div>
                    <p style={{ color: 'var(--color-gray-500)', fontSize: 14 }}>
                        © 2024 BrightBytes Learning Platform. All rights reserved.
                    </p>
                </div>
            </footer>
        </div>
    );
}
