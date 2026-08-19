import React, { useState, useContext } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import '../styles/auth.css';

const VerifyOTP = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [email, setEmail] = useState(location.state?.email || '');
  const [otp, setOtp] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleVerify = async (e) => {
    e.preventDefault();
    setStatusMsg('');
    setErrorMsg('');
    setLoading(true);

    const cleanEmail = email.trim();
    const cleanOtp = otp.trim();

    try {
      const res = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: cleanEmail, otp: cleanOtp })
      });
      const data = await res.json();
      setLoading(false);

      if (res.ok) {
        setStatusMsg(data.message || 'Account verified successfully!');
        if (data.token) {
          login(data);
        }
        setTimeout(() => navigate('/'), 1200);
      } else {
        setErrorMsg(data.message || 'OTP verification failed');
      }
    } catch (err) {
      setLoading(false);
      setErrorMsg('Something went wrong. Please try again.');
    }
  };

  const handleResend = async () => {
    const cleanEmail = email.trim();
    if (!cleanEmail) {
      setErrorMsg('Please enter your email address.');
      return;
    }
    setStatusMsg('');
    setErrorMsg('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/resend-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: cleanEmail })
      });
      const data = await res.json();
      setLoading(false);

      if (res.ok) {
        setStatusMsg(data.message || 'A new OTP has been sent to your email.');
      } else {
        setErrorMsg(data.message || 'Failed to resend OTP.');
      }
    } catch (err) {
      setLoading(false);
      setErrorMsg('Failed to resend OTP. Check server status.');
    }
  };

  return (
    <div className="auth-container">
      <form onSubmit={handleVerify} className="auth-form">
        <h2>Enter Verification OTP</h2>
        <p style={{ textAlign: 'center', fontSize: '0.9rem', color: '#666', marginBottom: '1rem' }}>
          Please enter the 6-digit OTP code sent to your email address.
        </p>

        {statusMsg && <div style={{ color: '#059669', background: '#D1FAE5', padding: '0.75rem', borderRadius: '6px', textAlign: 'center', marginBottom: '1rem' }}>{statusMsg}</div>}
        {errorMsg && <div style={{ color: '#DC2626', background: '#FEE2E2', padding: '0.75rem', borderRadius: '6px', textAlign: 'center', marginBottom: '1rem' }}>{errorMsg}</div>}

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Enter 6-Digit OTP"
          value={otp}
          maxLength={6}
          onChange={(e) => setOtp(e.target.value)}
          required
          style={{ letterSpacing: '4px', textAlign: 'center', fontSize: '1.2rem', fontWeight: 'bold' }}
        />

        <button type="submit" className="btn" disabled={loading}>
          {loading ? 'Verifying...' : 'Verify OTP'}
        </button>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem', fontSize: '0.9rem' }}>
          <button type="button" onClick={handleResend} style={{ background: 'none', border: 'none', color: '#4F46E5', cursor: 'pointer', fontWeight: '600' }}>
            Resend OTP
          </button>
          <Link to="/login" style={{ color: '#666' }}>Back to Login</Link>
        </div>
      </form>
    </div>
  );
};

export default VerifyOTP;
