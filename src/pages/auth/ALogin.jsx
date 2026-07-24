import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { loginAdmin, syncUserToSupabase } from '../../utils/dataStore';

const ALogin = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!username || !password) {
      alert('Please fill all fields');
      return;
    }
    if (loading) return;

    const user = loginAdmin(username, password);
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
      navigate('/admin/dashboard', { replace: true });
    }
  };

  return (
    <div className='auth-page'>
      <div className='auth-card'>
        <div className='auth-badge'>
          <div className='auth-badge-icon admin'>🔒</div>
        </div>
        <h1>Admin Login</h1>
        <p className='auth-subtitle'>Enter your admin credentials</p>
        <p style={{ fontSize: '0.8rem', color: '#666', marginBottom: '1rem', textAlign: 'center' }}>Hint: username 'admin', password 'admin123'</p>
        <div className='form-group'>
          <label>Username</label>
          <input className='form-input' type='text' value={username} onChange={e => setUsername(e.target.value)} />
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

export default ALogin;