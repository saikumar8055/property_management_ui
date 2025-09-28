import React, { useState } from 'react';

const Signin = ({ onSigninSuccess }) => {
  const [form, setForm] = useState({
    emailOrName: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('https://property-management.azurewebsites.net/api/auth/signin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        onSigninSuccess && onSigninSuccess(data);
      } else {
        setError(data.message || 'Signin failed');
      }
    } catch (err) {
      setError('Network error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="auth-form">
      <h2>Sign In</h2>
      <input name="emailOrName" placeholder="Email or Name" value={form.emailOrName} onChange={handleChange} required />
      <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required />
      <button type="submit" disabled={loading}>{loading ? 'Signing in...' : 'Sign In'}</button>
      {error && <div className="error">{error}</div>}
    </form>
  );
};

export default Signin;
