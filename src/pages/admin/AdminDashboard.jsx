import React, { useState, useEffect } from 'react';
import Layout from '../../components/Layout';
import { getDoctors, getPatients, getReceptionists, getAppointments } from '../../utils/dataStore';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    doctors: 0,
    patients: 0,
    receptionists: 0,
    appointments: 0
  });
  const [recentAppointments, setRecentAppointments] = useState([]);

  useEffect(() => {
    const doctors = getDoctors();
    const patients = getPatients();
    const receptionists = getReceptionists();
    const appointments = getAppointments();

    setStats({
      doctors: doctors.length,
      patients: patients.length,
      receptionists: receptionists.length,
      appointments: appointments.length
    });

    const sortedAppointments = [...appointments].sort((a, b) => {
      return new Date(b.date + 'T' + b.time) - new Date(a.date + 'T' + a.time);
    }).slice(0, 5);

    setRecentAppointments(sortedAppointments);
  }, []);

  const getStatusBadgeClass = (status) => {
    switch (status?.toLowerCase()) {
      case 'scheduled': return 'badge scheduled';
      case 'completed': return 'badge completed';
      case 'cancelled': return 'badge cancelled';
      default: return 'badge';
    }
  };

  return (
    <Layout>
      <div className='page-header'>
        <h1>Admin Dashboard</h1>
        <p>System overview and statistics</p>
      </div>
      <div className='stats-grid stagger-children'>
        <div className='stat-card'>
          <div className='stat-icon blue'>🩺</div>
          <div className='stat-info'>
            <h3>{stats.doctors}</h3>
            <p>Total Doctors</p>
          </div>
        </div>
        <div className='stat-card'>
          <div className='stat-icon green'>🧑</div>
          <div className='stat-info'>
            <h3>{stats.patients}</h3>
            <p>Total Patients</p>
          </div>
        </div>
        <div className='stat-card'>
          <div className='stat-icon purple'>💼</div>
          <div className='stat-info'>
            <h3>{stats.receptionists}</h3>
            <p>Total Receptionists</p>
          </div>
        </div>
        <div className='stat-card'>
          <div className='stat-icon amber'>📅</div>
          <div className='stat-info'>
            <h3>{stats.appointments}</h3>
            <p>Total Appointments</p>
          </div>
        </div>
      </div>
      <div className='data-card animate-fade-in-up'>
        <div className='data-card-header'>
          <h2>Recent Appointments</h2>
        </div>
        {recentAppointments.length > 0 ? (
          <table className='data-table'>
            <thead>
              <tr>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentAppointments.map(app => (
                <tr key={app.id}>
                  <td>{app.patientName}</td>
                  <td>{app.doctorName}</td>
                  <td>{app.date}</td>
                  <td>{app.time}</td>
                  <td><span className={getStatusBadgeClass(app.status)}>{app.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="empty-state">No recent appointments found.</div>
        )}
      </div>
    </Layout>
  );
};

export default AdminDashboard;
