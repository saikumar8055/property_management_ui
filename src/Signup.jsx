import React, { useState } from 'react';

const Signup = ({ onSignupSuccess }) => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    address: '',
    mobileNumber: { primary: '', seconday: '' },
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'primary' || name === 'seconday') {
      setForm((prev) => ({
        ...prev,
        mobileNumber: { ...prev.mobileNumber, [name]: value },
      }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      const res = await fetch('https://property-management.azurewebsites.net/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        setSuccess(data.message || 'Successfully registered');
        onSignupSuccess && onSignupSuccess();
      } else {
        setError(data.message || 'Signup failed');
      }
    } catch (err) {
      setError('Network error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="auth-form">
      <h2>Sign Up</h2>
      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
      <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
      <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required />
      <input name="address" placeholder="Address" value={form.address} onChange={handleChange} required />
      <input name="primary" placeholder="Primary Mobile" value={form.mobileNumber.primary} onChange={handleChange} required />
      <input name="seconday" placeholder="Secondary Mobile" value={form.mobileNumber.seconday} onChange={handleChange} />
      <button type="submit" disabled={loading}>{loading ? 'Signing up...' : 'Sign Up'}</button>
      {error && <div className="error">{error}</div>}
      {success && <div className="success">{success}</div>}
    </form>
  );
};

export default Signup;
