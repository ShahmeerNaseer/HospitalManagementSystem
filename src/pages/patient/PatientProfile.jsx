import React, { useState } from 'react';
import Layout from '../../components/Layout';
import { useAuth } from '../../context/AuthContext';
import { updatePatient } from '../../utils/dataStore';

const PatientProfile = () => {
  const { user, login } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    phone: '',
    address: '',
    emergencyContact: ''
  });

  if (!user) return null;

  const initials = user.fullName ? user.fullName.split(' ').map(n => n[0]).join('').toUpperCase() : 'P';

  const openEditModal = () => {
    setFormData({
      phone: user.phone || '',
      address: user.address || '',
      emergencyContact: user.emergencyContact || ''
    });
    setIsModalOpen(true);
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updatePatient(user.id, formData);
    login({ ...user, ...formData, role: 'Patient' });
    setIsModalOpen(false);
  };

  return (
    <Layout>
      <div className="page-header stagger-children animate-fade-in-up">
        <h2>My Profile</h2>
        <p>View and update your personal details.</p>
      </div>

      <div className="profile-grid stagger-children animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
        <div className="profile-sidebar data-card">
          <div className="profile-avatar-lg">{initials}</div>
          <h3>{user.fullName}</h3>
          <p>{user.email}</p>
          <div style={{ marginTop: '20px' }}>
            <button className="btn btn-blue" onClick={openEditModal} style={{ width: '100%' }}>Edit Profile</button>
          </div>
        </div>

        <div className="profile-details data-card">
          <div className="data-card-header">
            <h3>Personal Information</h3>
          </div>
          <div className="detail-row">
            <span className="detail-label">Gender:</span>
            <span className="detail-value">{user.gender || 'Not specified'}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Date of Birth:</span>
            <span className="detail-value">{user.dob || 'Not specified'}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Blood Group:</span>
            <span className="detail-value">{user.bloodGroup || 'Not specified'}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Phone:</span>
            <span className="detail-value">{user.phone || 'Not specified'}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Address:</span>
            <span className="detail-value">{user.address || 'Not specified'}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Emergency Contact:</span>
            <span className="detail-value">{user.emergencyContact || 'Not specified'}</span>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal animate-fade-in-up">
            <h3>Edit Profile</h3>
            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-group">
                <label>Phone</label>
                <input
                  type="text"
                  name="phone"
                  className="form-input"
                  value={formData.phone}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <label>Address</label>
                <input
                  type="text"
                  name="address"
                  className="form-input"
                  value={formData.address}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <label>Emergency Contact</label>
                <input
                  type="text"
                  name="emergencyContact"
                  className="form-input"
                  value={formData.emergencyContact}
                  onChange={handleInputChange}
                />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-outline" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-blue">Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default PatientProfile;
