import React, { useState, useEffect } from 'react';
import Layout from '../../components/Layout';
import { useAuth } from '../../context/AuthContext';
import { getAppointmentsByDoctor, updateAppointment } from '../../utils/dataStore';

const ManageAppointments = () => {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedApt, setSelectedApt] = useState(null);
  const [prescriptionText, setPrescriptionText] = useState('');

  useEffect(() => {
    if (user && user.id) {
      setAppointments(getAppointmentsByDoctor(user.id));
    }
  }, [user]);

  const handleUpdateStatus = (id, newStatus) => {
    updateAppointment(id, { status: newStatus });
    setAppointments(getAppointmentsByDoctor(user.id));
  };

  const openPrescriptionModal = (apt) => {
    setSelectedApt(apt);
    setPrescriptionText(apt.prescription || '');
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedApt(null);
    setPrescriptionText('');
  };

  const savePrescription = () => {
    if (selectedApt) {
      updateAppointment(selectedApt.id, { prescription: prescriptionText });
      setAppointments(getAppointmentsByDoctor(user.id));
      closeModal();
    }
  };

  const getBadgeClass = (status) => {
    if (status === 'Completed') return 'badge completed';
    if (status === 'Cancelled') return 'badge cancelled';
    return 'badge scheduled';
  };

  return (
    <Layout>
      <div className="page-header">
        <h2>Manage Appointments</h2>
      </div>

      <div className="data-card animate-fade-in-up">
        <div className="data-card-header">
          <h3>All Appointments</h3>
        </div>
        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
                <th>Reason</th>
                <th>Prescription</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {appointments.length > 0 ? appointments.map(apt => (
                <tr key={apt.id}>
                  <td>{apt.patientName}</td>
                  <td>{apt.date}</td>
                  <td>{apt.time}</td>
                  <td><span className={getBadgeClass(apt.status)}>{apt.status}</span></td>
                  <td>{apt.reason}</td>
                  <td>{apt.prescription ? 'Yes' : 'No'}</td>
                  <td>
                    <div className="action-btns">
                      <button className="btn btn-sm btn-blue" onClick={() => handleUpdateStatus(apt.id, 'Scheduled')}>Sch</button>
                      <button className="btn btn-sm btn-green" onClick={() => handleUpdateStatus(apt.id, 'Completed')}>Com</button>
                      <button className="btn btn-sm btn-red" onClick={() => handleUpdateStatus(apt.id, 'Cancelled')}>Can</button>
                      <button className="btn btn-sm" style={{backgroundColor: '#f59e0b', color: '#fff'}} onClick={() => openPrescriptionModal(apt)}>Rx</button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="7" style={{textAlign: 'center', padding: '20px'}}>No appointments found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && selectedApt && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Prescription for {selectedApt.patientName}</h2>
            <div className="modal-form">
              <div className="form-group">
                <label>Prescription</label>
                <textarea 
                  className="form-input" 
                  rows={5} 
                  value={prescriptionText} 
                  onChange={(e) => setPrescriptionText(e.target.value)} 
                />
              </div>
            </div>
            <div className="modal-actions">
              <button className="btn" style={{border: '1px solid #ccc'}} onClick={closeModal}>Cancel</button>
              <button className="btn btn-blue" onClick={savePrescription}>Save</button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default ManageAppointments;
