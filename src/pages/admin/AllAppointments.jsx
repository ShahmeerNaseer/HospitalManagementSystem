import React, { useState, useEffect } from 'react';
import Layout from '../../components/Layout';
import { getAppointments, updateAppointment, deleteAppointment } from '../../utils/dataStore';

const AllAppointments = () => {
  const [appointments, setAppointments] = useState([]);

  const fetchAppointments = () => {
    setAppointments(getAppointments());
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const handleUpdateStatus = (appointment, newStatus) => {
    updateAppointment(appointment.id, { ...appointment, status: newStatus });
    fetchAppointments();
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this appointment?')) {
      deleteAppointment(id);
      fetchAppointments();
    }
  };

  const getStatusBadge = (status) => {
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
        <h1>All Appointments</h1>
        <p>View and manage all hospital appointments</p>
      </div>
      
      <div className='data-card animate-fade-in-up'>
        <div className='data-card-header'>
          <h2>Appointments List</h2>
        </div>
        
        {appointments.length > 0 ? (
          <table className='data-table'>
            <thead>
              <tr>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
                <th>Reason</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map(app => (
                <tr key={app.id}>
                  <td>{app.patientName}</td>
                  <td>{app.doctorName}</td>
                  <td>{app.date}</td>
                  <td>{app.time}</td>
                  <td><span className={getStatusBadge(app.status)}>{app.status}</span></td>
                  <td>{app.reason}</td>
                  <td>
                    <div className='action-btns'>
                      <button className='btn-sm btn-blue' onClick={() => handleUpdateStatus(app, 'Scheduled')}>Scheduled</button>
                      <button className='btn-sm btn-green' onClick={() => handleUpdateStatus(app, 'Completed')}>Completed</button>
                      <button className='btn-sm btn-red' onClick={() => handleUpdateStatus(app, 'Cancelled')}>Cancelled</button>
                      <button className='btn-sm btn-outline' onClick={() => handleDelete(app.id)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="empty-state">No appointments found.</div>
        )}
      </div>
    </Layout>
  );
};

export default AllAppointments;
