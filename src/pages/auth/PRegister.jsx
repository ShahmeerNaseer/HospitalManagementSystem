import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { addPatient, getPatients } from '../../utils/dataStore';

const PRegister = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    gender: 'Male',
    dob: '',
    bloodGroup: '',
    phone: '',
    address: '',
    emergencyContact: ''
  });
  
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleRegister = () => {
    const { fullName, email, password, confirmPassword, gender, dob, bloodGroup, phone, address, emergencyContact } = formData;
    
    if (!fullName || !email || !password || !confirmPassword || !gender || !dob || !bloodGroup || !phone || !address || !emergencyContact) {
      alert('Please fill all fields');
      return;
    }

    if (password !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    const patients = getPatients();
    const existingPatient = patients.find(p => p.email === email);
    if (existingPatient) {
      alert('Email already registered');
      return;
    }

    const newPatient = {
      id: Date.now().toString(),
      fullName: fullName,
      email,
      password,
      gender,
      dob,
      bloodGroup,
      phone,
      address,
      emergencyContact,
      role: 'Patient'
    };

    addPatient(newPatient);
    alert('Registration successful! Please login.');
    navigate('/plogin');
  };

  return (
    <div className='auth-page' style={{ padding: '2rem 0' }}>
      <div className='auth-card' style={{ maxWidth: '600px' }}>
        <div className='auth-badge'>
          <div className='auth-badge-icon patient'>🧑</div>
        </div>
        <h1>Patient Registration</h1>
        <p className='auth-subtitle'>Create a new patient account</p>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className='form-group'>
            <label>Full Name</label>
            <input className='form-input' name='fullName' type='text' value={formData.fullName} onChange={handleChange} />
          </div>
          <div className='form-group'>
            <label>Email</label>
            <input className='form-input' name='email' type='email' value={formData.email} onChange={handleChange} />
          </div>
          <div className='form-group'>
            <label>Password</label>
            <input className='form-input' name='password' type='password' value={formData.password} onChange={handleChange} />
          </div>
          <div className='form-group'>
            <label>Confirm Password</label>
            <input className='form-input' name='confirmPassword' type='password' value={formData.confirmPassword} onChange={handleChange} />
          </div>
          <div className='form-group'>
            <label>Date of Birth</label>
            <input className='form-input' name='dob' type='date' value={formData.dob} onChange={handleChange} />
          </div>
          <div className='form-group'>
            <label>Blood Group</label>
            <select className='form-input' name='bloodGroup' value={formData.bloodGroup} onChange={handleChange}>
              <option value=''>Select...</option>
              <option value='A+'>A+</option>
              <option value='A-'>A-</option>
              <option value='B+'>B+</option>
              <option value='B-'>B-</option>
              <option value='AB+'>AB+</option>
              <option value='AB-'>AB-</option>
              <option value='O+'>O+</option>
              <option value='O-'>O-</option>
            </select>
          </div>
          <div className='form-group'>
            <label>Phone Number</label>
            <input className='form-input' name='phone' type='text' value={formData.phone} onChange={handleChange} />
          </div>
          <div className='form-group'>
            <label>Emergency Contact</label>
            <input className='form-input' name='emergencyContact' type='text' value={formData.emergencyContact} onChange={handleChange} />
          </div>
        </div>

        <div className='form-group' style={{ marginTop: '1rem' }}>
          <label>Address</label>
          <input className='form-input' name='address' type='text' value={formData.address} onChange={handleChange} />
        </div>

        <div className='form-group' style={{ marginTop: '1rem' }}>
          <label>Gender</label>
          <div className='radio-group' style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
            <label><input type='radio' name='gender' value='Male' checked={formData.gender === 'Male'} onChange={handleChange} /> Male</label>
            <label><input type='radio' name='gender' value='Female' checked={formData.gender === 'Female'} onChange={handleChange} /> Female</label>
            <label><input type='radio' name='gender' value='Other' checked={formData.gender === 'Other'} onChange={handleChange} /> Other</label>
          </div>
        </div>

        <button className='auth-btn' onClick={handleRegister} style={{ marginTop: '1.5rem' }}>Register</button>
        <div className='auth-back' style={{ marginTop: '1rem' }}>
          <Link to='/plogin'>← Back to login</Link>
        </div>
      </div>
    </div>
  );
};

export default PRegister;