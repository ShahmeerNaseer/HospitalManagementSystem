import React, { useState, useEffect } from 'react';
import Layout from '../../components/Layout';
import { useAuth } from '../../context/AuthContext';
import { getDoctors, addAppointment } from '../../utils/dataStore';

const BookAppointment = () => {
  const { user } = useAuth();
  const [doctors, setDoctors] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    reason: ''
  });

  useEffect(() => {
    const allDoctors = getDoctors();
    setDoctors(allDoctors.filter((doc) => doc.status === 'Available'));
  }, []);

  const openBookingModal = (doc) => {
    setSelectedDoctor(doc);
    setIsModalOpen(true);
    setFormData({ date: '', time: '', reason: '' });
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedDoctor(null);
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.date || !formData.time || !formData.reason) {
      alert('Please fill all fields');
      return;
    }

    const newAppointment = {
      patientId: user.id,
      patientName: user.fullName,
      doctorId: selectedDoctor.id,
      doctorName: selectedDoctor.name,
      date: formData.date,
      time: formData.time,
      reason: formData.reason
    };

    addAppointment(newAppointment);
    alert('Appointment booked successfully!');
    closeModal();
  };

  return (
    <Layout>
      <div className="page-header stagger-children animate-fade-in-up">
        <h2>Book an Appointment</h2>
        <p>Select a doctor to book your consultation.</p>
      </div>

      <div className="appointment-cards stagger-children animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
        {doctors.length === 0 ? (
          <div className="empty-state" style={{ gridColumn: '1 / -1' }}>
            <p>No available doctors at the moment.</p>
          </div>
        ) : (
          doctors.map((doc) => (
            <div key={doc.id} className="appointment-card">
              <div className="appointment-card-header">
                <h4>{doc.name}</h4>
                <span className="badge available">{doc.specialization}</span>
              </div>
              <div className="appointment-card-body">
                <p><strong>Qualification:</strong> {doc.qualification}</p>
                <p><strong>Available:</strong> {doc.available_days}, {doc.available_time}</p>
                <p><strong>Room:</strong> {doc.room_no}</p>
              </div>
              <div className="appointment-card-actions">
                <button className="btn btn-sm btn-blue" onClick={() => openBookingModal(doc)}>
                  Book Appointment
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal animate-fade-in-up">
            <h3>Book Appointment with {selectedDoctor?.name}</h3>
            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-group">
                <label>Date</label>
                <input
                  type="date"
                  name="date"
                  className="form-input"
                  value={formData.date}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Time</label>
                <input
                  type="time"
                  name="time"
                  className="form-input"
                  value={formData.time}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Reason</label>
                <textarea
                  name="reason"
                  className="form-input"
                  rows="3"
                  value={formData.reason}
                  onChange={handleInputChange}
                  required
                ></textarea>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-outline" onClick={closeModal}>Cancel</button>
                <button type="submit" className="btn btn-blue">Confirm Booking</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default BookAppointment;
