import React, { useState, useEffect } from 'react';
import Layout from '../../components/Layout';
import { getAppointments, getPatients } from '../../utils/dataStore';

const ReceptionistDashboard = () => {
  const [stats, setStats] = useState({ totalPatients: 0, todayAppointments: 0, allScheduled: 0 });
  const [todayApps, setTodayApps] = useState([]);

  useEffect(() => {
    const allAppointments = getAppointments();
    const allPatients = getPatients();
    const today = new Date().toISOString().split('T')[0];

    const todayList = allAppointments.filter((a) => a.date === today);

    setStats({
      totalPatients: allPatients.length,
      todayAppointments: todayList.length,
      allScheduled: allAppointments.filter((a) => a.status === 'Scheduled').length
    });

    setTodayApps(todayList);
  }, []);

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'Scheduled': return 'scheduled';
      case 'Completed': return 'completed';
      case 'Cancelled': return 'cancelled';
      default: return '';
    }
  };

  return (
    <Layout>
      <div className="page-header stagger-children animate-fade-in-up">
        <h2>Receptionist Dashboard</h2>
        <p>Overview of today's activities and patient metrics.</p>
      </div>

      <div className="stats-grid stagger-children animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: 'var(--primary-color)' }}>👥</div>
          <div className="stat-info">
            <h3>Total Patients</h3>
            <p>{stats.totalPatients}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: 'var(--green-color)' }}>📅</div>
          <div className="stat-info">
            <h3>Today's Appointments</h3>
            <p>{stats.todayAppointments}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: 'var(--amber-color)' }}>⏳</div>
          <div className="stat-info">
            <h3>All Scheduled</h3>
            <p>{stats.allScheduled}</p>
          </div>
        </div>
      </div>

      <div className="data-card stagger-children animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
        <div className="data-card-header">
          <h3>Today's Appointments</h3>
        </div>
        {todayApps.length === 0 ? (
          <div className="empty-state">
            <p>No appointments for today.</p>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Doctor</th>
                  <th>Time</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {todayApps.map((app) => (
                  <tr key={app.id}>
                    <td>{app.patientName}</td>
                    <td>{app.doctorName}</td>
                    <td>{app.time}</td>
                    <td>
                      <span className={`badge ${getStatusBadgeClass(app.status)}`}>
                        {app.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default ReceptionistDashboard;
