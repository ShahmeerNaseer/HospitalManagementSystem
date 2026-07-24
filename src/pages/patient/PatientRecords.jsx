import React, { useState, useEffect } from 'react';
import Layout from '../../components/Layout';
import { useAuth } from '../../context/AuthContext';
import { getAppointmentsByPatient } from '../../utils/dataStore';

const PatientRecords = () => {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    if (user && user.id) {
      setAppointments(getAppointmentsByPatient(user.id));
    }
  }, [user]);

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
        <h2>Medical Records</h2>
        <p>View your appointment history and prescriptions.</p>
      </div>

      <div className="data-card stagger-children animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
        {appointments.length === 0 ? (
          <div className="empty-state">
            <p>No records found.</p>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Doctor</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Status</th>
                  <th>Reason</th>
                  <th>Prescription</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((app) => (
                  <tr key={app.id}>
                    <td>{app.doctorName}</td>
                    <td>{app.date}</td>
                    <td>{app.time}</td>
                    <td>
                      <span className={`badge ${getStatusBadgeClass(app.status)}`}>
                        {app.status}
                      </span>
                    </td>
                    <td>{app.reason}</td>
                    <td>
                      {app.prescription ? (
                        <span>{app.prescription}</span>
                      ) : (
                        <span style={{ color: '#aaa' }}>N/A</span>
                      )}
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

export default PatientRecords;
