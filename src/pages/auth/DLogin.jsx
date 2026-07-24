import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { loginDoctor, syncUserToSupabase } from '../../utils/dataStore';

const DLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!email || !password) {
      alert('Please fill all fields');
      return;
    }
    if (loading) return;

    const user = loginDoctor(email, password);
    if (!user) {
      alert('Invalid credentials');
      return;
    }

    setLoading(true);
    try {
      const { error } = await syncUserToSupabase(user);
      if (error) console.warn("Logged in locally but Supabase sync failed.");
    } finally {
      setLoading(false);
      login(user);
      navigate('/doctor/dashboard', { replace: true });
    }
  };

  return (
    <div className='auth-page'>
      <div className='auth-card'>
        <div className='auth-badge'>
          <div className='auth-badge-icon doctor'>🩺</div>
        </div>
        <h1>Doctor Login</h1>
        <p className='auth-subtitle'>Enter your doctor credentials</p>
        <p style={{ fontSize: '0.8rem', color: '#666', marginBottom: '1rem', textAlign: 'center' }}>Hint: Use doctor email & password: doctor123</p>
        <div className='form-group'>
          <label>Email</label>
          <input className='form-input' type='email' value={email} onChange={e => setEmail(e.target.value)} />
        </div>
        <div className='form-group'>
          <label>Password</label>
          <input className='form-input' type='password' value={password} onChange={e => setPassword(e.target.value)} />
        </div>
        <button className='auth-btn' onClick={handleLogin} disabled={loading}>
          {loading ? 'Signing in...' : 'Sign In'}
        </button>
        <div className='auth-back'>
          <Link to='/'>← Back to role selection</Link>
        </div>
      </div>
    </div>
  );
};

export default DLogin;