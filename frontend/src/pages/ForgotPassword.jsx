import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import '../styles/auth.css';

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSendOTP = async (e) => {
    e.preventDefault();
    setStatusMsg('');
    setErrorMsg('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      const data = await res.json();
      setLoading(false);

      if (res.ok) {
        setStatusMsg('Password reset OTP sent to your email.');
        setStep(2);
      } else {
        setErrorMsg(data.message || 'Failed to send reset OTP.');
      }
    } catch (err) {
      setLoading(false);
      setErrorMsg('Something went wrong. Please try again.');
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setStatusMsg('');
    setErrorMsg('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp, newPassword })
      });
      const data = await res.json();
      setLoading(false);

      if (res.ok) {
        setStatusMsg('Password reset successful! Redirecting to login...');
        setTimeout(() => navigate('/login'), 1500);
      } else {
        setErrorMsg(data.message || 'Password reset failed.');
      }
    } catch (err) {
      setLoading(false);
      setErrorMsg('Error resetting password.');
    }
  };

  return (
    <div className="auth-container">
      {step === 1 ? (
        <form onSubmit={handleSendOTP} className="auth-form">
          <h2>Forgot Password</h2>
          <p style={{ textAlign: 'center', fontSize: '0.9rem', color: '#666', marginBottom: '1rem' }}>
            Enter your registered email address to receive a password reset OTP.
          </p>

          {statusMsg && <div style={{ color: '#059669', background: '#D1FAE5', padding: '0.75rem', borderRadius: '6px', textAlign: 'center', marginBottom: '1rem' }}>{statusMsg}</div>}
          {errorMsg && <div style={{ color: '#DC2626', background: '#FEE2E2', padding: '0.75rem', borderRadius: '6px', textAlign: 'center', marginBottom: '1rem' }}>{errorMsg}</div>}

          <input
            type="email"
            placeholder="Registered Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <button type="submit" className="btn" disabled={loading}>
            {loading ? 'Sending OTP...' : 'Send Reset OTP'}
          </button>

          <p style={{ marginTop: '1rem', textAlign: 'center' }}>
            Remembered your password? <Link to="/login">Login</Link>
          </p>
        </form>
      ) : (
        <form onSubmit={handleResetPassword} className="auth-form">
          <h2>Reset Password</h2>
          <p style={{ textAlign: 'center', fontSize: '0.9rem', color: '#666', marginBottom: '1rem' }}>
            Enter the 6-digit OTP sent to <strong>{email}</strong> and choose a new password.
          </p>

          {statusMsg && <div style={{ color: '#059669', background: '#D1FAE5', padding: '0.75rem', borderRadius: '6px', textAlign: 'center', marginBottom: '1rem' }}>{statusMsg}</div>}
          {errorMsg && <div style={{ color: '#DC2626', background: '#FEE2E2', padding: '0.75rem', borderRadius: '6px', textAlign: 'center', marginBottom: '1rem' }}>{errorMsg}</div>}

          <input
            type="text"
            placeholder="Enter 6-Digit OTP"
            value={otp}
            maxLength={6}
            onChange={(e) => setOtp(e.target.value)}
            required
            style={{ letterSpacing: '4px', textAlign: 'center', fontSize: '1.2rem', fontWeight: 'bold' }}
          />

          <input
            type="password"
            placeholder="New Password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
          />

          <button type="submit" className="btn" disabled={loading}>
            {loading ? 'Resetting Password...' : 'Reset Password'}
          </button>

          <p style={{ marginTop: '1rem', textAlign: 'center' }}>
            <button type="button" onClick={() => setStep(1)} style={{ background: 'none', border: 'none', color: '#4F46E5', cursor: 'pointer', fontWeight: '600' }}>
              Change Email
            </button>
          </p>
        </form>
      )}
    </div>
  );
};

export default ForgotPassword;
