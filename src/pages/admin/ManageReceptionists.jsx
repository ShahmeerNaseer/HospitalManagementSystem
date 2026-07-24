import React, { useState, useEffect } from 'react';
import Layout from '../../components/Layout';
import { getReceptionists, addReceptionist, updateReceptionist, deleteReceptionist } from '../../utils/dataStore';

const ManageReceptionists = () => {
  const [receptionists, setReceptionists] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  
  const initialFormState = {
    name: '', email: '', password: '', phone: '', employeeId: '', shift: 'Morning'
  };
  const [formData, setFormData] = useState(initialFormState);

  const fetchReceptionists = () => {
    setReceptionists(getReceptionists());
  };

  useEffect(() => {
    fetchReceptionists();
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

  const openEditModal = (receptionist) => {
    setFormData(receptionist);
    setEditingId(receptionist.id);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      updateReceptionist(editingId, formData);
    } else {
      addReceptionist({ ...formData, id: Date.now().toString(), role: 'receptionist' });
    }
    fetchReceptionists();
    closeModal();
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this receptionist?')) {
      deleteReceptionist(id);
      fetchReceptionists();
    }
  };

  return (
    <Layout>
      <div className='page-header'>
        <h1>Manage Receptionists</h1>
        <p>Add, edit, or remove receptionists from the system</p>
      </div>
      
      <div className='data-card animate-fade-in-up'>
        <div className='data-card-header'>
          <h2>Receptionists List</h2>
          <button className='btn btn-blue' onClick={openAddModal}>+ Add Receptionist</button>
        </div>
        
        {receptionists.length > 0 ? (
          <table className='data-table'>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Employee ID</th>
                <th>Phone</th>
                <th>Shift</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {receptionists.map(receptionist => (
                <tr key={receptionist.id}>
                  <td>{receptionist.name}</td>
                  <td>{receptionist.email}</td>
                  <td>{receptionist.employeeId}</td>
                  <td>{receptionist.phone}</td>
                  <td>{receptionist.shift}</td>
                  <td>
                    <div className='action-btns'>
                      <button className='btn-sm btn-outline' onClick={() => openEditModal(receptionist)}>Edit</button>
                      <button className='btn-sm btn-red' onClick={() => handleDelete(receptionist.id)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="empty-state">No receptionists found.</div>
        )}
      </div>

      {isModalOpen && (
        <div className='modal-overlay'>
          <div className='modal'>
            <h2>{editingId ? 'Edit Receptionist' : 'Add Receptionist'}</h2>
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
                <label>Phone</label>
                <input type='text' name='phone' value={formData.phone} onChange={handleInputChange} className='form-input' required />
              </div>
              <div className='form-group'>
                <label>Employee ID</label>
                <input type='text' name='employeeId' value={formData.employeeId} onChange={handleInputChange} className='form-input' required />
              </div>
              <div className='form-group'>
                <label>Shift</label>
                <select name='shift' value={formData.shift} onChange={handleInputChange} className='form-select' required>
                  <option value="Morning">Morning</option>
                  <option value="Evening">Evening</option>
                  <option value="Night">Night</option>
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

export default ManageReceptionists;
