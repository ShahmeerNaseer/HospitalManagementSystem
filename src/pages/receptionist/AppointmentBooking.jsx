import React, { useState, useEffect } from 'react';
import Layout from '../../components/Layout';
import { getAppointments, getPatients, getDoctors, addAppointment, updateAppointment, deleteAppointment } from '../../utils/dataStore';

const AppointmentBooking = () => {
  const [appointments, setAppointments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [isRescheduleModalOpen, setIsRescheduleModalOpen] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState(null);

  const [bookData, setBookData] = useState({ patientId: '', doctorId: '', date: '', time: '', reason: '' });
  const [rescheduleData, setRescheduleData] = useState({ date: '', time: '' });

  const loadData = () => {
    setAppointments(getAppointments());
    setPatients(getPatients());
    setDoctors(getDoctors().filter(d => d.status === 'Available'));
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleBookChange = (e) => setBookData({ ...bookData, [e.target.name]: e.target.value });
  const handleRescheduleChange = (e) => setRescheduleData({ ...rescheduleData, [e.target.name]: e.target.value });

  const handleBookSubmit = (e) => {
    e.preventDefault();
    const patient = patients.find(p => p.id === parseInt(bookData.patientId));
    const doctor = doctors.find(d => d.id === parseInt(bookData.doctorId));
    
    if (patient && doctor) {
      addAppointment({
        patientId: patient.id,
        patientName: patient.fullName,
        doctorId: doctor.id,
        doctorName: doctor.name,
        date: bookData.date,
        time: bookData.time,
        reason: bookData.reason
      });
      setIsBookModalOpen(false);
      setBookData({ patientId: '', doctorId: '', date: '', time: '', reason: '' });
      loadData();
    }
  };

  const handleRescheduleSubmit = (e) => {
    e.preventDefault();
    if (selectedAppointment) {
      updateAppointment(selectedAppointment.id, { date: rescheduleData.date, time: rescheduleData.time, status: 'Scheduled' });
      setIsRescheduleModalOpen(false);
      loadData();
    }
  };

  const handleCancel = (id) => {
    if (window.confirm('Cancel this appointment?')) {
      updateAppointment(id, { status: 'Cancelled' });
      loadData();
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this appointment completely?')) {
      deleteAppointment(id);
      loadData();
    }
  };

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
        <h2>Appointment Booking</h2>
        <button className="btn btn-blue" onClick={() => setIsBookModalOpen(true)}>Book New Appointment</button>
      </div>

      <div className="data-card stagger-children animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
        <div style={{ overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((app) => (
                <tr key={app.id}>
                  <td>{app.patientName}</td>
                  <td>{app.doctorName}</td>
                  <td>{app.date}</td>
                  <td>{app.time}</td>
                  <td>
                    <span className={`badge ${getStatusBadgeClass(app.status)}`}>{app.status}</span>
                  </td>
                  <td>
                    <div className="action-btns">
                      <button className="btn btn-sm btn-outline" onClick={() => {
                        setSelectedAppointment(app);
                        setRescheduleData({ date: app.date, time: app.time });
                        setIsRescheduleModalOpen(true);
                      }}>Reschedule</button>
                      <button className="btn btn-sm btn-amber" onClick={() => handleCancel(app.id)} disabled={app.status !== 'Scheduled'}>Cancel</button>
                      <button className="btn btn-sm btn-red" onClick={() => handleDelete(app.id)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
              {appointments.length === 0 && (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center' }}>No appointments found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isBookModalOpen && (
        <div className="modal-overlay">
          <div className="modal animate-fade-in-up">
            <h3>Book New Appointment</h3>
            <form onSubmit={handleBookSubmit} className="modal-form">
              <div className="form-group">
                <label>Patient</label>
                <select name="patientId" className="form-select" value={bookData.patientId} onChange={handleBookChange} required>
                  <option value="">Select Patient</option>
                  {patients.map(p => <option key={p.id} value={p.id}>{p.fullName}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Doctor</label>
                <select name="doctorId" className="form-select" value={bookData.doctorId} onChange={handleBookChange} required>
                  <option value="">Select Doctor</option>
                  {doctors.map(d => <option key={d.id} value={d.id}>{d.name} ({d.specialization})</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Date</label>
                <input type="date" name="date" className="form-input" value={bookData.date} onChange={handleBookChange} required />
              </div>
              <div className="form-group">
                <label>Time</label>
                <input type="time" name="time" className="form-input" value={bookData.time} onChange={handleBookChange} required />
              </div>
              <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                <label>Reason</label>
                <textarea name="reason" className="form-input" rows="2" value={bookData.reason} onChange={handleBookChange} required></textarea>
              </div>
              <div className="modal-actions" style={{ gridColumn: '1 / -1' }}>
                <button type="button" className="btn btn-outline" onClick={() => setIsBookModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-blue">Book</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isRescheduleModalOpen && (
        <div className="modal-overlay">
          <div className="modal animate-fade-in-up" style={{ maxWidth: '400px' }}>
            <h3>Reschedule Appointment</h3>
            <form onSubmit={handleRescheduleSubmit} className="modal-form" style={{ display: 'block' }}>
              <div className="form-group" style={{ marginBottom: '15px' }}>
                <label>New Date</label>
                <input type="date" name="date" className="form-input" value={rescheduleData.date} onChange={handleRescheduleChange} required />
              </div>
              <div className="form-group" style={{ marginBottom: '20px' }}>
                <label>New Time</label>
                <input type="time" name="time" className="form-input" value={rescheduleData.time} onChange={handleRescheduleChange} required />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-outline" onClick={() => setIsRescheduleModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-blue">Update</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default AppointmentBooking;
