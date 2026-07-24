import React, { useState, useEffect } from 'react';
import Layout from '../../components/Layout';
import { getPatients, addPatient, updatePatient, deletePatient } from '../../utils/dataStore';

const ManagePatients = () => {
  const [patients, setPatients] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  
  const initialFormState = {
    fullName: '', email: '', password: '', gender: 'Male', dob: '', 
    bloodGroup: '', phone: '', address: '', emergencyContact: ''
  };
  const [formData, setFormData] = useState(initialFormState);

  const fetchPatients = () => {
    setPatients(getPatients());
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const openAddModal = () => {
    setFormData(initialFormState);
    setEditingId(null);
    setIsModalOpen(true);
  };

  const openEditModal = (patient) => {
    setFormData(patient);
    setEditingId(patient.id);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      updatePatient(editingId, formData);
    } else {
      addPatient({ ...formData, id: Date.now().toString(), role: 'patient' });
    }
    fetchPatients();
    closeModal();
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this patient?')) {
      deletePatient(id);
      fetchPatients();
    }
  };

  return (
    <Layout>
      <div className='page-header'>
        <h1>Manage Patients</h1>
        <p>Add, edit, or remove patients from the system</p>
      </div>
      
      <div className='data-card animate-fade-in-up'>
        <div className='data-card-header'>
          <h2>Patients List</h2>
          <button className='btn btn-blue' onClick={openAddModal}>+ Add Patient</button>
        </div>
        
        {patients.length > 0 ? (
          <table className='data-table'>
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
              {patients.map(patient => (
                <tr key={patient.id}>
                  <td>{patient.fullName}</td>
                  <td>{patient.email}</td>
                  <td>{patient.gender}</td>
                  <td>{patient.bloodGroup}</td>
                  <td>{patient.phone}</td>
                  <td>
                    <div className='action-btns'>
                      <button className='btn-sm btn-outline' onClick={() => openEditModal(patient)}>Edit</button>
                      <button className='btn-sm btn-red' onClick={() => handleDelete(patient.id)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="empty-state">No patients found.</div>
        )}
      </div>

      {isModalOpen && (
        <div className='modal-overlay'>
          <div className='modal'>
            <h2>{editingId ? 'Edit Patient' : 'Add Patient'}</h2>
            <form onSubmit={handleSubmit} className='modal-form'>
              <div className='form-group'>
                <label>Full Name</label>
                <input type='text' name='fullName' value={formData.fullName} onChange={handleInputChange} className='form-input' required />
              </div>
              <div className='form-group'>
                <label>Email</label>
                <input type='email' name='email' value={formData.email} onChange={handleInputChange} className='form-input' required />
              </div>
              {!editingId && (
                <div className='form-group'>
                  <label>Password</label>
                  <input type='password' name='password' value={formData.password} onChange={handleInputChange} className='form-input' required />
                </div>
              )}
              <div className='form-group'>
                <label>Gender</label>
                <select name='gender' value={formData.gender} onChange={handleInputChange} className='form-select' required>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className='form-group'>
                <label>Date of Birth</label>
                <input type='date' name='dob' value={formData.dob} onChange={handleInputChange} className='form-input' required />
              </div>
              <div className='form-group'>
                <label>Blood Group</label>
                <input type='text' name='bloodGroup' value={formData.bloodGroup} onChange={handleInputChange} className='form-input' />
              </div>
              <div className='form-group'>
                <label>Phone</label>
                <input type='text' name='phone' value={formData.phone} onChange={handleInputChange} className='form-input' required />
              </div>
              <div className='form-group'>
                <label>Address</label>
                <input type='text' name='address' value={formData.address} onChange={handleInputChange} className='form-input' required />
              </div>
              <div className='form-group'>
                <label>Emergency Contact</label>
                <input type='text' name='emergencyContact' value={formData.emergencyContact} onChange={handleInputChange} className='form-input' />
              </div>
              <div className='modal-actions'>
                <button type='button' className='btn btn-outline' onClick={closeModal}>Cancel</button>
                <button type='submit' className='btn btn-blue'>{editingId ? 'Update' : 'Save'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default ManagePatients;
