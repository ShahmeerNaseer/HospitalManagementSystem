import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { loginPatient, syncUserToSupabase } from '../../utils/dataStore';

const PLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }
    if (loading) return; // guard against double-submit

    const user = loginPatient(email, password);
    if (!user) {
      alert("Invalid credentials");
      return;
    }

    setLoading(true);
    try {
      // Sync to Supabase, but don't let a Supabase hiccup block local login —
      // the local session is already valid at this point.
      const { error } = await syncUserToSupabase(user);
      if (error) {
        console.error(error);
        // Non-blocking: just a heads up, login still proceeds.
        console.warn("User logged in locally but Supabase sync failed.");
      }
    } finally {
      setLoading(false);
      login(user);

      navigate("/patient/dashboard", { replace: true });
    }
  };

  return (
    <div className='auth-page'>
      <div className='auth-card'>
        <div className='auth-badge'>
          <div className='auth-badge-icon patient'>🧑</div>
        </div>
        <h1>Patient Login</h1>
        <p className='auth-subtitle'>Enter your patient credentials</p>
        <p style={{ fontSize: '0.8rem', color: '#666', marginBottom: '1rem', textAlign: 'center' }}>Hint: Use email & password: patient123</p>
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
        <div style={{ textAlign: 'center', marginTop: '1rem' }}>
          <p>Don't have an account? <Link to='/patient-register' className='auth-link'>Register</Link></p>
        </div>
        <div className='auth-back'>
          <Link to='/'>← Back to role selection</Link>
        </div>
      </div>
    </div>
  );
};

export default PLogin;