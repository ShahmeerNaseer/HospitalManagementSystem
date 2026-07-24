import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Role = () => {
  const [selectedRole, setSelectedRole] = useState('');
  const navigate = useNavigate();

  const handleRoleChange = (e) => {
    setSelectedRole(e.target.value);
  };

  const handleSubmit = () => {
    if (!selectedRole) {
      alert('Please select a role to continue.');
      return;
    }
    switch (selectedRole) {
      case 'Patient':
        navigate('/plogin');
        break;
      case 'Doctor':
        navigate('/dlogin');
        break;
      case 'Receptionist':
        navigate('/rlogin');
        break;
      case 'Admin':
        navigate('/alogin');
        break;
      default:
        break;
    }
  };

  return (
    <div className='role-page'>
      <div className='role-card'>
        <h1> Hospital Management</h1>
        <p className='subtitle'>Select your role to continue</p>
        <div className='role-options'>
          
          <div className='role-option'>
            <input type='radio' id='patient' name='role' value='Patient' onChange={handleRoleChange} />
            <label htmlFor='patient'>
              <div className='role-icon patient'>🧑</div>
              <div className='role-label-text'>
                <span>Patient</span>
                <span>Book appointments & view records</span>
              </div>
            </label>
          </div>

          <div className='role-option'>
            <input type='radio' id='doctor' name='role' value='Doctor' onChange={handleRoleChange} />
            <label htmlFor='doctor'>
              <div className='role-icon doctor'>🩺</div>
              <div className='role-label-text'>
                <span>Doctor</span>
                <span>Manage appointments & patients</span>
              </div>
            </label>
          </div>

          <div className='role-option'>
            <input type='radio' id='receptionist' name='role' value='Receptionist' onChange={handleRoleChange} />
            <label htmlFor='receptionist'>
              <div className='role-icon receptionist'>💼</div>
              <div className='role-label-text'>
                <span>Receptionist</span>
                <span>Handle appointments & billing</span>
              </div>
            </label>
          </div>

          <div className='role-option'>
            <input type='radio' id='admin' name='role' value='Admin' onChange={handleRoleChange} />
            <label htmlFor='admin'>
              <div className='role-icon admin'>🔒</div>
              <div className='role-label-text'>
                <span>Admin</span>
                <span>System administration & oversight</span>
              </div>
            </label>
          </div>

        </div>
        <button className='btn-primary' onClick={handleSubmit}>Continue →</button>
      </div>
    </div>
  );
};

export default Role;