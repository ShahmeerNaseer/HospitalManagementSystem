import React, { useState, useEffect } from 'react';
import Layout from '../../components/Layout';
import { useAuth } from '../../context/AuthContext';
import { getAppointmentsByDoctor, updateAppointment } from '../../utils/dataStore';

const DoctorDashboard = () => {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  
  useEffect(() => {
    if (user && user.id) {
      const data = getAppointmentsByDoctor(user.id);
      setAppointments(data);
    }
  }, [user]);

  const handleUpdateStatus = (id, newStatus) => {
    updateAppointment(id, { status: newStatus });
    setAppointments(getAppointmentsByDoctor(user.id));
  };

  const total = appointments.length;
  const completed = appointments.filter(a => a.status === 'Completed').length;
  const scheduled = appointments.filter(a => a.status === 'Scheduled').length;
  const upcoming = appointments.filter(a => a.status === 'Scheduled');

  return (
    <Layout>
      <div className="page-header">
        <h2>Doctor Dashboard</h2>
        <p>Welcome back, Dr. {user?.name}</p>
      </div>

      <div className="stats-grid stagger-children">
        <div className="stat-card animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <div className="stat-icon" style={{ backgroundColor: '#eff6ff', color: '#3b82f6' }}>📅</div>
          <div className="stat-info">
            <h3>Total Appointments</h3>
            <p>{total}</p>
          </div>
        </div>
        <div className="stat-card animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <div className="stat-icon" style={{ backgroundColor: '#f0fdf4', color: '#22c55e' }}>✓</div>
          <div className="stat-info">
            <h3>Completed</h3>
            <p>{completed}</p>
          </div>
        </div>
        <div className="stat-card animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <div className="stat-icon" style={{ backgroundColor: '#fffbeb', color: '#f59e0b' }}>🕒</div>
          <div className="stat-info">
            <h3>Scheduled</h3>
            <p>{scheduled}</p>
          </div>
        </div>
      </div>

      <div className="data-card animate-fade-in-up" style={{ animationDelay: '0.4s', marginTop: '20px' }}>
        <div className="data-card-header">
          <h3>Upcoming Appointments</h3>
        </div>
        {upcoming.length > 0 ? (
          <div className="appointment-cards" style={{ padding: '20px' }}>
            {upcoming.map(apt => (
              <div key={apt.id} className="appointment-card">
                <div className="appointment-card-header">
                  <h4>{apt.patientName}</h4>
                  <span className="badge scheduled">{apt.status}</span>
                </div>
                <div className="appointment-card-body">
                  <p><strong>Date:</strong> {apt.date}</p>
                  <p><strong>Time:</strong> {apt.time}</p>
                  <p><strong>Reason:</strong> {apt.reason}</p>
                </div>
                <div className="appointment-card-actions">
                  <button className="btn btn-sm btn-green" onClick={() => handleUpdateStatus(apt.id, 'Completed')}>✓ Complete</button>
                  <button className="btn btn-sm btn-red" onClick={() => handleUpdateStatus(apt.id, 'Cancelled')}>✕ Cancel</button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>No upcoming appointments found.</p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default DoctorDashboard;
