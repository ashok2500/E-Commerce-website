import React, { useState, useEffect } from 'react';
import { X, Lock, Mail, User, Phone, KeyRound, Sparkles, Eye, EyeOff, CheckCircle2, ArrowLeft } from 'lucide-react';
import API_BASE from '../utils/api.js';

export default function AuthModal({ isOpen, onClose, onLoginSuccess }) {
  const [view, setView] = useState('login'); // 'login', 'register_form', 'register_otp', 'forgot_email', 'forgot_reset'
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    password: '',
    otp: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Reset to clean login view whenever modal opens
  useEffect(() => {
    if (isOpen) {
      setView('login');
      setErrorMessage('');
      setSuccessMessage('');
      setShowPassword(false);
      setShowConfirmPassword(false);
      setFormData({
        name: '',
        email: '',
        mobile: '',
        password: '',
        otp: '',
        newPassword: '',
        confirmPassword: '',
      });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrorMessage('');
  };

  // 1. Submit Login
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage('');
    setSuccessMessage('');

    try {
      const res = await fetch(`${API_BASE}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: formData.email.trim(),
          password: formData.password,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Login failed. Check your email and password.');

      onLoginSuccess(data.user, data.token);
      onClose();
    } catch (err) {
      setErrorMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  // 2. Request OTP for Registration
  const handleSendRegisterOtp = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.mobile.trim() || !formData.password) {
      setErrorMessage('Please fill in all registration fields');
      return;
    }

    setLoading(true);
    setErrorMessage('');
    setSuccessMessage('');

    try {
      const res = await fetch(`${API_BASE}/api/auth/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: formData.email.trim() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to send OTP to email');

      setView('register_otp');
      setSuccessMessage('Verification code sent! Please check your email inbox.');
    } catch (err) {
      setErrorMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  // 3. Verify OTP and Complete Registration
  const handleVerifyRegister = async (e) => {
    e.preventDefault();
    if (!formData.otp.trim()) {
      setErrorMessage('Please enter the 6-digit OTP code');
      return;
    }

    setLoading(true);
    setErrorMessage('');
    setSuccessMessage('');

    try {
      const res = await fetch(`${API_BASE}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          mobile: formData.mobile.trim(),
          password: formData.password,
          otp: formData.otp.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Registration failed');

      onLoginSuccess(data.user, data.token);
      onClose();
    } catch (err) {
      setErrorMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  // 4. Request Forgot Password OTP
  const handleSendForgotOtp = async (e) => {
    e.preventDefault();
    if (!formData.email.trim()) {
      setErrorMessage('Please enter your registered email address');
      return;
    }

    setLoading(true);
    setErrorMessage('');
    setSuccessMessage('');

    try {
      const res = await fetch(`${API_BASE}/api/auth/forgot-password/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: formData.email.trim() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to send reset code');

      setView('forgot_reset');
      setSuccessMessage('Password reset code sent! Please check your email inbox.');
    } catch (err) {
      setErrorMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  // 5. Verify OTP and Reset Password
  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (!formData.otp.trim()) {
      setErrorMessage('Please enter the 6-digit OTP code');
      return;
    }
    if (!formData.newPassword || formData.newPassword.length < 6) {
      setErrorMessage('New password must be at least 6 characters long');
      return;
    }
    if (formData.newPassword !== formData.confirmPassword) {
      setErrorMessage('Passwords do not match. Please verify.');
      return;
    }

    setLoading(true);
    setErrorMessage('');
    setSuccessMessage('');

    try {
      const res = await fetch(`${API_BASE}/api/auth/forgot-password/reset`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: formData.email.trim(),
          otp: formData.otp.trim(),
          newPassword: formData.newPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Password reset failed');

      setSuccessMessage('Password updated successfully! Please sign in with your new password.');
      setView('login');
      setFormData((prev) => ({ ...prev, password: '', otp: '', newPassword: '', confirmPassword: '' }));
    } catch (err) {
      setErrorMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Dynamic titles
  const getHeaderTitle = () => {
    switch (view) {
      case 'login':
        return 'Welcome Back';
      case 'register_form':
        return 'Create 5star Account';
      case 'register_otp':
        return 'Verify Email OTP';
      case 'forgot_email':
        return 'Forgot Password';
      case 'forgot_reset':
        return 'Set New Password';
      default:
        return '5star Account';
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose} style={{ zIndex: 1000 }}>
      <div
        className="modal-content"
        style={{
          maxWidth: '440px',
          width: '92%',
          margin: 'auto',
          borderRadius: '20px',
          border: '1px solid var(--border-color)',
          background: 'var(--bg-secondary)',
          boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="modal-header" style={{ padding: '16px 20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sparkles size={18} color="var(--accent-gold)" />
            <h3 style={{ fontSize: '1.15rem', margin: 0, fontWeight: 700 }}>
              {getHeaderTitle()}
            </h3>
          </div>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close">
            <X size={20} />
          </button>
        </div>

        <div className="modal-body" style={{ padding: '20px' }}>
          {/* Error Alert */}
          {errorMessage && (
            <div
              style={{
                background: 'rgba(239, 68, 68, 0.12)',
                border: '1px solid #ef4444',
                color: '#ef4444',
                padding: '10px 14px',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.85rem',
                marginBottom: '16px',
                lineHeight: 1.4,
              }}
            >
              {errorMessage}
            </div>
          )}

          {/* Success Alert */}
          {successMessage && (
            <div
              style={{
                background: 'rgba(16, 185, 129, 0.12)',
                border: '1px solid var(--accent-green)',
                color: 'var(--accent-green)',
                padding: '10px 14px',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.85rem',
                marginBottom: '16px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <CheckCircle2 size={16} />
              <span>{successMessage}</span>
            </div>
          )}

          {/* 1. LOGIN VIEW */}
          {view === 'login' && (
            <form onSubmit={handleLogin}>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <div style={{ position: 'relative' }}>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="e.g. user@gmail.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-input"
                    style={{ paddingLeft: '38px' }}
                    autoComplete="email"
                  />
                  <Mail size={17} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                </div>
              </div>

              <div className="form-group">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <label className="form-label" style={{ margin: 0 }}>Password</label>
                  <button
                    type="button"
                    onClick={() => {
                      setView('forgot_email');
                      setErrorMessage('');
                      setSuccessMessage('');
                    }}
                    style={{
                      background: 'transparent',
                      color: 'var(--accent-gold)',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      padding: 0,
                    }}
                  >
                    Forgot Password?
                  </button>
                </div>
                <div style={{ position: 'relative' }}>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    required
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    className="form-input"
                    style={{ paddingLeft: '38px', paddingRight: '38px' }}
                    autoComplete="current-password"
                  />
                  <Lock size={17} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      position: 'absolute',
                      right: '12px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'transparent',
                      color: 'var(--text-muted)',
                      display: 'flex',
                      alignItems: 'center',
                    }}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </div>

              <button type="submit" className="btn-primary" disabled={loading} style={{ width: '100%', padding: '12px', marginTop: '8px' }}>
                {loading ? 'Logging in...' : 'Sign In'}
              </button>

              <div style={{ textAlign: 'center', marginTop: '18px', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                Don't have an account?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setView('register_form');
                    setErrorMessage('');
                    setSuccessMessage('');
                  }}
                  style={{ background: 'transparent', color: 'var(--accent-gold)', fontWeight: 700 }}
                >
                  Register Now
                </button>
              </div>
            </form>
          )}

          {/* 2. REGISTER FORM */}
          {view === 'register_form' && (
            <form onSubmit={handleSendRegisterOtp}>
              <div className="form-group">
                <label className="form-label">Full Name *</label>
                <div style={{ position: 'relative' }}>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="e.g. Rajesh Kumar"
                    value={formData.name}
                    onChange={handleChange}
                    className="form-input"
                    style={{ paddingLeft: '38px' }}
                  />
                  <User size={17} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Mobile Number *</label>
                <div style={{ position: 'relative' }}>
                  <input
                    type="tel"
                    name="mobile"
                    required
                    placeholder="e.g. 9876543210"
                    value={formData.mobile}
                    onChange={handleChange}
                    className="form-input"
                    style={{ paddingLeft: '38px' }}
                  />
                  <Phone size={17} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Email Address (OTP sent here) *</label>
                <div style={{ position: 'relative' }}>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="e.g. rajesh@gmail.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-input"
                    style={{ paddingLeft: '38px' }}
                    autoComplete="email"
                  />
                  <Mail size={17} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Password (Min 6 chars) *</label>
                <div style={{ position: 'relative' }}>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    required
                    placeholder="Create password"
                    value={formData.password}
                    onChange={handleChange}
                    className="form-input"
                    style={{ paddingLeft: '38px', paddingRight: '38px' }}
                    autoComplete="new-password"
                  />
                  <Lock size={17} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      position: 'absolute',
                      right: '12px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'transparent',
                      color: 'var(--text-muted)',
                      display: 'flex',
                      alignItems: 'center',
                    }}
                  >
                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </div>

              <button type="submit" className="btn-primary" disabled={loading} style={{ width: '100%', padding: '12px', marginTop: '6px' }}>
                {loading ? 'Sending OTP...' : 'Send OTP to Email'}
              </button>

              <div style={{ textAlign: 'center', marginTop: '16px', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setView('login');
                    setErrorMessage('');
                    setSuccessMessage('');
                  }}
                  style={{ background: 'transparent', color: 'var(--accent-gold)', fontWeight: 700 }}
                >
                  Sign In
                </button>
              </div>
            </form>
          )}

          {/* 3. REGISTER OTP VERIFICATION */}
          {view === 'register_otp' && (
            <form onSubmit={handleVerifyRegister}>
              <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                <div
                  style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    background: 'rgba(245, 158, 11, 0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 12px',
                  }}
                >
                  <KeyRound size={28} color="var(--accent-gold)" />
                </div>
                <h4 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '6px' }}>Check Your Email</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  A 6-digit verification code was sent to{' '}
                  <strong style={{ color: 'var(--text-primary)' }}>{formData.email}</strong>.
                </p>
              </div>

              <div className="form-group">
                <label className="form-label" style={{ textAlign: 'center' }}>Enter 6-Digit OTP Code</label>
                <input
                  type="text"
                  name="otp"
                  maxLength={6}
                  required
                  placeholder="• • • • • •"
                  value={formData.otp}
                  onChange={handleChange}
                  className="form-input"
                  style={{ textAlign: 'center', fontSize: '1.5rem', letterSpacing: '6px', fontWeight: 800 }}
                  autoComplete="one-time-code"
                  inputMode="numeric"
                />
              </div>

              <button type="submit" className="btn-primary" disabled={loading} style={{ width: '100%', padding: '12px', marginBottom: '12px' }}>
                {loading ? 'Verifying...' : 'Verify OTP & Complete Registration'}
              </button>

              <div style={{ textAlign: 'center' }}>
                <button
                  type="button"
                  onClick={() => setView('register_form')}
                  style={{ background: 'transparent', color: 'var(--text-muted)', fontSize: '0.85rem' }}
                >
                  ← Edit Details & Resend
                </button>
              </div>
            </form>
          )}

          {/* 4. FORGOT PASSWORD - EMAIL INPUT */}
          {view === 'forgot_email' && (
            <form onSubmit={handleSendForgotOtp}>
              <div style={{ textAlign: 'center', marginBottom: '18px' }}>
                <div
                  style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '50%',
                    background: 'rgba(225, 29, 72, 0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 12px',
                  }}
                >
                  <KeyRound size={26} color="var(--accent-red)" />
                </div>
                <h4 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '6px' }}>Reset Your Password</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  Enter your registered email address and we'll send you an OTP code to set a new password.
                </p>
              </div>

              <div className="form-group">
                <label className="form-label">Registered Email Address</label>
                <div style={{ position: 'relative' }}>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="e.g. user@gmail.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-input"
                    style={{ paddingLeft: '38px' }}
                    autoComplete="email"
                  />
                  <Mail size={17} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                </div>
              </div>

              <button type="submit" className="btn-primary" disabled={loading} style={{ width: '100%', padding: '12px', marginBottom: '14px' }}>
                {loading ? 'Sending Reset Code...' : 'Send Reset Code to Email'}
              </button>

              <div style={{ textAlign: 'center' }}>
                <button
                  type="button"
                  onClick={() => {
                    setView('login');
                    setErrorMessage('');
                    setSuccessMessage('');
                  }}
                  style={{ background: 'transparent', color: 'var(--text-muted)', fontSize: '0.85rem', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                >
                  <ArrowLeft size={14} /> Back to Sign In
                </button>
              </div>
            </form>
          )}

          {/* 5. FORGOT PASSWORD - RESET FORM (OTP + NEW PASSWORD) */}
          {view === 'forgot_reset' && (
            <form onSubmit={handleResetPassword}>
              <div style={{ textAlign: 'center', marginBottom: '16px' }}>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  Enter the 6-digit code sent to <strong style={{ color: 'var(--text-primary)' }}>{formData.email}</strong> and choose your new password.
                </p>
              </div>

              <div className="form-group">
                <label className="form-label">6-Digit Reset Code *</label>
                <input
                  type="text"
                  name="otp"
                  maxLength={6}
                  required
                  placeholder="• • • • • •"
                  value={formData.otp}
                  onChange={handleChange}
                  className="form-input"
                  style={{ textAlign: 'center', fontSize: '1.4rem', letterSpacing: '6px', fontWeight: 800 }}
                  autoComplete="one-time-code"
                  inputMode="numeric"
                />
              </div>

              <div className="form-group">
                <label className="form-label">New Password (Min 6 chars) *</label>
                <div style={{ position: 'relative' }}>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="newPassword"
                    required
                    placeholder="Enter new password"
                    value={formData.newPassword}
                    onChange={handleChange}
                    className="form-input"
                    style={{ paddingLeft: '38px', paddingRight: '38px' }}
                    autoComplete="new-password"
                  />
                  <Lock size={17} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      position: 'absolute',
                      right: '12px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'transparent',
                      color: 'var(--text-muted)',
                      display: 'flex',
                      alignItems: 'center',
                    }}
                  >
                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Confirm New Password *</label>
                <div style={{ position: 'relative' }}>
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    required
                    placeholder="Re-enter new password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="form-input"
                    style={{ paddingLeft: '38px', paddingRight: '38px' }}
                    autoComplete="new-password"
                  />
                  <Lock size={17} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    style={{
                      position: 'absolute',
                      right: '12px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'transparent',
                      color: 'var(--text-muted)',
                      display: 'flex',
                      alignItems: 'center',
                    }}
                  >
                    {showConfirmPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </div>

              <button type="submit" className="btn-primary" disabled={loading} style={{ width: '100%', padding: '12px', marginBottom: '12px' }}>
                {loading ? 'Updating Password...' : 'Reset & Set New Password'}
              </button>

              <div style={{ textAlign: 'center' }}>
                <button
                  type="button"
                  onClick={() => setView('forgot_email')}
                  style={{ background: 'transparent', color: 'var(--text-muted)', fontSize: '0.85rem' }}
                >
                  ← Resend Code
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
