import React, { useState, useEffect } from 'react';
import Layout from '../../components/Layout';
import { getPatients, addPatient, updatePatient, deletePatient } from '../../utils/dataStore';

const ManagePatients = () => {
  const [patients, setPatients] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPatient, setEditingPatient] = useState(null);
  
  const [formData, setFormData] = useState({
    fullName: '', email: '', password: '', gender: '', dob: '', bloodGroup: '', phone: '', address: '', emergencyContact: ''
  });

  const loadPatients = () => {
    setPatients(getPatients());
  };

  useEffect(() => {
    loadPatients();
  }, []);

  const openAddModal = () => {
    setEditingPatient(null);
    setFormData({ fullName: '', email: '', password: '', gender: '', dob: '', bloodGroup: '', phone: '', address: '', emergencyContact: '' });
    setIsModalOpen(true);
  };

  const openEditModal = (patient) => {
    setEditingPatient(patient);
    setFormData({ ...patient, password: '' });
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this patient?')) {
      deletePatient(id);
      loadPatients();
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingPatient) {
      const updates = { ...formData };
      delete updates.password; // Ignore password on edit for simplicity
      updatePatient(editingPatient.id, updates);
    } else {
      addPatient(formData);
    }
    setIsModalOpen(false);
    loadPatients();
  };

  return (
    <Layout>
      <div className="page-header stagger-children animate-fade-in-up">
        <h2>Manage Patients</h2>
        <button className="btn btn-blue" onClick={openAddModal}>Add New Patient</button>
      </div>

      <div className="data-card stagger-children animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
        <div style={{ overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Gender</th>
                <th>Blood Group</th>
                <th>Phone</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {patients.map((p) => (
                <tr key={p.id}>
                  <td>{p.fullName}</td>
                  <td>{p.email}</td>
                  <td>{p.gender}</td>
                  <td>{p.bloodGroup}</td>
                  <td>{p.phone}</td>
                  <td>
                    <div className="action-btns">
                      <button className="btn btn-sm btn-outline" onClick={() => openEditModal(p)}>Edit</button>
                      <button className="btn btn-sm btn-red" onClick={() => handleDelete(p.id)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
              {patients.length === 0 && (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center' }}>No patients found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal animate-fade-in-up">
            <h3>{editingPatient ? 'Edit Patient' : 'Add Patient'}</h3>
            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" name="fullName" className="form-input" value={formData.fullName} onChange={handleInputChange} required />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" name="email" className="form-input" value={formData.email} onChange={handleInputChange} required />
              </div>
              {!editingPatient && (
                <div className="form-group">
                  <label>Password</label>
                  <input type="password" name="password" className="form-input" value={formData.password} onChange={handleInputChange} required />
                </div>
              )}
              <div className="form-group">
                <label>Gender</label>
                <select name="gender" className="form-select" value={formData.gender} onChange={handleInputChange}>
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <label>Date of Birth</label>
                <input type="date" name="dob" className="form-input" value={formData.dob} onChange={handleInputChange} />
              </div>
              <div className="form-group">
                <label>Blood Group</label>
                <input type="text" name="bloodGroup" className="form-input" value={formData.bloodGroup} onChange={handleInputChange} />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input type="text" name="phone" className="form-input" value={formData.phone} onChange={handleInputChange} />
              </div>
              <div className="form-group">
                <label>Address</label>
                <input type="text" name="address" className="form-input" value={formData.address} onChange={handleInputChange} />
              </div>
              <div className="form-group">
                <label>Emergency Contact</label>
                <input type="text" name="emergencyContact" className="form-input" value={formData.emergencyContact} onChange={handleInputChange} />
              </div>
              
              <div className="modal-actions" style={{ gridColumn: '1 / -1' }}>
                <button type="button" className="btn btn-outline" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-blue">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default ManagePatients;
