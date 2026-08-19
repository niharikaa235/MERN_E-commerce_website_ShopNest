import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import '../styles/auth.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password })
      });
      const data = await res.json();
      setLoading(false);

      if (res.ok) {
        login(data);
        navigate('/');
      } else {
        if (res.status === 403 && data.isVerified === false) {
          setErrorMsg(data.message || 'Account not verified. Redirecting to verification page...');
          setTimeout(() => {
            navigate('/verify-otp', { state: { email: data.email || email } });
          }, 1500);
        } else {
          setErrorMsg(data.message || 'Login failed');
        }
      }
    } catch (error) {
      setLoading(false);
      setErrorMsg('Something went wrong during login.');
    }
  };

  return (
    <div className="auth-container">
      <form onSubmit={handleSubmit} className="auth-form">
        <h2>Login</h2>
        {errorMsg && <div style={{ color: '#DC2626', background: '#FEE2E2', padding: '0.75rem', borderRadius: '6px', textAlign: 'center', marginBottom: '1rem' }}>{errorMsg}</div>}
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', fontSize: '0.875rem' }}>
          <Link to="/forgot-password" style={{ color: '#4F46E5', textDecoration: 'none' }}>Forgot Password?</Link>
          <Link to="/verify-otp" style={{ color: '#6B7280', textDecoration: 'none' }}>Verify OTP</Link>
        </div>

        <button type="submit" className="btn" disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </button>
        <p style={{ marginTop: '1rem', textAlign: 'center' }}>Don't have an account? <Link to="/register">Register</Link></p>
      </form>
    </div>
  );
};

export default Login;
