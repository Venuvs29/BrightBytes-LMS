import React, { useState, useEffect, useRef } from 'react';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import './Profile.css';

export default function Profile() {
    const { user, updateUser } = useAuth();
    const [form, setForm] = useState({
        name: '', email: '', phone: '', profession: '', dob: '', gender: '', linkedin_url: '', github_url: '',
    });
    const [profilePic, setProfilePic] = useState(null);
    const [picPreview, setPicPreview] = useState('');
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [uploadingPic, setUploadingPic] = useState(false);
    const [msg, setMsg] = useState('');
    const [error, setError] = useState('');
    const fileRef = useRef(null);

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const { data } = await api.get('/profile');
            setForm({
                name: data.name || '',
                email: data.email || '',
                phone: data.phone || '',
                profession: data.profession || '',
                dob: data.dob ? data.dob.split('T')[0] : '',
                gender: data.gender || '',
                linkedin_url: data.linkedin_url || '',
                github_url: data.github_url || '',
            });
            if (data.profile_pic) setPicPreview(data.profile_pic);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSave = async (e) => {
        e.preventDefault();
        setSaving(true); setMsg(''); setError('');
        try {
            const { data } = await api.put('/profile', form);
            updateUser(data.user);
            setMsg('✅ Profile updated successfully!');
        } catch (err) {
            setError(err.response?.data?.message || 'Error updating profile');
        } finally {
            setSaving(false);
        }
    };

    const handlePicChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setProfilePic(file);
        setPicPreview(URL.createObjectURL(file));
    };

    const handlePicUpload = async () => {
        if (!profilePic) return;
        setUploadingPic(true);
        try {
            const formData = new FormData();
            formData.append('picture', profilePic);
            const { data } = await api.post('/profile/picture', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
            updateUser({ profile_pic: data.profile_pic });
            setPicPreview(data.profile_pic);
            setProfilePic(null);
            setMsg('✅ Profile picture updated!');
        } catch (err) {
            setError('Error uploading picture');
        } finally {
            setUploadingPic(false);
        }
    };

    const getInitials = (name) => name ? name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) : 'U';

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
                    <div className="profile-page">
                        {/* SIDEBAR CARD */}
                        <div className="profile-sidebar">
                            <div className="profile-avatar-section">
                                <div className="profile-avatar">
                                    {picPreview ? (
                                        <img src={picPreview.startsWith('blob:') ? picPreview : picPreview} alt="Profile" className="avatar-img" />
                                    ) : (
                                        <div className="avatar-initials">{getInitials(form.name)}</div>
                                    )}
                                </div>
                                <h2 className="profile-name">{form.name}</h2>
                                <p className="profile-profession">{form.profession || 'Learner'}</p>
                                <p className="profile-email">{form.email}</p>

                                <input type="file" ref={fileRef} accept="image/*" onChange={handlePicChange} style={{ display: 'none' }} id="pic-upload-input" />
                                <button className="btn btn-outline-orange btn-sm" style={{ marginTop: 12 }} onClick={() => fileRef.current.click()}>
                                    📷 Change Photo
                                </button>
                                {profilePic && (
                                    <button className="btn btn-orange btn-sm" style={{ marginTop: 8 }} onClick={handlePicUpload} disabled={uploadingPic} id="save-pic-btn">
                                        {uploadingPic ? 'Uploading...' : '✓ Save Photo'}
                                    </button>
                                )}
                            </div>

                            {/* LINKS */}
                            <div className="profile-links">
                                {form.linkedin_url && (
                                    <a href={form.linkedin_url} target="_blank" rel="noopener noreferrer" className="profile-link linkedin">
                                        <span>🔗</span> LinkedIn Profile
                                    </a>
                                )}
                                {form.github_url && (
                                    <a href={form.github_url} target="_blank" rel="noopener noreferrer" className="profile-link github">
                                        <span>💻</span> GitHub Profile
                                    </a>
                                )}
                                {!form.linkedin_url && !form.github_url && (
                                    <p style={{ fontSize: 13, color: 'var(--color-gray-400)', textAlign: 'center', padding: '12px 0' }}>
                                        Add your LinkedIn & GitHub links below
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* MAIN FORM */}
                        <div className="profile-main">
                            <div className="profile-form-header">
                                <h1>Edit Profile</h1>
                                <p>Keep your information up to date</p>
                            </div>

                            {msg && <div className="alert alert-success">{msg}</div>}
                            {error && <div className="alert alert-error">{error}</div>}

                            <form onSubmit={handleSave} className="profile-form">
                                <div className="profile-section-title">Personal Information</div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label className="form-label">Full Name</label>
                                        <input type="text" name="name" className="form-input" value={form.name} onChange={handleChange} required id="profile-name" />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Email Address</label>
                                        <input type="email" name="email" className="form-input" value={form.email} disabled style={{ background: 'var(--color-gray-100)', cursor: 'not-allowed' }} />
                                    </div>
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label className="form-label">Phone Number</label>
                                        <input type="tel" name="phone" className="form-input" value={form.phone} onChange={handleChange} id="profile-phone" />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Profession</label>
                                        <input type="text" name="profession" className="form-input" value={form.profession} onChange={handleChange} id="profile-profession" />
                                    </div>
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label className="form-label">Date of Birth</label>
                                        <input type="date" name="dob" className="form-input" value={form.dob} onChange={handleChange} id="profile-dob" />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Gender</label>
                                        <select name="gender" className="form-input" value={form.gender} onChange={handleChange} id="profile-gender">
                                            <option value="">Select gender</option>
                                            <option value="Male">Male</option>
                                            <option value="Female">Female</option>
                                            <option value="Other">Other</option>
                                            <option value="Prefer not to say">Prefer not to say</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="profile-section-title" style={{ marginTop: 24 }}>Social Links</div>
                                <div className="form-group">
                                    <label className="form-label">🔗 LinkedIn URL</label>
                                    <input type="url" name="linkedin_url" className="form-input" placeholder="https://linkedin.com/in/yourprofile" value={form.linkedin_url} onChange={handleChange} id="profile-linkedin" />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">💻 GitHub URL</label>
                                    <input type="url" name="github_url" className="form-input" placeholder="https://github.com/yourusername" value={form.github_url} onChange={handleChange} id="profile-github" />
                                </div>

                                <button type="submit" className="btn btn-orange" style={{ marginTop: 24 }} disabled={saving} id="save-profile-btn">
                                    {saving ? 'Saving...' : '✓ Save Changes'}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
