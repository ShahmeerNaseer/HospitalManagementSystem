import React, { useState, useEffect } from 'react';
import Layout from '../../components/Layout';
import { getDoctors, addDoctor, updateDoctor, deleteDoctor } from '../../utils/dataStore';

const ManageDoctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  
  const initialFormState = {
    name: '', email: '', password: '', specialization: '', qualification: '', 
    experience: '', available_days: '', available_time: '', room_no: '', phone: '', status: 'Available'
  };
  const [formData, setFormData] = useState(initialFormState);

  const fetchDoctors = () => {
    setDoctors(getDoctors());
  };

  useEffect(() => {
    fetchDoctors();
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

  const openEditModal = (doctor) => {
    setFormData(doctor);
    setEditingId(doctor.id);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      updateDoctor(editingId, formData);
    } else {
      addDoctor({ ...formData, id: Date.now().toString(), role: 'doctor' });
    }
    fetchDoctors();
    closeModal();
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this doctor?')) {
      deleteDoctor(id);
      fetchDoctors();
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Available': return 'badge available';
      case 'On Leave': return 'badge on-leave';
      case 'Busy': return 'badge busy';
      default: return 'badge';
    }
  };

  return (
    <Layout>
      <div className='page-header'>
        <h1>Manage Doctors</h1>
        <p>Add, edit, or remove doctors from the system</p>
      </div>
      
      <div className='data-card animate-fade-in-up'>
        <div className='data-card-header'>
          <h2>Doctors List</h2>
          <button className='btn btn-blue' onClick={openAddModal}>+ Add Doctor</button>
        </div>
        
        {doctors.length > 0 ? (
          <table className='data-table'>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Specialization</th>
                <th>Experience</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {doctors.map(doctor => (
                <tr key={doctor.id}>
                  <td>{doctor.name}</td>
                  <td>{doctor.email}</td>
                  <td>{doctor.specialization}</td>
                  <td>{doctor.experience}</td>
                  <td><span className={getStatusBadge(doctor.status)}>{doctor.status}</span></td>
                  <td>
                    <div className='action-btns'>
                      <button className='btn-sm btn-outline' onClick={() => openEditModal(doctor)}>Edit</button>
                      <button className='btn-sm btn-red' onClick={() => handleDelete(doctor.id)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="empty-state">No doctors found.</div>
        )}
      </div>

      {isModalOpen && (
        <div className='modal-overlay'>
          <div className='modal'>
            <h2>{editingId ? 'Edit Doctor' : 'Add Doctor'}</h2>
            <form onSubmit={handleSubmit} className='modal-form'>
              <div className='form-group'>
                <label>Name</label>
                <input type='text' name='name' value={formData.name} onChange={handleInputChange} className='form-input' required />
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
                <label>Specialization</label>
                <input type='text' name='specialization' value={formData.specialization} onChange={handleInputChange} className='form-input' required />
              </div>
              <div className='form-group'>
                <label>Qualification</label>
                <input type='text' name='qualification' value={formData.qualification} onChange={handleInputChange} className='form-input' required />
              </div>
              <div className='form-group'>
                <label>Experience</label>
                <input type='text' name='experience' value={formData.experience} onChange={handleInputChange} className='form-input' required />
              </div>
              <div className='form-group'>
                <label>Available Days</label>
                <input type='text' name='available_days' value={formData.available_days} onChange={handleInputChange} className='form-input' />
              </div>
              <div className='form-group'>
                <label>Available Time</label>
                <input type='text' name='available_time' value={formData.available_time} onChange={handleInputChange} className='form-input' />
              </div>
              <div className='form-group'>
                <label>Room No</label>
                <input type='text' name='room_no' value={formData.room_no} onChange={handleInputChange} className='form-input' />
              </div>
              <div className='form-group'>
                <label>Phone</label>
                <input type='text' name='phone' value={formData.phone} onChange={handleInputChange} className='form-input' required />
              </div>
              <div className='form-group'>
                <label>Status</label>
                <select name='status' value={formData.status} onChange={handleInputChange} className='form-select' required>
                  <option value="Available">Available</option>
                  <option value="On Leave">On Leave</option>
                  <option value="Busy">Busy</option>
                </select>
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

export default ManageDoctors;
