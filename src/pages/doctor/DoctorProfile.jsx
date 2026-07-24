import React from 'react';
import Layout from '../../components/Layout';
import { useAuth } from '../../context/AuthContext';

const DoctorProfile = () => {
  const { user } = useAuth();

  if (!user) return <Layout>Loading...</Layout>;

  const initials = user.name ? user.name.split(' ').map(n => n[0]).join('').toUpperCase() : 'DR';

  return (
    <Layout>
      <div className="page-header">
        <h2>Doctor Profile</h2>
      </div>

      <div className="profile-grid animate-fade-in-up">
        <div className="profile-sidebar">
          <div className="profile-avatar-lg">{initials}</div>
          <h2>{user.name}</h2>
          <p>{user.specialization}</p>
          <span className="badge" style={{ backgroundColor: '#dcfce7', color: '#166534' }}>{user.status || 'Available'}</span>
        </div>
        
        <div className="profile-details">
          <h3>Professional Details</h3>
          <div className="detail-row">
            <span className="detail-label">Email</span>
            <span className="detail-value">{user.email}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Phone</span>
            <span className="detail-value">{user.phone}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Qualification</span>
            <span className="detail-value">{user.qualification}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Experience</span>
            <span className="detail-value">{user.experience} years</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Available Days</span>
            <span className="detail-value">{user.available_days}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Available Time</span>
            <span className="detail-value">{user.available_time}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Room No</span>
            <span className="detail-value">{user.room_no}</span>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default DoctorProfile;
