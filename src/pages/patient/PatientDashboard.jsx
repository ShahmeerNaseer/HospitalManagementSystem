import React, { useState, useEffect } from 'react';
import Layout from '../../components/Layout';
import { useAuth } from '../../context/AuthContext';
import { getAppointmentsByPatient } from '../../utils/dataStore';

const PatientDashboard = () => {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [stats, setStats] = useState({ total: 0, scheduled: 0, completed: 0 });

  useEffect(() => {
    if (user && user.id) {
      const patientAppointments = getAppointmentsByPatient(user.id);
      setAppointments(patientAppointments);

      setStats({
        total: patientAppointments.length,
        scheduled: patientAppointments.filter((a) => a.status === 'Scheduled').length,
        completed: patientAppointments.filter((a) => a.status === 'Completed').length,
      });
    }
  }, [user]);

  const upcomingAppointments = appointments.filter((a) => a.status === 'Scheduled');

  return (
    <Layout>
      <div className="page-header stagger-children animate-fade-in-up">
        <h2>Welcome, {user?.fullName || 'Patient'}</h2>
        <p>Manage your appointments and health records.</p>
      </div>

      <div className="stats-grid stagger-children animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: 'var(--primary-color)' }}>📅</div>
          <div className="stat-info">
            <h3>Total Appointments</h3>
            <p>{stats.total}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: 'var(--amber-color)' }}>⏳</div>
          <div className="stat-info">
            <h3>Upcoming</h3>
            <p>{stats.scheduled}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: 'var(--green-color)' }}>✅</div>
          <div className="stat-info">
            <h3>Completed</h3>
            <p>{stats.completed}</p>
          </div>
        </div>
      </div>

      <div className="data-card stagger-children animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
        <div className="data-card-header">
          <h3>Upcoming Appointments</h3>
        </div>
        {upcomingAppointments.length === 0 ? (
          <div className="empty-state">
            <p>No upcoming appointments.</p>
          </div>
        ) : (
          <div className="appointment-cards">
            {upcomingAppointments.map((app) => (
              <div key={app.id} className="appointment-card">
                <div className="appointment-card-header">
                  <h4>Dr. {app.doctorName}</h4>
                  <span className="badge scheduled">Scheduled</span>
                </div>
                <div className="appointment-card-body">
                  <p><strong>Date:</strong> {app.date}</p>
                  <p><strong>Time:</strong> {app.time}</p>
                  <p><strong>Reason:</strong> {app.reason}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default PatientDashboard;
